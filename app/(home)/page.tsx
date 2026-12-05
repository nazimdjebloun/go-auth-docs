import Link from 'next/link';
import { Tabs, Tab } from 'fumadocs-ui/components/tabs';
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock';
import type { Metadata } from 'next';
import { appName, siteDescription } from '@/lib/shared';

const homeTitle = `${appName} — Self-hosted authentication for Go`;

export const metadata: Metadata = {
  // .absolute bypasses the root layout's "%s | go-auth" template — the
  // home page's title already includes the brand name, so templating it
  // would double up into "... for Go | go-auth".
  title: { absolute: homeTitle },
  description: siteDescription,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: homeTitle,
    url: '/',
    images: '/background.webp',
  },
  twitter: {
    title: homeTitle,
    images: '/background.webp',
  },
};

const features = [
  {
    icon: '⬡',
    title: 'Multi-tenant Organizations',
    description: 'Owner/admin/member roles, invites, and a per-session active org — one config flag to enable.',
  },
  {
    icon: '☰',
    title: 'Admin API',
    description: 'Mounted endpoints to list, ban, role-change, and session-revoke any user, with a full audit trail behind them. Bring your own UI.',
  },
  {
    icon: '⟳',
    title: 'Two-Token Sessions',
    description: 'Independent app/admin logins with session and refresh-token rotation, idle timeout, and a grace window.',
  },
  {
    icon: '⇄',
    title: 'OAuth2 Ready',
    description: 'Built-in GitHub and Google providers behind a pluggable port.OAuthProvider interface.',
  },
  {
    icon: '⛊',
    title: 'Security by Default',
    description: 'Mandatory origin checking and signed double-submit CSRF, plus per-route rate limiting enabled by default.',
  },
  {
    icon: '▤',
    title: 'Audit Logging',
    description: 'Opt in to database-backed audit records and an outbox, with background delivery to pluggable sinks.',
  },
  {
    icon: '✉',
    title: 'Bring Your Own Mailer',
    description: 'Swap SMTP for Resend, Postmark, or SES behind one interface; replace the email templates just as easily.',
  },
  {
    icon: '⛁',
    title: 'Optional Redis Cache',
    description: 'Encrypted session and token snapshots with SQL always authoritative, plus shared rate-limit and 2FA counters across every replica.',
  },
  {
    icon: '⎔',
    title: 'Multi-Driver Storage',
    description: 'PostgreSQL, MySQL, or SQLite — the library manages the connection, or borrows one you already opened.',
  },
];


