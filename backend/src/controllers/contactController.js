const Contact = require('../models/Contact');

const submitContact = async (req, res, next) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            res.status(400);
            throw new Error('Please fill in all fields');
        }

        const contact = await Contact.create({
            name,
            email,
            message
        });

        res.status(201).json(contact);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    submitContact
};
