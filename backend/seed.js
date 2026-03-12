require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const sampleData = async () => {
    try {
        console.log('Connected to Supabase');

        // Note: we can't easily delete all without a filter, but we can do it if enabled or just insert.
        // Let's just insert/upsert the sample data

        const studentData = {
            name: 'John Doe',
            rollNumber: '21CS001',
            course: 'B.Tech Computer Science',
            academicYear: '2021-2025',
            photo: 'https://ui-avatars.com/api/?name=John+Doe&background=f1f5f9&color=0f172a&size=200&bold=true'
        };

        const { data: studentRecord, error: studentError } = await supabase
            .from('students')
            .upsert(studentData, { onConflict: 'rollNumber' })
            .select()
            .single();

        if (studentError) throw studentError;

        const resultData = {
            ['student name']: studentRecord.id,
            semester: '1',
            subjects: [
                { subjectCode: 'CS101', subjectName: 'Mathematics', internalMarks: 25, externalMarks: 65, total: 90, grade: 'A+' },
                { subjectCode: 'CS102', subjectName: 'Programming in C', internalMarks: 20, externalMarks: 55, total: 75, grade: 'A' },
                { subjectCode: 'CS103', subjectName: 'Physics', internalMarks: 22, externalMarks: 48, total: 70, grade: 'B+' },
                { subjectCode: 'CS104', subjectName: 'English', internalMarks: 24, externalMarks: 60, total: 84, grade: 'A' },
                { subjectCode: 'CS105', subjectName: 'Engineering Drawing', internalMarks: 18, externalMarks: 42, total: 60, grade: 'B' }
            ],
            totalMarks: 379,
            percentage: 75.8,
            cgpa: 8.2,
            status: 'Pass'
        };

        // Check if result already exists for this semester
        const { data: existingResult } = await supabase
            .from('results')
            .select('id')
            .eq('student name', studentRecord.id)
            .eq('semester', '1')
            .single();

        if (existingResult) {
            await supabase.from('results').update(resultData).eq('id', existingResult.id);
        } else {
            const { error: resultError } = await supabase.from('results').insert(resultData);
            if (resultError) throw resultError;
        }

        console.log('Sample data seeded successfully!');
        process.exit();
    } catch (err) {
        console.error('Error seeding data:', err);
        process.exit(1);
    }
};

sampleData();
