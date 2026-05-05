const { createClient } = require('@supabase/supabase-js');

const getAuthSupabase = (req) => {
  const token = req.header('Authorization')?.split(' ')[1];
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, {
    global: { headers: { Authorization: `Bearer ${token}` } }
  });
};

exports.getEntries = async (req, res) => {
  try {
    const { data: entries, error } = await getAuthSupabase(req)
      .from('entries')
      .select('*')
      .eq('user_id', req.user.id)
      .order('entry_date', { ascending: false });

    if (error) throw error;
    res.json(entries);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

exports.createEntry = async (req, res) => {
  const { entry_date, client_name, source_url, total_reels, rate, payment_status } = req.body;
  const revenue = total_reels * rate;

  try {
    const { data, error } = await getAuthSupabase(req)
      .from('entries')
      .insert([
        { 
          user_id: req.user.id, 
          entry_date, 
          client_name, 
          source_url, 
          total_reels, 
          rate, 
          revenue, 
          payment_status 
        }
      ])
      .select();

    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

exports.updateEntry = async (req, res) => {
  const { id } = req.params;
  const { entry_date, client_name, source_url, total_reels, rate, payment_status } = req.body;
  const revenue = total_reels * rate;

  try {
    const { data, error } = await getAuthSupabase(req)
      .from('entries')
      .update({ entry_date, client_name, source_url, total_reels, rate, revenue, payment_status })
      .eq('id', id)
      .eq('user_id', req.user.id)
      .select();

    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ message: 'Entry not found or unauthorized' });

    res.json(data[0]);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

exports.deleteEntry = async (req, res) => {
  const { id } = req.params;

  try {
    const { data, error } = await getAuthSupabase(req)
      .from('entries')
      .delete()
      .eq('id', id)
      .eq('user_id', req.user.id)
      .select();

    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ message: 'Entry not found or unauthorized' });

    res.json({ message: 'Entry removed' });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};
