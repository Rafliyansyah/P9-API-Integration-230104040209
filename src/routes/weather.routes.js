// src/routes/weather.routes.js
const express = require('express');
const controller = require('../controllers/weather.controller');

const router = express.Router();

router.get('/', controller.getByCity);   // contoh: /api/weather?city=Palangkaraya

module.exports = router;
