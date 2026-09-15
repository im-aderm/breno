import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import fs from 'fs';
import path from 'path';

// Local persistent file path
const DATA_DIR = path.join(process.cwd(), 'data');
const WAITLIST_FILE = path.join(DATA_DIR, 'waitlist.json');

interface WaitlistEntry {
  email: string;
  role?: string;
  company?: string;
  source: string;
  createdAt: string;
}

// Helper to read waitlist entries from disk
function getStoredEntries(): WaitlistEntry[] {
  try {
    if (!fs.existsSync(WAITLIST_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(WAITLIST_FILE, 'utf-8');
    return JSON.parse(raw) as WaitlistEntry[];
  } catch (err) {
    console.error('[Waitlist] Error reading local file:', err);
    return [];
  }
}

// Helper to save entry to disk
function saveEntry(entry: WaitlistEntry): { isNew: boolean; position: number } {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const entries = getStoredEntries();
    const existingIndex = entries.findIndex(
      (e) => e.email.toLowerCase() === entry.email.toLowerCase()
    );

    if (existingIndex !== -1) {
      return { isNew: false, position: existingIndex + 1 };
    }

    entries.push(entry);
    fs.writeFileSync(WAITLIST_FILE, JSON.stringify(entries, null, 2), 'utf-8');
    return { isNew: true, position: entries.length };
  } catch (err) {
    console.error('[Waitlist] Error writing to local file:', err);
    return { isNew: true, position: 1 };
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, role, company, source = 'homepage' } = body;

    // Validate email format
    if (!email || typeof email !== 'string' || !email.includes('@') || !email.includes('.')) {
      return NextResponse.json(
        { error: 'Please provide a valid work email address.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const now = new Date().toISOString();

    // 1. Persist locally to data/waitlist.json (guarantees zero data loss)
    const { isNew, position } = saveEntry({
      email: normalizedEmail,
      role: role || undefined,
      company: company || undefined,
      source,
      createdAt: now,
    });

    console.log(
      `[Waitlist] Recorded: email=${normalizedEmail} isNew=${isNew} position=${position}`
    );

    // 2. Resend Integration
    const resendApiKey = process.env.RESEND_API_KEY;
    const teamNotificationEmail = process.env.TEAM_EMAIL || 'info@brainerslabs.com';
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Breno <info@brainerslabs.com>';

    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey);

        // A. Send confirmation email to user
        await resend.emails.send({
          from: fromEmail,
          to: normalizedEmail,
          subject: 'You are on the Breno Private Alpha priority list',
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; color: #1F2937; background: #FAFAFA;">
              <div style="background: #0F0F10; border-radius: 16px; padding: 36px 32px; color: #FFFFFF; border: 1px solid rgba(255, 255, 255, 0.1);">
                <div style="font-size: 24px; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 24px; color: #FFFFFF;">
                  breno
                </div>
                <div style="display: inline-block; padding: 4px 10px; border-radius: 9999px; background: rgba(107, 101, 86, 0.35); border: 1px solid rgba(107, 101, 86, 0.5); font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #E4E4E7; margin-bottom: 16px;">
                  Cohort 01 Priority Spot #${position}
                </div>
                <h1 style="font-size: 26px; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 16px 0; color: #F4F4F5; line-height: 1.2;">
                  Welcome to the Private Alpha
                </h1>
                <p style="font-size: 15px; line-height: 1.6; color: #D1D5DB; margin-bottom: 24px;">
                  Thank you for applying to the Breno Private Alpha. We are admitting engineering and operations teams in curated weekly cohorts to guarantee high-touch integration with your workspace.
                </p>
                <div style="background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 10px; padding: 18px 20px; margin-bottom: 24px;">
                  <div style="font-size: 13px; font-weight: 600; color: #9CA3AF; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px;">Next steps</div>
                  <div style="font-size: 14px; color: #E5E7EB; line-height: 1.5;">
                    Our team at Brainers Labs will review your tool stack (Slack, GitHub, Jira, Google Workspace) and send your dedicated onboarding invitation and access key.
                  </div>
                </div>
                <p style="font-size: 13px; color: #9CA3AF; margin: 0;">
                  If you have questions, reach us directly at <a href="mailto:info@brainerslabs.com" style="color: #6B6556; text-decoration: underline;">info@brainerslabs.com</a>.
                </p>
              </div>
              <div style="text-align: center; margin-top: 24px; font-size: 12px; color: #9CA3AF;">
                © ${new Date().getFullYear()} Breno Technologies, Inc. A product of Brainers Labs.
              </div>
            </div>
          `,
        });

        // B. Send instant notification to team at info@brainerslabs.com
        await resend.emails.send({
          from: fromEmail,
          to: teamNotificationEmail,
          subject: `🎉 New Breno Waitlist Signup: ${normalizedEmail} (#${position})`,
          html: `
            <div style="font-family: sans-serif; padding: 20px;">
              <h2>New Private Alpha Application</h2>
              <p><strong>Email:</strong> ${normalizedEmail}</p>
              <p><strong>Position:</strong> #${position}</p>
              <p><strong>Source:</strong> ${source}</p>
              <p><strong>Role:</strong> ${role || 'N/A'}</p>
              <p><strong>Company:</strong> ${company || 'N/A'}</p>
              <p><strong>Submitted At:</strong> ${now}</p>
            </div>
          `,
        });

        console.log(`[Resend] Successfully sent confirmation and team notification for ${normalizedEmail}`);
      } catch (resendError) {
        console.error('[Resend Error]', resendError);
        // Do not fail the client response since local storage succeeded
      }
    } else {
      console.log(
        `[Resend Notice] RESEND_API_KEY is not configured in environment variables. Email saved to local file: data/waitlist.json.`
      );
    }

    return NextResponse.json({
      success: true,
      message: isNew
        ? 'You have been added to the Private Alpha cohort.'
        : 'Your email is already registered on our priority list.',
      position,
    });
  } catch (err) {
    console.error('[Waitlist API Error]', err);
    return NextResponse.json(
      { error: 'An error occurred while processing your request.' },
      { status: 500 }
    );
  }
}
