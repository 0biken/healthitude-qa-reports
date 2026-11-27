import openpyxl, json, collections, sys
from datetime import datetime
from openpyxl.styles import Font, Alignment, PatternFill, Border, Side

F = sys.argv[1]
PAT = sys.argv[2]
wb = openpyxl.load_workbook(F)
wrap = Alignment(wrap_text=True, vertical='top')
thin = Side(style='thin', color='D0D5DD')
BD = Border(left=thin, right=thin, top=thin, bottom=thin)
CT = 'Obioma'

R = {}
for r in json.load(open(PAT, encoding='utf-8')):
    R[r['id']] = (r['result'], r['note'] + (f"  [screens/{r['shot']}]" if r['shot'] else ''), CT)

R.update({
 'PAT-18': ('Pass', "Sign Out -> /patient/login; Back stays on login with no data; API returns 401; cookies cleared  [screens/PAT-18_back_after_sign_out.png]", CT),
 'PAT-03': ('Blocked', "Needs a verified doctor to refer the complaint; the doctor account is PENDING", CT),
 'PAT-11': ('Blocked', "Needs a verified doctor to respond; Break-Glass not triggered on production", CT),
 'PAT-14': ('Not run', "Category change request not submitted (it would go to admin review)", CT),
 'AUTH-05': ('Pass', "Tester signed in as patient; lands on /patient/dashboard", CT),
 'AUTH-10': ('Pass', "Tester signed in as a doctor after registering the account (the first attempts returned 401 because the account did not exist yet). Lands on /professional/dashboard. Nurse, pharmacist and admin not tested  [screens/PRO-00_signed_in.png]", CT),
 'AUTH-13': ('Pass', "Logout clears the session (see PAT-18)", CT),
 'REGR-08': ('Pass', "Doctor account created by the tester; status PENDING with a clear 'Clinical privileges locked' banner. The saved name and phone are the form's sample values (Kofi Boateng, +233 24 000 0000), see BUG-006  [screens/PRO-00_signed_in.png]", CT),
 'REGR-09': ('Pass', "PENDING doctor gets 403 'Clinical operations require administrator verification' on the complaints, patients, prescriptions and emergencies APIs", CT),
 'PRO-01': ('Fail', "Menu is Clinical Dashboard / Notifications / Profile & Settings only (locked while PENDING). Notifications are fake: 'Verification approved... privileges now active', 'Ama Mensah CPL-0041 assigned to you', '4 appointments tomorrow'. Profile shows email d***@healthitude.com instead of the account's own; header date Oct 22, 2026  [screens/PRO-01_Notifications.png]", CT),
 'PRO-12': ('Pass', "Verification panel shows PENDING, licence GMA-2026-0845, facility Korle Bu; licence expiry shows a dash  [screens/PRO-00_signed_in.png]", CT),
 'SEC-02': ('Pass', "Doctor: /api/admin/professionals -> 403; /api/patient/complaints -> 401; opening /patient/dashboard redirects to /patient/login  [screens/SEC-02_doctor_opens_patient.png]", CT),
})
for cid in ['PRO-%02d' % i for i in range(2, 15)]:
    R.setdefault(cid, ('Blocked', "Doctor account is PENDING; an admin must verify it before clinical features unlock", CT))
for cid in ['ADM-%02d' % i for i in range(1, 9)]:
    R.setdefault(cid, ('Blocked', "No admin test account", CT))

today = datetime(2026, 11, 25)
n = 0
for ws in wb.worksheets:
    if ws.cell(1, 1).value != 'ID' or ws.title.startswith('New Bugs'):
        continue
    for r in range(2, ws.max_row + 1):
        cid = ws.cell(r, 1).value
        if cid in R:
            res, note, who = R[cid]
            ws.cell(r, 10).value = res
            ws.cell(r, 11).value = note
            ws.cell(r, 12).value = who
            ws.cell(r, 13).value = today
            ws.cell(r, 13).number_format = 'DD-MMM-YYYY'
            ws.cell(r, 11).alignment = wrap
            n += 1

