// Cloudflare Worker untuk Sinkronisasi Data Pendaftar & Penyaluran Online (Opsional)
// Bind KV Namespace bernama: PENYALURAN_KV

export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);
    const key = url.searchParams.get("kode") || "default_data";

    try {
      if (request.method === "GET") {
        const data = await env.PENYALURAN_KV.get(key);
        return new Response(data || "[]", {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      if (request.method === "POST") {
        const body = await request.text();
        await env.PENYALURAN_KV.put(key, body);
        return new Response(JSON.stringify({ ok: true, message: "Tersinkron ke Cloud" }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      return new Response("Method not allowed", { status: 405, headers: corsHeaders });
    } catch (err) {
      return new Response(JSON.stringify({ ok: false, error: err.message }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
  },
};
