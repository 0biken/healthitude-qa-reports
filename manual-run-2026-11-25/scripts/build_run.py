"""Fill a copy of the test plan with results from the 25 Nov 2026 automated run.
Usage: python build_run.py <plan.xlsx> <out.xlsx> <scratch_dir>"""
import sys, json, glob, os
from datetime import datetime
import openpyxl
from openpyxl.styles import Font, Alignment, Border, Side, PatternFill

PLAN, OUT, SCR = sys.argv[1:4]
results = {}
for f in sorted(glob.glob(os.path.join(SCR, 'res_*.clean.json'))):
    for r in json.load(open(f, encoding='utf-8')):
        rid = r['id']
        if rid in results and r['result'] != 'Error':  # combine repeated IDs (e.g. SEC-03 twice)
            prev = results[rid]
            if prev['result'] == 'Error':
                results[rid] = r
            else:
                prev['note'] += ' || ' + r['note']
                if r['result'] == 'Fail': prev['result'] = 'Fail'
        elif rid not in results or results[rid]['result'] == 'Error':
            results[rid] = dict(r)

# Corrections after looking at the screenshots and the live page by hand.
O = {
 'LND-04': ('Pass', "Opens a 'Get started as…' chooser (Patient / Healthcare Professional)", 'LND-04_get_started.png'),
 'LND-05': ('Pass', "'Get Started Free' opens the same chooser; hero 'Sign In' opens the role picker", 'LND-05_get_started_free.png'),
 'LND-06': ('Pass', "Stat reads '6 Healthcare Specialties' once the count-up animation finishes (suspected issue not confirmed)", 'LND-06_stats_band.png'),
 'TEL-05': ('Fail', "Specialty filter only works for General Practice. Cardiology returns 0 although Dr. Michael Ade is a cardiologist; Dermatology, Neurology, Obstetrics, Paediatrics also return 0 although those doctors are listed", 'TEL-05_specialty_cardiology.png'),
 'TEL-06': ('Fail', "Video: 6, In-Person: 5 (correct). Follow-up: 0, but Dr. Sarah Johnson's profile lists Follow-up as a consultation type", 'TEL-06_type_inperson.png'),
 'TEL-07': ('Fail', "Quick filters do nothing: 'Available today' still lists doctors next free tomorrow/Wed; '4.8+' still lists a 4.7 doctor; 'Under ₦20,000' still lists ₦22k–₦30k doctors. Buttons show no on/off state. Star icons show 4 stars for a 4.9 rating", 'TEL-07_quick_filters_all.png'),
 'TEL-09': ('Pass', "Profile matches the card (Dr. Sarah Johnson, GP, Accra, ₦15,000, 4.9). Profile offers dates MON 15 / TUE 16 / WED 17 with no month", 'TEL-09_view_profile.png'),
 'TEL-10': ('Pass', "Continue is disabled until a reason is picked; 8 reasons offered", 'TEL-10_reason_empty_continue.png'),
 'TEL-11': ('Fail', "Continue is enabled with no symptoms entered and moves on to Medical History. Picking 'Chest pain' shows no emergency advice. Intake review lists 'Paracetamol 500mg · 2× daily · 3 days' though no medication was entered (sample data leaks into the patient's intake)", 'TEL-11_intake_review.png'),
 'TEL-12': ('Fail', "Upload accepts .exe and .txt files (no file-type check). A fake 'Blood_Test.pdf (1.2 MB)' is already attached before the patient uploads anything, and the review counts it as '1 document attached'", 'TEL-12_upload_exe_txt.png'),
 'TEL-13': ('Fail', "Slots are for MON 15 – FRI 19 with no month; the Review step shows 'Monday, 15 September 2026' — two months in the past, and 15 Sep 2026 is a Tuesday. Some slots are correctly disabled", 'TEL-13_schedule_step.png'),
 'TEL-14': ('Fail', "Review step has no Edit links. Back keeps the date but drops the chosen time, so Continue is disabled again", 'TEL-14_back_from_review.png'),
 'TEL-15': ('Pass', "Clicking Review / Confirmed / Summary in the step bar from Find a Doctor stays on Find a Doctor", 'TEL-15_jump_Review.png'),
 'TEL-18': ('Fail', "Logged out, 'My Records' shows a full medical record: diagnosis (Tension-type headache G44.2, mild dehydration), prescriptions and clinical notes from Dr. Sarah Johnson. Likely sample data, but shown to anonymous visitors as real records. 'Dashboard' correctly goes to /patient/login", 'TEL-18_my_records_logged_out.png'),
 'TEL-19': ('Pass', "Refresh mid-flow restarts cleanly at Find a Doctor (progress is lost, no error)", 'TEL-19_refresh_mid_flow.png'),
 'TEL-20': ('Fail', "Doctors in Accra, Kumasi and Tamale (Ghana) are priced in ₦ (naira)", 'TEL-02_search_name.png'),
 'REGP-03': ('Fail', "Future date rejected ('Date of birth must be in the past'), but 01/01/1890 is accepted", 'REGP-03_dob_1890.png'),
 'X-01': ('Not run', "Only Chromium was used in this run; Firefox and Safari still to do", ''),
 'X-07': ('Not run', "Automated contrast check was unreliable (header text sits on a transparent bar over a dark hero). Run axe DevTools by hand", ''),
 'X-08': ('Not run', "Inconclusive: the marquee's CSS still says 'running' but no animations were reported. Check by eye with reduced motion on", ''),
 'X-03': ('Fail', "/telemedicine at 375px scrolls sideways (435px wide): the Type filter, tags and 'Book Consultation' button are cut off. Other pages fine at all 5 widths", 'X-03_375_telemedicine.png'),
}
NEEDS_PASSWORD = {'REGP-07': "Needs a password typed into the live sign-up form; run on staging", 'AUTH-04': "Needs a password; run on staging",
                  'REGP-11': "Step 2 can't be reached without typing a password in step 1; run on staging", 'REGP-12': "Can't reach step 3 without a password; staging",
                  'REGP-13': "Can't reach step 4 without a password; staging", 'REGP-14': "Can't reach step 4 without a password; staging",
                  'REGP-15': "Can't reach step 5 without a password; staging", 'REGP-16': "Needs later steps; staging", 'REGP-17': "Not run",
                  'REGR-05': "Step 2 needs a password in step 1; staging", 'REGR-06': "Step 2 needs a password in step 1; staging"}

