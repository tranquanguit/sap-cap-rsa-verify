const cds = require('@sap/cds');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

module.exports = cds.service.impl(async function () {
    this.on('logData', async () => {
        try {
            const logPath = path.join(__dirname, 'tmp/api_calls.csv');

            if (!fs.existsSync(logPath)) {
                return { status: "OK", logs: [] };
            }

            return await new Promise((resolve) => {
                const results = [];
                fs.createReadStream(logPath)
                    .pipe(csv({ headers: ['timestamp', 'action', 'result'] }))
                    .on('data', (row) => results.push(row))
                    .on('end', () => {
                        resolve({ status: "OK", logs: results });
                    })
                    .on('error', (err) => {
                        console.error("CSV read error:", err);
                        resolve({
                            status: "error",
                            message: "Failed to read log file",
                            details: err.message
                        });
                    });
            });

        } catch (err) {
            console.error("logData unexpected error:", err);
            return {
                status: "error",
                message: "Unexpected server error",
                details: err.message
            };
        }
    });
});
