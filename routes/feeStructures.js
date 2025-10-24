const express = require('express');
const {
  getFeeStructures,
  createFeeStructure,
  updateFeeStructure,
  deleteFeeStructure
} = require('../controllers/feeStructureController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getFeeStructures)
  .post(authorize('admin'), createFeeStructure);

router.route('/:id')
  .put(authorize('admin'), updateFeeStructure)
  .delete(authorize('admin'), deleteFeeStructure);

module.exports = router;