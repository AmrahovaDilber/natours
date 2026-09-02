const express = require('express');
const {
  getAllTours,
  getTour,
  createTour,
  updateTour,
  deleteTour,
  getTourStats,
  getMonthlyPlan,
} = require('../controllers/tourController');
const{protect, restrictTo} = require('../controllers/authController');
const router = express.Router();


router.route('/').get(protect, getAllTours).post(protect, restrictTo('admin','lead-guide'), createTour);
router.route('/tour-stats').get(protect, restrictTo('admin','lead-guide'), getTourStats);
router.route('/monthly-plan/:year').get(protect, restrictTo('admin','lead-guide'), getMonthlyPlan);
router
  .route('/:id')
  .get(protect, getTour)
  .patch(protect, restrictTo('admin','lead-guide'), updateTour)
  .delete(protect, restrictTo('admin','lead-guide'), deleteTour);
module.exports = router;

