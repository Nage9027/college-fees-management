const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Student = require('../models/Student');
const FeeStructure = require('../models/FeeStructure');
const Payment = require('../models/Payment');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/college_fees_db");
    console.log('MongoDB Connected for seeding...');
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Student.deleteMany();
    await FeeStructure.deleteMany();
    await Payment.deleteMany();

    // Create users
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@college.edu',
      password: 'admin123',
      role: 'admin'
    });

    const officeWorker1 = await User.create({
      name: 'Office Worker 1',
      email: 'office1@college.edu',
      password: 'office123',
      role: 'office_worker'
    });

    const officeWorker2 = await User.create({
      name: 'Office Worker 2',
      email: 'office2@college.edu',
      password: 'office123',
      role: 'office_worker'
    });

    // Create fee structures
    const feeStructures = [
      {
        course: 'B.Tech',
        semester: 1,
        academicYear: '2023-2024',
        tuitionFee: 50000,
        examinationFee: 5000,
        libraryFee: 3000,
        sportsFee: 2000,
        otherCharges: 5000,
        dueDate: new Date('2023-08-31')
      },
      {
        course: 'B.Tech',
        semester: 2,
        academicYear: '2023-2024',
        tuitionFee: 50000,
        examinationFee: 5000,
        libraryFee: 3000,
        sportsFee: 2000,
        otherCharges: 5000,
        dueDate: new Date('2024-01-31')
      },
      {
        course: 'MBA',
        semester: 1,
        academicYear: '2023-2024',
        tuitionFee: 80000,
        examinationFee: 7000,
        libraryFee: 4000,
        sportsFee: 3000,
        otherCharges: 6000,
        dueDate: new Date('2023-08-31')
      }
    ];

    await FeeStructure.create(feeStructures);

    // Create students
    const students = [
      {
        rollNumber: 'BT23CSE001',
        name: 'Aarav Sharma',
        email: 'aarav.sharma@student.college.edu',
        phone: '9876543210',
        course: 'B.Tech',
        semester: 1,
        branch: 'CSE',
        totalFees: 65000,
        paidFees: 65000,
        paymentStatus: 'fully_paid'
      },
      {
        rollNumber: 'BT23CSE002',
        name: 'Priya Patel',
        email: 'priya.patel@student.college.edu',
        phone: '9876543211',
        course: 'B.Tech',
        semester: 1,
        branch: 'CSE',
        totalFees: 65000,
        paidFees: 32500,
        paymentStatus: 'half_paid'
      },
      {
        rollNumber: 'BT23ECE001',
        name: 'Rahul Kumar',
        email: 'rahul.kumar@student.college.edu',
        phone: '9876543212',
        course: 'B.Tech',
        semester: 1,
        branch: 'ECE',
        totalFees: 65000,
        paidFees: 0,
        paymentStatus: 'pending'
      },
      {
        rollNumber: 'BT23ME001',
        name: 'Sneha Gupta',
        email: 'sneha.gupta@student.college.edu',
        phone: '9876543213',
        course: 'B.Tech',
        semester: 1,
        branch: 'ME',
        totalFees: 65000,
        paidFees: 65000,
        paymentStatus: 'fully_paid'
      },
      {
        rollNumber: 'MBA23001',
        name: 'Vikram Singh',
        email: 'vikram.singh@student.college.edu',
        phone: '9876543214',
        course: 'MBA',
        semester: 1,
        branch: 'MBA',
        totalFees: 100000,
        paidFees: 50000,
        paymentStatus: 'half_paid'
      },
      {
        rollNumber: 'BT23CSE003',
        name: 'Anjali Mishra',
        email: 'anjali.mishra@student.college.edu',
        phone: '9876543215',
        course: 'B.Tech',
        semester: 2,
        branch: 'CSE',
        totalFees: 65000,
        paidFees: 0,
        paymentStatus: 'pending'
      },
      {
        rollNumber: 'BT23IT001',
        name: 'Karan Malhotra',
        email: 'karan.malhotra@student.college.edu',
        phone: '9876543216',
        course: 'B.Tech',
        semester: 1,
        branch: 'IT',
        totalFees: 65000,
        paidFees: 65000,
        paymentStatus: 'fully_paid'
      },
      {
        rollNumber: 'BT23ECE002',
        name: 'Neha Reddy',
        email: 'neha.reddy@student.college.edu',
        phone: '9876543217',
        course: 'B.Tech',
        semester: 1,
        branch: 'ECE',
        totalFees: 65000,
        paidFees: 32500,
        paymentStatus: 'half_paid'
      },
      {
        rollNumber: 'MBA23002',
        name: 'Rajesh Iyer',
        email: 'rajesh.iyer@student.college.edu',
        phone: '9876543218',
        course: 'MBA',
        semester: 1,
        branch: 'MBA',
        totalFees: 100000,
        paidFees: 100000,
        paymentStatus: 'fully_paid'
      },
      {
        rollNumber: 'BT23CE001',
        name: 'Pooja Joshi',
        email: 'pooja.joshi@student.college.edu',
        phone: '9876543219',
        course: 'B.Tech',
        semester: 1,
        branch: 'CE',
        totalFees: 65000,
        paidFees: 0,
        paymentStatus: 'pending'
      }
    ];

    const createdStudents = await Student.create(students);

    // Create sample payments
    const payments = [
      {
        student: createdStudents[0]._id,
        rollNumber: 'BT23CSE001',
        studentName: 'Aarav Sharma',
        amount: 65000,
        paymentMethod: 'online',
        recordedBy: officeWorker1._id,
        recordedByName: 'Office Worker 1',
        academicYear: '2023-2024',
        semester: 1
      },
      {
        student: createdStudents[1]._id,
        rollNumber: 'BT23CSE002',
        studentName: 'Priya Patel',
        amount: 32500,
        paymentMethod: 'card',
        recordedBy: officeWorker2._id,
        recordedByName: 'Office Worker 2',
        academicYear: '2023-2024',
        semester: 1
      },
      {
        student: createdStudents[3]._id,
        rollNumber: 'BT23ME001',
        studentName: 'Sneha Gupta',
        amount: 65000,
        paymentMethod: 'cash',
        recordedBy: officeWorker1._id,
        recordedByName: 'Office Worker 1',
        academicYear: '2023-2024',
        semester: 1
      },
      {
        student: createdStudents[4]._id,
        rollNumber: 'MBA23001',
        studentName: 'Vikram Singh',
        amount: 50000,
        paymentMethod: 'cheque',
        chequeNumber: 'CHQ123456',
        bankName: 'State Bank of India',
        recordedBy: officeWorker2._id,
        recordedByName: 'Office Worker 2',
        academicYear: '2023-2024',
        semester: 1
      }
    ];

    await Payment.create(payments);

    console.log('Data Imported Successfully!');
    console.log('Admin Login: admin@college.edu / admin123');
    console.log('Office Worker Login: office1@college.edu / office123');
    console.log('Total Students:', createdStudents.length);
    console.log('Total Payments:', payments.length);
    
    process.exit();
  } catch (error) {
    console.error('Error importing data:', error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Student.deleteMany();
    await FeeStructure.deleteMany();
    await Payment.deleteMany();

    console.log('Data Destroyed Successfully!');
    process.exit();
  } catch (error) {
    console.error('Error destroying data:', error);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}