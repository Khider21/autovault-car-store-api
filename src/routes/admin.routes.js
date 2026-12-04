const router = require('express').Router();
const controller = require('../controllers/admin.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

router.use(protect, authorize('admin'));
router.get('/stats', controller.getStats);
router.get('/users', controller.getUsers);

module.exports = router;
