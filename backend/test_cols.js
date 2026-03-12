require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function run() {
  const { data, error } = await supabase.from('results').select('*').limit(1);
  if (error) console.error("Error:", error);
  else console.log("Row:", JSON.stringify(data[0], null, 2));
}
run();
