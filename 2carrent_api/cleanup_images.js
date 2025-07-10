const knex = require("./config/knex.config");
const baseUrl = process.env.BASE_IMG || 'http://localhost:7200';

async function cleanupImageUrls() {
    try {
        console.log('Starting image URL cleanup...');
        
        // Get all car models
        const carModels = await knex.knex('car_models')
            .where('is_deleted', 0)
            .select('car_model_id', 'cover_image', 'image_path');
        
        console.log(`Found ${carModels.length} car models to process`);
        
        for (const carModel of carModels) {
            let needsUpdate = false;
            let updateData = {};
            
            // Clean up cover_image
            if (carModel.cover_image) {
                let cleanCoverImage = carModel.cover_image;
                
                // Remove multiple base URLs if they exist
                while (cleanCoverImage.includes(baseUrl)) {
                    cleanCoverImage = cleanCoverImage.replace(baseUrl, '');
                }
                
                // Remove any remaining malformed URLs
                if (cleanCoverImage.includes('publichttp://localhost:7200')) {
                    cleanCoverImage = cleanCoverImage.replace(/publichttp:\/\/localhost:7200/g, '');
                }
                
                if (cleanCoverImage !== carModel.cover_image) {
                    updateData.cover_image = cleanCoverImage;
                    needsUpdate = true;
                    console.log(`Fixed cover_image for car_model_id ${carModel.car_model_id}: ${carModel.cover_image} -> ${cleanCoverImage}`);
                }
            }
            
            // Clean up image_path
            if (carModel.image_path) {
                try {
                    let imagePaths = JSON.parse(carModel.image_path);
                    let cleanImagePaths = [];
                    
                    if (Array.isArray(imagePaths)) {
                        for (const path of imagePaths) {
                            let cleanPath = path;
                            
                            // Remove multiple base URLs if they exist
                            while (cleanPath.includes(baseUrl)) {
                                cleanPath = cleanPath.replace(baseUrl, '');
                            }
                            
                            // Remove any remaining malformed URLs
                            if (cleanPath.includes('publichttp://localhost:7200')) {
                                cleanPath = cleanPath.replace(/publichttp:\/\/localhost:7200/g, '');
                            }
                            
                            cleanImagePaths.push(cleanPath);
                        }
                    } else {
                        // Handle single image path
                        let cleanPath = imagePaths;
                        while (cleanPath.includes(baseUrl)) {
                            cleanPath = cleanPath.replace(baseUrl, '');
                        }
                        if (cleanPath.includes('publichttp://localhost:7200')) {
                            cleanPath = cleanPath.replace(/publichttp:\/\/localhost:7200/g, '');
                        }
                        cleanImagePaths = [cleanPath];
                    }
                    
                    const cleanImagePathJson = JSON.stringify(cleanImagePaths);
                    if (cleanImagePathJson !== carModel.image_path) {
                        updateData.image_path = cleanImagePathJson;
                        needsUpdate = true;
                        console.log(`Fixed image_path for car_model_id ${carModel.car_model_id}: ${carModel.image_path} -> ${cleanImagePathJson}`);
                    }
                } catch (e) {
                    console.log(`Error parsing image_path for car_model_id ${carModel.car_model_id}:`, e.message);
                }
            }
            
            // Update the record if needed
            if (needsUpdate) {
                await knex.knex('car_models')
                    .where('car_model_id', carModel.car_model_id)
                    .update(updateData);
                console.log(`Updated car_model_id ${carModel.car_model_id}`);
            }
        }
        
        console.log('Image URL cleanup completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error during cleanup:', error);
        process.exit(1);
    }
}

cleanupImageUrls(); 