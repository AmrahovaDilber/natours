const express = require('express');
const {
  getAllTours,
  getTour,
  createTour,
  updateTour,
  deleteTour,
  checkId,
} = require('../controllers/tourController');

const router = express.Router();

router.param('id', checkId);
//create a checkbody middleware
const checkBody = (req, res, next) => {
  if (req.body.name && req.body.price) {
    next();
  }
  return res.status(400).json({
    status: 'fail',
    message: 'Missing name or price',
  });
};
router.route('/api/v1/tours').get(getAllTours).post(checkBody, createTour);
router
  .route('/api/v1/tours/:id')
  .get(getTour)
  .patch(updateTour)
  .delete(deleteTour);
module.exports = router;
