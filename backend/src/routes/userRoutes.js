const express = require('express');
const { getUsers, getUserById } = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticate);
router.get('/', authorize('ADMIN'), getUsers);
router.get('/:id', getUserById);

module.exports = router;
