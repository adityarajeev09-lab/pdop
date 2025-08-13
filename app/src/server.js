const express = require('express');
const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.status(200).json({ ok: true, ts: Date.now() }));
app.post('/echo', (req, res) => res.status(200).json({ youSent: req.body || {} }));

const port = process.env.PORT || 3000;
if (require.main === module) app.listen(port, () => console.log(`API on :${port}`));
module.exports = app;