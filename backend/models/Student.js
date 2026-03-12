const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rollNumber: { type: String, required: true, unique: true },
    course: { type: String, required: true },
    academicYear: { type: String, required: true },
    photo: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
