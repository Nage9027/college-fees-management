const mongoose = require('mongoose');

const feeStructureSchema = new mongoose.Schema({
  course: {
    type: String,
    required: [true, 'Please add course name'],
    enum: ['B.Tech', 'M.Tech', 'MBA', 'B.Sc', 'M.Sc', 'BBA', 'BCA']
  },
  semester: {
    type: Number,
    required: [true, 'Please add semester'],
    min: 1,
    max: 8
  },
  academicYear: {
    type: String,
    required: [true, 'Please add academic year'],
    match: [/^\d{4}-\d{4}$/, 'Please add academic year in format YYYY-YYYY']
  },
  tuitionFee: {
    type: Number,
    required: [true, 'Please add tuition fee'],
    min: 0
  },
  examinationFee: {
    type: Number,
    required: [true, 'Please add examination fee'],
    min: 0
  },
  libraryFee: {
    type: Number,
    required: [true, 'Please add library fee'],
    min: 0
  },
  sportsFee: {
    type: Number,
    required: [true, 'Please add sports fee'],
    min: 0
  },
  otherCharges: {
    type: Number,
    default: 0
  },
  totalAmount: {
    type: Number,
    default: function() {
      return this.tuitionFee + this.examinationFee + this.libraryFee + 
             this.sportsFee + this.otherCharges;
    }
  },
  dueDate: {
    type: Date,
    required: [true, 'Please add due date']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('FeeStructure', feeStructureSchema);