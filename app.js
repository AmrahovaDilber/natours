const express = require('express');
const fs = require('fs');
const app = express();
const morgan = require('morgan');

if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

const tourRouter = require('./routes/tourRoutes');
const userRouter = require('./routes/userRoutes');


app.use(express.json());

app.use(express.static(`${__dirname}/public`))

app.use(tourRouter);
app.use(userRouter);
dotenv

app.use((req, res, next) => {
    console.log('Hello from the middleware');
    next();
});

app.use((req, res, next) => {
    req.requestTime = new Date().toISOString()
    next();
});
module.exports = app;

