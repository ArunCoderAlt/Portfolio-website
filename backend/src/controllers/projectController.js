const Project = require('../models/Project');

const getProjects = async (req, res, next) => {
    try {
        const projects = await Project.find({});

        // If no projects in DB, return sample for now (optional)
        if (projects.length === 0) {
            // We can return a default list or empty
            return res.json([]);
        }

        res.json(projects);
    } catch (error) {
        next(error);
    }
};

const createProject = async (req, res, next) => {
    try {
        const project = await Project.create(req.body);
        res.status(201).json(project);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProjects,
    createProject
};
