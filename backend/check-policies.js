const { Client } = require('pg');
require('dotenv').config();

const client = new Client({ connectionString: process.env.SUPABASE_DB_URL });
client.connect().then(() => {
  return client.query("SELECT * FROM pg_policies WHERE tablename = 'entries'");
}).then(res => {
  console.log(res.rows);
  client.end();
}).catch(console.error);
