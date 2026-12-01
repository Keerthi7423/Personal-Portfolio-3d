const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/')
    .get(getProfile)               // Public
    .put(
        protect,
        upload.fields([
            { name: 'photo', maxCount: 1 },
            { name: 'resume', maxCount: 1 }
        ]),
        updateProfile
    );  // Protected!

module.exports = router;