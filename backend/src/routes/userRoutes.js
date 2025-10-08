const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateToken } = require('../middleware/auth');
const { 
  validateRequest, 
  userRegistrationSchema, 
  userLoginSchema 
} = require('../middleware/validation');

router.post('/register', validateRequest(userRegistrationSchema), userController.register);
router.post('/login', validateRequest(userLoginSchema), userController.login);
router.get('/profile', authenticateToken, userController.getProfile);

module.exports = router;
