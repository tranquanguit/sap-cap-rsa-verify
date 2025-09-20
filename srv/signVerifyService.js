const cds = require('@sap/cds');
const { signData, verifyData } = require('./utils/cryptoHelper');
const { logAction } = require('./utils/logger');

module.exports = cds.service.impl(async function () {

    this.on('signData', async (req) => {
        try {
            const client = req._.req?.headers['x-forwarded-for'] || req._.req?.connection?.remoteAddress || 'unknown';
            const data = req.data.data;

            const signature = signData(data);

            logAction('signData', client, { inputLength: data.length });
            return signature;
        } catch (err) {
            req.error(500, err.message);
        }
    });

    this.on('verifyData', async (req) => {
        try {
            const client = req._.req?.headers['x-forwarded-for'] || req._.req?.connection?.remoteAddress || 'unknown';
            const { data, signature } = req.data;

            const isValid = verifyData(data, signature);

            logAction('verifyData', client, { inputLength: data.length, result: isValid });
            return isValid;
        } catch (err) {
            req.error(500, err.message);
        }
    });
});
