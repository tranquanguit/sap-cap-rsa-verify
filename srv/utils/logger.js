const fs = require('fs');
const path = require('path');
const logFile = path.join(__dirname, '../tmp/api_calls.csv');

if (!fs.existsSync(logFile)) {
    fs.writeFileSync(logFile, 'timestamp,action,client,details\n');
}

function logAction(action, client, details) {
    const timestamp = new Date().toISOString();
    const line = `"${timestamp}","${action}","${client}","${JSON.stringify(details)}"\n`;
    fs.appendFileSync(logFile, line);
}

module.exports = { logAction };
