const express = require('express');
const { searchSponsor } = require('./sponsorService');
const { getCareerLinks } = require('./aiService');
const app = express();
const port = 3001;

require('dotenv').config();

app.use(express.json());

// CORS - allow all for local dev
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

app.get('/api/search', (req, res) => {
    const { q } = req.query;
    if (!q) return res.status(400).json({ error: 'Search term required' });

    try {
        const results = searchSponsor(q);
        res.json({ results });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to search sponsors' });
    }
});

app.get('/api/jobs', async (req, res) => {
    const { company } = req.query;
    if (!company) return res.status(400).json({ error: 'Company name required' });

    try {
        const { links } = await getCareerLinks(company);
        res.json({ links });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to discover career links' });
    }
});

app.listen(port, () => {
    console.log(`Backend listening at http://localhost:${port}`);
});
