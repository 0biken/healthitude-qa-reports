# Healthitude: Playwright regression suite

These tests automate the checks from the manual test pass run on 24 Nov 2026 (see the test report).
Each test is named after its test case (`TC-xx`). If it covers an open defect, the defect ID (`BUG-xxx`) is in the name too.

**These tests are written to fail until their bug is fixed.** A red result means the defect is still there. A green result means it's fixed.

## Run it

```bash
npm install
npx playwright install chromium
npx playwright test                 # whole suite
npx playwright test -g "TC-11"      # one case
npx playwright test -g "BUG-0"      # only the defect checks
npx playwright show-report          # HTML report with screenshots, traces and videos
```

Every step saves a screenshot to `screens/<TC-id>_<step>.png`. Playwright also saves its own screenshot, trace and video for every failed test under `test-results/`.

To point the suite at a different environment, such as staging:

```bash
HEALTHITUDE_URL=https://staging.example.com npx playwright test
```

## Safety

The suite never creates an account, submits a sign-up form or types a password, so it's safe to run against production. To test the signed-in journeys you need a staging environment and test credentials; those flows are listed as "Blocked" in the report.

## Notes

- The Angitia tests (TC-10 to TC-12) wait up to about 60 s, because the AI backend currently takes 15–45 s to fail.
- TC-26 times the redirect from a protected page. Render's free tier spins down when idle, so the first run after a quiet period can be slow and fail on timing. Run it twice before filing a bug.