NEW = [
 ('NEW-17', 'High', 'Patient - Complaints', "Submitted complaints never appear in the Complaints tab", "1. Patient -> Complaints -> New Complaint\n2. Submit\n3. Reload", "Complaint listed with reference and status", "CPL-2849 is saved (API returns it, Overview counts it, notification sent) but the list stays empty. Submit is also enabled with an empty description", 'PAT-02', 'screens/PAT-02_complaints_after_reload.png'),
 ('NEW-18', 'High', 'Patient - Appointments', "Appointments can be booked in the past and are confirmed with no review", "1. Patient -> Appointments -> Book Appointment\n2. Pick 05/01/2026 and a slot\n3. Click 'Confirm & Continue to Intake'", "Past dates blocked; a review step before confirming; appointment linked to the doctor", "Booked and CONFIRMED immediately for 5 Jan 2026; saved with doctorId null; listed under Upcoming; list doesn't refresh until reload", 'PAT-06', 'screens/PAT-06_after_past_date.png'),
 ('NEW-19', 'High', 'Patient - Telemedicine', "'Join Video Consultation' always fails with 'Validation failed'", "1. Have a confirmed appointment (past or future)\n2. Click Join Video Consultation", "Video room opens, or a clear 'available from...' message", "'Validation failed' banner and the appointment list goes empty", 'PAT-07', 'screens/PAT-07_join_video_future.png'),
 ('NEW-20', 'Medium', 'Patient - Find a Provider', "Find a Provider crashes, and the provider lists disagree", "1. Patient -> Find a Provider", "Verified providers listed", "Shows 'Cannot read properties of undefined (reading getAll)' and 0 providers; Book Appointment lists 8 doctors, the Telemedicine tab 4, the public page 6", 'PAT-08', 'screens/PAT-01_tab_Find_a_Provider.png'),
 ('NEW-21', 'Medium', 'Profile - Identity', "Profile shows a demo email and phone instead of the account's own", "1. Sign in (patient or doctor)\n2. Profile & Settings -> Account & Identity", "The email used to register", "Patient shows patient@healthitude.com; doctor shows d***@healthitude.com and +233 24 000 0000, while the API holds the real Gmail address", 'PAT-13, PRO-01', 'screens/PAT-13_settings_Account_Identity.png'),
 ('NEW-22', 'Medium', 'Fake data', "Hard-coded sessions and notifications shown as real", "1. Patient -> Settings -> Security\n2. Doctor -> Notifications", "Only real sessions and events", "Patient: 'Chrome on macOS, Accra' and 'Safari on iPhone, yesterday' on a new Windows account. Doctor (PENDING): 'Verification approved... privileges active', 'CPL-0041 assigned', '4 appointments tomorrow'", 'PAT-16, PRO-01', 'screens/PRO-01_Notifications.png'),
 ('NEW-23', 'Medium', 'Auth - Registration', "'+alias' is dropped from professional emails, so patient and doctor share one address", "1. Register a patient with name@gmail.com\n2. Register a doctor with name+doc@gmail.com\n3. Check /api/professional/me", "Email stored exactly as entered, or a clear rule about aliases", "The doctor account's stored email has no '+doc', i.e. the same address as the patient account (dev to confirm)", 'REGR-08', ''),
 ('NEW-24', 'Low', 'Dashboards', "Dashboard date is stuck at 'Oct 22, 2026'", "1. Open the patient or professional dashboard", "Today's date", "'Oct 22, 2026' on 25 Nov 2026", 'PAT-01', 'screens/PAT-01_tab_Overview.png'),
 ('NEW-25', 'Low', 'Patient - Consents', "Consents can't be withdrawn in the app", "1. Settings -> Consents", "A withdraw option with a warning", "Read-only list; 'contact Healthitude' to withdraw", 'PAT-15', 'screens/PAT-13_settings_Consents.png'),
 ('NEW-26', 'Low', 'Patient - Pricing', "Pricing page shows an internal tech detail ('recorded in PostgreSQL')", "1. Patient -> Pricing & Coverage", "Plain-language copy", "'...one active primary billing category recorded in PostgreSQL'", 'PAT-09', 'screens/PAT-01_tab_Pricing_Coverage.png'),
 ('NEW-27', 'Low', 'Dashboards - Layout', "Dashboard content is clipped at 1366px", "1. Open the patient dashboard at 1366x850", "Content fits beside the sidebar", "Page title and tabs are cut off; horizontal scrollbar", 'PAT-01', 'screens/PAT-02_complaint_submitted.png'),
]
SEV = {'High': 'FEE4E2', 'Medium': 'FEF0C7', 'Low': 'EAECF0'}
nb = wb['New Bugs (25 Nov)']
for row in NEW:
    r = nb.max_row + 1
    for c, v in enumerate(list(row) + ['Open'], 1):
        cell = nb.cell(r, c, v)
        cell.font = Font(name='Arial', size=10, bold=(c == 1))
        cell.alignment = wrap
        cell.border = BD
    nb.cell(r, 2).fill = PatternFill('solid', fgColor=SEV[row[1]])
nb.auto_filter.ref = f'A1:J{nb.max_row}'

br = wb['Bug Retest']
for r in range(2, br.max_row + 1):
    if br.cell(r, 1).value == 'BUG-006':
        br.cell(r, 6).value = (br.cell(r, 6).value or '') + '; also confirmed: the doctor account was saved with the sample name Kofi Boateng and phone +233 24 000 0000'

wb.save(F)
tot = collections.Counter()
for ws in wb.worksheets:
    if ws.cell(1, 1).value == 'ID' and not ws.title.startswith('New Bugs'):
        tot.update(ws.cell(r, 10).value for r in range(2, ws.max_row + 1))
print('updated', n, 'cases;', dict(tot), '; new bugs:', nb.max_row - 1)
