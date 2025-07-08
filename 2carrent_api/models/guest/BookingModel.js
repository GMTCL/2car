const GuestBookingModel = function () { };
const knex = require("../../config/knex.config");
const table = "bookings";
const baseUrl = process.env.BASE_IMG || '';

// Function to generate booking code
const generateBookingCode = (locationId = 1) => {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let randomPart = '';
    for (let i = 0; i < 3; i++) {
        randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    const locationPart = locationId.toString().padStart(2, '0');
    return `BK${locationPart}${year}${month}${day}${randomPart}`;
};

const calculateRentalDays = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
};

GuestBookingModel.create = async (req, result) => {
    try {
        console.log('🔍 GuestBookingModel.create - Request body:', req.body);
        
        const {
            first_name,
            last_name,
            address,
            id_card_number,
            id_type,
            id_card_expiry_date,
            driver_license_number,
            driver_license_expiry_date,
            phone_number,
            pickup_time,
            return_time,
            pickup_location,
            car_model_id,
            car_id,
            rental_start_date,
            rental_end_date,
            delivery_fee = 0,
            return_location,
            deposit_fee = 0,
            notes,
            location_id = 1,
            addons = [],
            promotion_code
        } = req.body;

        console.log('🔍 Parsed data:', {
            first_name,
            last_name,
            phone_number,
            car_model_id,
            rental_start_date,
            rental_end_date
        });

        // Validate required fields
        if (!first_name || !last_name || !phone_number || !car_model_id || !rental_start_date || !rental_end_date) {
            console.error('❌ Missing required fields:', {
                first_name: !!first_name,
                last_name: !!last_name,
                phone_number: !!phone_number,
                car_model_id: !!car_model_id,
                rental_start_date: !!rental_start_date,
                rental_end_date: !!rental_end_date
            });
            throw new Error('Missing required fields: first_name, last_name, phone_number, car_model_id, rental_start_date, rental_end_date');
        }

        // Validate ID card number
        if (!id_card_number) {
            throw new Error('ID card number is required');
        }

        // Validate car model ID is integer
        if (!Number.isInteger(parseInt(car_model_id))) {
            throw new Error('Car model ID must be an integer');
        }

        // Calculate rental days
        const rental_days = calculateRentalDays(rental_start_date, rental_end_date);
        console.log('📅 Rental days:', rental_days);

        // Get car model price
        const carModel = await knex.knex("car_models")
            .select("price_per_day")
            .where("car_model_id", parseInt(car_model_id))
            .first();

        if (!carModel) {
            console.error('❌ Car model not found for ID:', car_model_id);
            throw new Error('Car model not found');
        }

        const price_per_day = carModel.price_per_day;
        let total_price = rental_days * price_per_day;
        console.log('💰 Price calculation:', { price_per_day, rental_days, total_price });

        // Add delivery fee
        total_price += delivery_fee || 0;

        // Add deposit fee
        total_price += deposit_fee || 0;

        // Add addon costs
        if (addons && addons.length > 0) {
            const addonTotal = addons.reduce((sum, addon) => {
                return sum + (addon.price * (addon.quantity || 1) * rental_days);
            }, 0);
            total_price += addonTotal;
            console.log('🔧 Addon total:', addonTotal);
        }

        // Apply promotion if provided
        let discount = 0;
        let promotion_info = null;

        if (promotion_code) {
            // Simple promotion logic for now
            if (promotion_code === 'SAVE10') {
                discount = total_price * 0.1;
                total_price -= discount;
                promotion_info = { code: 'SAVE10', discount_type: 'percentage', discount_value: 10 };
            } else if (promotion_code === 'SAVE20') {
                discount = total_price * 0.2;
                total_price -= discount;
                promotion_info = { code: 'SAVE20', discount_type: 'percentage', discount_value: 20 };
            } else if (promotion_code === 'NEWUSER') {
                discount = 500;
                total_price -= discount;
                promotion_info = { code: 'NEWUSER', discount_type: 'fixed', discount_value: 500 };
            }
            console.log('🎫 Promotion applied:', { promotion_code, discount, total_price });
        }

        // Generate booking code
        const booking_code = generateBookingCode(location_id);
        console.log('🎫 Generated booking code:', booking_code);

        const bookingData = {
            booking_code,
            first_name,
            last_name,
            address: address || '-',
            id_card_number,
            id_type: id_type || 'id_card',
            id_card_expiry_date: id_card_expiry_date || null,
            driver_license_number: driver_license_number || null,
            driver_license_expiry_date: driver_license_expiry_date || null,
            phone_number,
            pickup_time: pickup_time || '10:00:00',
            return_time: return_time || '10:00:00',
            pickup_location: pickup_location || 'กรุงเทพมหานคร',
            car_model_id,
            car_id: car_id || null,
            rental_start_date,
            rental_end_date,
            rental_days,
            delivery_fee: delivery_fee || 0,
            price_per_day,
            total_price,
            return_location: return_location || pickup_location || 'กรุงเทพมหานคร',
            deposit_fee: deposit_fee || 0,
            notes: notes || null,
            location_id,
            status: 0, // 0 = pending, 1 = confirmed, 2 = completed, 3 = cancelled
            created_at: new Date()
        };

        console.log('💾 Inserting booking data:', bookingData);

        const [bookingId] = await knex.knex(table).insert(bookingData);
        console.log('✅ Booking created with ID:', bookingId);

        // Insert addons if provided (skip for now until table is created)
        // if (addons && addons.length > 0) {
        //     const addonData = addons.map(addon => ({
        //         booking_id: bookingId,
        //         addon_type: addon.type,
        //         addon_name: addon.name,
        //         addon_price: addon.price,
        //         quantity: addon.quantity || 1
        //     }));

        //     await knex.knex("booking_addons").insert(addonData);
        // }

        const resultData = {
            booking_id: bookingId,
            booking_code,
            total_price,
            discount,
            rental_days,
            ...bookingData
        };

        console.log('✅ Booking result:', resultData);
        result(null, resultData);
    } catch (error) {
        console.error('❌ GuestBookingModel.create error:', error);
        result(error.message, null);
    }
};

