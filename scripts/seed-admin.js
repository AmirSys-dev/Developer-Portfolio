const { createClient } = require('@supabase/supabase-js');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
// Note: In a real backend we'd use service_role, but for this setup we might need to enable RLS or just use what we have.
// Actually, for writing to 'admin_users' we likely need proper permissions if RLS is on.
// Let's assume for now we can write. If not, I'll provide the SQL to the user.

const supabase = createClient(supabaseUrl, supabaseKey);

async function seedUser() {
    const email = 'admin@cexistore.com';
    const password = 'admin123';
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    console.log(`Seeding user: ${email}`);
    console.log(`Hash: ${hash}`);

    const { data, error } = await supabase
        .from('admin_users')
        .insert([{ email, password_hash: hash }])
        .select();

    if (error) {
        console.error('Error seeding user:', error);
    } else {
        console.log('User seeded successfully:', data);
    }
}

seedUser();
