// Shar Works dashboard. Needs config.js, the Supabase library and supabase-client.js
// (which provides window.SharAuth) to be loaded first.
(function () {
  var A = window.SharAuth || {},
    sb = A.client,
    SUPABASE_URL = (A.cfg || {}).supabaseUrl || "",
    SUPABASE_ANON_KEY = (A.cfg || {}).supabaseKey || "";
  var $ = function (i) {
    return document.getElementById(i);
  };
  var user = null,
    started = false,
    leaving = false,
    // Real data fetched from Supabase, used to render the security panels.
    ctx = { factors: [], aal: null, session: null, sites: [] };

  function toLogin() {
    if (leaving) return;
    leaving = true;
    location.replace("index.html#login");
  }
  function flash(m) {
    var f = $("flash");
    f.textContent = m;
    f.hidden = false;
    window.scrollTo(0, 0);
  }

  // Exactly one of the three panels is visible. Nothing account-specific shows
  // until the server has confirmed the session AND the email is verified.
  function show(which, msg) {
    $("gate").hidden = which !== "gate";
    $("verifyBox").hidden = which !== "verify";
    $("mfaGate").hidden = which !== "mfa";
    $("dash").hidden = which !== "dash";
    if (which === "gate" && msg) $("gate").textContent = msg;
  }

  if (!sb) {
    show(
      "gate",
      "The dashboard is not set up yet: the Supabase URL and key are missing from config.js, or the Supabase script could not load.",
    );
    return;
  }

  // ---- session gate -------------------------------------------------------
  function check() {
    show("gate", "Checking your session ...");
    return sb.auth.getSession().then(function (r) {
      if (!r.data.session) return toLogin();
      // getUser() asks the Supabase server, so a stale or revoked local session is caught.
      return sb.auth.getUser().then(function (u) {
        if (u.error || !u.data.user) {
          var s = u.error && u.error.status;
          if (!u.error || s === 401 || s === 403 || s === 404)
            return sb.auth.signOut().then(toLogin, toLogin);
          show(
            "gate",
            "Could not confirm your session. Check your connection and reload the page.",
          );
          return;
        }
        var usr = u.data.user;
        if (!A.isVerified(usr)) return route(usr);
        // If the account has an authenticator app, this session must prove it.
        return sb.auth.mfa.getAuthenticatorAssuranceLevel().then(function (a) {
          var d = a.data || {};
          if (d.nextLevel === "aal2" && d.currentLevel !== "aal2") {
            user = usr;
            show("mfa");
            $("mfaGateCode").focus();
            return;
          }
          route(usr);
        });
      });
    });
  }

  function route(u) {
    user = u;
    if (!A.isVerified(u)) {
      $("vEmail").value = u.email || "";
      $("vSt").textContent =
        "Please confirm your email address to use the dashboard.";
      show("verify");
      return;
    }
    show("dash");
    $("who").textContent = u.email || "";
    updateAccount(u);
    refreshSecurity();
    if (!started) {
      started = true;
      loadSites();
      if (location.hash === "#connect") $("siteForm").elements.url.focus();
      var fl = null;
      try {
        fl = sessionStorage.getItem("sw-del");
        sessionStorage.removeItem("sw-del");
      } catch (e) {}
      if (fl) setTimeout(openDelete, 300);
    }
  }

  // ---- email verification panel ------------------------------------------
  var vMsg = $("vMsg");
  $("vResend").addEventListener("click", function () {
    if (!user || !user.email) return;
    var b = this;
    b.disabled = true;
    vMsg.textContent = "Sending ...";
    sb.auth
      .resend({
        type: "signup",
        email: user.email,
        options: { emailRedirectTo: A.dashboardUrl() },
      })
      .then(function (r) {
        vMsg.textContent = r.error
          ? "Could not send the email: " + A.explain(r.error)
          : "Confirmation email sent. Check your inbox.";
      })
      .catch(function () {
        vMsg.textContent = "Could not reach the server. Check your connection.";
      })
      .then(function () {
        setTimeout(function () {
          b.disabled = false;
        }, 30000); // cool-down so the button cannot be hammered
      });
  });
  $("vCheck").addEventListener("click", function () {
    vMsg.textContent = "Checking ...";
    sb.auth.refreshSession().then(function () {
      check().then(function () {
        if (user && !A.isVerified(user))
          vMsg.textContent = "Your email is not confirmed yet.";
      });
    });
  });
  $("vSignOut").addEventListener("click", logout);

  // ---- sites and stats ----------------------------------------------------
  function loadSites(selectId) {
    sb.from("sw_sites")
      .select("id,url,created_at")
      .order("created_at", { ascending: false })
      .then(function (r) {
        var sel = $("siteSel");
        sel.innerHTML = "";
        var sites = r.data || [];
        ctx.sites = sites;
        renderNotices();
        renderActivity();
        if (r.error) {
          $("siteSt").textContent =
            "Could not load your sites: " + r.error.message;
        }
        if (!sites.length) {
          var o = document.createElement("option");
          o.textContent = "No site connected yet";
          o.value = "";
          sel.appendChild(o);
        }
        sites.forEach(function (s) {
          var o = document.createElement("option");
          o.value = s.id;
          o.textContent = s.url;
          sel.appendChild(o);
        });
        if (selectId) sel.value = selectId;
        showSite();
      });
  }

  function showSite() {
    var id = $("siteSel").value,
      ids = ["sTotal", "s7", "sToday"];
    ids.forEach(function (i) {
      $(i).textContent = "-";
    });
    $("snip").value = id
      ? '<script>fetch("' +
        SUPABASE_URL +
        '/rest/v1/sw_visits",{method:"POST",headers:{apikey:"' +
        SUPABASE_ANON_KEY +
        '","Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({site_id:"' +
        id +
        '",path:location.pathname}),keepalive:true}).catch(function(){});<\/script>'
      : "Connect a URL first.";
    if (!id) return;
    var now = new Date(),
      day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    [
      ["sTotal", null],
      ["s7", new Date(now - 7 * 864e5)],
      ["sToday", day],
    ].forEach(function (x) {
      var q = sb
        .from("sw_visits")
        .select("id", { count: "exact", head: true })
        .eq("site_id", id);
      if (x[1]) q = q.gte("created_at", x[1].toISOString());
      q.then(function (r) {
        $(x[0]).textContent = r.error ? "?" : r.count;
      });
    });
  }

  $("siteSel").addEventListener("change", showSite);

  $("copy").addEventListener("click", function () {
    var t = $("snip");
    t.select();
    (navigator.clipboard
      ? navigator.clipboard.writeText(t.value)
      : Promise.reject()
    ).then(
      function () {
        $("copy").textContent = "Copied";
      },
      function () {
        document.execCommand("copy");
      },
    );
  });

  $("siteForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var st = $("siteSt"),
      u = this.elements.url.value.trim();
    if (!/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(u)) {
      st.textContent = "Enter a full URL that starts with http:// or https://.";
      return;
    }
    st.textContent = "Connecting ...";
    sb.from("sw_sites")
      .insert({ url: u })
      .select("id")
      .single()
      .then(function (r) {
        if (r.error) {
          st.textContent = "Could not connect the URL: " + r.error.message;
          return;
        }
        st.textContent =
          "Connected. Install the visit counter to start counting.";
        $("siteForm").reset();
        loadSites(r.data.id);
      });
  });

  // ---- account ------------------------------------------------------------
  function updateAccount(u) {
    var pv = A.provider(u);
    $("acEmail").textContent = u.email || "";
    $("acProv").textContent =
      pv === "email"
        ? "Email and password"
        : pv === "github"
          ? "GitHub"
          : pv.charAt(0).toUpperCase() + pv.slice(1);
    $("acVer").textContent = A.isVerified(u) ? "Verified" : "Not verified";
    $("acJoined").textContent = u.created_at
      ? new Date(u.created_at).toLocaleDateString()
      : "";
  }

  // ---- delete account -------------------------------------------------------
  var delDlg = $("delDlg"),
    delSt = $("delSt");
  function openDelete() {
    // Refresh first so we know whether an authenticator code is needed.
    refreshSecurity().then(function () {
      $("delForm").reset();
      delSt.textContent = "";
      $("delPwRow").hidden = A.provider(user) !== "email";
      $("delCodeRow").hidden = A.provider(user) !== "email" || !verifiedFactor();
      $("delOAuthRow").hidden = A.provider(user) === "email";
      delDlg.showModal();
    });
  }
  $("delOpen").addEventListener("click", openDelete);
  $("delCancel").addEventListener("click", function () {
    delDlg.close();
  });
  $("delReauth").addEventListener("click", function () {
    try {
      sessionStorage.setItem("sw-del", "1");
    } catch (e) {}
    delSt.textContent = "Redirecting ...";
    A.oauth(A.provider(user), A.dashboardUrl()).then(function (r) {
      if (r.error) delSt.textContent = "Could not sign in: " + r.error.message;
    });
  });
  function doDelete(session) {
    var go = $("delGo");
    go.disabled = true;
    delSt.textContent = "Deleting ...";
    fetch("/api/delete-account", {
      method: "POST",
      headers: { Authorization: "Bearer " + session.access_token },
    })
      .then(function (r) {
        return r
          .json()
          .catch(function () {
            return {};
          })
          .then(function (j) {
            return { ok: r.ok, status: r.status, j: j };
          });
      })
      .then(function (x) {
        if (!x.ok) {
          go.disabled = false;
          delSt.textContent =
            x.j.error === "reauth_required"
              ? "For your security, please verify your identity again."
              : x.j.error === "mfa_required"
                ? "Enter the 6-digit code from your authenticator app."
                : x.j.error === "not_configured" ||
                    x.j.error === "bad_server_key"
                  ? "Account deletion is not set up correctly on the server. The site owner needs to check the Vercel environment variables."
                  : "Could not delete the account. " +
                (x.status === 404
                  ? "The deletion service is not available here."
                  : "Please try again.");
          return;
        }
        leaving = true;
        return sb.auth.signOut({ scope: "local" }).then(function () {
          location.replace("index.html#deleted");
        });
      })
      .catch(function () {
        go.disabled = false;
        delSt.textContent =
          "Could not reach the server. Check your connection.";
      });
  }
  $("delForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!user) return;
    if ($("delConfirm").value.trim() !== "DELETE") {
      delSt.textContent = "Type DELETE to confirm.";
      return;
    }
    if (A.provider(user) !== "email") {
      sb.auth.getSession().then(function (r) {
        if (r.data.session) doDelete(r.data.session);
      });
      return;
    }
    var pw = $("delPw").value;
    if (!pw) {
      delSt.textContent = "Enter your password.";
      return;
    }
    var factor = verifiedFactor(),
      code = factor ? code6($("delCode").value) : null;
    if (factor && !code) {
      delSt.textContent = "Enter the 6-digit code.";
      return;
    }
    delSt.textContent = "Verifying ...";
    sb.auth
      .signInWithPassword({ email: user.email, password: pw })
      .then(function (r) {
        if (r.error || !r.data.session) {
          delSt.textContent = "The password is incorrect.";
          return;
        }
        if (!factor) return doDelete(r.data.session);
        // Signing in again drops the session to the password-only level, so prove
        // the second factor again before asking the server to delete anything.
        return sb.auth.mfa
          .challengeAndVerify({ factorId: factor.id, code: code })
          .then(function (v) {
            if (v.error) {
              delSt.textContent = "The code is not correct. Try again.";
              return;
            }
            return sb.auth.getSession().then(function (s) {
              if (s.data.session) doDelete(s.data.session);
            });
          });
      })
      .catch(function () {
        delSt.textContent =
          "Could not reach the server. Check your connection.";
      });
  });


  // ---- security: MFA, sessions, activity, notices -------------------------
  // Everything below is read from Supabase (auth.mfa.*, getSession, getUser,
  // signOut scopes) or from the user's own sw_sites rows. Nothing is invented.
  function li(cls, label, value) {
    var el = document.createElement("li");
    if (cls) el.className = cls;
    if (cls) el.appendChild(document.createElement("i"));
    var s = document.createElement("span");
    s.textContent = label;
    el.appendChild(s);
    if (value) {
      var e = document.createElement("em");
      e.textContent = value;
      el.appendChild(e);
    }
    return el;
  }
  function fmt(d) {
    var t = d ? new Date(d) : null;
    return t && !isNaN(t) ? t.toLocaleString() : "";
  }
  function providerName(pv) {
    return pv === "email"
      ? "Email and password"
      : pv === "github"
        ? "GitHub"
        : pv.charAt(0).toUpperCase() + pv.slice(1);
  }
  function verifiedFactor() {
    return ctx.factors.filter(function (f) {
      return f.status === "verified";
    })[0];
  }
  function refreshSecurity() {
    return Promise.all([
      sb.auth.mfa.listFactors(),
      sb.auth.mfa.getAuthenticatorAssuranceLevel(),
      sb.auth.getSession(),
    ]).then(function (r) {
      ctx.factors = (r[0].data && r[0].data.all) || [];
      ctx.aal = r[1].data && r[1].data.currentLevel;
      ctx.session = r[2].data && r[2].data.session;
      renderMfa();
      renderSessions();
      renderNotices();
      renderActivity();
    });
  }
  function renderMfa() {
    var on = !!verifiedFactor();
    $("mfaStatus").textContent = on
      ? "Two-factor authentication is on."
      : "Two-factor authentication is off.";
    $("mfaStart").hidden = on;
    $("mfaOff").hidden = !on;
    if (on) $("mfaEnroll").hidden = true;
  }
  function renderSessions() {
    $("seProv").textContent = providerName(A.provider(user));
    $("seLast").textContent = fmt(user.last_sign_in_at);
    $("seAal").textContent =
      ctx.aal === "aal2"
        ? "Password and authenticator app"
        : "Password only";
  }
  function renderNotices() {
    var ul = $("notices");
    ul.innerHTML = "";
    if (verifiedFactor())
      ul.appendChild(li("good", "Two-factor authentication is on."));
    else
      ul.appendChild(
        li(
          "warn",
          "Two-factor authentication is off. Turn it on to protect your account.",
        ),
      );
    if (!ctx.sites.length)
      ul.appendChild(
        li(
          "warn",
          "No site is connected yet. Connect a URL to start counting visits.",
        ),
      );
  }
  function renderActivity() {
    if (!user) return;
    var ev = [];
    function add(label, when, extra) {
      if (when) ev.push({ l: label, t: new Date(when), x: extra });
    }
    add("Account created", user.created_at);
    add("Email confirmed", user.email_confirmed_at);
    add("Last sign-in", user.last_sign_in_at);
    ctx.factors.forEach(function (f) {
      if (f.status === "verified") add("Authenticator app added", f.created_at);
    });
    ctx.sites.forEach(function (s) {
      add("Site connected", s.created_at, s.url);
    });
    ev.sort(function (a, b) {
      return b.t - a.t;
    });
    var ul = $("actList");
    ul.innerHTML = "";
    ev.slice(0, 15).forEach(function (e) {
      ul.appendChild(
        li("", e.l, (e.x ? e.x + " \u00b7 " : "") + fmt(e.t)),
      );
    });
  }
  function code6(v) {
    return /^\d{6}$/.test(v.trim()) ? v.trim() : null;
  }

  // Turn on: enroll a TOTP factor, show the QR code, then verify one code.
  var enrolling = null;
  $("mfaStart").addEventListener("click", function () {
    var st = $("mfaSt");
    st.textContent = "Checking ...";
    // Remove abandoned, never-verified factors from earlier attempts first.
    Promise.all(
      ctx.factors
        .filter(function (f) {
          return f.status !== "verified";
        })
        .map(function (f) {
          return sb.auth.mfa.unenroll({ factorId: f.id });
        }),
    )
      .then(function () {
        return sb.auth.mfa.enroll({
          factorType: "totp",
          friendlyName: "Shar Works " + Date.now(),
        });
      })
      .then(function (r) {
        if (r.error) {
          st.textContent = "Could not start setup: " + r.error.message;
          return;
        }
        enrolling = r.data.id;
        $("mfaQr").src = r.data.totp.qr_code;
        $("mfaSecret").textContent = r.data.totp.secret;
        $("mfaCode").value = "";
        $("mfaEnroll").hidden = false;
        $("mfaStart").hidden = true;
        st.textContent = "";
        $("mfaCode").focus();
      })
      .catch(function () {
        st.textContent = "Could not reach the server. Check your connection.";
      });
  });
  $("mfaCancel").addEventListener("click", function () {
    var id = enrolling;
    enrolling = null;
    $("mfaEnroll").hidden = true;
    $("mfaSt").textContent = "";
    if (id) sb.auth.mfa.unenroll({ factorId: id }).then(refreshSecurity);
  });
  $("mfaEnroll").addEventListener("submit", function (e) {
    e.preventDefault();
    var st = $("mfaSt"),
      c = code6($("mfaCode").value);
    if (!c || !enrolling) {
      st.textContent = "Enter the 6-digit code.";
      return;
    }
    st.textContent = "Checking ...";
    sb.auth.mfa
      .challengeAndVerify({ factorId: enrolling, code: c })
      .then(function (r) {
        if (r.error) {
          st.textContent = "The code is not correct. Try again.";
          return;
        }
        enrolling = null;
        $("mfaEnroll").hidden = true;
        st.textContent = "Two-factor authentication is now on.";
        return refreshSecurity();
      })
      .catch(function () {
        st.textContent = "Could not reach the server. Check your connection.";
      });
  });

  // Turn off: a valid code proves the user holds the device, then unenroll.
  $("mfaOff").addEventListener("submit", function (e) {
    e.preventDefault();
    var st = $("mfaSt"),
      f = verifiedFactor(),
      c = code6($("mfaOffCode").value);
    if (!f) return;
    if (!c) {
      st.textContent = "Enter the 6-digit code to turn it off.";
      return;
    }
    st.textContent = "Checking ...";
    sb.auth.mfa
      .challengeAndVerify({ factorId: f.id, code: c })
      .then(function (r) {
        if (r.error) {
          st.textContent = "The code is not correct. Try again.";
          return;
        }
        return sb.auth.mfa.unenroll({ factorId: f.id }).then(function (u) {
          if (u.error) {
            st.textContent = "Could not turn it off: " + u.error.message;
            return;
          }
          $("mfaOffCode").value = "";
          st.textContent = "Two-factor authentication is now off.";
          return refreshSecurity();
        });
      })
      .catch(function () {
        st.textContent = "Could not reach the server. Check your connection.";
      });
  });

  // MFA challenge shown at sign-in when the account has an authenticator app.
  $("mfaGateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var st = $("mfaGateSt"),
      c = code6($("mfaGateCode").value);
    if (!c) {
      st.textContent = "Enter the 6-digit code.";
      return;
    }
    sb.auth.mfa.listFactors().then(function (r) {
      var f = ((r.data && r.data.totp) || [])[0];
      if (!f) {
        st.textContent = "No authenticator app found for this account.";
        return;
      }
      st.textContent = "Checking ...";
      sb.auth.mfa
        .challengeAndVerify({ factorId: f.id, code: c })
        .then(function (v) {
          if (v.error) {
            st.textContent = "The code is not correct. Try again.";
            return;
          }
          $("mfaGateCode").value = "";
          st.textContent = "";
          check();
        })
        .catch(function () {
          st.textContent =
            "Could not reach the server. Check your connection.";
        });
    });
  });
  $("mfaGateOut").addEventListener("click", function () {
    logout();
  });

  // Session management: Supabase signOut scopes.
  $("soOthers").addEventListener("click", function () {
    var st = $("sessSt");
    st.textContent = "Signing out ...";
    sb.auth.signOut({ scope: "others" }).then(function (r) {
      st.textContent = r.error
        ? "Could not sign out other devices: " + r.error.message
        : "Signed out on all other devices.";
    });
  });
  $("soAll").addEventListener("click", function () {
    leaving = true;
    sb.auth.signOut({ scope: "global" }).then(function () {
      location.replace("index.html");
    });
  });

  // ---- log out ------------------------------------------------------------
  function logout() {
    leaving = true;
    // "local" ends this browser's session only; "Sign out everywhere" is separate.
    sb.auth.signOut({ scope: "local" }).then(function () {
      location.replace("index.html");
    });
  }
  $("logout").addEventListener("click", logout);

  // ---- go ------------------------------------------------------------------
  (function urlError() {
    var q = new URLSearchParams(location.search),
      h = new URLSearchParams(location.hash.slice(1));
    var why = h.get("error_description") || q.get("error_description");
    if (why) {
      history.replaceState(null, "", location.pathname);
      flash("Sign-in failed: ");
      $("flash").appendChild(document.createTextNode(why.slice(0, 200)));
    }
  })();
  check();
  sb.auth.onAuthStateChange(function (event, session) {
    if (!session) toLogin(); // signed out here or in another tab
  });
})();
