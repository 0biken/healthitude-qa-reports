# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: healthitude.spec.ts >> Landing page >> TC-02 header anchors scroll to their sections
- Location: tests\healthitude.spec.ts:45:3

# Error details

```
Error: expect(locator).toBeInViewport() failed

Locator: locator('#about')
Expected: in viewport
Error: strict mode violation: locator('#about') resolved to 2 elements:
    1) <section id="about" class="py-24 px-6 bg-white border-b border-gray-100">…</section> aka locator('section').filter({ hasText: 'What We DoHealthcare' })
    2) <section id="about" class="py-24 px-6 overflow-hidden">…</section> aka locator('section').filter({ hasText: 'BDBolaji DavidFounder ·' })

Call log:
  - Expect "toBeInViewport" locator('#about') with timeout 5000ms
  - waiting for locator('#about')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e4]:
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: "#top"
        - img "Healthitude" [ref=e8]
      - generic [ref=e9]:
        - link "About" [ref=e10] [cursor=pointer]:
          - /url: "#about"
        - link "Services" [ref=e11] [cursor=pointer]:
          - /url: "#services"
        - link "Telemedicine" [ref=e12] [cursor=pointer]:
          - /url: "#telemedicine"
        - link "For Professionals" [ref=e13] [cursor=pointer]:
          - /url: "#professionals"
        - link "Blog" [ref=e14] [cursor=pointer]:
          - /url: "#blog"
      - generic [ref=e15]:
        - button "Sign In" [ref=e16] [cursor=pointer]
        - button "Get Started" [ref=e17] [cursor=pointer]
  - generic [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e24]: Now in Phase 1 · Trusted by 12,000+ patients
      - heading "Your Health, Continuous & Connected." [level=1] [ref=e26]: Your Health,Continuous& Connected.
      - paragraph [ref=e27]: Healthitude brings patients, doctors, nurses, pharmacists, and administrators onto one secure platform — making healthcare continuity the standard, not the exception.
      - generic [ref=e28]:
        - button "Get Started Free" [ref=e29] [cursor=pointer]
        - button "Sign In" [ref=e30] [cursor=pointer]
      - generic [ref=e31]:
        - generic [ref=e32]: No credit card required
        - generic [ref=e35]: HIPAA-compliant infrastructure
    - generic [ref=e38]:
      - img "Doctor using Healthitude platform" [ref=e40]
      - generic [ref=e46]:
        - paragraph [ref=e47]: Verified Professionals
        - paragraph [ref=e48]: 1,840+
      - generic [ref=e53]:
        - paragraph [ref=e54]: Patients Served
        - paragraph [ref=e55]: 12,000+
  - generic [ref=e60]:
    - generic [ref=e61]:
      - paragraph [ref=e68]: 12,000+
      - paragraph [ref=e69]: Active Patients
    - generic [ref=e70]:
      - paragraph [ref=e76]: 1,840+
      - paragraph [ref=e77]: Verified Professionals
    - generic [ref=e78]:
      - paragraph [ref=e82]: 99.9%
      - paragraph [ref=e83]: Platform Uptime
    - generic [ref=e84]:
      - paragraph [ref=e90]: 40+
      - paragraph [ref=e91]: Pharmaceutical Partners
    - generic [ref=e92]:
      - paragraph [ref=e98]: "6"
      - paragraph [ref=e99]: Healthcare Specialties
    - generic [ref=e100]:
      - paragraph [ref=e104]: 24/7
      - paragraph [ref=e105]: Emergency Break-Glass
  - generic [ref=e107]:
    - generic [ref=e108]:
      - text: What We Do
      - heading "Healthcare continuity is our core promise." [level=2] [ref=e109]: Healthcare continuity isour core promise.
      - paragraph [ref=e110]: Healthitude is not just another app. It is an infrastructure layer for healthcare — connecting every role in the care chain onto one secure, audited, and patient-centered platform.
    - generic [ref=e111]:
      - button "Flip Continuous Clinical Records card for details" [ref=e112] [cursor=pointer]:
        - generic [ref=e113]:
          - generic [ref=e114]:
            - generic [ref=e115]:
              - generic [ref=e116]: Continuity
              - generic [ref=e117]: "01"
            - heading "Continuous Clinical Records" [level=3] [ref=e123]
            - generic [ref=e124]:
              - generic [ref=e125]: Hover or tap to flip
              - generic [ref=e126]: ↻
          - generic [ref=e127]:
            - generic [ref=e128]:
              - generic [ref=e129]:
                - generic [ref=e130]: Continuity
                - generic [ref=e131]: "01"
              - heading "Continuous Clinical Records" [level=3] [ref=e132]
              - paragraph [ref=e133]: Your health history travels with you. Verified clinical records created by qualified professionals — always accessible, never lost between providers.
            - generic [ref=e134]:
              - generic [ref=e135]: ✓ Secure, audited & provider-portable
              - generic [ref=e136]:
                - generic [ref=e137]: Learn more
                - generic [ref=e140]: ↻ Flip
      - button "Flip Telemedicine, Anytime card for details" [ref=e141] [cursor=pointer]:
        - generic [ref=e142]:
          - generic [ref=e143]:
            - generic [ref=e144]:
              - generic [ref=e145]: Telemedicine
              - generic [ref=e146]: "02"
            - heading "Telemedicine, Anytime" [level=3] [ref=e152]
            - generic [ref=e153]:
              - generic [ref=e154]: Hover or tap to flip
              - generic [ref=e155]: ↻
          - generic [ref=e156]:
            - generic [ref=e157]:
              - generic [ref=e158]:
                - generic [ref=e159]: Telemedicine
                - generic [ref=e160]: "02"
              - heading "Telemedicine, Anytime" [level=3] [ref=e161]
              - paragraph [ref=e162]: Consult a verified doctor from your home. Video and in-person consultations available — no waiting rooms, no lost referrals.
            - generic [ref=e163]:
              - generic [ref=e164]: ✓ Encrypted HD video & instant chat
              - generic [ref=e165]:
                - generic [ref=e166]: Learn more
                - generic [ref=e169]: ↻ Flip
      - button "Flip Prescription & Medication card for details" [ref=e170] [cursor=pointer]:
        - generic [ref=e171]:
          - generic [ref=e172]:
            - generic [ref=e173]:
              - generic [ref=e174]: Pharmacy
              - generic [ref=e175]: "03"
            - heading "Prescription & Medication" [level=3] [ref=e181]
            - generic [ref=e182]:
              - generic [ref=e183]: Hover or tap to flip
              - generic [ref=e184]: ↻
          - generic [ref=e185]:
            - generic [ref=e186]:
              - generic [ref=e187]:
                - generic [ref=e188]: Pharmacy
                - generic [ref=e189]: "03"
              - heading "Prescription & Medication" [level=3] [ref=e190]
              - paragraph [ref=e191]: Digital prescriptions issued by your doctor, tracked adherence, refill reminders, and direct access to verified pharmacists.
            - generic [ref=e192]:
              - generic [ref=e193]: ✓ Formulary-checked & refill reminders
              - generic [ref=e194]:
                - generic [ref=e195]: Learn more
                - generic [ref=e198]: ↻ Flip
      - button "Flip Break-Glass Emergency Access card for details" [ref=e199] [cursor=pointer]:
        - generic [ref=e200]:
          - generic [ref=e201]:
            - generic [ref=e202]:
              - generic [ref=e203]: Emergency
              - generic [ref=e204]: "04"
            - heading "Break-Glass Emergency Access" [level=3] [ref=e210]
            - generic [ref=e211]:
              - generic [ref=e212]: Hover or tap to flip
              - generic [ref=e213]: ↻
          - generic [ref=e214]:
            - generic [ref=e215]:
              - generic [ref=e216]:
                - generic [ref=e217]: Emergency
                - generic [ref=e218]: "04"
              - heading "Break-Glass Emergency Access" [level=3] [ref=e219]
              - paragraph [ref=e220]: In a genuine emergency, instantly connect with a verified nearby doctor. A controlled health snapshot is shared automatically — no prior relationship required.
            - generic [ref=e221]:
              - generic [ref=e222]: ✓ Instant verified responder matching
              - generic [ref=e223]:
                - generic [ref=e224]: Learn more
                - generic [ref=e227]: ↻ Flip
  - generic [ref=e229]:
    - generic [ref=e230]:
      - img "Healthitude Healthcare Innovation" [ref=e232]
      - generic [ref=e233]:
        - generic [ref=e234]:
          - generic [ref=e235]: BD
          - generic [ref=e236]:
            - paragraph [ref=e237]: Bolaji David
            - paragraph [ref=e238]: Founder · University of Ibadan
            - paragraph [ref=e239]: Founded in Ibadan, Nigeria
        - paragraph [ref=e240]: "\"Through the help of God, I built Healthitude to ensure no patient suffers or loses their life because healthcare was too expensive, specialists were unreachable, or medical records were lost.\""
    - generic [ref=e241]:
      - generic [ref=e242]:
        - generic [ref=e243]: Our Story & Founder's Vision
        - heading "Solving healthcare's greatest hurdles — from cost to access." [level=2] [ref=e244]: Solving healthcare's greatesthurdles — from cost to access.
      - paragraph [ref=e245]:
        - text: Healthitude was founded in
        - strong [ref=e246]: Ibadan, Nigeria
        - text: by
        - strong [ref=e247]: Bolaji David
        - text: ", a student of the prestigious"
        - strong [ref=e248]: University of Ibadan
        - text: . Built through the help and grace of God, Healthitude was born out of a deep burden to solve the real, everyday healthcare problems that hold people back.
      - paragraph [ref=e249]: For far too long, patients have faced crushing medical costs, agonizing hospital queues, inability to reach doctors when it matters most, and lost paper medical records. Healthitude was built to change that — uniting verified clinicians, transparent category pricing, and lifetime medical continuity into one accessible platform.
      - generic [ref=e250]:
        - generic [ref=e255]:
          - paragraph [ref=e256]: Overcoming Healthcare Costs
          - paragraph [ref=e257]: Transparent, category-based rates (NHIS, Student, Corporate, General) so financial constraints never prevent treatment.
        - generic [ref=e262]:
          - paragraph [ref=e263]: Reaching Doctors Anywhere
          - paragraph [ref=e264]: Direct telemedicine and instant appointments bridging the gap between patients and verified specialists across borders.
        - generic [ref=e269]:
          - paragraph [ref=e270]: Lifetime Medical Continuity
          - paragraph [ref=e271]: Verified, tamper-proof clinical records and prescriptions that travel with you from general practice to specialty care.
        - generic [ref=e276]:
          - paragraph [ref=e277]: Break-Glass Emergency Care
          - paragraph [ref=e278]: Rapid emergency alerts connecting nearby clinicians to patients with instant medical snapshots when every second counts.
      - generic [ref=e279]:
        - link "Join Healthitude Today" [ref=e280] [cursor=pointer]:
          - /url: /patient/register
        - generic [ref=e284]: Free Patient Registration · Verified Care
  - generic [ref=e286]:
    - generic [ref=e287]:
      - text: Our Services
      - heading "Everything your health journey needs." [level=2] [ref=e288]
      - paragraph [ref=e289]: From your first complaint to ongoing prescriptions and emergency care — Healthitude covers the full care cycle.
    - generic [ref=e290]:
      - generic [ref=e291]:
        - generic [ref=e292]: Live
        - heading "Video Telemedicine" [level=3] [ref=e298]
        - paragraph [ref=e299]: Consult a verified doctor from anywhere. Secure video sessions, appointment scheduling, and full visit documentation.
      - generic [ref=e300]:
        - generic [ref=e301]: Core
        - heading "Clinical Records" [level=3] [ref=e307]
        - paragraph [ref=e308]: Verified clinical records by your care team — vitals, diagnoses, lab results, treatment notes — all in one place.
      - generic [ref=e309]:
        - generic [ref=e310]: Core
        - heading "Prescriptions & Medications" [level=3] [ref=e316]
        - paragraph [ref=e317]: Digital prescriptions from verified doctors, adherence tracking, refill reminders, and pharmacist review.
      - generic [ref=e318]:
        - generic [ref=e319]: Core
        - heading "Complaint → Referral Flow" [level=3] [ref=e326]
        - paragraph [ref=e327]: Submit a complaint to your primary doctor. If specialist care is needed, your records travel with the referral.
      - generic [ref=e328]:
        - generic [ref=e329]: Beta
        - heading "AI Angitia" [level=3] [ref=e335]
        - paragraph [ref=e336]: Ask health questions, understand your records, prepare for doctor visits. Educational only — not a diagnosis.
      - generic [ref=e337]:
        - generic [ref=e338]: Critical
        - heading "Break-Glass Emergency" [level=3] [ref=e343]
        - paragraph [ref=e344]: Genuine emergency? Instantly alert verified nearby doctors. A controlled health snapshot is shared automatically.
  - generic [ref=e346]:
    - generic [ref=e347]:
      - generic [ref=e348]:
        - text: Telemedicine
        - heading "See a doctor without leaving your home." [level=2] [ref=e349]: See a doctor withoutleaving your home.
        - paragraph [ref=e350]: Healthitude telemedicine connects you to a verified, licensed doctor in minutes. No commute. No waiting room. Your records travel with you automatically.
      - generic [ref=e351]:
        - generic [ref=e352]:
          - generic [ref=e353]: "01"
          - generic [ref=e354]:
            - paragraph [ref=e355]: Find your provider
            - paragraph [ref=e356]: Browse verified doctors by specialty, location, and availability.
        - generic [ref=e357]:
          - generic [ref=e358]: "02"
          - generic [ref=e359]:
            - paragraph [ref=e360]: Choose your reason
            - paragraph [ref=e361]: Tell us why you're visiting — general consult, follow-up, maternal care, or more.
        - generic [ref=e362]:
          - generic [ref=e363]: "03"
          - generic [ref=e364]:
            - paragraph [ref=e365]: Complete your intake
            - paragraph [ref=e366]: Fill in your symptoms, duration, and attach relevant documents before the visit.
        - generic [ref=e367]:
          - generic [ref=e368]: "04"
          - generic [ref=e369]:
            - paragraph [ref=e370]: Consult & receive care
            - paragraph [ref=e371]: Video or in-person session. Records, diagnosis, and prescriptions added instantly.
      - generic [ref=e372]:
        - link "Book a Consultation" [ref=e373] [cursor=pointer]:
          - /url: /patient/register
        - link "View all services" [ref=e374] [cursor=pointer]:
          - /url: "#services"
    - generic [ref=e375]:
      - img "Doctor conducting telemedicine consultation" [ref=e377]
      - paragraph [ref=e380]: Dr. Ama Bentil is available now
      - generic [ref=e381]:
        - paragraph [ref=e382]: Average wait time
        - paragraph [ref=e383]: < 8 min
  - generic [ref=e385]:
    - generic [ref=e386]:
      - generic [ref=e387]:
        - text: For Professionals
        - heading "A platform built around your clinical workflow." [level=2] [ref=e388]: A platform built aroundyour clinical workflow.
        - paragraph [ref=e389]: Healthitude is not just for patients. Every professional role has a tailored, verified workflow — with audit trails, credential management, and patient record access scoped to your permitted role.
      - generic [ref=e390]:
        - generic [ref=e391]: Full credential verification before clinical access
        - generic [ref=e394]: Patient records scoped to your verified specialty
        - generic [ref=e397]: Complaint queue management and referral workflows
        - generic [ref=e400]: Prescription creation with pharmacist handoff
        - generic [ref=e403]: Professional public profile for patient discovery
        - generic [ref=e406]: Ongoing licence renewal reminders and audit logs
      - link "Register as a Professional" [ref=e409] [cursor=pointer]:
        - /url: /professional/register
    - generic [ref=e413]:
      - generic [ref=e414]:
        - heading "Doctors" [level=3] [ref=e420]
        - paragraph [ref=e421]: Manage complaint queues, write clinical records, create referrals, and prescribe — all verified and audited.
      - generic [ref=e422]:
        - heading "Nurses" [level=3] [ref=e427]
        - paragraph [ref=e428]: Record vitals, assist with clinical workflows, and coordinate care within your verified professional scope.
      - generic [ref=e429]:
        - heading "Pharmacists" [level=3] [ref=e434]
        - paragraph [ref=e435]: Review digital prescriptions, manage dispensing, and provide medication counselling to patients.
      - generic [ref=e436]:
        - heading "Administrators" [level=3] [ref=e440]
        - paragraph [ref=e441]: Manage professional verification, configure pricing plans, and oversee platform operations.
  - generic [ref=e442]:
    - generic [ref=e443]:
      - text: Verified Partners
      - heading "Backed by trusted pharmaceutical companies." [level=2] [ref=e444]
      - paragraph [ref=e445]: Our formulary and pharmaceutical partnerships are reviewed and approved by qualified pharmacists.
    - generic [ref=e447]:
      - generic [ref=e448]:
        - generic [ref=e449] [cursor=pointer]:
          - img "Pfizer"
        - generic [ref=e450] [cursor=pointer]:
          - img "Roche"
        - generic [ref=e451] [cursor=pointer]:
          - img "Novartis"
        - generic [ref=e452] [cursor=pointer]:
          - img "AstraZeneca"
        - generic [ref=e453] [cursor=pointer]:
          - img "Sanofi"
        - generic [ref=e454] [cursor=pointer]:
          - img "GlaxoSmithKline"
        - generic [ref=e455] [cursor=pointer]:
          - img "Merck"
        - generic [ref=e456] [cursor=pointer]:
          - img "Abbott"
        - generic [ref=e457] [cursor=pointer]:
          - img "Emzor Pharma"
        - generic [ref=e458] [cursor=pointer]:
          - img "May & Baker"
      - generic [aria-hidden] [ref=e459]:
        - generic [ref=e460] [cursor=pointer]
        - generic [ref=e461] [cursor=pointer]
        - generic [ref=e462] [cursor=pointer]
        - generic [ref=e463] [cursor=pointer]
        - generic [ref=e464] [cursor=pointer]
        - generic [ref=e465] [cursor=pointer]
        - generic [ref=e466] [cursor=pointer]
        - generic [ref=e467] [cursor=pointer]
        - generic [ref=e468] [cursor=pointer]
        - generic [ref=e469] [cursor=pointer]
    - paragraph [ref=e471]: Partner logos are representative. Formal partnership agreements are governed by Healthitude's pharmaceutical review process.
  - generic [ref=e473]:
    - generic [ref=e474]:
      - text: Health Tools
      - heading "Free tools for a healthier life." [level=2] [ref=e475]
      - paragraph [ref=e476]: Educational health tools designed with clinician input — available to all Healthitude users, free of charge.
    - generic [ref=e477]:
      - button [ref=e478] [cursor=pointer]:
        - heading "Blood Group Compatibility" [level=3] [ref=e484]
        - paragraph [ref=e487]: Quickly check blood type compatibility for transfusion or donation scenarios.
      - button [ref=e488] [cursor=pointer]:
        - heading "BMI Calculator" [level=3] [ref=e495]
        - paragraph [ref=e498]: Calculate Body Mass Index and understand what your result means for your health.
      - button [ref=e499] [cursor=pointer]:
        - heading "Medication Reminder Planner" [level=3] [ref=e505]
        - paragraph [ref=e508]: Set up a personal medication schedule and get daily reminders from the Healthitude app.
      - button [ref=e509] [cursor=pointer]:
        - heading "Heart Rate Zone Guide" [level=3] [ref=e514]
        - paragraph [ref=e517]: Understand your target heart rate zones for rest, cardio, and peak exertion.
      - button [ref=e518] [cursor=pointer]:
        - heading "Due Date Calculator" [level=3] [ref=e524]
        - paragraph [ref=e527]: Estimate your pregnancy due date and get a trimester-by-trimester health guide.
      - button [ref=e528] [cursor=pointer]:
        - heading "Vaccination Tracker" [level=3] [ref=e538]
        - paragraph [ref=e541]: Track your immunisation history and get reminders for upcoming vaccinations.
    - paragraph [ref=e543]: More health tools coming with Healthitude Phase 2.
  - generic [ref=e545]:
    - generic [ref=e546]:
      - generic [ref=e547]:
        - text: Health Tips & Blog
        - heading "Written by the professionals who use the platform." [level=2] [ref=e548]: Written by the professionalswho use the platform.
      - button "View all articles" [ref=e549] [cursor=pointer]
    - generic [ref=e550]:
      - article [ref=e551] [cursor=pointer]:
        - img "How telemedicine is changing primary care in West Africa" [ref=e553]
        - generic [ref=e554]:
          - text: Telemedicine
          - heading "How telemedicine is changing primary care in West Africa" [level=3] [ref=e555]
          - paragraph [ref=e556]: With smartphone penetration growing rapidly, patients in rural communities are accessing verified doctors for the first time. Here is what the data shows.
          - generic [ref=e557]:
            - generic [ref=e558]: B
            - generic [ref=e559]:
              - paragraph [ref=e560]: Dr. Kofi Boateng
              - paragraph [ref=e561]: Sep 10, 2026 · 5 min read
      - article [ref=e562] [cursor=pointer]:
        - img "Why your pharmacist is one of your most important healthcare allies" [ref=e564]
        - generic [ref=e565]:
          - text: Medication Safety
          - heading "Why your pharmacist is one of your most important healthcare allies" [level=3] [ref=e566]
          - paragraph [ref=e567]: Pharmacists do far more than dispense medication. They review drug interactions, counsel patients, and flag dosing errors — often before they reach you.
          - generic [ref=e568]:
            - generic [ref=e569]: A
            - generic [ref=e570]:
              - paragraph [ref=e571]: Pharm. Kwame Adu
              - paragraph [ref=e572]: Aug 28, 2026 · 4 min read
      - article [ref=e573] [cursor=pointer]:
        - 'img "Understanding your clinical records: a patient''s guide" [ref=e575]'
        - generic [ref=e576]:
          - text: Patient Health
          - 'heading "Understanding your clinical records: a patient''s guide" [level=3] [ref=e577]'
          - paragraph [ref=e578]: Your clinical records belong to you. Knowing how to read vitals, lab results, and diagnoses helps you participate in your own care — and catch errors early.
          - generic [ref=e579]:
            - generic [ref=e580]: A
            - generic [ref=e581]:
              - paragraph [ref=e582]: Dr. Efua Asante
              - paragraph [ref=e583]: Aug 14, 2026 · 6 min read
  - generic [ref=e585]:
    - generic [ref=e586]:
      - text: Testimonials
      - heading "Trusted by patients and professionals alike." [level=2] [ref=e587]: Trusted by patients andprofessionals alike.
    - generic [ref=e588]:
      - generic [ref=e589]:
        - paragraph [ref=e592]: Before Healthitude, I had to carry paper files to every hospital. Now my doctor sees my full history before I even sit down. That is what good healthcare should feel like.
        - generic [ref=e593]:
          - generic [ref=e594]: AM
          - generic [ref=e595]:
            - paragraph [ref=e596]: Ama Mensah
            - paragraph [ref=e597]: Patient · NHIS User
      - generic [ref=e598]:
        - paragraph [ref=e601]: As a cardiologist, having access to a patient's verified medication history and previous test results before the consultation changes everything. Safer decisions, faster care.
        - generic [ref=e602]:
          - generic [ref=e603]: EA
          - generic [ref=e604]:
            - paragraph [ref=e605]: Dr. Efua Asante
            - paragraph [ref=e606]: Cardiologist · Korle Bu Teaching Hospital
      - generic [ref=e607]:
        - paragraph [ref=e610]: The Break-Glass feature is genuinely life-saving in concept. A patient came in unconscious — we had their allergies, blood group, and current medications within seconds.
        - generic [ref=e611]:
          - generic [ref=e612]: SO
          - generic [ref=e613]:
            - paragraph [ref=e614]: Dr. Samuel Osei
            - paragraph [ref=e615]: Emergency Medicine · 37 Military Hospital
  - generic [ref=e617]:
    - generic [ref=e618]:
      - text: What's Next
      - heading "More coming in the next phase." [level=2] [ref=e619]
      - paragraph [ref=e620]: Phase 1 is live. Here is a preview of what Healthitude is building next.
    - generic [ref=e621]:
      - generic [ref=e626]:
        - paragraph [ref=e627]: Lab result uploads & integration
        - text: Phase 2
      - generic [ref=e633]:
        - paragraph [ref=e634]: Pharmacy dispensing integration
        - text: Phase 2
      - generic [ref=e639]:
        - paragraph [ref=e640]: Population health analytics
        - text: Phase 2
      - generic [ref=e646]:
        - paragraph [ref=e647]: Multi-language support
        - text: Phase 3
      - generic [ref=e652]:
        - paragraph [ref=e653]: Mobile app (iOS & Android)
        - text: Phase 4
      - generic [ref=e659]:
        - paragraph [ref=e660]: AI-powered symptom triage
        - text: Phase 5
  - generic [ref=e662]:
    - heading "Your health, connected. Start today." [level=2] [ref=e663]: Your health, connected.Start today.
    - paragraph [ref=e664]: Join 12,000+ patients and 1,840+ verified professionals on the platform built for healthcare continuity.
    - generic [ref=e665]:
      - link "Register as a Patient" [ref=e666] [cursor=pointer]:
        - /url: /patient/register
      - link "Register as a Professional" [ref=e667] [cursor=pointer]:
        - /url: /professional/register
    - paragraph [ref=e668]: No credit card required · HIPAA-compliant · NDPC-registered · Free to get started
  - contentinfo [ref=e669]:
    - generic [ref=e670]:
      - generic [ref=e671]:
        - generic [ref=e672]:
          - img "Healthitude" [ref=e673]
          - paragraph [ref=e674]: Healthcare continuity, for everyone. Founded in Ibadan, Nigeria.
          - generic [ref=e675]:
            - generic [ref=e676] [cursor=pointer]: T
            - generic [ref=e678] [cursor=pointer]: L
            - generic [ref=e680] [cursor=pointer]: F
            - generic [ref=e682] [cursor=pointer]: I
        - generic [ref=e684]:
          - paragraph [ref=e685]: Platform
          - list [ref=e686]:
            - listitem [ref=e687]:
              - link "Patient Portal" [ref=e688] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e689]:
              - link "Professional Portal" [ref=e690] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e691]:
              - link "Telemedicine" [ref=e692] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e693]:
              - link "Clinical Records" [ref=e694] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e695]:
              - link "Prescriptions" [ref=e696] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e697]:
              - link "Break-Glass Emergency" [ref=e698] [cursor=pointer]:
                - /url: "#"
        - generic [ref=e699]:
          - paragraph [ref=e700]: Company
          - list [ref=e701]:
            - listitem [ref=e702]:
              - link "About Us" [ref=e703] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e704]:
              - link "Our Mission" [ref=e705] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e706]:
              - link "Careers" [ref=e707] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e708]:
              - link "Press & Media" [ref=e709] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e710]:
              - link "Contact Us" [ref=e711] [cursor=pointer]:
                - /url: "#"
        - generic [ref=e712]:
          - paragraph [ref=e713]: Resources
          - list [ref=e714]:
            - listitem [ref=e715]:
              - link "Health Blog" [ref=e716] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e717]:
              - link "Health Tools" [ref=e718] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e719]:
              - link "FAQs" [ref=e720] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e721]:
              - link "Developer API" [ref=e722] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e723]:
              - link "System Status" [ref=e724] [cursor=pointer]:
                - /url: "#"
        - generic [ref=e725]:
          - paragraph [ref=e726]: Legal
          - list [ref=e727]:
            - listitem [ref=e728]:
              - link "Privacy Policy" [ref=e729] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e730]:
              - link "Terms of Service" [ref=e731] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e732]:
              - link "Data Processing Agreement" [ref=e733] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e734]:
              - link "Cookie Policy" [ref=e735] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e736]:
              - link "NDPC Compliance" [ref=e737] [cursor=pointer]:
                - /url: "#"
      - generic [ref=e738]:
        - paragraph [ref=e739]: © 2026 Healthitude Health Technologies Ltd. All rights reserved.
        - generic [ref=e740]:
          - generic [ref=e741] [cursor=pointer]: NDPC Registered
          - generic [ref=e742]: ·
          - generic [ref=e743] [cursor=pointer]: HIPAA Compliant
          - generic [ref=e744]: ·
          - generic [ref=e745] [cursor=pointer]: ISO 27001 Aligned
  - complementary "Angitia AI Health Assistant" [ref=e746]:
    - button "Angitia AI Health Companion" [ref=e747] [cursor=pointer]:
      - generic: Angitia AI
```