GuestBookingModel.checkCarAvailability = async (req, result) => {
    try {
        const { car_model_id, rental_start_date, rental_end_date, pickup_time, return_time } = req.body;

        if (!car_model_id || !rental_start_date || !rental_end_date || !pickup_time || !return_time) {
            throw new Error('Car model ID, dates, and times are required');
        }

        const startDateTime = `${rental_start_date} ${pickup_time}`;
        const endDateTime = `${rental_end_date} ${return_time}`;

        const col = [
            "cars.*",
            "car_models.car_model_name",
            "car_models.price_per_day",
            knex.knex.raw(`IF(car_models.image_path IS NOT NULL AND car_models.image_path != '', CONCAT('${baseUrl}', car_models.image_path), NULL) AS car_model_image_path`)
        ];

        // Get all active cars for the specified model
        const allCars = await knex.knex("cars")
            .select(col)
            .leftJoin("car_models", "cars.car_model_id", "car_models.car_model_id")
            .where({
                'cars.car_model_id': car_model_id,
                'cars.is_active': 1,
                'cars.is_deleted': 0
            });

        // Find overlapping bookings
        const overlappingBookings = await knex.knex("bookings")
            .select("car_id", "rental_start_date", "rental_end_date", "pickup_time", "return_time")
            .whereIn("car_id", allCars.map(car => car.car_id))
            .where(function () {
                this.whereRaw(`
                    (
                        (CONCAT(?, ' ', ?) BETWEEN CONCAT(rental_start_date, ' ', pickup_time) AND CONCAT(rental_end_date, ' ', return_time))
                        OR
                        (CONCAT(?, ' ', ?) BETWEEN CONCAT(rental_start_date, ' ', pickup_time) AND CONCAT(rental_end_date, ' ', return_time))
                        OR
                        (CONCAT(rental_start_date, ' ', pickup_time) BETWEEN CONCAT(?, ' ', ?) AND CONCAT(?, ' ', ?))
                    )
                `, [
                    rental_start_date, pickup_time,
                    rental_end_date, return_time,
                    rental_start_date, pickup_time,
                    rental_end_date, return_time
                ]);
            });

        const bookedCarIds = overlappingBookings.map(booking => booking.car_id);
        const availableCars = allCars.filter(car => !bookedCarIds.includes(car.car_id));

        result(null, {
            available_cars: availableCars,
            total_available: availableCars.length,
            requested_period: {
                start_date: rental_start_date,
                end_date: rental_end_date,
                pickup_time: pickup_time,
                return_time: return_time,
                start_datetime: startDateTime,
                end_datetime: endDateTime
            }
        });
    } catch (error) {
        result(error.message, null);
    }
};

