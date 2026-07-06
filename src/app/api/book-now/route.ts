import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      email,
      phone,
      referral,
      message,
      intent,
      guests,
      checkIn,
      checkOut,
      totalBeforeTaxes,
    } = body;

    // ----------- Generate Confirmation Number -----------
    const randomPart = Math.floor(100000 + Math.random() * 900000);
    const confirmationNumber = `LCDA-${randomPart}`;

    // ----------- SAVE TO SUPABASE -----------
    // Using pure fetch — NO npm client needed
    const supabaseRes = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/bookings`,
      {
        method: "POST",
        headers: {
          "apikey": process.env.SUPABASE_SERVICE_ROLE!,
          "Authorization": `Bearer ${process.env.SUPABASE_SERVICE_ROLE!}`,
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify({
          confirmation_number: confirmationNumber,
          name,
          email,
          phone,
          referral,
          message,
          intent,
          guests,
          check_in: checkIn,
          check_out: checkOut,
          total_before_taxes: totalBeforeTaxes,
        })
      }
    );

    if (!supabaseRes.ok) {
      const error = await supabaseRes.text();
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: "DB error" }, { status: 500 });
    }

    // ----------- SEND EMAIL USING FETCH -----------

    const htmlBody = `
      <h2>New Booking Request</h2>
      <p><strong>Confirmation #:</strong> ${confirmationNumber}</p>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Referral:</strong> ${referral}</p>
      <p><strong>Intent:</strong> ${intent}</p>
      <p><strong>Message:</strong> ${message}</p>
      <p><strong>Guests:</strong> ${guests}</p>
      <p><strong>Check-in:</strong> ${checkIn}</p>
      <p><strong>Check-out:</strong> ${checkOut}</p>
      <p><strong>Total Before Taxes:</strong> $${totalBeforeTaxes}</p>
    `;

    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: process.env.NOTIFY_EMAIL_FROM,
        to: process.env.NOTIFY_EMAIL_TO,
        subject: `New Booking — ${confirmationNumber}`,
        html: htmlBody,
      }),
    });

    // ------------------------------------------------------

    return NextResponse.json({ confirmationNumber });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
