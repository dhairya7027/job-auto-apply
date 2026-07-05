# Job Auto Apply

A local, review-first job application assistant. The Node runner opens an
application, fills answers it can identify confidently, uploads the resume,
saves a screenshot, and stops without submitting.

## Current Support

- Greenhouse forms, including forms embedded in company career sites
- Workday, Ashby, Lever, and SmartRecruiters adapters
- Profile-based contact details and common screening questions
- Visible or headless browser runs
- Per-run status, structured logs, and screenshot artifacts
- Manual review before submission

The field matcher deliberately leaves unknown questions unanswered. It does not
invent salary, demographic, legal, or company-specific answers without profile
or pending-answer data.

## Setup

Requirements:

- Node.js 18 or newer
- Chromium installed by Playwright

```bash
npm install
npx playwright install chromium
cp profile.example.json profile.json
```

Edit `profile.json` and set `resume` to an existing resume file. Both
`profile.json` and generated artifacts are ignored by Git.

## Run

Single job:

```bash
node apply.js 'https://example.com/job'
npm run batch:fast   # headless batch, tabs auto-close
npm run batch        # headed batch, tabs stay open for review
```

Batch from `data/greenhouse/job-urls.json`:

```bash
npm run batch
npm run fill-pending
npm run promote-answers
```

## Tests

```bash
npm test
```

## Safety Boundary

The current runner never clicks a submit button. CAPTCHA, account login,
consent, and unanswered screening questions remain manual review steps.
