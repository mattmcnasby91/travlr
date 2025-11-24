const express = require('express');
const router = express.Router();

const travlr = require('../controllers/travlr');

router.get('/', travlr.home);
router.get('/travel', travlr.travel);
router.get('/rooms', travlr.rooms);
router.get('/meals', travlr.meals);
router.get('/news', travlr.news);
router.get('/about', travlr.about);
router.get('/contact', travlr.contact);

module.exports = router;
