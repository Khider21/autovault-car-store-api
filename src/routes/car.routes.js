const router = require('express').Router();
const controller = require('../controllers/car.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

router.get('/featured', controller.getFeaturedCars);
router.route('/').get(controller.getCars).post(protect, authorize('admin'), controller.createCar);
router.patch('/:id/availability', protect, authorize('admin'), controller.updateAvailability);
router.route('/:id').get(controller.getCar).put(protect, authorize('admin'), controller.updateCar).delete(protect, authorize('admin'), controller.deleteCar);

module.exports = router;