export default function HomePage() {
  return (
    <>
      {/* Background image  */}
      <div className="fixed inset-0 z-0 pointer-events-none  bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/background.webp')" }} />
      {/* Light overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-linear-to-b from-white/50 via-white/70 to-white/95 dark:from-black/40 dark:via-black/70 dark:to-black/95" />


      <main className="relative z-10 flex-1">
        {/* Hero */}
        <section className="relative flex flex-col items-center text-center px-6 pt-32 pb-20 sm:pt-44 sm:pb-28">
          <span className="inline-flex items-center rounded-full border border-gray-300 dark:border-white/15 bg-white/50 dark:bg-transparent px-4 py-1.5 text-xs font-medium text-gray-600 dark:text-white/60 mb-6">
            Pre-1.0 — the API may change before release
          </span>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl text-balance leading-[1.1] text-gray-900 dark:text-white">
            Self hosted auth for{' '}
            {/* Go's own brand blue, in two shades so it clears WCAG large-text
                contrast on both the light and dark backgrounds. */}
            <span className="text-[#007D9C] dark:text-[#00ADD8]">GO</span>
          </h1>

          <p className="mt-7 text-base sm:text-lg max-w-2xl text-balance leading-relaxed text-gray-700 dark:text-white/50">
            A complete self-hosted authentication library for Go <br /> email/password, OAuth, organizations, with CSRF protection and rate limiting.<br />
            Configure it with plain Go, mount the
            routes, and you have a real auth system in an afternoon.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link
              href="/docs"
              className="inline-flex items-center justify-center rounded-full bg-gray-900 dark:bg-white text-white dark:text-black px-9 py-2.5 text-[15px] font-medium transition-all hover:opacity-90"
            >
              Get Started
            </Link>
            <a
              href="https://github.com/nazimdjebloun/go-auth"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-gray-300 dark:border-white/15 bg-white/50 dark:bg-transparent text-gray-700 dark:text-white/70 px-9 py-2.5 text-[15px] font-medium transition-all hover:border-gray-400 dark:hover:border-white/30"
            >
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </section>

        {/* Code Snippets */}
        <section className="max-w-4xl mx-auto px-6 pb-24 sm:pb-32">
          <p className="mb-6 text-sm text-gray-700 dark:text-white/60">
            Start with the <Link href="/docs/guides/onboarding" className="underline underline-offset-4">complete browser example</Link>.
            {' '}Apply <Link href="/docs/migrations" className="underline underline-offset-4">auth migrations</Link> before starting the app;
            {' '}<code>New</code> checks database readiness and never runs migrations. Production examples need a configured
            {' '}<Link href="/docs/installation" className="underline underline-offset-4">mailer</Link> for email features,
            {' '}and the <Link href="/docs/guides/client/security-basics" className="underline underline-offset-4">Before you ship</Link> guide covers backend and browser hardening before launch.
          </p>
          <Tabs items={['App', 'Authentication', 'Provider', 'Session', 'Browser', 'Database', 'Security', 'Organizations']}>
            <Tab>
              <DynamicCodeBlock lang="go" code={`// Required app, secret, origin, and production mailer configuration.
cfg, err := goauth.NewConfig(
    goauth.WithApp(goauth.AppConfig{
        Name:    "MyApp",
        BaseURL: "https://myapp.com",
        Database: goauth.DatabaseConfig{
            URL:    os.Getenv("DATABASE_URL"),
            Driver: goauth.DriverPostgres,
        },
        Environment: goauth.EnvironmentProd,
    }),

    // Keep a persistent secret of at least 32 random bytes.
    // CSRF, OAuth, and email-code keys are derived from it.
    // To rotate it, set Previous to the old secret while sign-ins drain.
    goauth.WithSecret(goauth.Secret{Current: os.Getenv("AUTH_SECRET")}),

    // BaseURL's origin is allowed automatically; AllowedOrigins
    // lists only additional frontends.
    goauth.WithBrowser(goauth.BrowserConfig{
        APIURL: "https://api.myapp.com",
    }),

    goauth.WithMailer(myMailer), // your configured port.Mailer
)
if err != nil {
    log.Fatal(err)
}

auth, err := goauth.New(context.Background(), cfg)
if err != nil {
    log.Fatal(err)
}
// After your HTTP server shuts down, call auth.Shutdown(ctx),
// or auth.Close() for a five-second deadline.
// Signup stays closed until WithRegistration explicitly opens it.`} />
            </Tab>
            <Tab>
              <DynamicCodeBlock lang="go" code={`// Login methods and new-account methods are independent.
goauth.WithAuthentication(goauth.AuthenticationConfig{
    EmailPassword: true,
    OAuth:         false,
}),

// This example explicitly opens public password signup.
// Keep AllowPublic false for a closed installation.
goauth.WithRegistration(goauth.RegistrationConfig{
    AllowPublic:              true,
    EmailPassword:            true,
    OAuth:                    false,
    InviteSignup:             false,
    RequireEmailVerification: true,
}),

goauth.WithTwoFactor(goauth.TwoFactorConfig{
    RequireEmail2FA: true,
}),

// Configure a mailer for verification and 2FA.
// InviteSignup controls new-account invites; organization invites
// are independent. Verification also restricts existing unverified sessions.`} />
            </Tab>
            <Tab>
              <DynamicCodeBlock lang="go" code={`cfg, err := goauth.NewConfig(
    // ... WithApp, WithSecret, WithBrowser and a mailer are required too

    goauth.WithAuthentication(goauth.AuthenticationConfig{
        EmailPassword: true,
        OAuth:         true,
    }),
    goauth.WithRegistration(goauth.RegistrationConfig{
        AllowPublic:              true,
        EmailPassword:            true,
        OAuth:                    true,
        RequireEmailVerification: true,
    }),

    // Plug in OAuth providers — interface is fully pluggable
    goauth.WithProvider(google.New(google.Config{
        ClientID:     os.Getenv("GOOGLE_CLIENT_ID"),
        ClientSecret: os.Getenv("GOOGLE_CLIENT_SECRET"),
        RedirectURL:  os.Getenv("GOOGLE_REDIRECT_URL"),
    })),
    goauth.WithProvider(github.New(github.Config{
        ClientID:     os.Getenv("GITHUB_CLIENT_ID"),
        ClientSecret: os.Getenv("GITHUB_CLIENT_SECRET"),
        RedirectURL:  os.Getenv("GITHUB_REDIRECT_URL"),
    })),
)
if err != nil {
    log.Fatal(err)
}`} />
            </Tab>
            <Tab>
              <DynamicCodeBlock lang="go" code={`goauth.WithSession(goauth.SessionConfig{
    TTL:             30 * 24 * time.Hour,
    IdleTTL:         7 * 24 * time.Hour,
    RefreshTokenTTL: 30 * 24 * time.Hour,
    MaxLifetime:     0, // 0 = no absolute cap

    // Both are *time.Duration, so "left unset" and "explicitly off" can't
    // collide: nil uses the default (5s / 5m), goauth.Duration(0) turns
    // the feature off.
    GraceWindow:   goauth.Duration(5 * time.Second),
    TouchDebounce: goauth.Duration(5 * time.Minute),
}),`} />
            </Tab>
            <Tab>
              <DynamicCodeBlock lang="go" code={`goauth.WithBrowser(goauth.BrowserConfig{
    APIURL: "https://api.myapp.com",
    // AppConfig.BaseURL (https://myapp.com) is already allowed;
    // list only the other frontends.
    AllowedOrigins: []string{"https://admin.myapp.com"},
    Cookies: goauth.CookieConfig{
        Name:               "goauth_session",
        RefreshName:        "goauth_refresh",
        ChallengeName:      "_2fa_challenge",
        CSRFName:           "_csrf",
        AdminName:          "goauth_admin_session",
        AdminRefreshName:   "goauth_admin_refresh",
        AdminChallengeName: "_goauth_admin_2fa_challenge",
        AdminCSRFName:      "_goauth_admin_csrf",
        Domain:             "", // host-only
        SameSite:           http.SameSiteLaxMode,
    },
}),

// The admin client sends X-GoAuth-Session: admin on every request;
// the app omits it. Both call one API directly with independent logins.
// Cookie fields can retain their defaults, and every cookie uses Path /.
//
// Cookies are Secure, except with an http:// APIURL in EnvironmentDev.
// Lax and Strict cookies need the frontend and API on one site;
// NewConfig rejects a cross-site origin unless SameSite is None,
// and SameSite=None always requires Secure, including in development.`} />
            </Tab>
            <Tab>
              <DynamicCodeBlock lang="go" code={`// Option 1: Connection string (library manages the pool)
goauth.WithApp(goauth.AppConfig{
    Name:    "MyApp",
    BaseURL: "http://localhost:3000",
    Environment: goauth.EnvironmentDev,
    Database: goauth.DatabaseConfig{
        URL:    "postgres://user:pass@localhost:5432/goauth?sslmode=disable",
        Driver: goauth.DriverPostgres,
    },
}),

// Option 2: Pre-opened *sql.DB
// goauth.WithApp(goauth.AppConfig{
//     Database: goauth.DatabaseConfig{DB: sqlDB},
// })

// Option 3: Pre-opened pgx pool
// goauth.WithApp(goauth.AppConfig{
//     Database: goauth.DatabaseConfig{Pool: pgxPool},
// })

// Other drivers:
// goauth.WithApp(goauth.AppConfig{
//     Database: goauth.DatabaseConfig{Driver: goauth.DriverSQLite},
// })

// Optional Redis cache: pass your own go-redis v9 client
// (standalone, Sentinel, or Cluster). You own opening and
// closing it. SQL stays the authority — snapshot misses and
// failures fall back to SQL, and rate limits fail closed with
// 503 rate_limit_unavailable when Redis is unreachable.
// goauth.WithRedis(goauth.RedisConfig{
//     Client: redisClient,
//     // Sessions, Tokens, RateLimits, TwoFactorNotifications:
//     // nil enables a capability; a *false pointer opts out.
// })
`} />
            </Tab>
            <Tab>
              <DynamicCodeBlock lang="go" code={`goauth.WithSecurity(goauth.SecurityConfig{
    PasswordPolicy: domain.PasswordPolicy{
        MinLength:        8,
        MaxLength:        128,
        RequireLetter:    true,
        RequireUppercase: false,
        RequireDigit:     true,
        RequireSpecial:   false,
    },

    // Optional self-service email replacement (default off; needs a
    // mailer and migration revision 4). Each WithSecurity call replaces
    // the whole group, so include every field in one call.
    AllowEmailChange: true,

    // Email links are BaseURL plus a path. Outside EnvironmentDev an
    // http:// BaseURL is rejected unless InsecureEmailLinks is set.
}),

// Lengths count Unicode code points. Explicit rule flags are literal.
// The selected algorithm separately limits the actual hashing input.
// PasswordPolicy{MinLength: 12} is a length-only policy.
//
// Browser origins and cookies belong in WithBrowser. Signed double-submit
// CSRF and origin validation are mandatory. Bootstrap /auth/csrf-token
// JSON with credentials, echo X-CSRF-Token on writes, and consume token
// replacements from response headers. All auth/CSRF cookies are HttpOnly.
//
// Fixed-window rate limiter, keyed on the matched route pattern plus
// the client IP, on by default. Routes merge over the built-in per-route
// limits, and zero fields keep their defaults. The in-memory store is
// built for you and is bounded — set Store for a shared one across
// instances. WithProxy sets which proxies may supply the client IP.
goauth.WithRateLimit(goauth.RateLimitConfig{
    Default: ratelimit.Rate{Requests: 60, Window: time.Minute},
    Routes: map[string]ratelimit.Rate{
        routes.Login: {Requests: 5, Window: time.Minute},
    },
}),

// Password hashing groups the algorithm, pepper and work limits in one
// call. Omit it for bcrypt cost 12 with a private four-operation limit;
// Concurrency lowers that, or share one WorkLimiter across Auth
// instances. Busy password work returns 503 password_work_busy, distinct
// from wrong-password errors. Password policy stays in WithSecurity.`} />
            </Tab>
            <Tab>
              <DynamicCodeBlock lang="go" code={`goauth.WithOrganizations(goauth.OrganizationConfig{
    Enabled:        true,
    MaxOrgsPerUser: 10,
    InviteTTL:      7 * 24 * time.Hour,
}),

// Organization invites are independent of WithRegistration.InviteSignup
// and can be used while public account registration is closed.
goauth.WithMailer(myMailer),`} />
            </Tab>
          </Tabs>
        </section>

        {/* Features */}
        <section className="max-w-5xl mx-auto px-6 pb-24 sm:pb-32">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl p-7 bg-white/60 dark:bg-white/3 border border-gray-200 dark:border-white/6 backdrop-blur-md transition-all duration-300 hover:bg-white/80 dark:hover:bg-white/5"
              >
                <div className="text-2xl mb-4 text-gray-400 dark:text-white/60" aria-hidden>{f.icon}</div>
                <h3 className="text-base font-semibold text-[#005A73] dark:text-[#00ADD8]">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-white/45">{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer (old) — kept for reference, replaced by variant B below.
        <footer className="px-6 pb-8">
          <div className="rounded-3xl p-8 sm:p-10 bg-white/60 dark:bg-white/3 border border-gray-200 dark:border-white/6 backdrop-blur-xl w-full">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-8 mb-8">
              <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-gray-500 dark:text-white/50">
                <Link href="/docs" className="hover:text-gray-900 dark:hover:text-white transition-colors">Docs</Link>
                <Link href="/docs/installation" className="hover:text-gray-900 dark:hover:text-white transition-colors">Installation</Link>
                <Link href="/docs/configuration" className="hover:text-gray-900 dark:hover:text-white transition-colors">Configuration</Link>
                <Link href="/docs/guides/authentication" className="hover:text-gray-900 dark:hover:text-white transition-colors">Guides</Link>
                <Link href="/docs/providers" className="hover:text-gray-900 dark:hover:text-white transition-colors">Providers</Link>
                <Link href="/docs/routes" className="hover:text-gray-900 dark:hover:text-white transition-colors">Routes</Link>
                <Link href="/docs/error-handling" className="hover:text-gray-900 dark:hover:text-white transition-colors">Error Handling</Link>
                <Link href="/docs/architecture" className="hover:text-gray-900 dark:hover:text-white transition-colors">Architecture</Link>
                <Link href="/docs/security" className="hover:text-gray-900 dark:hover:text-white transition-colors">Security</Link>
              </nav>
              <div className="flex flex-wrap gap-5 text-xs text-gray-400 dark:text-white/40 uppercase tracking-wider font-medium">
                <a href="https://github.com/nazimdjebloun/go-auth" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">GitHub</a>
                <a href="https://pkg.go.dev/github.com/nazimdjebloun/go-auth" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">Go Doc</a>
                <a href="https://github.com/nazimdjebloun/go-auth/issues" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">Report an Issue</a>
              </div>
            </div>

            <div className="mb-6">
              <span className="text-4xl sm:text-6xl lg:text-8xl font-bold tracking-tight text-gray-900/85 dark:text-white/85 break-all">
                go-auth
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-gray-400 dark:text-white/30">
              <span>© 2026 go-auth. All rights reserved.</span>
              <div className="flex gap-5">
                <span>MIT License</span>
                <a href="https://github.com/nazimdjebloun/go-auth" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 dark:hover:text-white/60 transition-colors">Source Code</a>
              </div>
            </div>
          </div>
        </footer>
        */}

        {/* Footer variant B — for side-by-side comparison against the one above.
            Not wired up anywhere else; delete whichever loses. */}
        <footer className="px-6 pb-8">
          <div className="border-t border-gray-200 dark:border-white/6 pt-10">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-10 mb-10 text-center sm:text-left">
              <div className="sm:col-span-2">
                <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                  go-auth
                </span>
                <p className="mt-2 text-sm font-medium text-gray-700 dark:text-white/50">
                  Self hosted auth for <span className="text-[#005A73] dark:text-[#00ADD8]">Go</span>
                </p>
                <p className="mt-3 max-w-sm mx-auto sm:mx-0 text-sm leading-relaxed text-gray-700 dark:text-white/40">
                  A complete self-hosted authentication library for Go <br /> email/password, OAuth, organizations, with CSRF protection and rate limiting.<br />
                  Configure it with plain Go, mount the routes, and you have a real auth system in an afternoon.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-white/50 mb-3">Docs</h4>
                <nav className="flex flex-col items-center sm:items-start gap-2.5 text-sm text-gray-700 dark:text-white/50">
                  <Link href="/docs" className="hover:text-gray-900 dark:hover:text-white transition-colors">Introduction</Link>
                  <Link href="/docs/installation" className="hover:text-gray-900 dark:hover:text-white transition-colors">Installation</Link>
                  <Link href="/docs/configuration" className="hover:text-gray-900 dark:hover:text-white transition-colors">Configuration</Link>
                  <Link href="/docs/guides/authentication" className="hover:text-gray-900 dark:hover:text-white transition-colors">Guides</Link>
                  <Link href="/docs/providers" className="hover:text-gray-900 dark:hover:text-white transition-colors">Providers</Link>
                  <Link href="/docs/routes" className="hover:text-gray-900 dark:hover:text-white transition-colors">Routes</Link>
                  <Link href="/docs/error-handling" className="hover:text-gray-900 dark:hover:text-white transition-colors">Error Handling</Link>
                  <Link href="/docs/architecture" className="hover:text-gray-900 dark:hover:text-white transition-colors">Architecture</Link>
                  <Link href="/docs/security" className="hover:text-gray-900 dark:hover:text-white transition-colors">Security</Link>
                </nav>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-white/50 mb-3">Resources</h4>
                <nav className="flex flex-col items-center sm:items-start gap-2.5 text-sm text-gray-700 dark:text-white/50">
                  <a href="https://github.com/nazimdjebloun/go-auth" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">GitHub</a>
                  <a href="https://pkg.go.dev/github.com/nazimdjebloun/go-auth" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">Go Doc</a>
                  <a href="https://github.com/nazimdjebloun/go-auth/issues" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">Report an Issue</a>
                </nav>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-center justify-center sm:justify-between gap-3 border-t border-gray-200 dark:border-white/6 pt-6 text-xs text-gray-600 dark:text-white/30 text-center sm:text-left">
              <span>© 2026 go-auth. All rights reserved.</span>
              <div className="flex gap-5">
                <span>MIT License</span>
                <a href="https://github.com/nazimdjebloun/go-auth" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 dark:hover:text-white/60 transition-colors">Source Code</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
