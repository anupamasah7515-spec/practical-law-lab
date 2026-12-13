import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// Your Supabase project details
const SUPABASE_URL = 'https://nvcdxltntltvkzxsbemu.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_de-4P-N-A7522syUZbp1ig_5CbyeZUk';

// Connect Practical Law Lab to Supabase
const supabase = createClient(
	SUPABASE_URL,
	SUPABASE_PUBLISHABLE_KEY
);

console.log('Practical Law Lab connected to Supabase!');

const { data, error } = await supabase
  .from('profiles')
  .select('*');

console.log('Database test:', { data, error });
