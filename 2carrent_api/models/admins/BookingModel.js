const BookingModel = function () { };
const knex = require("../../config/knex.config");
const table = "bookings"
const baseUrl = process.env.BASE_IMG || '';

// Function to generate booking code with date and location
const generateBookingCode = (locationId) => {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2); // Get last 2 digits of year
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month (01-12)
    const day = date.getDate().toString().padStart(2, '0'); // Day (01-31)

    // Generate 3 random alphanumeric characters
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let randomPart = '';
    for (let i = 0; i < 3; i++) {
        randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    const locationPart = locationId.toString().padStart(2, '0');
    const bookingCode = `BK${locationPart}${year}${month}${day}${randomPart}`;

    return bookingCode;
};

const calculateRentalDays = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
};

BookingModel.create = async (req, result) => {
    try {
        const {
            first_name,
            last_name,
            address,
            id_card_number,
            id_card_expiry_date,
            driver_license_number,
            driver_license_expiry_date,
            phone_number,
            pickup_time,
            return_time,
            pickup_location,
            car_id,
            rental_start_date,
            rental_end_date,
            delivery_fee,
            return_location,
            deposit_fee,
            notes,
            location_id = 1,
            rental_days,
            total_price,
            car_model_id,
            id_type,
            price_per_day
        } = req.body;

        let body = {}
        body.location_id = location_id
        body.car_id = car_id
        body.pickup_location = pickup_location
        body.return_location = return_location
        body.delivery_fee = delivery_fee
        body.deposit_fee = deposit_fee
        body.notes = notes
        body.pickup_time = pickup_time
        body.return_time = return_time
        body.first_name = first_name
        body.last_name = last_name
        body.address = address
        body.id_card_number = id_card_number
        body.id_card_expiry_date = id_card_expiry_date
        body.driver_license_number = driver_license_number
        body.driver_license_expiry_date = driver_license_expiry_date
        body.phone_number = phone_number
        body.rental_start_date = rental_start_date
        body.rental_end_date = rental_end_date
        body.rental_days = rental_days
        body.total_price = total_price
        body.car_model_id = car_model_id
        body.id_type = id_type
        body.price_per_day = price_per_day
        body.status = 0

        // Generate booking code
        body.booking_code = generateBookingCode(location_id);

        const res = await knex.knex(table).insert(body);
        result(null, {
            id: res[0],
            booking_code: body.booking_code,
            ...body,
            total_price: body.total_price
        });
    } catch (error) {
        result(error.message, null);
    }
};
// BookingModel.create = async (req, result) => {
//     try {
//         const {
//             first_name,
//             last_name,
//             address,
//             id_card_number,
//             id_card_expiry_date,
//             driver_license_number,
//             driver_license_expiry_date,
//             phone_number,
//             pickup_time,
//             return_time,
//             pickup_location,
//             car_id,
//             license_plate,
//             rental_start_date,
//             rental_end_date,
//             delivery_fee,
//             return_location,
//             deposit_fee,
//             notes,
//             location_id = 1,
//         } = req.body;

//         let body = {}

//         const startDate = new Date(rental_start_date);
//         const endDate = new Date(rental_end_date);
//         const currentDate = new Date();

//         // Validate dates
//         // if (startDate < currentDate) {
//         //     throw new Error('Start date cannot be in the past');
//         // }

//         if (endDate < startDate) {
//             throw new Error('End date must be after start date');
//         }

//         // Calculate rental days automatically
//         const calculatedDays = calculateRentalDays(startDate, endDate);
//         console.log("calculatedDays", calculatedDays);

//         body.rental_days = calculatedDays + 1;
//         body.rental_start_date = rental_start_date;
//         body.rental_end_date = rental_end_date;

//         // Add other fields
//         const fields = {
//             first_name, last_name, address, id_card_number,
//             id_card_expiry_date, driver_license_number,
//             driver_license_expiry_date, phone_number,
//             pickup_time, pickup_location, car_id, return_time,
//             license_plate, delivery_fee, return_location,
//             deposit_fee, notes, location_id
//         };
//         // Add non-null fields to body
//         Object.entries(fields).forEach(([key, value]) => {
//             if (value !== undefined && value !== null) {
//                 body[key] = value;
//             }
//         });

//         // Generate and validate booking code
//         // if (!location_id) {
//         //     throw new Error('Location ID is required');
//         // }

//         body.booking_code = generateBookingCode(location_id);

