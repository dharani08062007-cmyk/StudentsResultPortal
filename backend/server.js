const { createClient } = require('@supabase/supabase-js');
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fileUpload = require('express-fileupload');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({ createParentPath: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Supabase Connection
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

console.log('Supabase client initialized');

// Routes
app.post('/api/results/search', async (req, res) => {
  try {
    const { rollNumber, semester } = req.body;



    // Find Student
    const { data: student, error: studentError } = await supabase
      .from('students')
      .select('*')
      .ilike('rollNumber', rollNumber)
      .single();

    if (studentError || !student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Find Result
    const { data: result, error: resultError } = await supabase
      .from('results')
      .select('*')
      .eq('student name', student.id)
      .eq('semester', semester)
      .single();

    if (resultError || !result) {
      return res.status(404).json({ message: 'Result not found for this semester' });
    }

    // Populate studentId manually to match frontend expectation
    result.studentId = student;

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

app.post('/api/admin/add-result', async (req, res) => {
  try {
    if (!req.body || !req.body.studentData) {
      return res.status(400).json({ message: 'Bad Request: Missing form data.' });
    }

    let { password, studentData, resultData } = req.body;

    // Parse JSON if coming from FormData
    if (typeof studentData === 'string') studentData = JSON.parse(studentData);
    if (typeof resultData === 'string') resultData = JSON.parse(resultData);

    if (!password || password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    // Load existing student to preserve photo if not uploaded
    const { data: existingStudent } = await supabase
      .from('students')
      .select('*')
      .eq('rollNumber', studentData.rollNumber)
      .single();

    let photoToSave = existingStudent?.photo || "";

    // Process uploaded file if exists
    if (req.files && req.files.photoFile) {
      const photoFile = req.files.photoFile;
      const filename = Date.now() + '-' + photoFile.name;

      // Upload to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('student-photos')
        .upload(filename, photoFile.data, {
          contentType: photoFile.mimetype,
          upsert: true
        });

      if (uploadError) {
        console.error("Storage upload error:", uploadError);
        return res.status(500).json({ message: 'Error uploading photo', error: uploadError });
      }

      // Get public URL
      const { data: publicUrlData } = supabase.storage
        .from('student-photos')
        .getPublicUrl(filename);

      photoToSave = publicUrlData.publicUrl;
    }

    // Upsert Student
    const { data: studentRecords, error: studentError } = await supabase
      .from('students')
      .upsert({
        // if updating, we must include the ID to avoid creating duplicates if onConflict isn't matching perfectly
        ...(existingStudent ? { id: existingStudent.id } : {}),
        name: studentData.name,
        rollNumber: studentData.rollNumber,
        course: studentData.course,
        academicYear: studentData.academicYear,
        photo: photoToSave
      }, { onConflict: 'rollNumber' })
      .select();

    if (studentError) {
      console.error("Student Upsert Error:", studentError);
      return res.status(500).json({ message: 'Error saving student', error: studentError });
    }

    const student = studentRecords[0];

    // Insert Result
    const { data: result, error: resultError } = await supabase
      .from('results')
      .insert({
        ...resultData,
        ['student name']: student.id
      })
      .select()
      .single();

    if (resultError) {
      console.error("Result Insert Error:", resultError);
      return res.status(500).json({ message: 'Error saving result', error: resultError });
    }

    res.status(201).json({ message: 'Result added successfully', result });
  } catch (err) {
    console.error("Add Result Error:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

app.get('/api/results/:rollNumber', async (req, res) => {
  try {


    // Find Student
    const { data: student, error: studentError } = await supabase
      .from('students')
      .select('*')
      .ilike('rollNumber', req.params.rollNumber)
      .single();

    if (studentError || !student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Find Results
    const { data: results, error: resultsError } = await supabase
      .from('results')
      .select('*')
      .eq('student name', student.id)
      .order('semester', { ascending: true });

    if (resultsError) {
      return res.status(500).json({ message: 'Error fetching results', error: resultsError });
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