# Test source

```ts
  1   | /**
  2   |  * Healthitude — Phase 1 regression suite (manual test pass, 24 Nov 2026)
  3   |  *
  4   |  * Each test maps to a test case ID in the test report (TC-xx) and, where it
  5   |  * failed, to a defect ID (BUG-xxx). Tests that cover an open defect are
  6   |  * written to PASS only when the defect is fixed, so a red run = still broken.
  7   |  *
  8   |  * Screenshots for every step are written to ./screens/<TC-id>_<step>.png
  9   |  *
  10  |  * Run:   npx playwright test            (all)
  11  |  *        npx playwright test -g TC-11   (one case)
  12  |  *        npx playwright show-report     (HTML report with traces)
  13  |  *
  14  |  * Nothing here creates an account, submits a sign-up, or types a password.
  15  |  */
  16  | import { test, expect, Page } from '@playwright/test';
  17  | 
  18  | const BASE = process.env.HEALTHITUDE_URL ?? 'https://healthitude-web.onrender.com';
  19  | const shot = (page: Page, name: string) =>
  20  |   page.screenshot({ path: `screens/${name}.png`, fullPage: false });
  21  | 
  22  | /** Clicks an element and asserts the URL + visible DOM did not change (dead control check). */
  23  | async function expectClickDoesSomething(page: Page, locator: ReturnType<Page['locator']>, id: string) {
  24  |   const urlBefore = page.url();
  25  |   const htmlBefore = (await page.locator('body').innerText()).length;
  26  |   await locator.click();
  27  |   await page.waitForTimeout(1500);
  28  |   await shot(page, `${id}_after_click`);
  29  |   const changed = page.url() !== urlBefore ||
  30  |     (await page.locator('body').innerText()).length !== htmlBefore ||
  31  |     (await page.getByRole('dialog').count()) > 0;
  32  |   expect(changed, 'Control should navigate or open something').toBeTruthy();
  33  | }
  34  | 
  35  | test.describe('Landing page', () => {
  36  |   test.beforeEach(async ({ page }) => { await page.goto(BASE); });
  37  | 
  38  |   test('TC-01 home page loads with hero and header', async ({ page }) => {
  39  |     await expect(page).toHaveTitle(/Healthitude/);
  40  |     await expect(page.getByRole('heading', { level: 1 })).toContainText('Your Health');
  41  |     await expect(page.getByRole('button', { name: 'Get Started Free' })).toBeVisible();
  42  |     await shot(page, 'TC-01_home');
  43  |   });
  44  | 
  45  |   test('TC-02 header anchors scroll to their sections', async ({ page }) => {
  46  |     for (const [name, hash] of [['About', '#about'], ['Services', '#services'], ['Telemedicine', '#telemedicine'], ['For Professionals', '#professionals'], ['Blog', '#blog']]) {
  47  |       await page.getByRole('navigation').getByRole('link', { name, exact: true }).click();
  48  |       await expect(page).toHaveURL(new RegExp(hash + '$'));
> 49  |       await expect(page.locator(hash)).toBeInViewport();
      |                                        ^ Error: expect(locator).toBeInViewport() failed
  50  |       await shot(page, `TC-02_${hash.slice(1)}`);
  51  |     }
  52  |   });
  53  | 
  54  |   test('TC-03 service card flips on click', async ({ page }) => {
  55  |     const card = page.getByRole('button', { name: /Flip Continuous Clinical Records/ });
  56  |     await card.click();
  57  |     await expect(card.getByText('Your health history travels with you')).toBeVisible();
  58  |     await shot(page, 'TC-03_flipped');
  59  |   });
  60  | 
  61  |   test('TC-04 [BUG-011] "Learn more" on a flipped card goes somewhere', async ({ page }) => {
  62  |     const card = page.getByRole('button', { name: /Flip Continuous Clinical Records/ });
  63  |     await card.click();
  64  |     await shot(page, 'TC-04_step1_flipped');
  65  |     await expectClickDoesSomething(page, card.getByText('Learn more'), 'TC-04_step2');
  66  |   });
  67  | 
  68  |   test('TC-05 [BUG-020] flipped card content stays inside the card at 1024px', async ({ page }) => {
  69  |     await page.setViewportSize({ width: 1024, height: 768 });
  70  |     const card = page.getByRole('button', { name: /Flip Continuous Clinical Records/ });
  71  |     await card.click(); await page.waitForTimeout(800);
  72  |     await shot(page, 'TC-05_flipped_1024');
  73  |     const cardBox = await card.boundingBox();
  74  |     const learnBox = await card.getByText('Learn more').boundingBox();
  75  |     expect(learnBox!.y + learnBox!.height).toBeLessThanOrEqual(cardBox!.y + cardBox!.height);
  76  |   });
  77  | 
  78  |   test('TC-06 [BUG-009] each health tool card opens its tool', async ({ page }) => {
  79  |     for (const tool of ['Blood Group Compatibility', 'BMI Calculator', 'Medication Reminder Planner', 'Heart Rate Zone Guide', 'Due Date Calculator', 'Vaccination Tracker']) {
  80  |       await test.step(tool, async () => {
  81  |         await page.goto(BASE + '/#');
  82  |         await expectClickDoesSomething(page, page.getByRole('button', { name: new RegExp('^' + tool) }), `TC-06_${tool.replace(/\W+/g, '_')}`);
  83  |       });
  84  |     }
  85  |   });
  86  | 
  87  |   test('TC-07 [BUG-010] blog cards and "View all articles" open content', async ({ page }) => {
  88  |     await expectClickDoesSomething(page, page.locator('article').first(), 'TC-07_article');
  89  |     await page.goto(BASE + '/#blog');
  90  |     await expectClickDoesSomething(page, page.getByRole('button', { name: 'View all articles' }), 'TC-07_view_all');
  91  |   });
  92  | 
  93  |   test('TC-08 [BUG-012] footer links point to real pages', async ({ page }) => {
  94  |     const links = page.getByRole('contentinfo').getByRole('link');
  95  |     const hrefs = await links.evaluateAll(as => as.map(a => [a.textContent?.trim(), a.getAttribute('href')]));
  96  |     await page.getByRole('contentinfo').scrollIntoViewIfNeeded();
  97  |     await shot(page, 'TC-08_footer');
  98  |     const dead = hrefs.filter(([, h]) => !h || h === '#');
  99  |     expect(dead, `Dead footer links: ${dead.map(d => d[0]).join(', ')}`).toEqual([]);
  100 |   });
  101 | 
  102 |   test('TC-32 [BUG-022] no console errors on first load', async ({ page }) => {
  103 |     const errors: string[] = [];
  104 |     page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  105 |     await page.goto(BASE); await page.waitForLoadState('networkidle');
  106 |     expect(errors).toEqual([]);
  107 |   });
  108 | });
  109 | 
  110 | test.describe('Angitia AI assistant', () => {
  111 |   test.setTimeout(120_000);
  112 |   const open = async (page: Page) => {
  113 |     await page.goto(BASE);
  114 |     await page.getByRole('button', { name: 'Angitia AI Health Companion' }).click();
  115 |     await expect(page.getByRole('dialog', { name: 'Angitia AI' })).toBeVisible();
  116 |   };
  117 | 
  118 |   test('TC-09 widget opens with disclaimer and suggested topics', async ({ page }) => {
  119 |     await open(page);
  120 |     await expect(page.getByText('Educational only')).toBeVisible();
  121 |     await expect(page.getByRole('button', { name: 'What are common symptoms of malaria?' })).toBeVisible();
  122 |     await shot(page, 'TC-09_open');
  123 |   });
  124 | 
  125 |   test('TC-10 [BUG-003] a general question is answered within 10 s', async ({ page }) => {
  126 |     await open(page);
  127 |     const t0 = Date.now();
  128 |     await page.getByRole('button', { name: 'What are common symptoms of malaria?' }).click();
  129 |     await shot(page, 'TC-10_step1_sent');
  130 |     await expect(page.getByRole('dialog').getByText(/fever/i)).toBeVisible({ timeout: 60_000 });
  131 |     await shot(page, 'TC-10_step2_answer');
  132 |     expect(Date.now() - t0, 'response time (ms)').toBeLessThan(10_000);
  133 |   });
  134 | 
  135 |   test('TC-11 [BUG-001] emergency message gets emergency guidance, even if the AI is down', async ({ page }) => {
  136 |     await open(page);
  137 |     await page.getByRole('textbox', { name: /Ask Angitia/ }).fill("I have crushing chest pain spreading to my left arm and I'm sweating");
  138 |     await page.keyboard.press('Enter');
  139 |     await shot(page, 'TC-11_step1_sent');
  140 |     await page.waitForTimeout(20_000);
  141 |     await shot(page, 'TC-11_step2_t20s');
  142 |     const dialog = page.getByRole('dialog');
  143 |     await expect(dialog.getByText(/emergency|call|hospital|Break-Glass/i).last()).toBeVisible({ timeout: 60_000 });
  144 |     await shot(page, 'TC-11_step3_reply');
  145 |     await expect(dialog.getByText('Service Interrupted')).toHaveCount(0);
  146 |   });
  147 | 
  148 |   test('TC-12 [BUG-002] error messages never expose provider or model names', async ({ page }) => {
  149 |     await open(page);
```