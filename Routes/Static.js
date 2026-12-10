const express = require('express');
const path = require('path');

const router = express.Router();
const publicDir = path.join(__dirname, '..', 'public');

router.use(express.static(publicDir));

router.get('/', (_, response) => {
  response.sendFile('index.html', { root: publicDir });
});

router.get('/event/:eventId', (_, response) => {
  response.sendFile('event.html', { root: publicDir });
});

router.get('/admin', (_, response) => {
  response.sendFile('admin.html', { root: publicDir });
});

module.exports = router;