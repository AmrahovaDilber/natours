const express = require('express');
const morgan = require('morgan');
const tourRouter = require('./routes/tourRoutes');
const userRouter = require('./routes/userRoutes');
const app = express();

// 1) MIDDLEWARES
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use(express.json());
app.use(express.static(`${__dirname}/public`));

// 2) ROUTES
app.use('/api/v1/tours', tourRouter);
app.use('/api/v1/users', userRouter);


//----------------------------------HANDLING UNHANDLED ROUTES------------------------------ 
//If no route is found, this middleware will be executed
//It works because middleware are executed in the order they are defined, so if no route is found, the code will reach this middleware and execute it.,but if a route is found in tourRouter or userRouter, then this middleware will not be executed.
app.all('*', (req, res, next) => {
  const err=new Error(`Can't find ${req.originalUrl} on this server!`);
  err.statusCode=404;
  err.status='fail';
  next(err);
});

//-------------------------------GLOBAL ERROR HANDLING MIDDLEWARE------------------------------
//This middleware will be executed whenever an error is passed to the next() function in any of the previous middleware or route handlers.
app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    status: err.status || 'error',
    message: err.message || 'Internal Server Error'
  });
});
module.exports = app;


