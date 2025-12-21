require('./app_server/models/db');

const path = require('path');
const express = require('express');
const cors = require('cors');
const exphbs = require('express-handlebars');

const routes = require('./app_server/routes');
const apiRoutes = require('./app_api/routes');

const app = express();

// View engine setup: Handlebars (.hbs)
app.engine('hbs', exphbs.engine({
    extname: '.hbs',
    defaultLayout: 'layout',
    layoutsDir: path.join(__dirname, 'app_server', 'views', 'layouts'),
    partialsDir: path.join(__dirname, 'app_server', 'views', 'partials'),
    helpers: {
        eq: (v1, v2) => v1 === v2
    }
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

// Common Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// CORS Configuration
app.use(cors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Shared locals - used by header.hbs and footer.hbs
app.use((req, res, next) => {
    res.locals.nav = [
        { href: '/', text: 'Home' },
        { href: '/travel', text: 'Travel' },
        { href: '/rooms', text: 'Rooms' },
        { href: '/meals', text: 'Meals' },
        { href: '/news', text: 'News' },
        { href: '/about', text: 'About' },
        { href: '/contact', text: 'Contact' }
    ];
    res.locals.year = new Date().getFullYear();
    next();
});

app.use('/', routes);
app.use('/api', apiRoutes);

app.use(express.static(path.join(__dirname, 'public')));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Travlr running on http://localhost:${PORT}`);
});