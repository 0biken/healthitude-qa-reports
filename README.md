# Healthitude QA

Quality assurance of the Healthitude web platform: https://healthitude-web.onrender.com (API: https://healthitude-api.onrender.com).
**Tester:** Obioma. **Dates:** 24–25 Nov 2026. **Environment:** production. **Browser:** Chromium, desktop and 375px mobile.

> **Confidential:** this repo describes unfixed security issues on a live site. Keep it private.

## What was done

### 1. First pass and bug log (24 Nov)
- Explored the public site, sign-up and login pages, telemedicine directory and the Angitia AI assistant by hand.
- Logged the defects found in `Healthitude Manual Test — Bug Log (24 Nov 2026).xlsx` (BUG-001 to BUG-023).
- Turned the main checks into a Playwright regression suite (`playwright/`). Each test is named after its case (`TC-xx`). Tests that cover an open bug carry its ID and fail until it is fixed.

### 2. Manual test plan (24 Nov)
`Healthitude Manual Test Plan (24 Nov 2026).xlsx` has 167 test cases across 11 areas:

| Area | Cases | Area | Cases |
|---|---|---|---|
| Landing (LND) | 22 | Patient dashboard (PAT) | 18 |
| Telemedicine (TEL) | 20 | Professional dashboards (PRO) | 14 |
| Login (AUTH) | 15 | Admin (ADM) | 8 |
| Patient sign-up (REGP) | 22 | Security (SEC) | 10 |
| Professional sign-up (REGR) | 10 | Cross-cutting (X) | 15 |
| Angitia AI (AI) | 13 | **Total** | **167** |

Cases that need accounts we did not have (verified doctor, admin) are kept in the plan and marked Blocked.

### 3. Test run (25 Nov)
- **Logged-out flows** were scripted with `playwright-cli` (`manual-run-2026-11-25/scripts/flow_*.js`). Each script steps through its cases, saves a screenshot at each step into `screens/`, and returns a pass/fail note per case.
- **Signed-in flows** (patient and doctor) used accounts that Obioma created and signed in to by hand. Passwords were never stored in the scripts.
- Results were written into `Healthitude Test Run (25 Nov 2026).xlsx` with `build_run.py` and `update_signed_in.py`.
- The 24 Nov bugs were retested (Bug Retest sheet).
- Only harmless test data was submitted: one complaint labelled QA TEST (CPL-2849) and one test appointment (APT-2026-5111, cancelled afterwards). Break-Glass emergency was not triggered.

### 4. Results

| Passed | Failed | Blocked | Not run |
|---|---|---|---|
| 59 | 48 | 35 | 25 |

- **27 new defects:** 1 Critical, 6 High, 11 Medium, 9 Low.
- **Fix first, NEW-01:** "Quick role credentials" put real @healthitude.com staff emails and passwords, including Administrator, into the public professional login page. They are also hard-coded in the site's JavaScript.
- **Retest of 24 Nov bugs:** 18 still open, 2 fixed, 2 couldn't reproduce, 1 blocked.
- **Still to test:** the clinical chain (complaint → record → referral → prescription → pharmacist), the admin dashboard, nurse and pharmacist accounts, Firefox and Safari.

### 5. Report
`Healthitude QA Bug Report (25 Nov 2026).pdf` covers every new defect with steps to reproduce, expected vs actual result and a screenshot, plus the retest and coverage tables. `report.html` is the same report as a web page.

## Repo layout

```
Healthitude Manual Test Plan (24 Nov 2026).xlsx      167 test cases
Healthitude Manual Test — Bug Log (24 Nov 2026).xlsx  24 Nov defects (BUG-001..023)
G0XpZ9Jk7ifc8jv5oAj80A.mp4                            video added by the tester
playwright/                                           Playwright regression suite (see playwright/README.md)
  tests/healthitude.spec.ts                           the tests
  playwright.config.ts
  screens/, test-results/                             output from the last run
manual-run-2026-11-25/
  Healthitude Test Run (25 Nov 2026).xlsx             results, New Bugs and Bug Retest sheets
  Healthitude QA Bug Report (25 Nov 2026).pdf         bug report with screenshots
  report.html                                         HTML version of the report
  screens/                                            150 screenshots, named <case>_<step>.png
  scripts/                                            automation used for the run (below)
```

### Run scripts (`manual-run-2026-11-25/scripts/`)

| Script | Covers |
|---|---|
| `flow_landing.js`, `flow_fix.js` | Landing page (LND), 404 page, logged-out security checks |
| `flow_tel1.js`, `flow_tel_rest.js` | Telemedicine directory and booking (TEL) |
| `flow_auth.js` | Login, patient and professional sign-up (AUTH, REGP, REGR) |
| `flow_ai.js`, `flow_ai2.js` | Angitia AI assistant (AI) |
| `flow_x.js` | Responsive layout, keyboard focus, alt text, motion, contrast (X) |
| `flow_pat_tour.js`, `flow_pat2.js` | Patient dashboard tabs, settings, session checks (PAT, SEC) |
| `flow_appt*.js` | Booking and joining appointments (PAT-06, PAT-07) |
| `flow_doc.js` | Doctor dashboard and access control (PRO, SEC) |
| `parse.js` | Turns a script's JSON output into a readable list |
| `build_run.py`, `update_signed_in.py` | Write results into the run workbook |

Run a flow against an open `playwright-cli` browser:

```bash
playwright-cli open https://healthitude-web.onrender.com
playwright-cli --raw run-code --filename=manual-run-2026-11-25/scripts/flow_landing.js > landing.json
node manual-run-2026-11-25/scripts/parse.js landing.json
```

The scripts save screenshots to an absolute path under `Downloads/healthitude-playwright-suite`; change `DIR` at the top of a script to run it elsewhere. The signed-in flows expect you to be signed in already. `flow_auth.js` REGP-09 needs sample upload files in `manual-run-2026-11-25/upl/`, which are not included.

To run the regression suite, see [`playwright/README.md`](playwright/README.md).
