export async function POST(request) {
    try {
        const { name, email, subject, message } = await request.json();

        // Validate inputs
        if (!name || !email || !subject || !message) {
            return new Response(
                JSON.stringify({ error: 'All fields are required' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        // Here you would typically send an email or save to database
        // For now, we'll just log it
        console.log('Contact form submission:', { name, email, subject, message });

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        return new Response(
            JSON.stringify({ success: true, message: 'Message sent successfully' }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
    } catch (error) {
        return new Response(
            JSON.stringify({ error: 'Failed to send message' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
}
