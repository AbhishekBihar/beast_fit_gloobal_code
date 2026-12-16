# BEAST FIT GLOBAL search experience audit

Audit date: 16 December 2026  
Scope: repository, rendered route components, SEO metadata, crawler directives, structured data, available analytics hooks, and the installed Next.js 16.4.6 documentation. No Search Console, GA4, Bing Webmaster Tools, production server logs, or field Core Web Vitals data were available in the project.

## Initial findings

- The site uses the App Router and server-rendered route components. Several interactive sections are client components, while page titles and descriptions are emitted by the server.
- The root layout already defines a canonical base, social metadata, `Organization` and `WebSite` JSON-LD. Individual public routes had mixed metadata coverage and canonical construction was duplicated.
- Generated `robots.txt` allowed public crawling and excluded `/api/`. Payment and checkout paths were not called out. Search retrieval and training crawler behavior had not been deliberately documented.
- The sitemap is generated from visible program and coach records. It omitted `/terms-and-conditions` and `/privacy-policy` (both marked noindex), and correctly did not enumerate `/services/[slug]`.
- Every generated service detail URL redirects to `/services`; those are not distinct service landing pages and should not be represented as such.
- The programs route used a team-focused hero despite listing programs. The service page explained the offer and health limitations but had no concise question-and-answer section.
- No blog or editorial article routes, analytics tags, conversion events, Search Console/Bing verification values, or Core Web Vitals reporting hooks were found. No verified public address, language variants, or location-specific offices were present.
- The codebase contains specific coach biographies, credential claims, and performance claims. Their presence in source code does not independently verify them. The stated 5,000+ client figure was not found and has not been added.
- Some legal route content appears duplicated or mismatched (including terms/privacy/refund page copy and placeholders). These require the business's approved legal text; this implementation does not invent it.

## Implementation completed

### GEO and AIO

- Centralized the canonical site origin helper and used absolute canonical and Open Graph URLs.
- Kept the organization entity aligned with the existing public name, contact details, Instagram profile, Delhi/India base, online India and worldwide coverage, tagline, and actual service topics. No street address or LocalBusiness entity was invented.
- Kept public HTML crawlable. Explicitly allow `OAI-SearchBot` and `PerplexityBot`; exclude API, checkout, and payment paths for those bots. `GPTBot` is disallowed as a separate training crawler; Googlebot remains allowed and `Google-Extended` is not blocked, preserving Google's own search/AI controls. Other bots, including Bingbot, inherit the public wildcard rule.
- Did not add `llms.txt`: it has no established requirement for search visibility, and the site has no maintained editorial corpus to make a separate summary file more useful than its crawlable pages.
- No `LocalBusiness`, `Person`, review, rating, clinical result, or unsupported credential schema was added.

### AEO and SXO

- Added three visible, service-specific questions and concise answers to `/services`, including how online coaching begins, what personalization means, and the boundary between lifestyle coaching and medical care. No FAQ rich-result claim or FAQPage schema was added.
- Added truthful `CollectionPage`, `AboutPage`, and `ContactPage` descriptions with breadcrumb JSON-LD to relevant pages.
- Corrected the `/programs` hero so its heading and description match the programs shown there.
- Preserved existing layout, colors, calls to action, and service source data.

### Content authority plan

The site has no blog platform yet. Recommended sequence, based on the actual service catalogue and current conversion paths:

| Pillar and intent | Supporting articles to commission | Link to |
|---|---|---|
| Online fitness coaching — commercial investigation | What online coaching includes; choosing a coach; preparing for a first consultation | `/services`, `/programs`, `/contact` |
| Weight management — informational/commercial | Weight change versus body composition; setting sustainable goals; maintaining routines during schedule changes | Weight management program and `/contact` |
| Nutrition guidance — informational/commercial | How personalized meal guidance is developed; practical meal planning; adapting plans to preferences | Nutrition program and `/services` |
| Strength and muscle building — informational/commercial | Beginner resistance-training principles; progression and recovery; home versus gym planning | Strength program and `/services` |
| Women's fitness and life stages — informational | Training considerations through perimenopause/menopause; strength and mobility habits | Relevant women's wellness services |
| PCOS/PCOD lifestyle support — informational | Questions to discuss with a clinician; general activity and habit support alongside clinical care | PCOS/PCOD service and disclaimer |
| Beginner fitness — informational | Choosing a starting activity; building a repeatable weekly routine; when to seek clinical guidance | Fitness programs and contact |

Prioritize topics with Search Console query and landing-page data once available. Commission original writing, cite current authoritative medical sources for health topics, and identify a qualified reviewer only after confirming their credentials and review. Do not publish a batch of generic AI articles or imply clinical outcomes.

## Remaining manual work

1. Verify team size, coach bios, qualifications, specialties, and any competition/performance statements before promoting those claims; source-code presence alone is not substantiation.
2. Replace mismatched legal copy and bracketed contact placeholders with business-approved legal text and contact details. Keep legal and checkout pages noindex where appropriate.
3. Provide actual analytics/property IDs and Search Console/Bing verification details if measurement integration is wanted. No values were available to wire in safely.
4. Validate production domain, redirects, robots access, and structured data against live HTML after deployment; the local project cannot establish that DNS, TLS, CDN, or production headers are correct.
5. Collect mobile field data and Core Web Vitals in Search Console/CrUX or an equivalent production tool. No field performance dataset or production URL was available for measurement.
6. Confirm the preferred GPTBot training-crawler policy with the business. It is currently disallowed while search crawlers stay allowed; this does not affect OAI-SearchBot search retrieval.

## Measurement plan

- Search: monitor Search Console clicks, impressions, queries, indexed landing pages, and sitemap status; verify the same domain in Bing Webmaster Tools.
- Enquiries: instrument consultation/contact submissions and outbound WhatsApp, phone, and email clicks in GA4 after IDs and consent requirements are supplied.
- AI discovery: keep a dated set of representative brand and non-brand questions, record citations/referral URLs from ChatGPT Search, Perplexity, Gemini, and Copilot periodically, and compare with referral analytics. There is no single reliable AI ranking score and citations are not guaranteed.
- Experience: review mobile form completion, interaction errors, accessibility, and field LCP/INP/CLS; use production real-user data before selecting performance fixes.
