# Jukti — Defend the thinking behind your code

Jukti demonstrates two ways to make technical interviews more useful: company-run initial screening at the company’s premises (B2B), and private, repository-based mock interview practice (B2C).

The original landing page, candidate sidebar and activity cards, demo login screens, centered forms, interview layout, and report styles are retained. The B2B/B2C workflows run within those existing screens.

**This repository contains only a static frontend demo.** There is no backend, database, authentication service, model integration, repository analysis, or speech processing. The proposed fine-tuned model’s language understanding is represented by authored Bangla, English, and mixed-language prompts and transcripts.

**Existing hosted demo:** [brain-drain-frontend.vercel.app](https://brain-drain-frontend.vercel.app). The hosted version depends on the repository’s existing deployment workflow; these changes do not deploy it manually.

## Run locally

Open `frontend/index.html` in a browser. No build step or package installation is required. Alternatively, use a static file server:

```powershell
python -m http.server 5173 -d frontend
```

Then open [localhost:5173](http://localhost:5173).

## B2B: On-site company screening

1. Select **Employer**, then **Continue with demo account**, to enter the company workspace. The original login screen is a frontend simulation; no real account is required.
2. Explore the prepared Backend Intern and API Engineer roles, or create a role with a name, at least one required skill, and optional requirements.
3. Select **Start on-site screening** on the relevant role. Enter the candidate’s name, connect a repository for the demo, and choose Bangla, English, or mixed language.
4. Complete three role-led interview questions, using the sample repository as supporting context. Type responses or select **Use sample answer**. **Simulate speaking** changes the interface only; it does not request microphone access, record, or transcribe audio.
5. Open the screening report: selected required skills, sample scores and reasoning, illustrative strengths and gaps, saved answer excerpts, communication coaching, and suggested follow-up questions.
6. Return to that role’s candidate list. Completed sessions appear alongside prepared sample candidates for the seeded roles. New custom roles start with an empty candidate list. Sort by highest sample match, lowest sample match, or name.

The screening replaces the previous invitation/proctor OTP journey. No university supervision, verification, invitations, or automatic hiring decisions are claimed.

## B2C: Repository-based interview practice

1. Select **Candidate** on the landing page to enter the original sidebar dashboard, then **Start mock interview**.
2. Set up a mock interview with a repository, technical role, sample company, and language.
3. Review the selected company’s priorities. Meghna Labs, Padma Software, and Jamuna Digital are fictional illustrative profiles, not verified representations of real companies or actual interview questions.
4. Complete three questions combining a repository design decision, a company-style scenario, and a follow-up tied to the company’s priorities. Backend Intern and Backend Engineer use different opening questions.
5. Review private sample feedback on technical understanding, reasoning, trade-offs, and next practice steps. **Practise again** starts a fresh session with the same settings. **Change company** returns to setup. The dashboard’s **Your feedback** card lists completed practice reports in the same tab.

Repository practice and judgement drills remain secondary tools. The judgement drill compares the chosen approach with an authored explanation and shows the entered reasoning for self-review; writing is not graded. Verified-viva and report-sharing actions are no longer part of the main candidate journey.

## What is simulated

- **Repositories:** Use the sample repository or connect an HTTPS GitHub, GitLab, or Bitbucket repository URL. Connecting a URL only saves a display label in memory. Every connection uses the same sample booking-project overview and client-side code snippet; no repository is fetched, scanned, or verified. Editing the URL requires reconnecting before starting.
- **Language:** Question prompts, sample answers, and follow-ups have authored Bangla, English, and mixed variants. There is no live speech recognition, translation, or model inference.
- **Assessments:** All scores, observations, strengths, and gaps are fixed sample data. They do not evaluate the candidate’s entered answers. Reports show the actual entered/sample responses separately, without automatic interpretation. Overall scores are the rounded mean of the displayed skill scores. Additional role requirements are displayed but not scored.
- **Communication:** Coaching focuses on clear decisions, reasoning, and trade-offs. Accent, English fluency, and language switching do not affect sample scores. Communication is presented separately from technical assessment.
- **Privacy and persistence:** Roles, setup drafts, interview answers, and completed reports exist only in this tab’s JavaScript memory. Refreshing clears them. Browser back navigation preserves current in-memory interview answers; previous-question controls allow editing before completion. No local storage, uploads, submissions, emails, or company sharing occurs. An unavailable session/report link displays a recovery screen.
- **Assets:** Google Fonts supplies typography. All interview data and application logic are local. Opening the app does not require an application server or account.

## Project structure

```text
frontend/
  index.html   # original landing page, sidebar dashboard, and shared flow container
  styles.css   # responsive layouts and Jukti’s navy/oatmeal/warm palette
  app.js       # hash navigation, multilingual samples, forms, and in-memory sessions
scripts/
  build-vercel.mjs  # copies the three frontend files into static deployment output
.github/workflows/
  deploy.yml   # existing deployment workflow
```

## Validation

Syntax-check the application with `node --check frontend/app.js`. For the interactive demo, verify both workspace journeys, required skills, repository validation, all three languages, company-specific questions, question back/next behavior, completion/report routing, candidate sorting, restart, and refresh recovery. Check desktop and mobile widths, keyboard focus, readable Bangla, and that no microphone permission or application API requests occur.

## UN SDG alignment

**Education (Edtech) · SDG Target 4.4:** Jukti’s proposed practice experience helps candidates build and communicate technical skills relevant to employment. The demo illustrates that goal; it does not establish measured hiring or learning outcomes.

## Tools and services

AI coding assistance was used to develop this static frontend. Google Fonts provides DM Sans, DM Mono, Manrope, and Noto Sans Bengali. The existing hosting setup uses Vercel and GitHub Actions. No images or videos in this repository were generated by AI.

## License

Released under the [MIT License](LICENSE).
