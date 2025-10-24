const Payment = require('../models/Payment');
const Student = require('../models/Student');

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private
exports.getPayments = async (req, res) => {
  try {
    const { page = 1, limit = 10, startDate, endDate, paymentMethod } = req.query;

    let query = {};

    // Date range filter
    if (startDate || endDate) {
      query.paymentDate = {};
      if (startDate) query.paymentDate.$gte = new Date(startDate);
      if (endDate) query.paymentDate.$lte = new Date(endDate);
    }

    // Payment method filter
    if (paymentMethod) {
      query.paymentMethod = paymentMethod;
    }

    const payments = await Payment.find(query)
      .populate('student', 'name rollNumber course branch')
      .populate('recordedBy', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ paymentDate: -1 });

    const total = await Payment.countDocuments(query);
    const totalAmount = await Payment.aggregate([
      { $match: query },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.status(200).json({
      success: true,
      count: payments.length,
      total,
      totalAmount: totalAmount[0]?.total || 0,
      pagination: {
        page: Number(page),
        pages: Math.ceil(total / limit)
      },
      data: payments
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create payment
// @route   POST /api/payments
// @access  Private
exports.createPayment = async (req, res) => {
  try {
    const { studentId, amount, paymentMethod, chequeNumber, bankName, notes } = req.body;

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    // Update student's paid fees
    student.paidFees += amount;
    student.lastPaymentDate = new Date();
    await student.save();

    // Create payment record
    const payment = await Payment.create({
      student: studentId,
      rollNumber: student.rollNumber,
      studentName: student.name,
      amount,
      paymentMethod,
      chequeNumber: paymentMethod === 'cheque' ? chequeNumber : undefined,
      bankName: paymentMethod === 'cheque' ? bankName : undefined,
      recordedBy: req.user.id,
      recordedByName: req.user.name,
      academicYear: '2023-2024',
      semester: student.semester,
      notes
    });

    const populatedPayment = await Payment.findById(payment._id)
      .populate('student', 'name rollNumber course branch')
      .populate('recordedBy', 'name');

    res.status(201).json({
      success: true,
      data: populatedPayment,
      message: 'Payment recorded successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get payment statistics
// @route   GET /api/payments/stats
// @access  Private
exports.getPaymentStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let matchStage = {};
    if (startDate || endDate) {
      matchStage.paymentDate = {};
      if (startDate) matchStage.paymentDate.$gte = new Date(startDate);
      if (endDate) matchStage.paymentDate.$lte = new Date(endDate);
    }

    // Today's date for daily stats
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const stats = await Payment.aggregate([
      { $match: matchStage },
      {
        $facet: {
          totalCollection: [
            { $group: { _id: null, total: { $sum: '$amount' } } }
          ],
          dailyCollection: [
            { $match: { paymentDate: { $gte: todayStart, $lte: todayEnd } } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
          ],
          paymentMethodBreakdown: [
            { $group: { _id: '$paymentMethod', total: { $sum: '$amount' }, count: { $sum: 1 } } }
          ],
          monthlyTrend: [
            {
              $group: {
                _id: {
                  year: { $year: '$paymentDate' },
                  month: { $month: '$paymentDate' }
                },
                total: { $sum: '$amount' },
                count: { $sum: 1 }
              }
            },
            { $sort: { '_id.year': 1, '_id.month': 1 } },
            { $limit: 12 }
          ]
        }
      }
    ]);

    const studentStats = await Student.aggregate([
      {
        $group: {
          _id: '$paymentStatus',
          count: { $sum: 1 },
          totalFees: { $sum: '$totalFees' },
          paidFees: { $sum: '$paidFees' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalCollection: stats[0].totalCollection[0]?.total || 0,
        dailyCollection: stats[0].dailyCollection[0]?.total || 0,
        paymentMethodBreakdown: stats[0].paymentMethodBreakdown,
        monthlyTrend: stats[0].monthlyTrend,
        studentStats
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
