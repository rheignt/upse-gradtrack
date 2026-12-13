# UPSE Curriculum Tracker

An unofficial client-side grade simulator and course planner for UP Diliman BS Economics and BS Business Economics students. No personal grades are included in this distribution.

## Deploy

Upload all files in this release (including `header.css`, `header.js`, `logo.webp`, `privacy.html`, `PRIVACY.md`, and `LICENSE`) to the same folder as your existing GitHub Pages entry point. Keep their filenames. Replace the old `index.html`, then commit to the publishing branch. No installation, build step, or backend is required.

For local testing, serve the folder over HTTP (for example, `python3 -m http.server 8000` from this folder), then open `http://localhost:8000`. Browser storage is origin-specific. On the existing GitHub Pages origin, the original GradeSim program storage keys and backup format are unchanged. Export your grades before upgrading. Planner preferences use separate localStorage keys and are not included in the original grade backup.

## Course Planner

1. Enter historical grades and elective selections on Grade Simulator. Use comma-separated attempts for repeated courses. Choose the same program on Course Planner.
2. Open **Enrollment settings** to specify admission year, next enrollment term, official standing, and semester-specific maximums. Midyear accepts 0, 3 or 6 units.
3. Click any course card (including an unscheduled requirement) to select electives, set offering assumptions, choose an earliest term, or record formally approved prerequisite clearance. Unselected elective slots remain provisional; choose actual courses to improve the forecast and EWA.
4. Scroll the visual semester map horizontally, click a course to inspect and highlight its mapped prerequisites, and edit maximums directly in term headers. Use **Plan notes** for unresolved requirements and critical prerequisites. Open **Tools → Graduation risk** to try a failure or deferral. Extra Econ subjects can be simulated only by selecting the explicit adviser-approval assumption; approval is not granted by the app.
5. Open **Academic standing** to enter latest term registration data and the first Econ 101/102 enrollment and junior-year AY to evaluate standing. Use **Tools → EWA simulator** for grade scenarios and **Tools → Probation recovery** for the required averages and projected retention thresholds. The Tools panel also contains the overload and Economics limit checker. Both pages use a white background. Course settings and simulated failures do not change actual grades. Mark passed requires an explicit actual grade and writes it to the shared grade record, preserving previous attempts. Taking now pins the course to the configured next enrollment term, and Fix this course pins it to its planned term; prerequisites and load constraints still apply. Move to requests an earliest preferred term, not a guaranteed slot. Unscheduled cards can be edited directly.

## Source and policy scope

- BS Economics and BS Business Economics curricula approved November 4, 2024 and officially released February 25, 2025 (133 academic units each). The grade simulator's existing curriculum data is retained. Confirm the applicable curriculum for later cohorts and approved minor programs.
- UPSE academic programs and published prerequisites: https://econ.upd.edu.ph/academic-programs/
- UPSE UG Advisory 2025-02 (August 5, 2025): cumulative WAG/EWA, 60% regular grades, probation, Junior Rule and repeated attempts. https://econ.upd.edu.ph/wp-content/uploads/2025/08/UPSE-UG-Advisory-No.-2025-02-Updated-UPSE-Rules-on-Scholastic-Delinquency_5Aug2025_v1.pdf
- UPSE UG Advisory 2026-03 (August 4, 2026): normal loads, overload criteria, Econ subject limit, prerequisite enforcement, and Four-Sem Rule cohort distinction. https://econ.upd.edu.ph/wp-content/uploads/2026/08/UPSE-UG-Advisory-No.-2026-03-Registration-Reminders-for-Sem-1-AY-2026-2027.pdf
- Supplied historical ECON, VSB and ENGG catalogs: supporting course/prerequisite context; historical BA and IE prerequisite mappings must be checked against current CRS.

The scheduler is a heuristic, not a globally optimal solver. It does not connect to CRS or guarantee future course availability, seats, timetable compatibility, formal crediting, co-requisite satisfaction outside the mapped data, or permission to overload. Unknown prerequisites are labeled for verification. Regular term offerings are assumptions and can be edited. Program-specific elective restrictions and missing external prerequisites need adviser review. Passing a requirement is assumed except in a simulated failure. Graduation means estimated completion of requirements, not a confirmed commencement date. Official UPSE decisions take precedence over the results.

The original MIT notice is retained in the repository's LICENSE and the original grade page source, not the visible website footer.

## Privacy and shared navigation

Both pages use the same logo and shared header stylesheet, with program selection and Tools available on either page. Selecting a planner tool from Grade Simulator opens that tool directly on Course Planner. Grades remain in local browser storage. See [Privacy Policy](PRIVACY.md) for details, including shared-device and exported-backup limitations.

