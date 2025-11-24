const trips = require('../models/trips.json');

const baseNav = [
    { href: '/', text: 'Home' },
    { href: '/travel', text: 'Travel' },
    { href: '/rooms', text: 'Rooms' },
    { href: '/meals', text: 'Meals' },
    { href: '/news', text: 'News' },
    { href: '/about', text: 'About' },
    { href: '/contact', text: 'Contact' },
];

const page = (view, title) => (req, res) =>
    res.render(view, {
        title,
        nav: baseNav,
        year: new Date().getFullYear(),
    });

const home = page('index', 'Travlr Getaways');

const travel = (req, res) => {
    res.render('travel', {
        title: 'Travel – Travlr Getaways',
        nav: baseNav,
        year: new Date().getFullYear(),
        trips
    });
};

const rooms = page('rooms', 'Rooms – Travlr Getaways');
const meals = page('meals', 'Meals – Travlr Getaways');
const news = page('news', 'News – Travlr Getaways');
const about = page('about', 'About – Travlr Getaways');
const contact = page('contact', 'Contact – Travlr Getaways');

module.exports = { home, travel, rooms, meals, news, about, contact };
