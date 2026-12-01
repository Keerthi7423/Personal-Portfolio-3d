const express = require('express');
const router = express.Router();
const {
    getProjects,
    getProjectBySlug,
    createProject,
    updateProject,
    deleteProject
} = require('../controllers/projectController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/')
    .get(getProjects)
    .post(protect, upload.array('images', 5), createProject);

router.route('/:slug')
    .get(getProjectBySlug);

router.route('/:id')
    .put(protect, upload.array('images', 5), updateProject)
    .delete(protect, deleteProject);

module.exports = router;