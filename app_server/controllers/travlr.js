const request = require('request');
const apiOptions = {
    server: 'http://localhost:3000'
};

/* GET travel view */
const renderTravelPage = (req, res, responseBody) => {
    res.render('travel', {
        title: 'Travlr Getaways - Travel',
        trips: responseBody
    });
};

/* GET travel list */
const travel = (req, res) => {
    const path = '/api/trips';
    const requestOptions = {
        url: `${apiOptions.server}${path}`,
        method: 'GET',
        json: {},
    };

    console.log(">> Express Controller: Requesting data from API...");

    request(requestOptions, (err, { statusCode }, body) => {
        if (err) {
            console.error(err);
        }
        renderTravelPage(req, res, body);
    });
};

/* GET other pages */
const home = (req, res) => res.render('index', { title: 'Home' });
const rooms = (req, res) => res.render('rooms', { title: 'Rooms' });
const meals = (req, res) => res.render('meals', { title: 'Meals' });
const news = (req, res) => res.render('news', { title: 'News' });
const about = (req, res) => res.render('about', { title: 'About' });
const contact = (req, res) => res.render('contact', { title: 'Contact' });

module.exports = {
    travel,
    home,
    rooms,
    meals,
    news,
    about,
    contact
};