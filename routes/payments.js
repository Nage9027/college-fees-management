const express = require('express');
const {
  getPayments,
  createPayment,
  getPaymentStats
} = require('../controllers/paymentController');

const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getPayments)
  .post(createPayment);

router.route('/stats')
  .get(getPaymentStats);

module.exports = router;