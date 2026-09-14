import { NextResponse } from 'next/server';

// In-memory set for dev deduplication (in production, wire to database / CRM / Loops.so)
const waitlistEmails = new Set<string>();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, role, company, source = 'homepage' } = body;

    if (!email || typeof email !== 'string' || !email.includes('@') || !email.includes('.')) {
      return NextResponse.json(
        { error: 'Please provide a valid work email address.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const isNew = !waitlistEmails.has(normalizedEmail);
    waitlistEmails.add(normalizedEmail);

    // Structured server log for observability
    console.log(`[Waitlist Signup] email=${normalizedEmail} role=${role || 'N/A'} company=${company || 'N/A'} source=${source} isNew=${isNew}`);

    return NextResponse.json({
      success: true,
      message: isNew
        ? 'You have been added to the Private Alpha cohort.'
        : 'Your email is already registered on our priority list.',
      position: waitlistEmails.size,
    });
  } catch {
    return NextResponse.json(
      { error: 'An error occurred while processing your request.' },
      { status: 500 }
    );
  }
}
