const db = require('../config/db');

const Lead = {
    getLeads: async () => {
        const [rows] = await db.query('CALL get_leads()');
        return rows[0];
    },

    getStatus: async () => {
        const [rows] = await db.query('CALL get_status()');
        return rows[0];
    },

    saveLead: async (leadData) => {
        const { id, name, email, phone, status_id } = leadData;
        await db.query('CALL save_lead(?, ?, ?, ?, ?)', [id || 0, name, email, phone, status_id]);
    },

    deleteLead: async (id) => {
        await db.query('CALL delete_lead(?)', [id]);
    }
};

module.exports = Lead;