wb = openpyxl.load_workbook(PLAN)
wrap = Alignment(wrap_text=True, vertical='top')
today = datetime(2026, 11, 25)
counted = {'Pass': 0, 'Fail': 0}
for ws in wb.worksheets:
    if ws.cell(1, 1).value != 'ID': continue
    for row in range(2, ws.max_row + 1):
        cid = ws.cell(row, 1).value
        if not cid: continue
        res = note = shot = None
        if cid in O:
            res, note, shot = O[cid]
        elif cid in results:
            r = results[cid]; res, note, shot = r['result'], r['note'], r['shot']
            if res == 'Error': res, note = 'Not run', 'Script error, check by hand: ' + note
        elif cid in NEEDS_PASSWORD:
            res, note = 'Not run', NEEDS_PASSWORD[cid]
        if res is None: continue
        if shot: note += f'  [screens/{shot}]'
        ws.cell(row, 10).value = res
        ws.cell(row, 11).value = note
        ws.cell(row, 12).value = 'Obioma'
        ws.cell(row, 13).value = today
        ws.cell(row, 13).number_format = 'DD-MMM-YYYY'
        for c in (10, 11): ws.cell(row, c).alignment = wrap
        counted[res] = counted.get(res, 0) + 1
    ws.column_dimensions['K'].width = 60

# Bug retest
BUGMAP = {  # bug -> (case used, result word)
}
br = wb['Bug Retest']
case_res = {}
for ws in wb.worksheets:
    if ws.cell(1, 1).value != 'ID': continue
    for row in range(2, ws.max_row + 1):
        case_res[ws.cell(row, 1).value] = (ws.cell(row, 10).value, ws.cell(row, 11).value or '')
