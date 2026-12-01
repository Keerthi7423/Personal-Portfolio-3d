const Profile = require('../models/Profile');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');
const { uploadToCloudinary, deleteFromCloudinary } = require('../utils/cloudinaryHelper');

// @desc    Get portfolio profile (About / Hero data)
// @route   GET /api/profile
// @access  Public
const getProfile = asyncHandler(async (req, res, next) => {
    let profile = await Profile.findOne();

    if (!profile) {
        // Return a default profile if none has been saved yet
        profile = await Profile.create({
            name: 'Keerthi Kumar V',
            title: 'Full-Stack MERN Developer',
            tagline: "I don't follow trends. I rule the stack.",
            bio: 'Full-stack developer specializing in modern web applications, high-performance APIs, and interactive 3D experiences.',
            email: 'contact@keerthi.dev',
            stats: [
                { label: 'Projects Completed', value: '10+' },
                { label: 'Core Technologies', value: '15+' }
            ]
        });
    }

    res.status(200).json({
        success: true,
        data: profile
    });
});

// @desc    Update or initialize profile (supports photo & resume PDF upload)
// @route   PUT /api/profile
// @access  Admin (Private)
const updateProfile = asyncHandler(async (req, res, next) => {
    const existingProfile = await Profile.findOne();
    const updateData = { ...req.body };

    // Parse JSON strings if sent via multipart/form-data
    if (typeof updateData.socials === 'string') {
        updateData.socials = JSON.parse(updateData.socials);
    }
    if (typeof updateData.stats === 'string') {
        updateData.stats = JSON.parse(updateData.stats);
    }

    // Handle Profile Photo Upload
    if (req.files && req.files.photo && req.files.photo[0]) {
        if (existingProfile?.photoPublicId) {
            await deleteFromCloudinary(existingProfile.photoPublicId, 'image');
        }
        const photoResult = await uploadToCloudinary(
            req.files.photo[0].buffer,
            'portfolio/profile',
            'image'
        );
        updateData.photoUrl = photoResult.url;
        updateData.photoPublicId = photoResult.publicId;
    }

    // Handle Resume PDF Upload
    if (req.files && req.files.resume && req.files.resume[0]) {
        if (existingProfile?.resumePublicId) {
            await deleteFromCloudinary(existingProfile.resumePublicId, 'raw');
        }
        const resumeResult = await uploadToCloudinary(
            req.files.resume[0].buffer,
            'portfolio/resume',
            'raw'
        );
        updateData.resumeUrl = resumeResult.url;
        updateData.resumePublicId = resumeResult.publicId;
    }

    const profile = await Profile.findOneAndUpdate(
        {},
        updateData,
        {
            new: true,
            upsert: true,
            runValidators: true,
            setDefaultsOnInsert: true
        }
    );

    res.status(200).json({
        success: true,
        data: profile
    });
});

module.exports = {
    getProfile,
    updateProfile
};