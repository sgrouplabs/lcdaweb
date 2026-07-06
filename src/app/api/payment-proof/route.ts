import { NextResponse } from 'next/server';
import { Buffer } from 'node:buffer';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE;

export async function POST(request: Request) {
  try {
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE) {
      console.error('Missing Supabase environment variables');
      return NextResponse.json(
        { ok: false, error: 'Server is not configured for uploads.' },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file');
    const ref = (formData.get('ref') as string) || 'unknown';

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { ok: false, error: 'No file uploaded.' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const bytes = Buffer.from(arrayBuffer);

    const originalName = file.name || 'screenshot';
    const ext = originalName.includes('.') ? originalName.split('.').pop() : 'jpg';
    const timestamp = Date.now();
    const safeRef = ref.replace(/[^A-Za-z0-9_-]/g, '_') || 'unknown';

    const objectPath = `payment-proof/${safeRef}/${timestamp}.${ext}`;

    const uploadResponse = await fetch(
      `${SUPABASE_URL}/storage/v1/object/payment_proofs/${encodeURIComponent(
        objectPath
      )}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${SUPABASE_SERVICE_ROLE}`,
          'Content-Type': file.type || 'application/octet-stream',
        },
        body: bytes,
      }
    );

    if (!uploadResponse.ok) {
      const text = await uploadResponse.text();
      console.error('Supabase upload failed:', uploadResponse.status, text);
      return NextResponse.json(
        { ok: false, error: 'Upload failed. Please try again later.' },
        { status: 500 }
      );
    }

    // If the bucket is public, this URL will be accessible.
    const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/payment_proofs/${encodeURIComponent(
      objectPath
    )}`;

    return NextResponse.json({ ok: true, path: objectPath, publicUrl });
  } catch (err) {
    console.error('Unexpected error in payment-proof upload:', err);
    return NextResponse.json(
      { ok: false, error: 'Unexpected server error.' },
      { status: 500 }
    );
  }
}
