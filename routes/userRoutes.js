const express = require('express');
const {
  getAllUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  updateMe,
  deleteMe,
} = require('../controllers/userController');
const authController = require('../controllers/authController');
const { signup, login, forgotPassword, resetPassword } = authController;

const router = express.Router();

router.post('/signup', signup)
router.post('/login', login);

router.post('/forgotPassword', forgotPassword)
router.post('/resetPassword/:token', resetPassword);
router.patch('/updateMyPassword', authController.protect, authController.updatePassword);
router.patch('/updateMe', authController.protect, updateMe);
router.delete('/deleteMe', authController.protect, deleteMe);

router
  .route('/')
  .get(authController.protect, authController.restrictTo('admin'), getAllUsers)
  .post(authController.protect, authController.restrictTo('admin'), createUser);
router
  .route('/:id')
  .get(authController.protect, authController.restrictTo('admin'), getUser)
  .patch(authController.protect, authController.restrictTo('admin'), updateUser)
  .delete(authController.protect, authController.restrictTo('admin'), deleteUser);
module.exports = router;