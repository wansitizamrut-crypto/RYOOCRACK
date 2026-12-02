
// Vercel Serverless Function: limited proxy to the existing Tarz API.
// The upstream host is fixed and callers cannot choose an arbitrary destination.
const UPSTREAM = "https://tarzzstore.vercel.app";

const ALLOWED = new Set([
  "resolve",
  "create-payment",
  "check-status",
  "notify-vip",
  "verify-vip"
]);

function getEndpoint(req) {
  const routeParam = req.query && req.query.path;

  if (routeParam != null) {
    const value = Array.isArray(routeParam)
      ? routeParam.join("/")
      : String(routeParam);

    if (value) {
      return value.replace(/^\/+|\/+$/g, "");
    }
  }

  try {
    const pathname = new URL(
      req.url || "/",
      "https://local.invalid"
    ).pathname;

    const match = pathname.match(/^\/api\/([^/]+)\/?$/);

    if (match) {
      return decodeURIComponent(match[1]);
    }
  } catch (_) {
    // Invalid URL
  }

  return "";
}

module.exports = async function handler(req, res) {
  const path = getEndpoint(req);

  if (!ALLOWED.has(path)) {
    res.status(404).json({
      status: "error",
      msg: "API endpoint tidak dikenal."
    });
    return;
  }

  const target = new URL(`/api/${path}`, UPSTREAM);

  for (const [key, value] of Object.entries(req.query || {})) {
    if (key === "path" || value == null) continue;

    for (const item of (Array.isArray(value) ? value : [value])) {
      target.searchParams.append(key, String(item));
    }
  }

  const headers = {
    accept: req.headers.accept || "application/json"
  };

  let body;

  if (req.method !== "GET" && req.method !== "HEAD") {
    if (req.body !== undefined) {
      body = typeof req.body === "string"
        ? req.body
        : JSON.stringify(req.body);

      headers["content-type"] =
        req.headers["content-type"] || "application/json";
    } else {
      const chunks = [];

      for await (const chunk of req) {
        chunks.push(chunk);
      }

      body = Buffer.concat(chunks);

      if (req.headers["content-type"]) {
        headers["content-type"] = req.headers["content-type"];
      }
    }
  }

  try {
    const upstream = await fetch(target.toString(), {
      method: req.method,
      headers,
      body,
      redirect: "manual"
    });

    const contentType = upstream.headers.get("content-type");

    if (contentType) {
      res.setHeader("content-type", contentType);
    }

    res.setHeader("cache-control", "no-store");
    res.status(upstream.status);

    res.send(Buffer.from(await upstream.arrayBuffer()));

  } catch (error) {
    console.error("RYOOCRACK API proxy error:", error);

    res.status(502).json({
      status: "error",
      msg: "Server API lama tidak dapat dihubungi."
    });
  }
};
