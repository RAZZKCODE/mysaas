const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

async function test() {
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
  console.log('Logging in...');
  const { data: authData, error: authErr } = await supabase.auth.signInWithPassword({ email: 'test12345@example.com', password: 'password123' });
  
  if (authErr) {
    console.log('Auth error, trying to sign up instead...');
    const { data: signUpData, error: signUpErr } = await supabase.auth.signUp({ email: 'test12345@example.com', password: 'password123' });
    if (signUpErr) {
      console.error('Signup error:', signUpErr);
      return;
    }
    console.log('Signup success:', signUpData);
    await testInsert(signUpData.session.access_token, signUpData.user.id);
  } else {
    console.log('Login success:', authData.user.id);
    await testInsert(authData.session.access_token, authData.user.id);
  }
}

async function testInsert(token, userId) {
  const authSupabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, {
    global: { headers: { Authorization: `Bearer ${token}` } }
  });
  
  console.log('Trying to insert...');
  const { data, error } = await authSupabase.from('entries').insert([{ 
    user_id: userId, 
    entry_date: '2023-01-01', 
    client_name: 'Test', 
    source_url: '', 
    total_reels: 1, 
    rate: 10, 
    revenue: 10, 
    payment_status: 'Pending' 
  }]).select();
  
  if (error) console.error('Insert error:', error);
  else {
    console.log('Insert success:', data);
    console.log('Trying to fetch...');
    const { data: fetch, error: fetchErr } = await authSupabase.from('entries').select('*');
    if (fetchErr) console.error('Fetch error:', fetchErr);
    else console.log('Fetch success, count:', fetch.length);
  }
}

test();
