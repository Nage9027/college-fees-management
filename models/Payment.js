const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: [true, 'Please add student reference']
  },
  rollNumber: {
    type: String,
    required: [true, 'Please add roll number']
  },
  studentName: {
    type: String,
    required: [true, 'Please add student name']
  },
  amount: {
    type: Number,
    required: [true, 'Please add payment amount'],
    min: [1, 'Payment amount must be greater than 0']
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'cheque', 'online'],
    required: [true, 'Please select payment method']
  },
  transactionId: {
    type: String,
    unique: true,
    sparse: true
  },
  chequeNumber: {
    type: String,
    sparse: true
  },
  bankName: {
    type: String,
    sparse: true
  },
  paymentDate: {
    type: Date,
    default: Date.now
  },
  recordedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Please add user who recorded payment']
  },
  recordedByName: {
    type: String,
    required: [true, 'Please add recorded by name']
  },
  academicYear: {
    type: String,
    required: [true, 'Please add academic year']
  },
  semester: {
    type: Number,
    required: [true, 'Please add semester']
  },
  status: {
    type: String,
    enum: ['success', 'failed', 'pending'],
    default: 'success'
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot be more than 500 characters']
  },
  smsSent: {
    type: Boolean,
    default: false
  },
  smsResponse: {
    type: String
  }
}, {
  timestamps: true
});

// Generate transaction ID before save
paymentSchema.pre('save', async function(next) {
  if (!this.transactionId) {
    const timestamp = Date.now().toString();
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this.transactionId = `TXN${timestamp}${random}`;
  }
  next();
});

module.exports = mongoose.model('Payment', paymentSchema);