BUG_NOTES = {
 'BUG-002': "AI did not error during this run, so the error text could not be seen. Retest when the AI provider fails", 'BUG-003': None, 'BUG-004': "Model list only visible when the AI errors; AI did not error in this run",
 'BUG-008': None, 'BUG-015': None, 'BUG-023': "Needs product-owner evidence; not checkable by script",
}
for row in range(2, br.max_row + 1):
    bid = br.cell(row, 1).value
    cases = [c.strip() for c in (br.cell(row, 4).value or '').split(',') if c.strip()]
    rs = [case_res.get(c, ('Not run', ''))[0] for c in cases]
    if bid in ('BUG-023', 'BUG-004', 'BUG-002'):
        verdict = 'Blocked' if bid == 'BUG-023' else "Can't reproduce"
    elif any(r == 'Fail' for r in rs): verdict = 'Still open'
    elif rs and all(r in ('Pass',) for r in rs if r != 'Blocked') and any(r == 'Pass' for r in rs): verdict = 'Fixed'
    else: verdict = 'Not run'
    if bid == 'BUG-003' and case_res.get('AI-03', ('',))[0] == 'Fail': verdict = 'Still open'
    br.cell(row, 5).value = verdict
    br.cell(row, 6).value = BUG_NOTES.get(bid) or '; '.join(f"{c}: {case_res.get(c, ('Not run',))[0]}" for c in cases)
    br.cell(row, 6).alignment = wrap
    br.cell(row, 7).value = 'Obioma'
    br.cell(row, 8).value = today; br.cell(row, 8).number_format = 'DD-MMM-YYYY'

# New bugs sheet
NEW = [
 ('NEW-01', 'Critical', 'Security · Professional login', "'Quick role credentials' fill real @healthitude.com emails and passwords on the live login page, including Administrator", "1. Open /professional/login\n2. Click Doctor, Nurse, Pharmacist or Administrator\n3. Look at the email and password fields (do not sign in)", "Role buttons only choose a role; no credentials are ever shipped to the browser", "Email field gets d***/n***/p***/a***@healthitude.com and the password field is filled for all four roles. 4 hard-coded passwords and 5 @healthitude.com emails are in the public JS bundle. If these accounts work, anyone can sign in as an administrator. Sign In was NOT clicked in this run", 'AUTH-09, SEC-06', 'AUTH-09_admin_selected.png'),
 ('NEW-02', 'High', 'Privacy · Telemedicine', "'My Records' on /telemedicine shows a medical record to logged-out visitors", "1. Sign out\n2. Open /telemedicine\n3. Click My Records", "Asks the visitor to sign in", "Shows consultation history with diagnosis codes, prescriptions and clinical notes. Likely sample data, but it is presented as a real patient record and the page has no sign-in check", 'TEL-18, TEL-01', 'TEL-18_my_records_logged_out.png'),
 ('NEW-03', 'High', 'Telemedicine · Booking', "Appointment slots are in the past and the weekday is wrong", "1. /telemedicine → Book Consultation on any doctor\n2. Reason → Intake → Schedule\n3. Pick MON 15, 10:00 AM → Continue", "Only future slots, with month shown, weekday matching the date", "Review shows 'Monday, 15 September 2026' (two months ago; 15 Sep 2026 is a Tuesday). Date picker shows MON 15–FRI 19 with no month", 'TEL-13', 'TEL-13_schedule_step.png'),
 ('NEW-04', 'High', 'Telemedicine · Intake', "Sample data leaks into the patient's intake: a medication and a document the patient never added", "1. Start a booking\n2. In Intake add no medication and upload nothing\n3. Reach the intake Review", "Only what the patient entered", "Review lists 'Paracetamol 500mg · 2× daily · 3 days' and '1 document attached' (a pre-attached 'Blood_Test.pdf, 1.2 MB')", 'TEL-11, TEL-12', 'TEL-11_intake_review.png'),
 ('NEW-05', 'Medium', 'Telemedicine · Intake', "Document upload accepts any file type, including .exe", "1. Intake → Documents\n2. Upload qa-test.exe and qa-note.txt", "Only PDF, JPG, PNG, DOCX accepted (as the page says)", "Both files are listed as attached", 'TEL-12', 'TEL-12_upload_exe_txt.png'),
 ('NEW-06', 'Medium', 'Telemedicine · Search', "Specialty and Follow-up filters return no doctors", "1. /telemedicine\n2. Pick Cardiology in the specialty filter\n3. Pick Follow-up in the type filter", "Dr. Michael Ade for Cardiology; doctors offering Follow-up (e.g. Dr. Sarah Johnson)", "0 doctors for every specialty except General Practice; 0 for Follow-up", 'TEL-05, TEL-06', 'TEL-05_specialty_cardiology.png'),
 ('NEW-07', 'Medium', 'Telemedicine · Search', "Quick filters (Available today, 4.8+ rating, Under ₦20,000) do nothing", "1. /telemedicine\n2. Click each quick filter", "List narrows; button shows it is on", "All 6 doctors stay listed; buttons show no selected state", 'TEL-07', 'TEL-07_quick_filters_all.png'),
 ('NEW-08', 'Medium', 'Telemedicine · Intake / Safety', "Intake can continue with no symptoms, and choosing 'Chest pain' gives no emergency advice", "1. Start a booking, reach Intake\n2. Click Continue with nothing filled\n3. Tick 'Chest pain'", "Symptoms required; chest pain prompts 'call 112 / go to A&E / use Break-Glass'", "Continue works with empty symptoms; no warning for chest pain", 'TEL-11', 'TEL-11_intake_symptoms_chest_pain.png'),
 ('NEW-09', 'Medium', 'Telemedicine · Mobile', "/telemedicine is cut off on phones", "1. Open /telemedicine at 375px wide", "Everything fits; no sideways scroll", "Page is 435px wide; Type filter, tags and 'Book Consultation' are clipped", 'X-03', 'X-03_375_telemedicine.png'),
 ('NEW-10', 'Low', 'Telemedicine · Booking', "Review step has no Edit, and Back loses the chosen time", "1. Reach Review\n2. Click Back", "Edit links on Review; Back keeps date and time", "No Edit; time slot cleared, Continue disabled", 'TEL-14', 'TEL-14_back_from_review.png'),
 ('NEW-11', 'Low', 'Patient sign-up', "Date of birth accepts 1890", "1. /patient/register\n2. Enter 01/01/1890 → Continue", "Rejected (unrealistic age)", "No error on the date field", 'REGP-03', 'REGP-03_dob_1890.png'),
 ('NEW-12', 'Low', 'Mobile · Forms', "Form inputs use a font under 16px, so iOS Safari zooms in on focus", "1. /patient/register on an iPhone\n2. Tap First name", "No zoom", "9 inputs under 16px", 'X-02', 'X-02_register_mobile.png'),
 ('NEW-13', 'Low', 'Landing · Markup', "Two elements share id='about'", "1. Inspect / for id='about'", "IDs unique", "2 elements with id 'about' (anchor still works)", 'LND-01', 'LND-01_about.png'),
]
nb = wb.create_sheet('New Bugs (25 Nov)', 1)
hdr = ['ID', 'Severity', 'Area', 'Title', 'Steps to reproduce', 'Expected', 'Actual', 'Found by case', 'Screenshot', 'Status']
widths = [9, 10, 22, 44, 44, 36, 54, 14, 32, 10]
H_FILL = PatternFill('solid', fgColor='1F3A68'); thin = Side(style='thin', color='D0D5DD'); BORDER = Border(left=thin, right=thin, top=thin, bottom=thin)
for c, (h, w) in enumerate(zip(hdr, widths), 1):
    cell = nb.cell(1, c, h); cell.font = Font(name='Arial', bold=True, color='FFFFFF', size=10); cell.fill = H_FILL; cell.border = BORDER
    nb.column_dimensions[openpyxl.utils.get_column_letter(c)].width = w
