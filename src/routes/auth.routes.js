const router = require('express').Router();
const controller = require('../controllers/auth.controller');
const { protect } = require('../middlewares/auth.middleware');

router.post('/signup', controller.signup);
router.post('/login', controller.login);
router.post('/logout', protect, controller.logout);
router.route('/profile').get(protect, controller.getProfile).put(protect, controller.updateProfile);

module.exports = router;
