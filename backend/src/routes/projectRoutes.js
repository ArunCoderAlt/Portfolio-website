const express = require('express');
const router = express.Router();
const { getProjects, createProject } = require('../controllers/projectController');

router.get('/', getProjects);
router.post('/', createProject); // Admin only eventually

module.exports = router;
