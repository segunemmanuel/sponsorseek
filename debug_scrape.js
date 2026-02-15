const { scrapeJobs } = require('./scraperService');

async function debug() {
    console.log('--- Debugging AECOM Scrape ---');
    const result = await scrapeJobs('AECOM');
    console.log('Result:', JSON.stringify(result, null, 2));
}

debug();
