// api/index.js
// Vercel Serverless entrypoint for the Express app.
// It imports the Express app from src/index.js and exports a serverless handler.

const app = require('../src/index');

// The Express app is a (req, res) handler already.
module.exports = (req, res) => app(req, res);
