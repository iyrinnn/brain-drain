# Jukti — Defend the thinking behind your code

Jukti helps students practise technical interviews using their own code. They can then show employers why they made each design choice.

**Live mockup:** https://brain-drain-frontend.vercel.app

**Category:** Education (Edtech) · **UN SDG target:** 4.4

## UN SDG alignment — Target 4.4

SDG Target 4.4 aims to *substantially increase the number of youth and adults who have relevant skills, including technical and vocational skills, for employment, decent jobs and entrepreneurship*.

Jukti addresses the gap between university study and real jobs. Students practise explaining and defending the technical decisions in their own projects. Employers then see verified evidence of those skills instead of relying only on a CV.

## Round 1 status (Aethermind 2026)

This repository contains **only the static Round 1 frontend mockup and documentation**.
No backend, database, API, or AI/ML code exists yet. That work starts in the build phase on December 11, 2026 at 12:00 PM.

Everything in the mockup lives in the browser. The repository connection, detected stack, login screens, candidate scores and verified-viva code are placeholders. Employer role posts stay in memory until the page is refreshed. Shared invitation links contain the entered role details in the URL fragment; there is no database, application submission, or email delivery.

## What the mockup shows

**Landing page**
- A one-line value proposition
- **Student** opens the student dashboard directly; **Employer** opens the demo employer login, with a “Continue with demo account” shortcut (no real login)

**Student dashboard**
- Connected repository card: `brain-drain`, with the detected stack Node.js · PostgreSQL · React
- Activities: *Start mock viva*, *Practice arena*, *Judgement drills*, *Take verified viva*
- Viva language choice: English / বাংলা (Bangla) / Mixed

**Employer role posting and invitations**
- Enter through the demo employer login using made-up details or the demo account shortcut
- Create a role with a name, at least one required skill (Database design, Caching, API design, Authentication), and optional additional requirements
- Generate a shareable viva invite and see the role as a post on the employer dashboard; create multiple independent role posts
- Copy an invitation to share manually through email, WhatsApp, or another channel, or preview it directly
- Open a shared invitation in a fresh browser to see the role and requirements, then continue to the existing demo viva with sample proctor code `123456`

**Employer candidates and match reports**
- Open **View candidates** on a role post to see sample results for exactly that role’s required skills
- Use **Sample candidates** on the employer dashboard to explore a prepared Backend Intern role with all four skills
- Review four fictional candidates: Irin, Omer, Rashik, and Asshifa, with overall and per-skill match bars
- Sort by highest match, lowest match, or name A–Z; open any candidate’s report and return with the same role and sort order
- Reports show a score, observation, and **✅ Strong** (80–100), **⚠️ Partial** (50–79), or **❌ Weak** (below 50) for each required skill; Rashik’s default report demonstrates all three levels
- Each report displays **Verified · Supervised by IIT, DU** as a sample badge; this is illustrative, with no actual assessment, supervision, or verification

All candidate scores and observations are fixed frontend sample data. Overall match is the rounded average of the selected required skill scores; additional free-text requirements are displayed in the report but are not scored. Role context and sorting travel in the candidate/report URL so those pages also work after refresh. Completing a demo viva does not create or modify results. There are no actual submissions or candidate matching services.

**Student report sharing**
- Open `#share` directly or finish the demo verified viva to preview sharing consent.
- Choose Cefalo or the fictional sample companies Meghna Labs and Padma Software, check consent, and select **Share report**.
- See companies with access and use **Revoke access** to remove an individual company. Duplicate grants are disabled.
- Access is simulated separately for each role report and remains in memory while navigating in the same tab. Refreshing clears it. No report is sent and no real permissions change.

**Verified viva start**
- The start screen explains the proctor OTP and assessment rules: timed, one attempt, and no retries.
- Enter sample code `123456` to open the demo session. No OTP is delivered; time and attempt restrictions are illustrative and are not enforced.

**Judgement drills**
- Choose one of four approaches and explain your reasoning before comparing.
- Feedback identifies whether the selected option fits, explains its limitations or strengths, and describes external merge sort’s memory and disk trade-offs.
- Your written reasoning is shown alongside a self-review prompt. It is not automatically graded. Editing the answer hides the previous comparison until you submit again.

Role posts are cleared on refresh, but previously copied invitations still work because their details are embedded in the URL fragment. Use the hosted static site URL when sharing across devices. Clipboard copying requires browser support and permission; if unavailable, the link is selected for manual copying. Invitations are editable demo links, with no access control or verification.

## Project structure

```
frontend/
  index.html   # landing page, student dashboard, and shared screen container
  styles.css   # styling
  app.js       # hash-based screens, in-memory role posts, and URL-based invitations (no network calls)
scripts/
  build-vercel.mjs  # copies the static files into .vercel/output for a prebuilt deploy
.github/workflows/
  deploy.yml   # deploys to Vercel on every push to main
```

## Run locally

No build step is needed. Open `frontend/index.html` in a browser, or serve the folder:

```
npx serve frontend
```

## Tools, services and AI use

As required by the Aethermind 2026 rulebook (Section 7.2):

| Tool / service | How it is used |
|---|---|
| Claude Code (Anthropic) | AI coding assistant used to help write and review the frontend code and this README |
| Google Fonts (DM Sans, DM Mono, Manrope) | Web fonts loaded from fonts.googleapis.com |
| Vercel | Hosting for the static mockup |
| GitHub Actions | Automatic deployment to Vercel |

No images or videos in this repository were generated by AI.

## License

Released under the [MIT License](LICENSE).
