const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
    subjectCode: { type: String, required: true },
    subjectName: { type: String, required: true },
    internalMarks: { type: Number, required: true },
    externalMarks: { type: Number, required: true },
    total: { type: Number, required: true },
    grade: { type: String, required: true }
});

const resultSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    semester: { type: String, required: true },
    subjects: [subjectSchema],
    totalMarks: { type: Number, required: true },
    percentage: { type: Number, required: true },
    cgpa: { type: Number, required: true },
    status: { type: String, enum: ['Pass', 'Fail'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('Result', resultSchema);
