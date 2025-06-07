const isImageFile = (file) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
    return allowedTypes.includes(file.mimetype);
};

exports.validateCreate = async (req, res, next) => {
    try {
        // Validate required fields
        if (!req.body.category_name) {
            return res.status(400).send({ 
                status: false, 
                msg: 'Category name is required' 
            });
        }

        // Handle file upload validation
        if (req.files && req.files.image) {
            const file = req.files.image;
            
            // Validate file type
            if (!isImageFile(file)) {
                return res.status(400).send({ 
                    status: false, 
                    msg: 'Only image files (JPG, PNG, GIF) are allowed' 
                });
            }
        }

        next();
    } catch (err) {
        console.error('Category validation error:', err);
        res.status(500).send({ 
            status: false, 
            msg: err.toString() 
        });
    }
};

exports.validateUpdate = async (req, res, next) => {
    try {
        // Validate required fields
        if (!req.body.category_name) {
            return res.status(400).send({ 
                status: false, 
                msg: 'Category name is required' 
            });
        }

        // Handle file upload validation
        if (req.files && req.files.image) {
            const file = req.files.image;
            
            // Validate file type
            if (!isImageFile(file)) {
                return res.status(400).send({ 
                    status: false, 
                    msg: 'Only image files (JPG, PNG, GIF) are allowed' 
                });
            }
        }

        next();
    } catch (err) {
        console.error('Category validation error:', err);
        res.status(500).send({ 
            status: false, 
            msg: err.toString() 
        });
    }
}; 