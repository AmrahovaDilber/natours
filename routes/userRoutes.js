const { getAllUsers, getUser, createUser, updateUser, deleteUser } = require("../controllers/userController");
const express = require('express');
const router = express.Router();

router.route('/api/v1/users').get(getAllUsers).post(createUser);
router.route('/api/v1/users/:id').get(getUser).patch(updateUser).delete(deleteUser);

