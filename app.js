const express = require('express');
const fs = require('fs');
const app = express();
const morgan = require('morgan');


const tourRouter = require('./routes/tourRoutes');
const userRouter = require('./routes/userRoutes');
app.use(express.json());
app.use(morgan('dev'));
app.use(express.static(`${__dirname}/public`))

app.use(tourRouter);
app.use(userRouter);


app.use((req, res, next) => {
    console.log('Hello from the middleware');
    next();
});

app.use((req, res, next) => {
    req.requestTime = new Date().toISOString()
    next();
});

app.listen(3000, () => {
    console.log('App running on port 3000...')
})
