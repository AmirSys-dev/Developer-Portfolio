import { createClient } from '@supabase/supabase-js';
import { SignJWT } from 'jose';
import { NextResponse } from 'next/server';

function getSupabase() {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
}

const secret = new TextEncoder().encode(
    process.env.JWT_SECRET || 'default_secret_please_change_in_production_12345'
);

export async function POST(request) {
    try {
        const { email, otp } = await request.json();

        // 1. Verify OTP from Supabase
        const sb = getSupabase();
        const { data, error } = await sb
            .from('otp_codes')
            .select('*')
            .eq('email', email.toLowerCase())
            .eq('code', otp)
            .gt('expires_at', new Date().toISOString())
            .single();

        if (error || !data) {
            return NextResponse.json(
                { error: 'Invalid or expired code.' },
                { status: 400 }
            );
        }

        // 2. Clear used OTP
        await sb
            .from('otp_codes')
            .delete()
            .eq('id', data.id);

        // 3. Generate JWT
        const token = await new SignJWT({ email: email.toLowerCase(), role: 'admin' })
            .setProtectedHeader({ alg: 'HS256' })
            .setExpirationTime('24h')
            .sign(secret);

        // 4. Set Cookie
        const response = NextResponse.json({ success: true });

        response.cookies.set({
            name: 'admin_token',
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 // 24 hours
        });

        return response;

    } catch (error) {
        console.error('Verification Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
