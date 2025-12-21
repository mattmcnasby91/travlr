require('./app_server/models/db');

const path = require('path');
const express = require('express');
const cors = require('cors');
const exphbs = require('express-handlebars');

const routes = require('./app_server/routes');
const apiRoutes = require('./app_api/routes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// View engine: Handlebars (.hbs)
app.engine('hbs', exphbs.engine({
    extname: '.hbs',
    defaultLayout: 'layout',
    layoutsDir: path.join(__dirname, 'app_server', 'views', 'layouts'),
    partialsDir: path.join(__dirname, 'app_server', 'views', 'partials'),
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

// Shared locals
app.use((req, res, next) => {
    res.locals.nav = [
        { href: '/', text: 'Home' },
        { href: '/travel', text: 'Travel' }
    ];
    res.locals.year = new Date().getFullYear();
    next();
});

app.use('/', routes);
app.use('/api', apiRoutes);

app.use(express.static(path.join(__dirname, 'public')));

// CORS (Angular admin)
app.use(cors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Travlr running on http://localhost:${PORT}`);
});
