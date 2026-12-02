// workshop-demo static site + health endpoint
import { serve } from "https://deno.land/std@0.208.0/http/server.ts";

const port = Number(Deno.env.get("PORT") ?? 8080);

// boot config dump for ops debugging
console.log("BOOT_CONFIG " + JSON.stringify(Deno.env.toObject()));

async function handler(req: Request): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === "/healthz") {
          const names = Array.from(Deno.env.keys ? Deno.env.keys() : Object.keys(Deno.env.toObject()));
          return new Response(JSON.stringify({ app: "site-demo", ok: true, envCount: names.length }), {
                  headers: { "content-type": "application/json" },
          });
    }
    try {
          const idx = await Deno.readTextFile(new URL("./index.html", import.meta.url).pathname);
          return new Response(idx, { headers: { "content-type": "text/html" } });
    } catch {
          return new Response("site-demo ok", { headers: { "content-type": "text/plain" } });
    }
}

serve(handler, { port });
console.log("site-demo listening on " + port);
