const express = require('express');
const {
  getAllUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  updateMe,
} = require('../controllers/userController');
const authController = require('../controllers/authController');
const { signup, login, forgotPassword, resetPassword } = authController;

const router = express.Router();

router.post('/signup',signup)
router.post('/login', login);

router.post('/forgotPassword',forgotPassword)
router.post('/resetPassword/:token',resetPassword );
router.patch('/updateMyPassword',authController.protect, authController.updatePassword);
router.patch('/updateMe', authController.protect, updateMe);
router.route('/').get(getAllUsers).post(createUser);
router
  .route('/:id')
  .get(getUser)
  .patch(updateUser)
  .delete(deleteUser);
module.exports = router;