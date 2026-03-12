/**
 * Cloudflare Pages Function — POST /api/register
 * Saves runner registration to MongoDB Atlas via the Atlas Data API (REST).
 *
 * Required environment variables (set in Cloudflare Pages dashboard):
 *   ATLAS_APP_ID        – your Atlas App Services App ID (e.g. "data-abcde")
 *   ATLAS_API_KEY       – Atlas Data API key (or API-key auth)
 *   ATLAS_DATA_SOURCE  – cluster name (default "Cluster0")
 *   ATLAS_DATABASE     – database name  (default "atalrun")
 *   ATLAS_COLLECTION   – collection name (default "registrations")
 */

export async function onRequestPost(context) {
  const { request, env } = context;

  /* ── CORS for local dev ─────────────────────────────────── */
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  try {
    const body = await request.json();

    /* ── Basic validation ───────────────────────────────────── */
    const required = ['name', 'email', 'phone', 'race', 'gender', 'age', 'city', 'tshirt', 'transactionId'];
    const missing = required.filter((f) => !body[f]);
    if (missing.length) {
      return Response.json(
        { error: `Missing fields: ${missing.join(', ')}` },
        { status: 400, headers: corsHeaders },
      );
    }

    /* ── Build document ─────────────────────────────────────── */
    const doc = {
      name:        String(body.name).trim(),
      email:       String(body.email).trim().toLowerCase(),
      phone:       String(body.phone).trim(),
      race:        body.race,           // "10k" | "5k"
      gender:      body.gender,         // "M" | "F" | "Other"
      age:         Number(body.age),
      city:        String(body.city).trim(),
      tshirt:      body.tshirt,         // "XS"|"S"|"M"|"L"|"XL"|"XXL"
      emergencyContact: body.emergencyContact ?? '',
      healthDeclaration: body.healthDeclaration ?? false,
      transactionId: String(body.transactionId).trim(),
      registeredAt: new Date().toISOString(),
      status: 'pending_payment_verification', // pending_payment_verification | confirmed | cancelled
    };

    /* ── Insert into MongoDB Atlas via Data API ─────────────── */
    const ATLAS_ENDPOINT = `https://data.mongodb-api.com/app/${env.ATLAS_APP_ID}/endpoint/data/v1/action/insertOne`;

    const mongoRes = await fetch(ATLAS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': env.ATLAS_API_KEY,
      },
      body: JSON.stringify({
        dataSource: env.ATLAS_DATA_SOURCE ?? 'Cluster0',
        database:   env.ATLAS_DATABASE   ?? 'atalrun',
        collection: env.ATLAS_COLLECTION ?? 'registrations',
        document:   doc,
      }),
    });

    if (!mongoRes.ok) {
      const errText = await mongoRes.text();
      console.error('MongoDB error:', errText);
      return Response.json(
        { error: 'Database insert failed', detail: errText },
        { status: 502, headers: corsHeaders },
      );
    }

    const result = await mongoRes.json();

    return Response.json(
      {
        success: true,
        insertedId: result.insertedId,
        message: `Registration confirmed for ${doc.name}! See you at the start line.`,
      },
      { status: 201, headers: corsHeaders },
    );
  } catch (err) {
    console.error('Function error:', err);
    return Response.json(
      { error: 'Internal server error', detail: String(err) },
      { status: 500, headers: corsHeaders },
    );
  }
}

/* ── Pre-flight OPTIONS ─────────────────────────────────────── */
export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
