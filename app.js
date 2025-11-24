const path = require('path');
const express = require('express');
const exphbs = require('express-handlebars');

const routes = require('./app_server/routes');

const app = express();

// View engine: Handlebars (.hbs)
app.engine('hbs', exphbs.engine({
  extname: '.hbs',
  defaultLayout: 'layout',
  layoutsDir: path.join(__dirname, 'app_server', 'views', 'layouts'),
  partialsDir: path.join(__dirname, 'app_server', 'views', 'partials'),
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', routes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Travlr running on http://localhost:${PORT}`);
});
