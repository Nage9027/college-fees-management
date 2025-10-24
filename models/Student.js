const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  rollNumber: {
    type: String,
    required: [true, 'Please add a roll number'],
    unique: true,
    trim: true,
    uppercase: true
  },
  name: {
    type: String,
    required: [true, 'Please add student name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please add student email'],
    unique: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Please add student phone number'],
    match: [/^\d{10}$/, 'Please add a valid 10-digit phone number']
  },
  course: {
    type: String,
    required: [true, 'Please add course name'],
    enum: ['B.Tech', 'M.Tech', 'MBA', 'B.Sc', 'M.Sc', 'BBA', 'BCA'],
    default: 'B.Tech'
  },
  semester: {
    type: Number,
    required: [true, 'Please add semester'],
    min: 1,
    max: 8
  },
  branch: {
    type: String,
    required: [true, 'Please add branch'],
    enum: ['CSE', 'ECE', 'ME', 'CE', 'EE', 'IT', 'MBA', 'BBA'],
    default: 'CSE'
  },
  totalFees: {
    type: Number,
    required: [true, 'Please add total fees amount'],
    min: 0
  },
  paidFees: {
    type: Number,
    default: 0
  },
  pendingFees: {
    type: Number,
    default: function() {
      return this.totalFees - this.paidFees;
    }
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'half_paid', 'fully_paid'],
    default: 'pending'
  },
  lastPaymentDate: {
    type: Date
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Calculate pending fees before save
studentSchema.pre('save', function(next) {
  this.pendingFees = this.totalFees - this.paidFees;
  
  // Update payment status based on paid amount
  if (this.paidFees === 0) {
    this.paymentStatus = 'pending';
  } else if (this.paidFees < this.totalFees) {
    this.paymentStatus = 'half_paid';
  } else {
    this.paymentStatus = 'fully_paid';
  }
  
  next();
});

module.exports = mongoose.model('Student', studentSchema);