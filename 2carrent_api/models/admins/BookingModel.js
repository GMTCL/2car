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
            "car_models.deposit_fee",
            knex.knex.raw(`IF(car_models.cover_image IS NOT NULL AND car_models.cover_image != '', 
                CONCAT('${baseUrl}', car_models.cover_image), 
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
        
        // Process image paths for each available car
        const processedCars = availableCars.map(car => {
            // cover_image is already processed in the SQL query with baseUrl
            return car;
        });
        
        result(null, {
            available_cars: processedCars,
            total_available: processedCars.length,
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

// Add new methods for booking status management
BookingModel.updateStatus = async (req, result) => {
    try {
        const { booking_id } = req.params;
        const { status } = req.body;

        if (!booking_id) {
            throw new Error('Booking ID is required');
        }

        if (status === undefined || status === null) {
            throw new Error('Status is required');
        }

        // Validate status values (0=pending, 1=confirmed, 2=completed, 3=cancelled)
        const validStatuses = [0, 1, 2, 3];
        if (!validStatuses.includes(status)) {
            throw new Error('Invalid status value');
        }

        const updateData = {
            status: status
        };

        await knex.knex(table)
            .where('booking_id', booking_id)
            .update(updateData);

        const updatedBooking = await knex.knex(table)
            .where('booking_id', booking_id)
            .first();

        result(null, {
            message: 'Booking status updated successfully',
            booking: updatedBooking
        });
    } catch (error) {
        result(error.message, null);
    }
};

BookingModel.approveBooking = async (req, result) => {
    try {
        const { booking_id } = req.params;

        if (!booking_id) {
            throw new Error('Booking ID is required');
        }

        // Check if booking exists and is pending
        const booking = await knex.knex(table)
            .where('booking_id', booking_id)
            .first();

        if (!booking) {
            throw new Error('Booking not found');
        }

        if (booking.status !== 0) {
            throw new Error('Booking is not in pending status');
        }

        const updateData = {
            status: 1 // confirmed
        };

        await knex.knex(table)
            .where('booking_id', booking_id)
            .update(updateData);

        const updatedBooking = await knex.knex(table)
            .where('booking_id', booking_id)
            .first();

        result(null, {
            message: 'Booking approved successfully',
            booking: updatedBooking
        });
    } catch (error) {
        result(error.message, null);
    }
};

BookingModel.rejectBooking = async (req, result) => {
    try {
        const { booking_id } = req.params;

        if (!booking_id) {
            throw new Error('Booking ID is required');
        }

        // Check if booking exists and is pending
        const booking = await knex.knex(table)
            .where('booking_id', booking_id)
            .first();

        if (!booking) {
            throw new Error('Booking not found');
        }

        if (booking.status !== 0) {
            throw new Error('Booking is not in pending status');
        }

        const updateData = {
            status: 3 // cancelled
        };

        await knex.knex(table)
            .where('booking_id', booking_id)
            .update(updateData);

        const updatedBooking = await knex.knex(table)
            .where('booking_id', booking_id)
            .first();

        result(null, {
            message: 'Booking rejected successfully',
            booking: updatedBooking
        });
    } catch (error) {
        result(error.message, null);
    }
};

BookingModel.completeBooking = async (req, result) => {
    try {
        const { booking_id } = req.params;

        if (!booking_id) {
            throw new Error('Booking ID is required');
        }

        // Check if booking exists and is confirmed
        const booking = await knex.knex(table)
            .where('booking_id', booking_id)
            .first();

        if (!booking) {
            throw new Error('Booking not found');
        }

        if (booking.status !== 1) {
            throw new Error('Booking is not in confirmed status');
        }

        const updateData = {
            status: 2 // completed
        };

        await knex.knex(table)
            .where('booking_id', booking_id)
            .update(updateData);

        const updatedBooking = await knex.knex(table)
            .where('booking_id', booking_id)
            .first();

        result(null, {
            message: 'Booking completed successfully',
            booking: updatedBooking
        });
    } catch (error) {
        result(error.message, null);
    }
};

BookingModel.cancelBooking = async (req, result) => {
    try {
        const { booking_id } = req.params;

        if (!booking_id) {
            throw new Error('Booking ID is required');
        }

        // Check if booking exists and is not already cancelled
        const booking = await knex.knex(table)
            .where('booking_id', booking_id)
            .first();

        if (!booking) {
            throw new Error('Booking not found');
        }

        if (booking.status === 3) {
            throw new Error('Booking is already cancelled');
        }

        const updateData = {
            status: 3 // cancelled
        };

        await knex.knex(table)
            .where('booking_id', booking_id)
            .update(updateData);

        const updatedBooking = await knex.knex(table)
            .where('booking_id', booking_id)
            .first();

        result(null, {
            message: 'Booking cancelled successfully',
            booking: updatedBooking
        });
    } catch (error) {
        result(error.message, null);
    }
};

BookingModel.getPendingBookings = async (req, result) => {
    try {
        const { page = 1, limit = 20, search = '' } = req.query;
        const offset = (page - 1) * limit;

        let query = knex.knex(table)
            .select([
                'bookings.*',
                'car_models.car_model_name',
                'cars.license_plate',
                'locations.location_name'
            ])
            .leftJoin('car_models', 'bookings.car_model_id', 'car_models.car_model_id')
            .leftJoin('cars', 'bookings.car_id', 'cars.car_id')
            .leftJoin('locations', 'bookings.location_id', 'locations.location_id')
            .where('bookings.status', 0); // Only pending bookings

        // Add search functionality
        if (search) {
            query = query.where(function() {
                this.where('bookings.booking_code', 'like', `%${search}%`)
                    .orWhere('bookings.first_name', 'like', `%${search}%`)
                    .orWhere('bookings.last_name', 'like', `%${search}%`)
                    .orWhere('bookings.phone_number', 'like', `%${search}%`)
                    .orWhere('car_models.car_model_name', 'like', `%${search}%`)
                    .orWhere('cars.license_plate', 'like', `%${search}%`);
            });
        }

        // Get total count
        const totalQuery = query.clone();
        const totalCount = await totalQuery.count('bookings.booking_id as count').first();

        // Get paginated results
        const bookings = await query
            .orderBy('bookings.created_at', 'desc')
            .limit(limit)
            .offset(offset);

        const total = totalCount ? totalCount.count : 0;
        const totalPages = Math.ceil(total / limit);

        result(null, {
            data: bookings,
            pagination: {
                current: parseInt(page),
                limit: parseInt(limit),
                total: total,
                totalPages: totalPages
            }
        });
    } catch (error) {
        result(error.message, null);
    }
};

BookingModel.getBookingStats = async (req, result) => {
    try {
        const stats = await knex.knex(table)
            .select('status')
            .count('booking_id as count')
            .groupBy('status');

        const totalBookings = await knex.knex(table).count('booking_id as count').first();

        const statsObject = {
            total: totalBookings ? totalBookings.count : 0,
            pending: 0,
            confirmed: 0,
            completed: 0,
            cancelled: 0
        };

        stats.forEach(stat => {
            switch (parseInt(stat.status)) {
                case 0:
                    statsObject.pending = stat.count;
                    break;
                case 1:
                    statsObject.confirmed = stat.count;
                    break;
                case 2:
                    statsObject.completed = stat.count;
                    break;
                case 3:
                    statsObject.cancelled = stat.count;
                    break;
            }
        });

        result(null, statsObject);
    } catch (error) {
        result(error.message, null);
    }
};

module.exports = BookingModel;