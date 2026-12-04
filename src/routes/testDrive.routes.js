const router = require('express').Router();
const controller = require('../controllers/testDrive.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

router.post('/', protect, controller.createTestDrive);
router.get('/my', protect, controller.getMyTestDrives);
router.get('/', protect, authorize('admin'), controller.getAllTestDrives);
router.patch('/:id/status', protect, authorize('admin'), controller.updateStatus);

module.exports = router;
