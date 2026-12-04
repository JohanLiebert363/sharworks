// Shared Supabase client for every page. index.html and dashboard.html load this
// after config.js and the Supabase library, so both pages use ONE client and
// therefore ONE session (Supabase keeps the session in localStorage, which is shared
// by all pages on the same origin).
(function () {
  var C = window.SHAR_CONFIG || {};
  var client =
    C.supabaseUrl && C.supabaseKey && window.supabase
      ? window.supabase.createClient(C.supabaseUrl, C.supabaseKey)
      : null;
  function siteUrl(file) {
    return location.origin + location.pathname.replace(/[^/]*$/, "") + file;
  }
  window.SharAuth = {
    cfg: C,
    client: client,
    DASHBOARD: "dashboard.html",
    // A user counts as verified once Supabase has recorded an email confirmation.
    isVerified: function (u) {
      return !!(u && (u.email_confirmed_at || u.confirmed_at));
    },
    provider: function (u) {
      return (u && u.app_metadata && u.app_metadata.provider) || "email";
    },
    // Turns Supabase auth errors into messages that name the real problem.
    explain: function (error) {
      var code = (error && error.code) || "",
        msg = (error && error.message) || "";
      if (code === "email_address_not_authorized" || /not authorized/i.test(msg))
        return "This site cannot send email to that address yet. The site owner needs to set up an email service (SMTP) in Supabase.";
      if (/rate_limit/.test(code) || /rate limit/i.test(msg))
        return "Too many attempts or emails in a short time. Please wait a while and try again.";
      if (/error sending .*(mail|email)/i.test(msg))
        return "The email could not be sent. The site owner needs to check the email (SMTP) settings in Supabase.";
      return msg || "Unknown error.";
    },
    homeUrl: function () {
      return siteUrl("");
    },
    dashboardUrl: function () {
      return siteUrl("dashboard.html");
    },
    oauth: function (provider, redirectTo) {
      return client.auth.signInWithOAuth({
        provider: provider,
        options: { redirectTo: redirectTo },
      });
    },
  };
})();
