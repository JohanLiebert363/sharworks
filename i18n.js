// Language switcher: English (default), Serbian (Latin script), German.
// Each row: [English text exactly as in index.html, Serbian, German].
(function () {
  var T = [
    ["What we do", "Šta radimo", "Was wir tun"],
    ["Team", "Tim", "Team"],
    ["Login", "Prijava", "Anmelden"],
    ["Dashboard", "Kontrolna tabla", "Dashboard"],
    [
      "Secure your company with",
      "Zaštitite svoju kompaniju uz",
      "Schützen Sie Ihr Unternehmen mit",
    ],
    [
      "practical, layered",
      "praktičnu, slojevitu",
      "praktischem, mehrschichtigem",
    ],
    [
      "cybersecurity protection.",
      "zaštitu u oblasti sajber bezbednosti.",
      "Cybersicherheitsschutz.",
    ],
    [
      "Shar Works is a developing cybersecurity team. We help organizations see where their network, devices and accounts are exposed, and we explain in plain language what to fix first.",
      "Shar Works je tim za sajber bezbednost u razvoju. Pomažemo organizacijama da vide gde su njihova mreža, uređaji i nalozi izloženi, a jednostavnim jezikom objašnjavamo šta prvo treba popraviti.",
      "Shar Works ist ein Cybersicherheits-Team im Aufbau. Wir helfen Organisationen zu erkennen, wo ihr Netzwerk, ihre Geräte und Konten angreifbar sind, und erklären in einfacher Sprache, was zuerst behoben werden sollte.",
    ],
    [
      "Ask us a question",
      "Postavite nam pitanje",
      "Stellen Sie uns eine Frage",
    ],
    ["Our services", "Naše usluge", "Unsere Leistungen"],
    ["Meet the team", "Upoznajte tim", "Lernen Sie das Team kennen"],
    ["Connect your URL", "Povežite svoj URL", "URL verbinden"],
    ["sample", "primer", "Beispiel"],
    [
      "Fix list ready. Most important first.",
      "Lista popravki je spremna. Najvažnije prvo.",
      "Liste der Korrekturen bereit. Das Wichtigste zuerst.",
    ],
    [
      "Illustration only, not real client data.",
      "Samo ilustracija, nisu stvarni podaci klijenata.",
      "Nur zur Illustration, keine echten Kundendaten.",
    ],
    [
      "Adem, Edin, Emir and Ema: four people, one goal, clear security advice.",
      "Adem, Edin, Emir i Ema: četvoro ljudi, jedan cilj, jasni saveti o bezbednosti.",
      "Adem, Edin, Emir und Ema: vier Menschen, ein Ziel, klare Sicherheitsberatung.",
    ],
    ["Network protection", "Zaštita mreže", "Netzwerkschutz"],
    [
      "Network security assessments",
      "Procene bezbednosti mreže",
      "Netzwerk-Sicherheitsbewertungen",
    ],
    [
      "Port and service exposure checks",
      "Provere izloženosti portova i servisa",
      "Prüfung der Erreichbarkeit von Ports und Diensten",
    ],
    [
      "Firewall configuration and security recommendations",
      "Konfiguracija zaštitnog zida i bezbednosne preporuke",
      "Firewall-Konfiguration und Sicherheitsempfehlungen",
    ],
    [
      "DDoS protection strategies and mitigation guidance (we advise; we do not run our own mitigation infrastructure)",
      "Strategije zaštite od DDoS napada i smernice za ublažavanje (savetujemo; ne upravljamo sopstvenom infrastrukturom za ublažavanje)",
      "DDoS-Schutzstrategien und Hinweise zur Abwehr (wir beraten; wir betreiben keine eigene Abwehr-Infrastruktur)",
    ],
    [
      "Finding vulnerabilities in publicly accessible infrastructure",
      "Pronalaženje ranjivosti u javno dostupnoj infrastrukturi",
      "Schwachstellen in öffentlich erreichbarer Infrastruktur finden",
    ],
    [
      "Network monitoring recommendations",
      "Preporuke za nadzor mreže",
      "Empfehlungen zur Netzwerküberwachung",
    ],
    [
      "Device and account protection",
      "Zaštita uređaja i naloga",
      "Geräte- und Kontoschutz",
    ],
    [
      "Endpoint security for computers and mobile devices",
      "Zaštita računara i mobilnih uređaja",
      "Endpoint-Sicherheit für Computer und Mobilgeräte",
    ],
    [
      "Account security assessments",
      "Procene bezbednosti naloga",
      "Sicherheitsbewertungen von Konten",
    ],
    [
      "Multi-factor authentication (MFA)",
      "Višefaktorska autentifikacija (MFA)",
      "Multi-Faktor-Authentifizierung (MFA)",
    ],
    [
      "Password security and access management",
      "Bezbednost lozinki i upravljanje pristupom",
      "Passwortsicherheit und Zugriffsverwaltung",
    ],
    [
      "Software updates and vulnerability management",
      "Ažuriranje softvera i upravljanje ranjivostima",
      "Software-Updates und Schwachstellenmanagement",
    ],
    [
      "Incident response",
      "Odgovor na incidente",
      "Reaktion auf Sicherheitsvorfälle",
    ],
    [
      "Security incident assessment",
      "Procena bezbednosnog incidenta",
      "Bewertung von Sicherheitsvorfällen",
    ],
    [
      "Initial investigation and analysis",
      "Početna istraga i analiza",
      "Erste Untersuchung und Analyse",
    ],
    [
      "Identifying potential compromises",
      "Prepoznavanje mogućih kompromitacija",
      "Erkennen möglicher Kompromittierungen",
    ],
    [
      "Incident response planning",
      "Planiranje odgovora na incidente",
      "Planung der Reaktion auf Vorfälle",
    ],
    [
      "Recovery recommendations",
      "Preporuke za oporavak",
      "Empfehlungen zur Wiederherstellung",
    ],
    [
      "Improving your security after an incident",
      "Unapređenje bezbednosti nakon incidenta",
      "Sicherheit nach einem Vorfall verbessern",
    ],
    [
      "Admin panel security review",
      "Provera bezbednosti admin panela",
      "Sicherheitsprüfung des Admin-Panels",
    ],
    [
      "The admin panel is the most valuable way into your website or app, so it is the first place an attacker looks. We check how well yours is protected and give you a prioritized list of what to change.",
      "Admin panel je najvrednija ulazna tačka u vaš sajt ili aplikaciju, pa ga napadač prvo proverava. Proveravamo koliko je vaš zaštićen i dajemo vam listu izmena po prioritetu.",
      "Das Admin-Panel ist der wertvollste Zugang zu Ihrer Website oder App und damit die erste Stelle, die Angreifer prüfen. Wir prüfen, wie gut Ihres geschützt ist, und geben Ihnen eine nach Priorität sortierte Liste der nötigen Änderungen.",
    ],
    [
      "Get your admin panel reviewed",
      "Proverite svoj admin panel",
      "Admin-Panel prüfen lassen",
    ],
    [
      "Whether the admin login can be reached from the public internet",
      "Da li je admin prijava dostupna sa javnog interneta",
      "Ob der Admin-Login aus dem öffentlichen Internet erreichbar ist",
    ],
    [
      "Login protection: multi-factor authentication, password rules, lockout and rate limiting",
      "Zaštita prijave: višefaktorska autentifikacija, pravila za lozinke, zaključavanje i ograničavanje broja pokušaja",
      "Anmeldeschutz: Multi-Faktor-Authentifizierung, Passwortregeln, Sperrung und Ratenbegrenzung",
    ],
    [
      "Roles and permissions: who can do what",
      "Uloge i dozvole: ko šta sme da radi",
      "Rollen und Berechtigungen: wer was tun darf",
    ],
    [
      "Session handling and logout behaviour",
      "Rukovanje sesijama i ponašanje pri odjavi",
      "Sitzungsverwaltung und Abmeldeverhalten",
    ],
    [
      "Default or weak credentials and outdated admin software",
      "Podrazumevani ili slabi pristupni podaci i zastareli admin softver",
      "Standard- oder schwache Zugangsdaten und veraltete Admin-Software",
    ],
    [
      "Recommendations for logging admin actions",
      "Preporuke za evidentiranje admin radnji",
      "Empfehlungen zur Protokollierung von Admin-Aktionen",
    ],
    [
      "Request a security check",
      "Zatražite bezbednosnu proveru",
      "Sicherheitsprüfung anfragen",
    ],
    ["The team", "Tim", "Das Team"],
    [
      "Aspiring web and software developer",
      "Web i softverski programer u usponu",
      "Angehender Web- und Softwareentwickler",
    ],
    [
      "Learning web and software development, with a focus on building websites and software applications.",
      "Uči web i softverski razvoj, sa fokusom na izradu sajtova i softverskih aplikacija.",
      "Lernt Web- und Softwareentwicklung mit Schwerpunkt auf dem Bau von Websites und Softwareanwendungen.",
    ],
    [
      "Cybersecurity and software developer",
      "Programer za sajber bezbednost i softver",
      "Entwickler für Cybersicherheit und Software",
    ],
    [
      "Works in Python and C++ and is interested in networking, Linux, infrastructure and security. Builds technical projects and keeps expanding his cybersecurity knowledge.",
      "Radi u Pythonu i C++-u, a zanimaju ga mreže, Linux, infrastruktura i bezbednost. Pravi tehničke projekte i stalno proširuje znanje o sajber bezbednosti.",
      "Arbeitet mit Python und C++ und interessiert sich für Netzwerke, Linux, Infrastruktur und Sicherheit. Baut technische Projekte und erweitert ständig sein Wissen über Cybersicherheit.",
    ],
    [
      "Hardware and software developer in training",
      "Programer hardvera i softvera na obuci",
      "Hardware- und Softwareentwickler in Ausbildung",
    ],
    [
      "Learning hardware and software development, with an interest in computer systems, electronics and software.",
      "Uči razvoj hardvera i softvera, sa interesovanjem za računarske sisteme, elektroniku i softver.",
      "Lernt Hardware- und Softwareentwicklung mit Interesse an Computersystemen, Elektronik und Software.",
    ],
    [
      "Software engineer, operations and client support",
      "Softverski inženjer, operacije i podrška klijentima",
      "Softwareingenieurin, Betrieb und Kundensupport",
    ],
    [
      "Holds a degree in Software Engineering and has experience in business management and customer support. Brings software knowledge, organization and client communication to the team.",
      "Ima diplomu iz softverskog inženjerstva i iskustvo u poslovnom menadžmentu i podršci korisnicima. Timu donosi softversko znanje, organizaciju i komunikaciju sa klijentima.",
      "Hat einen Abschluss in Software Engineering und Erfahrung in Betriebsführung und Kundensupport. Bringt Softwarewissen, Organisation und Kundenkommunikation ins Team.",
    ],
    ["Your dashboard", "Vaša kontrolna tabla", "Ihr Dashboard"],
    ["Log out", "Odjava", "Abmelden"],
    [
      "Website or app URL",
      "URL sajta ili aplikacije",
      "URL der Website oder App",
    ],
    ["Connect URL", "Poveži URL", "URL verbinden"],
    ["Connected site", "Povezani sajt", "Verbundene Website"],
    ["total visits", "ukupno poseta", "Besuche gesamt"],
    ["last 7 days", "poslednjih 7 dana", "letzte 7 Tage"],
    ["today", "danas", "heute"],
    [
      "Install the visit counter",
      "Instalirajte brojač poseta",
      "Besucherzähler installieren",
    ],
    [
      "Paste this before the closing body tag of your site. Visits are counted only after it is installed.",
      "Nalepite ovo pre završnog body taga na vašem sajtu. Posete se broje tek nakon instalacije.",
      "Fügen Sie dies vor dem schließenden Body-Tag Ihrer Website ein. Besuche werden erst nach der Installation gezählt.",
    ],
    ["Copy snippet", "Kopiraj kod", "Code kopieren"],
    ["Copied", "Kopirano", "Kopiert"],
    ["placeholder", "rezervisano mesto", "Platzhalter"],
    ["Not scanned yet", "Još nije skenirano", "Noch nicht geprüft"],
    ["DDoS protection", "Zaštita od DDoS napada", "DDoS-Schutz"],
    [
      "Two-factor authentication (2FA)",
      "Dvofaktorska autentifikacija (2FA)",
      "Zwei-Faktor-Authentifizierung (2FA)",
    ],
    [
      "SQL injection protection",
      "Zaštita od SQL injekcije",
      "Schutz vor SQL-Injection",
    ],
    [
      "Cross-site scripting (XSS) protection",
      "Zaštita od cross-site scripting (XSS) napada",
      "Schutz vor Cross-Site-Scripting (XSS)",
    ],
    ["HTTPS and certificate", "HTTPS i sertifikat", "HTTPS und Zertifikat"],
    [
      "Login rate limiting",
      "Ograničavanje broja pokušaja prijave",
      "Ratenbegrenzung bei der Anmeldung",
    ],
    [
      "This checklist is a placeholder. No scan runs yet, and nothing here changes your site.",
      "Ova lista je samo rezervisano mesto. Skeniranje se još ne pokreće i ništa ovde ne menja vaš sajt.",
      "Diese Checkliste ist ein Platzhalter. Es läuft noch keine Prüfung, und nichts hier verändert Ihre Website.",
    ],
    [
      "No site connected yet",
      "Još nijedan sajt nije povezan",
      "Noch keine Website verbunden",
    ],
    [
      "Ask a security question or start a discussion. Your message is sent to our team by email, and we reply to the address you give.",
      "Postavite pitanje o bezbednosti ili započnite diskusiju. Vaša poruka se šalje našem timu e-poštom, a mi odgovaramo na adresu koju navedete.",
      "Stellen Sie eine Sicherheitsfrage oder starten Sie eine Diskussion. Ihre Nachricht wird per E-Mail an unser Team gesendet, und wir antworten an die angegebene Adresse.",
    ],
    ["Name", "Ime", "Name"],
    ["Your email", "Vaš e-mail", "Ihre E-Mail"],
    ["Topic", "Tema", "Thema"],
    ["Question", "Pitanje", "Frage"],
    [
      "Suspicious email or link",
      "Sumnjiv e-mail ili link",
      "Verdächtige E-Mail oder Link",
    ],
    ["Something else", "Nešto drugo", "Etwas anderes"],
    ["Message", "Poruka", "Nachricht"],
    ["Send post", "Pošalji objavu", "Beitrag senden"],
    [
      "Please do not post passwords or private company data.",
      "Molimo vas da ne objavljujete lozinke ni privatne podatke kompanije.",
      "Bitte keine Passwörter oder privaten Firmendaten posten.",
    ],
    [
      "Posts you sent from this browser:",
      "Objave poslate iz ovog pregledača:",
      "Von diesem Browser gesendete Beiträge:",
    ],
    [
      "No posts yet. Send the first one.",
      "Još nema objava. Pošaljite prvu.",
      "Noch keine Beiträge. Senden Sie den ersten.",
    ],
    ["Email", "E-mail", "E-Mail"],
    [
      "Password (8+ characters)",
      "Lozinka (8+ karaktera)",
      "Passwort (8+ Zeichen)",
    ],
    ["Log in", "Prijavi se", "Anmelden"],
    ["Create account", "Napravi nalog", "Konto erstellen"],
    ["Cancel", "Otkaži", "Abbrechen"],
    ["Continue with Google", "Nastavi preko Google-a", "Weiter mit Google"],
    ["Continue with GitHub", "Nastavi preko GitHub-a", "Weiter mit GitHub"],
    ["or", "ili", "oder"],
    [
      "Resend confirmation email",
      "Ponovo pošalji potvrdni e-mail",
      "Bestätigungs-E-Mail erneut senden",
    ],
    ["Back to login", "Nazad na prijavu", "Zurück zur Anmeldung"],
    ["Sign out", "Odjavi se", "Abmelden"],
    [
      "Your email address is not confirmed yet. Check your inbox (and spam folder) or request a new email.",
      "Vaša e-adresa još nije potvrđena. Proverite prijemno sanduče (i spam) ili zatražite novi e-mail.",
      "Ihre E-Mail-Adresse ist noch nicht bestätigt. Prüfen Sie Ihren Posteingang (und Spam-Ordner) oder fordern Sie eine neue E-Mail an.",
    ],
    [
      "Please confirm your email address to use the dashboard.",
      "Potvrdite e-adresu da biste koristili kontrolnu tablu.",
      "Bitte bestätigen Sie Ihre E-Mail-Adresse, um das Dashboard zu nutzen.",
    ],
    [
      "Account created. We sent a confirmation link to your email. Open it to finish signing up.",
      "Nalog je napravljen. Poslali smo link za potvrdu na vaš e-mail. Otvorite ga da završite registraciju.",
      "Konto erstellt. Wir haben einen Bestätigungslink an Ihre E-Mail gesendet. Öffnen Sie ihn, um die Registrierung abzuschließen.",
    ],
    [
      "This confirmation link has expired or is invalid. Enter your email to get a new one.",
      "Link za potvrdu je istekao ili nije ispravan. Unesite e-adresu da dobijete novi.",
      "Der Bestätigungslink ist abgelaufen oder ungültig. Geben Sie Ihre E-Mail ein, um einen neuen zu erhalten.",
    ],
    [
      "Confirmation email sent. Check your inbox.",
      "Potvrdni e-mail je poslat. Proverite prijemno sanduče.",
      "Bestätigungs-E-Mail gesendet. Prüfen Sie Ihren Posteingang.",
    ],
    [
      "Enter a valid email address.",
      "Unesite ispravnu e-adresu.",
      "Geben Sie eine gültige E-Mail-Adresse ein.",
    ],
    [
      "Could not send the email: ",
      "Slanje e-maila nije uspelo: ",
      "E-Mail konnte nicht gesendet werden: ",
    ],
    ["Sending ...", "Slanje ...", "Wird gesendet ..."],
    ["Redirecting ...", "Preusmeravanje ...", "Weiterleitung ..."],
    [
      "Could not sign in: ",
      "Prijava nije uspela: ",
      "Anmeldung fehlgeschlagen: ",
    ],
    [
      "Sign-in was cancelled or denied.",
      "Prijava je otkazana ili odbijena.",
      "Anmeldung wurde abgebrochen oder verweigert.",
    ],
    ["Logging in ...", "Prijavljivanje ...", "Anmeldung läuft ..."],
    [
      "Creating account ...",
      "Pravljenje naloga ...",
      "Konto wird erstellt ...",
    ],
    [
      "Could not log in: ",
      "Prijava nije uspela: ",
      "Anmeldung fehlgeschlagen: ",
    ],
    [
      "Could not create account: ",
      "Pravljenje naloga nije uspelo: ",
      "Konto konnte nicht erstellt werden: ",
    ],
    [
      "Enter a valid email and a password of 8 or more characters.",
      "Unesite ispravnu e-adresu i lozinku od 8 ili više karaktera.",
      "Geben Sie eine gültige E-Mail-Adresse und ein Passwort mit mindestens 8 Zeichen ein.",
    ],
    [
      "Could not reach the server. Check your connection.",
      "Server nije dostupan. Proverite vezu.",
      "Server nicht erreichbar. Prüfen Sie Ihre Verbindung.",
    ],
    [
      "Login is not set up yet: the Supabase URL and key are missing from config.js.",
      "Prijava još nije podešena: Supabase URL i ključ nedostaju u config.js.",
      "Anmeldung ist noch nicht eingerichtet: Supabase-URL und Schlüssel fehlen in config.js.",
    ],
    [
      "Log in to connect your URL.",
      "Prijavite se da biste povezali svoj URL.",
      "Melden Sie sich an, um Ihre URL zu verbinden.",
    ],
    [
      "Enter a full URL that starts with http:// or https://.",
      "Unesite pun URL koji počinje sa http:// ili https://.",
      "Geben Sie eine vollständige URL ein, die mit http:// oder https:// beginnt.",
    ],
    ["Connecting ...", "Povezivanje ...", "Verbindung wird hergestellt ..."],
    [
      "Could not connect the URL: ",
      "Povezivanje URL-a nije uspelo: ",
      "URL konnte nicht verbunden werden: ",
    ],
    [
      "Connected. Install the visit counter to start counting.",
      "Povezano. Instalirajte brojač poseta da počne brojanje.",
      "Verbunden. Installieren Sie den Besucherzähler, um mit dem Zählen zu beginnen.",
    ],
    [
      "Could not load your sites: ",
      "Učitavanje vaših sajtova nije uspelo: ",
      "Ihre Websites konnten nicht geladen werden: ",
    ],
    [
      "Fill in your name, a valid email and a message.",
      "Unesite ime, ispravnu e-adresu i poruku.",
      "Geben Sie Name, gültige E-Mail und Nachricht ein.",
    ],
    [
      "The forum is not set up yet: the Web3Forms key is missing from config.js.",
      "Forum još nije podešen: Web3Forms ključ nedostaje u config.js.",
      "Das Forum ist noch nicht eingerichtet: Der Web3Forms-Schlüssel fehlt in config.js.",
    ],
    [
      "Sent. We will reply by email.",
      "Poslato. Odgovorićemo e-poštom.",
      "Gesendet. Wir antworten per E-Mail.",
    ],
    [
      "Your message was not sent. ",
      "Vaša poruka nije poslata. ",
      "Ihre Nachricht wurde nicht gesendet. ",
    ],
    [
      "Check your connection. ",
      "Proverite vezu. ",
      "Prüfen Sie Ihre Verbindung. ",
    ],
    [
      "Please try again.",
      "Pokušajte ponovo.",
      "Bitte versuchen Sie es erneut.",
    ],
    ["Account", "Nalog", "Konto"],
    ["Sign-in method", "Način prijave", "Anmeldemethode"],
    ["Email status", "Status e-maila", "E-Mail-Status"],
    ["Member since", "Član od", "Mitglied seit"],
    ["Email and password", "E-mail i lozinka", "E-Mail und Passwort"],
    ["Verified", "Potvrđeno", "Bestätigt"],
    ["Not verified", "Nije potvrđeno", "Nicht bestätigt"],
    ["Delete account", "Obriši nalog", "Konto löschen"],
    [
      "Permanently delete your account and everything connected to it. This cannot be undone.",
      "Trajno obrišite svoj nalog i sve što je povezano s njim. Ovo se ne može poništiti.",
      "Löschen Sie Ihr Konto und alles, was damit verbunden ist, dauerhaft. Dies kann nicht rückgängig gemacht werden.",
    ],
    [
      "This permanently deletes your account, your connected sites and their visit data. It cannot be undone.",
      "Ovo trajno briše vaš nalog, povezane sajtove i podatke o njihovim posetama. Ovo se ne može poništiti.",
      "Dadurch werden Ihr Konto, Ihre verbundenen Websites und deren Besuchsdaten dauerhaft gelöscht. Dies kann nicht rückgängig gemacht werden.",
    ],
    ["Confirm your password", "Potvrdite lozinku", "Passwort bestätigen"],
    [
      "You signed in with a provider. Verify your identity again before deleting:",
      "Prijavili ste se preko provajdera. Ponovo potvrdite identitet pre brisanja:",
      "Sie haben sich über einen Anbieter angemeldet. Bestätigen Sie vor dem Löschen erneut Ihre Identität:",
    ],
    ["Verify again", "Potvrdi ponovo", "Erneut bestätigen"],
    [
      "Type DELETE to confirm",
      "Ukucajte DELETE za potvrdu",
      "Geben Sie DELETE zur Bestätigung ein",
    ],
    [
      "Delete my account permanently",
      "Trajno obriši moj nalog",
      "Mein Konto dauerhaft löschen",
    ],
    [
      "Type DELETE to confirm.",
      "Ukucajte DELETE da potvrdite.",
      "Geben Sie DELETE zur Bestätigung ein.",
    ],
    ["Enter your password.", "Unesite lozinku.", "Geben Sie Ihr Passwort ein."],
    ["Verifying ...", "Provera ...", "Überprüfung ..."],
    [
      "The password is incorrect.",
      "Lozinka nije ispravna.",
      "Das Passwort ist falsch.",
    ],
    ["Deleting ...", "Brisanje ...", "Wird gelöscht ..."],
    [
      "For your security, please verify your identity again.",
      "Zbog vaše bezbednosti, ponovo potvrdite identitet.",
      "Bitte bestätigen Sie aus Sicherheitsgründen erneut Ihre Identität.",
    ],
    [
      "Could not delete the account. ",
      "Brisanje naloga nije uspelo. ",
      "Das Konto konnte nicht gelöscht werden. ",
    ],
    [
      "The deletion service is not available here.",
      "Usluga brisanja nije dostupna ovde.",
      "Der Löschdienst ist hier nicht verfügbar.",
    ],
    [
      "Your account was deleted permanently.",
      "Vaš nalog je trajno obrisan.",
      "Ihr Konto wurde dauerhaft gelöscht.",
    ],
    ["Main", "Glavna navigacija", "Hauptnavigation"],
    [
      "Shar Works – Cybersecurity",
      "Shar Works – Sajber bezbednost",
      "Shar Works – Cybersicherheit",
    ],
    ["Home", "Početna", "Startseite"],
    [
      "Checking your session ...",
      "Provera sesije ...",
      "Sitzung wird überprüft ...",
    ],
    [
      "Could not confirm your session. Check your connection and reload the page.",
      "Sesiju nije moguće potvrditi. Proverite vezu i ponovo učitajte stranicu.",
      "Die Sitzung konnte nicht bestätigt werden. Prüfen Sie Ihre Verbindung und laden Sie die Seite neu.",
    ],
    [
      "The dashboard is not set up yet: the Supabase URL and key are missing from config.js, or the Supabase script could not load.",
      "Kontrolna tabla još nije podešena: Supabase URL i ključ nedostaju u config.js ili se Supabase skripta nije učitala.",
      "Das Dashboard ist noch nicht eingerichtet: Supabase-URL und -Schlüssel fehlen in config.js oder das Supabase-Skript konnte nicht geladen werden.",
    ],
    [
      "I have confirmed my email",
      "Potvrdio/la sam e-mail",
      "Ich habe meine E-Mail bestätigt",
    ],
    ["Checking ...", "Provera ...", "Überprüfung ..."],
    [
      "Your email is not confirmed yet.",
      "Vaš e-mail još nije potvrđen.",
      "Ihre E-Mail ist noch nicht bestätigt.",
    ],
    [
      "Dashboard – Shar Works",
      "Kontrolna tabla – Shar Works",
      "Dashboard – Shar Works",
    ],
    [
      "Notices",
      "Obaveštenja",
      "Hinweise",
    ],
    [
      "These notices are worked out from your real account status. They are not sent by email.",
      "Ova obaveštenja se izračunavaju iz stvarnog stanja vašeg naloga. Ne šalju se e-poštom.",
      "Diese Hinweise werden aus dem tatsächlichen Status Ihres Kontos berechnet. Sie werden nicht per E-Mail gesendet.",
    ],
    [
      "Two-factor authentication",
      "Dvofaktorska autentifikacija",
      "Zwei-Faktor-Authentifizierung",
    ],
    [
      "Protect your account with a code from an authenticator app, such as Google Authenticator, Authy or 1Password.",
      "Zaštitite nalog kodom iz aplikacije za autentifikaciju, kao što su Google Authenticator, Authy ili 1Password.",
      "Schützen Sie Ihr Konto mit einem Code aus einer Authenticator-App, z. B. Google Authenticator, Authy oder 1Password.",
    ],
    [
      "Two-factor authentication is on.",
      "Dvofaktorska autentifikacija je uključena.",
      "Die Zwei-Faktor-Authentifizierung ist aktiviert.",
    ],
    [
      "Two-factor authentication is off.",
      "Dvofaktorska autentifikacija je isključena.",
      "Die Zwei-Faktor-Authentifizierung ist deaktiviert.",
    ],
    [
      "Two-factor authentication is off. Turn it on to protect your account.",
      "Dvofaktorska autentifikacija je isključena. Uključite je da zaštitite nalog.",
      "Die Zwei-Faktor-Authentifizierung ist deaktiviert. Aktivieren Sie sie, um Ihr Konto zu schützen.",
    ],
    [
      "No site is connected yet. Connect a URL to start counting visits.",
      "Još nijedan sajt nije povezan. Povežite URL da biste počeli da brojite posete.",
      "Es ist noch keine Website verbunden. Verbinden Sie eine URL, um Besuche zu zählen.",
    ],
    [
      "Set up two-factor authentication",
      "Podesi dvofaktorsku autentifikaciju",
      "Zwei-Faktor-Authentifizierung einrichten",
    ],
    [
      "Scan this QR code with your authenticator app",
      "Skenirajte ovaj QR kod aplikacijom za autentifikaciju",
      "Scannen Sie diesen QR-Code mit Ihrer Authenticator-App",
    ],
    [
      "Or enter this key manually",
      "Ili ručno unesite ovaj ključ",
      "Oder geben Sie diesen Schlüssel manuell ein",
    ],
    [
      "6-digit code",
      "Šestocifreni kod",
      "6-stelliger Code",
    ],
    [
      "Verify and turn on",
      "Potvrdi i uključi",
      "Bestätigen und aktivieren",
    ],
    [
      "Turn off two-factor authentication",
      "Isključi dvofaktorsku autentifikaciju",
      "Zwei-Faktor-Authentifizierung deaktivieren",
    ],
    [
      "Sessions",
      "Sesije",
      "Sitzungen",
    ],
    [
      "Signed in with",
      "Prijavljeni putem",
      "Angemeldet mit",
    ],
    [
      "Last sign-in",
      "Poslednja prijava",
      "Letzte Anmeldung",
    ],
    [
      "Security level",
      "Nivo bezbednosti",
      "Sicherheitsstufe",
    ],
    [
      "Password only",
      "Samo lozinka",
      "Nur Passwort",
    ],
    [
      "Password and authenticator app",
      "Lozinka i aplikacija za autentifikaciju",
      "Passwort und Authenticator-App",
    ],
    [
      "Sign out other devices",
      "Odjavi ostale uređaje",
      "Andere Geräte abmelden",
    ],
    [
      "Sign out everywhere",
      "Odjavi se svuda",
      "Überall abmelden",
    ],
    [
      "Supabase does not give the browser a list of your devices, so this page cannot show one. You can still end every other session at once.",
      "Supabase pregledaču ne daje listu vaših uređaja, pa je ova stranica ne može prikazati. I dalje možete odjednom završiti sve ostale sesije.",
      "Supabase stellt dem Browser keine Geräteliste zur Verfügung, daher kann diese Seite keine anzeigen. Sie können aber alle anderen Sitzungen auf einmal beenden.",
    ],
    [
      "Recent account activity",
      "Nedavna aktivnost naloga",
      "Letzte Kontoaktivität",
    ],
    [
      "Built from your real account records. Supabase does not keep a browsable login history for the browser, so only these events are shown.",
      "Napravljeno iz stvarnih zapisa vašeg naloga. Supabase ne čuva istoriju prijava dostupnu pregledaču, pa se prikazuju samo ovi događaji.",
      "Aus Ihren tatsächlichen Kontodaten erstellt. Supabase führt keinen für den Browser abrufbaren Anmeldeverlauf, daher werden nur diese Ereignisse angezeigt.",
    ],
    [
      "Account created",
      "Nalog kreiran",
      "Konto erstellt",
    ],
    [
      "Email confirmed",
      "E-mail potvrđen",
      "E-Mail bestätigt",
    ],
    [
      "Authenticator app added",
      "Aplikacija za autentifikaciju dodata",
      "Authenticator-App hinzugefügt",
    ],
    [
      "Site connected",
      "Sajt povezan",
      "Website verbunden",
    ],
    [
      "Enter the 6-digit code from your authenticator app to continue.",
      "Unesite šestocifreni kod iz aplikacije za autentifikaciju da biste nastavili.",
      "Geben Sie den 6-stelligen Code aus Ihrer Authenticator-App ein, um fortzufahren.",
    ],
    [
      "Verify",
      "Potvrdi",
      "Bestätigen",
    ],
    [
      "Enter the 6-digit code.",
      "Unesite šestocifreni kod.",
      "Geben Sie den 6-stelligen Code ein.",
    ],
    [
      "Enter the 6-digit code to turn it off.",
      "Unesite šestocifreni kod da biste je isključili.",
      "Geben Sie den 6-stelligen Code ein, um sie zu deaktivieren.",
    ],
    [
      "The code is not correct. Try again.",
      "Kod nije ispravan. Pokušajte ponovo.",
      "Der Code ist nicht korrekt. Bitte erneut versuchen.",
    ],
    [
      "Two-factor authentication is now on.",
      "Dvofaktorska autentifikacija je sada uključena.",
      "Die Zwei-Faktor-Authentifizierung ist jetzt aktiviert.",
    ],
    [
      "Two-factor authentication is now off.",
      "Dvofaktorska autentifikacija je sada isključena.",
      "Die Zwei-Faktor-Authentifizierung ist jetzt deaktiviert.",
    ],
    [
      "Could not start setup: ",
      "Podešavanje nije moguće pokrenuti: ",
      "Einrichtung konnte nicht gestartet werden: ",
    ],
    [
      "Could not turn it off: ",
      "Isključivanje nije uspelo: ",
      "Deaktivieren fehlgeschlagen: ",
    ],
    [
      "No authenticator app found for this account.",
      "Za ovaj nalog nije pronađena aplikacija za autentifikaciju.",
      "Für dieses Konto wurde keine Authenticator-App gefunden.",
    ],
    [
      "Signing out ...",
      "Odjavljivanje ...",
      "Abmeldung ...",
    ],
    [
      "Signed out on all other devices.",
      "Odjavljeni ste na svim ostalim uređajima.",
      "Auf allen anderen Geräten abgemeldet.",
    ],
    [
      "Could not sign out other devices: ",
      "Odjava ostalih uređaja nije uspela: ",
      "Andere Geräte konnten nicht abgemeldet werden: ",
    ],
    [
      "Enter the 6-digit code from your authenticator app.",
      "Unesite šestocifreni kod iz aplikacije za autentifikaciju.",
      "Geben Sie den 6-stelligen Code aus Ihrer Authenticator-App ein.",
    ],
    [
      "Forgot password?",
      "Zaboravili ste lozinku?",
      "Passwort vergessen?",
    ],
    [
      "Choose a new password.",
      "Izaberite novu lozinku.",
      "Wählen Sie ein neues Passwort.",
    ],
    [
      "New password (8+ characters)",
      "Nova lozinka (8+ karaktera)",
      "Neues Passwort (8+ Zeichen)",
    ],
    [
      "Repeat new password",
      "Ponovite novu lozinku",
      "Neues Passwort wiederholen",
    ],
    [
      "Save new password",
      "Sačuvaj novu lozinku",
      "Neues Passwort speichern",
    ],
    [
      "Enter your email above, then choose Forgot password.",
      "Unesite e-adresu iznad, pa izaberite opciju za zaboravljenu lozinku.",
      "Geben Sie oben Ihre E-Mail ein und wählen Sie dann „Passwort vergessen“.",
    ],
    [
      "If an account exists for this address, we sent a password reset link.",
      "Ako nalog sa ovom adresom postoji, poslali smo link za promenu lozinke.",
      "Falls ein Konto mit dieser Adresse existiert, haben wir einen Link zum Zurücksetzen gesendet.",
    ],
    [
      "No new account was created. If you already have one, log in or use Forgot password.",
      "Novi nalog nije kreiran. Ako ga već imate, prijavite se ili resetujte lozinku.",
      "Es wurde kein neues Konto erstellt. Wenn Sie bereits eines haben, melden Sie sich an oder setzen Sie das Passwort zurück.",
    ],
    [
      "This email link has expired or was already used. For a new account, resend the confirmation. To reset a password, go back to login and use Forgot password.",
      "Ovaj link iz e-pošte je istekao ili je već iskorišćen. Za novi nalog ponovo pošaljite potvrdu. Za promenu lozinke vratite se na prijavu i izaberite opciju za zaboravljenu lozinku.",
      "Dieser E-Mail-Link ist abgelaufen oder wurde bereits verwendet. Bei einem neuen Konto senden Sie die Bestätigung erneut. Zum Zurücksetzen des Passworts gehen Sie zur Anmeldung und wählen „Passwort vergessen“.",
    ],
    [
      "Sign-in failed: ",
      "Prijava nije uspela: ",
      "Anmeldung fehlgeschlagen: ",
    ],
    [
      "Use 8 or more characters.",
      "Koristite 8 ili više karaktera.",
      "Verwenden Sie mindestens 8 Zeichen.",
    ],
    [
      "The passwords do not match.",
      "Lozinke se ne poklapaju.",
      "Die Passwörter stimmen nicht überein.",
    ],
    [
      "Saving ...",
      "Čuvanje ...",
      "Wird gespeichert ...",
    ],
    [
      "Could not change the password: ",
      "Lozinka nije promenjena: ",
      "Passwort konnte nicht geändert werden: ",
    ],
    [
      "This site cannot send email to that address yet. The site owner needs to set up an email service (SMTP) in Supabase.",
      "Sajt još ne može da šalje e-poštu na tu adresu. Vlasnik sajta treba da podesi servis za e-poštu (SMTP) u Supabase-u.",
      "Diese Website kann noch keine E-Mail an diese Adresse senden. Der Betreiber muss in Supabase einen E-Mail-Dienst (SMTP) einrichten.",
    ],
    [
      "Too many attempts or emails in a short time. Please wait a while and try again.",
      "Previše pokušaja ili poruka za kratko vreme. Sačekajte malo i pokušajte ponovo.",
      "Zu viele Versuche oder E-Mails in kurzer Zeit. Bitte warten Sie etwas und versuchen Sie es erneut.",
    ],
    [
      "The email could not be sent. The site owner needs to check the email (SMTP) settings in Supabase.",
      "E-pošta nije poslata. Vlasnik sajta treba da proveri podešavanja e-pošte (SMTP) u Supabase-u.",
      "Die E-Mail konnte nicht gesendet werden. Der Betreiber muss die E-Mail-Einstellungen (SMTP) in Supabase prüfen.",
    ],
    [
      "Account deletion is not set up correctly on the server. The site owner needs to check the Vercel environment variables.",
      "Brisanje naloga nije ispravno podešeno na serveru. Vlasnik sajta treba da proveri promenljive okruženja na Vercel-u.",
      "Die Kontolöschung ist auf dem Server nicht korrekt eingerichtet. Der Betreiber muss die Vercel-Umgebungsvariablen prüfen.",
    ],
  ];
  var D = { sr: {}, de: {} };
  T.forEach(function (r) {
    D.sr[r[0]] = r[1];
    D.de[r[0]] = r[2];
  });
  var lang = "en";
  function col(s) {
    return s.replace(/\s+/g, " ").trim();
  }
  function sortedKeys(d) {
    return Object.keys(d)
      .filter(function (k) {
        return k.length > 11;
      })
      .sort(function (a, b) {
        return b.length - a.length;
      });
  }
  function dyn(txt) {
    var d = D[lang];
    if (!d) return txt;
    var c = col(txt);
    if (d[c]) return d[c];
    sortedKeys(d).forEach(function (k) {
      if (txt.indexOf(k) > -1) txt = txt.split(k).join(d[k]);
    });
    return txt;
  }
  function textNodes(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
      n,
      out = [];
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (p && !p.closest("script,style,textarea")) out.push(n);
    }
    return out;
  }
  function apply(l) {
    lang = l;
    document.documentElement.lang = l;
    var d = D[l];
    textNodes(document.body).forEach(function (n) {
      if (n.__o === undefined) n.__o = n.nodeValue;
      var o = n.__o,
        c = col(o),
        t;
      if (!c) return;
      if (n.parentNode.nodeName.toLowerCase() === "textpath") {
        var S = c.slice(0, (c.length - 1) / 2);
        t = d && d[S] ? d[S] + "   " + d[S] : null;
        n.nodeValue = t ? t + "   " : o;
        return;
      }
      t = d && d[c];
      n.nodeValue = t ? o.match(/^\s*/)[0] + t + o.match(/\s*$/)[0] : o;
    });
    document.querySelectorAll("nav[aria-label]").forEach(function (e) {
      if (!e.__a) e.__a = e.getAttribute("aria-label");
      e.setAttribute("aria-label", (d && d[e.__a]) || e.__a);
    });
    if (!document.__t) document.__t = document.title;
    document.title = (d && d[document.__t]) || document.__t;
  }
  function init() {
    var sel = document.getElementById("lang"),
      saved = null;
    try {
      saved = localStorage.getItem("sw-lang");
    } catch (e) {}
    var nav = (navigator.language || "en").slice(0, 2);
    var l = saved || (nav === "sr" || nav === "de" ? nav : "en");
    sel.value = l;
    if (l !== "en") apply(l);
    sel.addEventListener("change", function () {
      try {
        localStorage.setItem("sw-lang", sel.value);
      } catch (e) {}
      apply(sel.value);
    });
    var mo = new MutationObserver(function (ms) {
      if (lang === "en") return;
      ms.forEach(function (m) {
        textNodes(
          m.target.nodeType === 3 ? m.target.parentNode : m.target,
        ).forEach(function (n) {
          var v = dyn(n.nodeValue);
          if (v !== n.nodeValue) n.nodeValue = v;
        });
      });
    });
    [
      "gate",
      "pwSt",
      "notices",
      "actList",
      "mfaStatus",
      "mfaSt",
      "mfaGateSt",
      "sessSt",
      "seProv",
      "seAal",
      "authSt",
      "vSt",
      "vMsg",
      "siteSt",
      "status",
      "delSt",
      "flash",
      "loginBtn",
      "acProv",
      "acVer",
      "copy",
      "siteSel",
    ].forEach(function (id) {
      var el = document.getElementById(id);
      if (el)
        mo.observe(el, { childList: true, characterData: true, subtree: true });
    });
  }
  init();
})();
