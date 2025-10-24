const FeeStructure = require('../models/FeeStructure');

// @desc    Get all fee structures
// @route   GET /api/fee-structures
// @access  Private
exports.getFeeStructures = async (req, res) => {
  try {
    const { course, semester, academicYear } = req.query;

    let query = { isActive: true };

    if (course) query.course = course;
    if (semester) query.semester = parseInt(semester);
    if (academicYear) query.academicYear = academicYear;

    const feeStructures = await FeeStructure.find(query).sort({ course: 1, semester: 1 });

    res.status(200).json({
      success: true,
      count: feeStructures.length,
      data: feeStructures
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create fee structure
// @route   POST /api/fee-structures
// @access  Private (Admin only)
exports.createFeeStructure = async (req, res) => {
  try {
    // Deactivate existing fee structure for same course and semester
    await FeeStructure.updateMany(
      { 
        course: req.body.course, 
        semester: req.body.semester,
        academicYear: req.body.academicYear,
        isActive: true 
      },
      { isActive: false }
    );

    const feeStructure = await FeeStructure.create(req.body);

    res.status(201).json({
      success: true,
      data: feeStructure
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update fee structure
// @route   PUT /api/fee-structures/:id
// @access  Private (Admin only)
exports.updateFeeStructure = async (req, res) => {
  try {
    let feeStructure = await FeeStructure.findById(req.params.id);

    if (!feeStructure) {
      return res.status(404).json({
        success: false,
        message: 'Fee structure not found'
      });
    }

    feeStructure = await FeeStructure.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: feeStructure
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete fee structure
// @route   DELETE /api/fee-structures/:id
// @access  Private (Admin only)
exports.deleteFeeStructure = async (req, res) => {
  try {
    const feeStructure = await FeeStructure.findById(req.params.id);

    if (!feeStructure) {
      return res.status(404).json({
        success: false,
        message: 'Fee structure not found'
      });
    }

    await FeeStructure.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Fee structure deleted successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};