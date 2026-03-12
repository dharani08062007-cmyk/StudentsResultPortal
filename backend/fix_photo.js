require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function run() {
  const { data, error } = await supabase
      .from('students')
      .update({ photo: 'http://localhost:5000/uploads/1772601924170-ronaldooooooooooooooo.jpg' })
      .eq('rollNumber', 'TU007');

  console.log('Result:', data, error);
}
run();