//         let col = [
//             "cars.car_id",
//             "car_models.price_per_day",
//         ];
//         const car_models = await knex.knex("cars")
//             .select(col)
//             .where('car_id', car_id)
//             .leftJoin('car_models', 'cars.car_model_id', 'car_models.car_model_id')
//             .first()
//         body.total_price = body.rental_days * car_models.price_per_day;

//         // const update_car = await knex.knex("cars")
//         //     .where({ car_id })
//         //     .update({ is_active: 1 });

//         const res = await knex.knex(table).insert(body);
//         result(null, {
//             id: res[0],
//             booking_code: body.booking_code,
//             ...body,
//             calculated_days: calculatedDays + 1,
//             total_price: body.total_price
//         });
//     } catch (error) {
//         result(error.message, null);
//     }
// };

BookingModel.getAll = async (req, result) => {
    try {
        console.log('🔍 BookingModel.getAll - Request query:', req.query);
        const { page = 1, limit = 10, search, status } = req.query;
        const offset = (page - 1) * limit;

        let col = [
            "bookings.*",
            "car_models.car_model_name",
            "car_models.price_per_day",
            knex.knex.raw("CONCAT(first_name, ' ', last_name) as full_name")
        ];

        let query = knex.knex(table)
            .select(col)
            .leftJoin('car_models', 'bookings.car_model_id', 'car_models.car_model_id');

        // Add search condition for full name or booking code
        if (search) {
            query = query.where(function () {
                this.whereRaw("CONCAT(first_name, ' ', last_name) LIKE ?", [`%${search}%`])
                    .orWhereRaw("COALESCE(booking_code, '') LIKE ?", [`%${search}%`])
                    .orWhere('phone_number', 'LIKE', `%${search}%`);
            });
        }

        // Filter by status
        if (status) {
            query = query.where('bookings.status', status);
        }

        // Get total count for pagination
        const [{ count }] = await query.clone().count('* as count');
        console.log('🔍 BookingModel.getAll - Total count:', count);

        // Get paginated results
        const bookings = await query
            .orderBy('bookings.created_at', 'desc')
            .limit(limit)
            .offset(offset);

        console.log('🔍 BookingModel.getAll - Found bookings:', bookings.length);

        // Get addons for each booking (skip for now until table is created)
        for (let booking of bookings) {
            // const addons = await knex.knex("booking_addons")
            //     .where("booking_id", booking.booking_id);
            booking.addons = [];
        }

        const resultData = {
            data: bookings,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: parseInt(count),
                total_pages: Math.ceil(count / limit)
            }
        };

        console.log('✅ BookingModel.getAll - Result:', resultData);
        result(null, resultData);
    } catch (error) {
        console.error('❌ BookingModel.getAll - Error:', error);
        result(error.message, null);
    }
};

BookingModel.getById = async (req, result) => {
    try {
        const { booking_id } = req.params;
        let col = [
            "bookings.*",
            "car_models.car_model_name",
            "car_models.price_per_day"
        ];
        const booking = await knex.knex(table)
            .select(col)
            .leftJoin('car_models', 'bookings.car_model_id', 'car_models.car_model_id')
            .where({ booking_id })
            .first();
        if (!booking) {
            result('Booking not found', null);
            return;
        }
        result(null, booking);
    } catch (error) {
        result(error.message, null);
    }
};

BookingModel.getByCarId = async (req, result) => {
    try {
        const { car_id } = req.params;
        let col = [
            "bookings.*",
            "car_models.car_model_name",
            "car_models.price_per_day"
        ];
        const bookings = await knex.knex(table)
            .select(col)
            .leftJoin('car_models', 'bookings.car_model_id', 'car_models.car_model_id')
            .where({ car_id });
        if (!bookings || bookings.length === 0) {
            result('No bookings found for this car', null);
            return;
        }
        result(null, bookings);
    } catch (error) {
        result(error.message, null);
    }
};

BookingModel.checkCarFilter = async (req, result) => {
    try {
        const { car_model_id, rental_start_date, rental_end_date, return_time, pickup_time } = req.body
        const query = knex.knex("cars").select("*")
            .where({ car_model_id })
        const data = await knex.knex("bookings").select("*")
        console.log(data);
        const res = await query
        result(null, res);
    } catch (error) {
        result(error.message, null);
    }
};


