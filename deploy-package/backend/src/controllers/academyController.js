const Academy = require('../models/Academy');

exports.createAcademy = async (req, res) => {
    try {
        const { name, subdomain } = req.body;
        // Basic validation
        if (!name || !subdomain) {
            return res.status(400).json({ message: 'Name and subdomain are required' });
        }

        // Check if subdomain exists (omitted for brevity, should be added)

        const newAcademy = await Academy.create({
            name,
            subdomain,
            owner_id: req.user ? req.user.id : null // If created by super admin
        });

        res.status(201).json(newAcademy);
    } catch (error) {
        console.error(error);
        if (error.code === 'ORA-00001') { // Unique constraint violation
            return res.status(409).json({ message: 'Subdomain already exists' });
        }
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getAllAcademies = async (req, res) => {
    try {
        const academies = await Academy.findAll();
        res.json(academies);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getAcademyById = async (req, res) => {
    try {
        const academy = await Academy.findById(req.params.id);
        if (!academy) {
            return res.status(404).json({ message: 'Academy not found' });
        }
        res.json(academy);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateAcademy = async (req, res) => {
    try {
        const updatedAcademy = await Academy.update(req.params.id, req.body);
        res.json(updatedAcademy);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
