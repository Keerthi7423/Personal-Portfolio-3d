const cloudinary = require('../config/cloudinary');

// Upload a Multer memory buffer to Cloudinary
const uploadToCloudinary = (fileBuffer, folder = 'portfolio', resourceType = 'auto') => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: resourceType
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }
                resolve({
                    url: result.secure_url,
                    publicId: result.public_id
                });
            }
        );

        stream.end(fileBuffer);
    });
};

// Delete an asset from Cloudinary by publicId
const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
    if (!publicId) return null;
    return await cloudinary.uploader.destroy(publicId, {
        resource_type: resourceType
    });
};

module.exports = {
    uploadToCloudinary,
    deleteFromCloudinary
};