const express = require("express");
const {
  register,
  login,
  getAllUsers,
  deleteUser,
} = require("../controllers/authController");
const router = express.Router();

/**
 * @description routes for register
 * @route POST /api/auth/register
 * @method POST
 * @access Public
 * @body {username, email, password}
 * @returns {MessageChannel, user} on success
 * @returns {Error} on failure
 */
router.post("/register", register);

/**
 * @description routes for login
 * @route POST /api/auth/v1/login
 * @method POST
 * @access Public
 * @body { email, password }
 * @returns { message, token, user } on success
 * @returns { error } on failure
 */
router.post("/login", login);

/**
 * @description routes for getAllUsers
 * @route GET /api/auth/v1/getAllUsers
 * @method POST
 * @access Public
 * @returns { user } on success
 * @returns { error } on failure
 */
router.get("/getAllUsers", getAllUsers);

/**
 * @description routes for deleteUser
 * @route POST /api/auth/v1/deleteUser/:userId
 * @method POST
 * @access Public
 * @param {id} user id to delete
 * @returns { message } on success
 * @returns { error } on failure
 */
router.delete("/deleteUser/:userId", deleteUser);

module.exports = router;
