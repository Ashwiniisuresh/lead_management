const express = require('express');
const router = express.Router();
const Lead = require('../models/leadModel');

router.get('/get_leads', async (req, res) => {
    try {
        const leads = await Lead.getLeads();
        res.json(leads);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/get_status', async (req, res) => {
    try {
        const status = await Lead.getStatus();
        res.json(status);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/save_lead', async (req, res) => {
    try {
        await Lead.saveLead(req.body);
        res.json({ message: 'Lead saved successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/delete_lead/:id', async (req, res) => {
    try {
        await Lead.deleteLead(req.params.id);
        res.json({ message: 'Lead deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