BookingModel.checkCarAvailability = async (req, result) => {
    try {
        const { car_model_id, rental_start_date, rental_end_date, pickup_time, return_time } = req.body;

        // Validate inputs
        if (!car_model_id || !rental_start_date || !rental_end_date || !pickup_time || !return_time) {
            throw new Error('Car model ID, dates, and times are required');
        }

        // Create datetime strings for proper comparison
        const startDateTime = `${rental_start_date} ${pickup_time}`;
        const endDateTime = `${rental_end_date} ${return_time}`;
        let col = [
            "cars.*",
            "car_models.car_model_name",
            "car_models.price_per_day",
            knex.knex.raw(`IF(car_models.image_path IS NOT NULL AND car_models.image_path != '', 
                CASE 
                    WHEN car_models.image_path LIKE '%,%' 
                    THEN CONCAT('${baseUrl}', SUBSTRING_INDEX(car_models.image_path, ',', 1))
                    ELSE CONCAT('${baseUrl}', car_models.image_path)
                END, 
                NULL) AS car_model_image_path`),
        ]

        // Get all active cars for the specified model
        const allCars = await knex.knex("cars")
            .select(col)
            .leftJoin("car_models", "cars.car_model_id", "car_models.car_model_id")
            .where({
                'cars.car_model_id': car_model_id,
                'cars.is_active': 1,
                'cars.is_deleted': 0
            });

        console.log(`Found ${allCars.length} total cars for model ID ${car_model_id}`);

        // Find all bookings that overlap with the requested datetime range
        const overlappingBookings = await knex.knex("bookings")
            .select("car_id", "rental_start_date", "rental_end_date", "pickup_time", "return_time")
            .whereIn("car_id", allCars.map(car => car.car_id))
            .where(function () {
                this.whereRaw(`
                    (
                        -- Start datetime is within existing booking
                        (CONCAT(?, ' ', ?) BETWEEN CONCAT(rental_start_date, ' ', pickup_time) AND CONCAT(rental_end_date, ' ', return_time))
                        OR
                        -- End datetime is within existing booking
                        (CONCAT(?, ' ', ?) BETWEEN CONCAT(rental_start_date, ' ', pickup_time) AND CONCAT(rental_end_date, ' ', return_time))
                        OR
                        -- Requested booking completely contains existing booking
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
        console.error('Error in checkCarAvailability:', error);
        result(error.message, null);
    }
};

BookingModel.updateStatus = async (req, result) => {
    try {
        const { booking_id } = req.params;
        const { status } = req.body;

        if (!status) {
            throw new Error('Status is required');
        }

        const updated = await knex.knex(table)
            .where("booking_id", booking_id)
            .update({ status });

        if (updated === 0) {
            throw new Error('Booking not found');
        }

        result(null, { message: 'Booking status updated successfully' });
    } catch (error) {
        result(error.message, null);
    }
};

BookingModel.getBookingStats = async (req, result) => {
    try {
        const { period = 'month' } = req.query;
        
        let dateFilter;
        const now = new Date();
        
        switch (period) {
            case 'week':
                dateFilter = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                break;
            case 'month':
                dateFilter = new Date(now.getFullYear(), now.getMonth(), 1);
                break;
            case 'year':
                dateFilter = new Date(now.getFullYear(), 0, 1);
                break;
            default:
                dateFilter = new Date(now.getFullYear(), now.getMonth(), 1);
        }

        // Total bookings
        const [{ total_bookings }] = await knex.knex(table)
            .where('created_at', '>=', dateFilter)
            .count('* as total_bookings');

        // Total revenue
        const [{ total_revenue }] = await knex.knex(table)
            .where('created_at', '>=', dateFilter)
            .sum('total_price as total_revenue');

        // Status breakdown
        const statusBreakdown = await knex.knex(table)
            .select('status')
            .count('* as count')
            .where('created_at', '>=', dateFilter)
            .groupBy('status');

        // Recent bookings
        const recentBookings = await knex.knex(table)
            .select([
                'booking_id',
                'booking_code',
                'first_name',
                'last_name',
                'total_price',
                'status',
                'created_at'
            ])
            .orderBy('created_at', 'desc')
            .limit(5);

        result(null, {
            total_bookings: parseInt(total_bookings),
            total_revenue: parseFloat(total_revenue || 0),
            status_breakdown: statusBreakdown,
            recent_bookings: recentBookings
        });
    } catch (error) {
        result(error.message, null);
    }
};

module.exports = BookingModel;