const fs = require('fs');
const { parse } = require('csv-parse/sync');
const Fuse = require('fuse.js');
const path = require('path');

const CSV_FILE = path.join(__dirname, '2026-01-09_-_Worker_and_Temporary_Worker.csv');

let fuse = null;

function loadSponsors() {
    if (fuse) return fuse;

    console.log('Loading sponsorship data...');
    const content = fs.readFileSync(CSV_FILE, 'utf-8');
    const records = parse(content, {
        columns: true,
        skip_empty_lines: true,
        trim: true
    });

    // Map to a cleaner format
    const cleanedRecords = records.map(r => ({
        name: r['Organisation Name'],
        city: r['Town/City'],
        county: r['County'],
        type: r['Type & Rating'],
        route: r['Route']
    }));

    fuse = new Fuse(cleanedRecords, {
        keys: ['name'],
        threshold: 0.3, // Lower is more strict
        includeScore: true
    });

    console.log(`Loaded ${cleanedRecords.length} sponsors.`);
    return fuse;
}

function searchSponsor(term) {
    const fuseInstance = loadSponsors();
    const results = fuseInstance.search(term);
    return results.slice(0, 5).map(r => ({
        ...r.item,
        score: r.score
    }));
}

module.exports = {
    searchSponsor
};
