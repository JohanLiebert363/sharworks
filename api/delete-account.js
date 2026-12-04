// Vercel serverless function: permanently deletes the signed-in user's own account.
// Needs the Vercel environment variables SUPABASE_URL and SUPABASE_SECRET_KEY (server only).
const FRESH_MS = 10 * 60 * 1000; // identity must have been verified in the last 10 minutes

// Reads the "aal" (authenticator assurance level) claim from an already-validated JWT.
function tokenAal(token) {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8")).aal;
  } catch (e) {
    return null;
  }
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }
  const url = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) return res.status(500).json({ error: "not_configured" });

  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!token) return res.status(401).json({ error: "unauthorized" });

  try {
    // 1. Find out who the caller is from their own access token (never from the request body).
    const who = await fetch(url + "/auth/v1/user", {
      headers: { apikey: secret, Authorization: "Bearer " + token },
    });
    if (!who.ok) return res.status(401).json({ error: "unauthorized" });
    const user = await who.json();
    if (!user || !user.id)
      return res.status(401).json({ error: "unauthorized" });

    // 2a. If the account has a verified authenticator app, the token must have passed
    // the second factor (aal2). The token itself was just validated by Supabase above.
    const hasMfa =
      Array.isArray(user.factors) &&
      user.factors.some((f) => f && f.status === "verified");
    if (hasMfa && tokenAal(token) !== "aal2") {
      return res.status(403).json({ error: "mfa_required" });
    }

    // 2b. Require a recent sign-in (password or OAuth re-authentication).
    const last = Date.parse(user.last_sign_in_at || "");
    if (!last || Date.now() - last > FRESH_MS) {
      return res.status(403).json({ error: "reauth_required" });
    }

    // 3. Delete that user with the Admin API. Sites and visits are removed by ON DELETE CASCADE.
    const del = await fetch(
      url + "/auth/v1/admin/users/" + encodeURIComponent(user.id),
      {
        method: "DELETE",
        headers: { apikey: secret, Authorization: "Bearer " + secret },
      },
    );
    if (!del.ok) return res.status(502).json({ error: "delete_failed" });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ error: "delete_failed" });
  }
};