GuestBookingModel.getByBookingCode = async (req, result) => {
    try {
        const { booking_code } = req.params;

        const booking = await knex.knex(table)
            .select([
                "bookings.*",
                "car_models.car_model_name",
                "car_models.price_per_day",
                knex.knex.raw(`IF(car_models.image_path IS NOT NULL AND car_models.image_path != '', CONCAT('${baseUrl}', car_models.image_path), NULL) AS car_model_image_path`)
            ])
            .leftJoin("car_models", "bookings.car_model_id", "car_models.car_model_id")
            .where("booking_code", booking_code)
            .first();

        if (!booking) {
            throw new Error('Booking not found');
        }

        // Get addons for this booking (skip for now)
        // const addons = await knex.knex("booking_addons")
        //     .where("booking_id", booking.booking_id);

        result(null, {
            ...booking,
            addons: []
        });
    } catch (error) {
        result(error.message, null);
    }
};

GuestBookingModel.calculatePrice = async (req, result) => {
    try {
        const {
            car_model_id,
            rental_start_date,
            rental_end_date,
            delivery_fee = 0,
            deposit_fee = 0,
            addons = [],
            promotion_code
        } = req.body;

        if (!car_model_id || !rental_start_date || !rental_end_date) {
            throw new Error('Car model ID and dates are required');
        }

        const rental_days = calculateRentalDays(rental_start_date, rental_end_date);

        // Get car model price
        const carModel = await knex.knex("car_models")
            .select("price_per_day")
            .where("car_model_id", parseInt(car_model_id))
            .first();

        if (!carModel) {
            throw new Error('Car model not found');
        }

        let total_price = rental_days * carModel.price_per_day;
        let addon_total = 0;

        // Calculate addon costs
        if (addons && addons.length > 0) {
            addon_total = addons.reduce((sum, addon) => {
                return sum + (addon.price * (addon.quantity || 1));
            }, 0);
        }

        total_price += addon_total + delivery_fee + deposit_fee;

        // Apply promotion if provided
        let discount = 0;
        let promotion_info = null;

        if (promotion_code) {
            // Simple promotion logic for now
            if (promotion_code === 'SAVE10') {
                discount = total_price * 0.1;
                total_price -= discount;
                promotion_info = { code: 'SAVE10', discount_type: 'percentage', discount_value: 10 };
            } else if (promotion_code === 'SAVE20') {
                discount = total_price * 0.2;
                total_price -= discount;
                promotion_info = { code: 'SAVE20', discount_type: 'percentage', discount_value: 20 };
            } else if (promotion_code === 'NEWUSER') {
                discount = 500;
                total_price -= discount;
                promotion_info = { code: 'NEWUSER', discount_type: 'fixed', discount_value: 500 };
            }
        }

        result(null, {
            rental_days,
            base_price: rental_days * carModel.price_per_day,
            addon_total,
            delivery_fee,
            deposit_fee,
            discount,
            total_price,
            promotion_info,
            breakdown: {
                car_rental: rental_days * carModel.price_per_day,
                addons: addon_total,
                delivery: delivery_fee,
                deposit: deposit_fee,
                discount: discount
            }
        });
    } catch (error) {
        result(error.message, null);
    }
};

module.exports = GuestBookingModel; 