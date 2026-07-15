const fs = require('fs');
const path = require('path');
const pool = require('./db');

const initTestDb = async () => {
    const setupSql = fs.readFileSync(
        path.join(__dirname, '../../sql/setup.sql'),
        'utf8'
    );

    const seedSql = fs.readFileSync(
        path.join(__dirname, '../../sql/seed.sql'),
        'utf8'
    );

    await pool.query(setupSql);
    await pool.query(seedSql);
};

module.exports = initTestDb;

