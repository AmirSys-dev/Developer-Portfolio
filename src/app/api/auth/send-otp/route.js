import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

function getSupabase() {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
}

const resend = new Resend(process.env.RESEND_API_KEY || 're_build_placeholder');

// Allowed admin emails - HARDCODED FOR SECURITY MVP
const ALLOWED_EMAILS = [
    'nbcgggh0@gmail.com',
    'cexistoreteam@gmail.com'
];

export async function POST(request) {
    try {
        const { email } = await request.json();

        if (!email || !ALLOWED_EMAILS.includes(email.toLowerCase())) {
            return NextResponse.json(
                { error: 'Unauthorized email address.' },
                { status: 401 }
            );
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

        // Store in Supabase
        const { error: dbError } = await getSupabase()
            .from('otp_codes')
            .insert({
                email: email.toLowerCase(),
                code: otp,
                expires_at: expiresAt.toISOString()
            });

        if (dbError) {
            console.error('Database Error:', dbError);
            return NextResponse.json(
                { error: 'Failed to generate OTP.' },
                { status: 500 }
            );
        }

        // Send Email via Resend
        const { data, error: emailError } = await resend.emails.send({
            from: 'Cexistore <onboarding@resend.dev>', // Default testing domain
            to: email,
            subject: 'Your Admin Access Code',
            html: `<p>Your admin access code is: <strong>${otp}</strong></p><p>This code expires in 5 minutes.</p>`
        });

        if (emailError) {
            console.error('Email Error:', emailError);
            return NextResponse.json(
                { error: 'Failed to send email.' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error('Server Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