SEV = {'Critical': 'FECDCA', 'High': 'FEE4E2', 'Medium': 'FEF0C7', 'Low': 'EAECF0'}
for r, row in enumerate(NEW, 2):
    for c, v in enumerate(list(row[:8]) + ['screens/' + row[8], 'Open'], 1):
        cell = nb.cell(r, c, v); cell.font = Font(name='Arial', size=10, bold=(c == 1)); cell.alignment = wrap; cell.border = BORDER
    nb.cell(r, 2).fill = PatternFill('solid', fgColor=SEV[row[1]])
nb.freeze_panes = 'B2'
nb.auto_filter.ref = f'A1:J{len(NEW) + 1}'

# Overview note
ov = wb['Overview']
ov['A1'] = 'Healthitude — Test Run, 25 Nov 2026'
r = ov.max_row + 2
ov.cell(r, 1, 'This run').font = Font(name='Arial', bold=True, size=10)
ov.cell(r, 2, "Automated with playwright-cli (Chromium) against production, logged out only. Nothing was submitted: no sign-up, booking, confirm or sign-in, and no password was typed. Every result has a screenshot in manual-run-2026-11-25/screens. 13 new bugs are on the 'New Bugs (25 Nov)' sheet.").alignment = wrap
ov.cell(r, 2).font = Font(name='Arial', size=10)
wb.calculation.fullCalcOnLoad = True
wb.save(OUT)
print('saved', OUT, counted)
