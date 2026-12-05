# Jukti — Practice, prove, get hired

**Team শেষ হয়েও হইল না শেষ** · Irin · Omer · Asshifa · Rashik
**Aethermind 2026 · Category: Education (Edtech) · UN SDG Targets 4.4 and 8.6**

Jukti runs English-led AI technical interviews that follow natural switches to Bangla. Companies use it to screen candidates on-site; job seekers use it to practise company-style questions about their own code.

Bangladeshi software interviews now test design reasoning: candidates are asked to defend their architecture choices and trade-offs. Little in a typical degree trains or checks that skill, and engineers spend 1–4 paid hours on every first-round interview. Jukti trains the skill for candidates and verifies it for employers.

## Submission links

| | |
|---|---|
| Pitch deck | [Google Drive (PDF)](https://drive.google.com/file/d/16IQzW2ek_9r-XKC8aW21xHOx6-NnS5Id/view?usp=sharing) |
| Video pitch | [YouTube](https://youtu.be/2UUczk4Cg98) |
| Frontend mockup | [brain-drain-frontend.vercel.app](https://brain-drain-frontend.vercel.app) |
| Code repository | [github.com/iyrinnn/brain-drain](https://github.com/iyrinnn/brain-drain) |

## Round 1 status: static frontend mockup

**This repository contains only a static frontend mockup and documentation**, as Round 1 requires. There is no backend, database, authentication, AI model, repository analysis, or speech processing. All questions, answers, transcripts, and scores are authored sample data in Bangla, English, and mixed Bangla–English. Backend, model, and data work starts on December 11, 2026, in the build phase.

## Run locally

Open `frontend/index.html` in a browser. No build step or package installation is required. Alternatively, use a static file server:

```powershell
python -m http.server 5173 -d frontend
```

Then open [localhost:5173](http://localhost:5173).

## How it works

### Prove: on-site company screening (B2B)

1. Select **Employer**, then **Continue with demo account**, to enter the company workspace. Login is simulated; no account is needed.
2. Open one of the prepared roles (Backend Intern, API Engineer) or create a role by choosing its required skills and optional requirements.
3. Select **Start on-site screening** on a role. Enter the candidate’s name, connect a repository, and choose the interview language.
4. Answer three role-led questions that use the candidate’s repository as context. Type an answer or select **Use sample answer**. **Simulate speaking** changes the interface only; it does not use the microphone.
5. Open the screening report: per-skill scores with reasoning, strengths and gaps, the candidate’s answers, communication notes, and suggested follow-up questions.
6. Return to the role’s candidate list, where completed screenings appear beside sample candidates. Sort by highest match, lowest match, or name.

### Practice: company-style mock interviews (B2C)

1. Select **Candidate** to enter the dashboard, then **Start mock interview**.
2. Choose a repository, technical role, sample company, and language.
3. Review the company’s priorities. Meghna Labs, Padma Software, and Jamuna Digital are fictional sample companies, not real companies or their actual questions.
4. Answer three questions: a design decision in your repository, a company-style scenario, and a follow-up tied to the company’s priorities.
5. Review private feedback on technical understanding, reasoning, trade-offs, and what to practise next. **Practise again** repeats the session; **Change company** returns to setup. Past reports are listed under **Your feedback** on the dashboard.

Judgement drills are also available from the dashboard: pick an approach to a design problem, then compare it with a written explanation.

### What the mockup simulates

- **Language:** In the product, the interview is English-led and follows the candidate when they switch to Bangla mid-answer. In the mockup, a language selector (Bangla, English, mixed) stands in for that automatic switching.
- **Identity:** In the product, company staff confirm the candidate’s identity on-site before the AI interview starts. The mockup does not include this step.
- **Repositories:** You can use the sample repository or enter an HTTPS GitHub, GitLab, or Bitbucket URL. Every connection shows the same sample booking project; no repository is fetched or analysed.
- **Scores:** All scores, strengths, and gaps are fixed sample data and do not evaluate what you type. The overall score is the rounded mean of the skill scores. Accent, fluency, and language switching do not affect scores.
- **Privacy:** Everything is held in the tab’s memory and cleared on refresh. Nothing is stored, uploaded, or sent anywhere.

## Planned build (December 11–20)

```text
Candidate speech ─▶ Speech-to-text ─▶ LLM interviewer ─▶ Rubric scoring ─▶ Per-skill report
                    (Whisper-medium,   (asks follow-ups    (scores each       (scores, transcript,
                     fine-tuned on      about the role's    answer against     strengths, gaps)
                     Bangla–English     skills and the      the role's
                     tech speech)       candidate's code)   skill rubric)
```

- **Speech-to-text:** starting from `bengaliAI/tugstugi_bengaliai-asr_whisper-medium`, fine-tuned on Bangla–English technical speech, following the ShobdoSetu method (arXiv 2603.19256, which reduced word error rate from 34.8% to 16.8%).
- **Repository context:** a code graph of the candidate’s repository, so questions are about decisions in their own code.
- **Interviewer and scoring:** an LLM asks questions and follow-ups; a separate rubric step scores each skill and records the reasoning, so results are structured rather than a free-form chat.
- **Trust:** AI produces the scores; staff only confirm identity. Pilot companies run Jukti beside their own interviews until the scores agree.

## UN SDG alignment

| Target | How Jukti contributes | Year 1 measure |
|---|---|---|
| **4.4** — youth and adults with relevant skills for employment (indicator 4.4.1) | Repeated practice on design reasoning, with feedback on each skill | 750 students practise; 20% average score gain |
| **8.6** — reduce youth not in employment, education, or training | Graduates are screened on demonstrated skill, not only CV claims | AI–engineer score agreement of 70% or more |

These are targets for the pilot (IIT students practising free; Effy Tech running screenings alongside its own interviews). The mockup illustrates the goal and does not measure outcomes.

## Project structure

```text
frontend/
  index.html   # landing page, dashboard, and shared screen container
  styles.css   # responsive layout and colour palette
  app.js       # navigation, multilingual sample data, forms, in-memory sessions
scripts/
  build-vercel.mjs  # copies the frontend files into the static deployment output
.github/workflows/
  deploy.yml   # deploys the static site to Vercel
```

Check JavaScript syntax with `node --check frontend/app.js`.

## AI tools, APIs and open-source tools used

- **Claude Code (Anthropic)** and **GitHub Copilot** were used to help write the frontend code and documentation.
- **Google Fonts:** DM Sans, DM Mono, Manrope, and Noto Sans Bengali.
- **Vercel** hosts the mockup; **GitHub Actions** deploys it.
- No images or videos in this repository were generated by AI.

## License

Released under the [MIT License](LICENSE).
