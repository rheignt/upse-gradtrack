# UPSE GradeSim

An unofficial client-side grade simulator and course planner for UP Diliman BS Economics and BS Business Economics students. No personal grades are included in this distribution.

## Deploy

Upload `index.html`, `planner.html`, `planner-data.js`, `planner.js`, and `LICENSE` to the same folder as your existing GitHub Pages entry point. Keep their filenames. Replace the old `index.html`, then commit to the publishing branch. No installation, build step, or backend is required.

For local testing, serve the folder over HTTP (for example, `python3 -m http.server 8000` from this folder), then open `http://localhost:8000`. Browser storage is origin-specific. On the existing GitHub Pages origin, the original GradeSim program storage keys and backup format are unchanged. Export your grades before upgrading. Planner preferences use separate localStorage keys and are not included in the original grade backup.

## Course Planner

1. Enter historical grades and elective selections on Grade Simulator. Use comma-separated attempts for repeated courses. Choose the same program on Course Planner.
2. Specify admission year, next enrollment term, official standing, and semester-specific maximums. Midyear accepts 0, 3 or 6 units.
3. Expand **Customize outstanding courses** to select specific electives, offering assumptions, earliest enrollment, and formally approved prerequisite clearances. Unselected elective slots remain provisional; choose actual courses to improve the forecast and EWA.
4. Review the generated plan, unresolved requirements, and critical prerequisites. Try a failure or deferral under Graduation risk simulator. Extra Econ subjects can be simulated only by selecting the explicit adviser-approval assumption; approval is not granted by the app.
5. Enter latest term registration data and the first Econ 101/102 enrollment and junior-year AY to evaluate standing. Use the term-grade simulator to explore possible probation recovery. These inputs do not change actual grade records.

## Source and policy scope

- BS Economics and BS Business Economics curricula approved November 4, 2024 and officially released February 25, 2025 (133 academic units each). The grade simulator's existing curriculum data is retained. Confirm the applicable curriculum for later cohorts and approved minor programs.
- UPSE academic programs and published prerequisites: https://econ.upd.edu.ph/academic-programs/
- UPSE UG Advisory 2025-02 (August 5, 2025): cumulative WAG/EWA, 60% regular grades, probation, Junior Rule and repeated attempts. https://econ.upd.edu.ph/wp-content/uploads/2025/08/UPSE-UG-Advisory-No.-2025-02-Updated-UPSE-Rules-on-Scholastic-Delinquency_5Aug2025_v1.pdf
- UPSE UG Advisory 2026-03 (August 4, 2026): normal loads, overload criteria, Econ subject limit, prerequisite enforcement, and Four-Sem Rule cohort distinction. https://econ.upd.edu.ph/wp-content/uploads/2026/08/UPSE-UG-Advisory-No.-2026-03-Registration-Reminders-for-Sem-1-AY-2026-2027.pdf
- Supplied historical ECON, VSB and ENGG catalogs: supporting course/prerequisite context; historical BA and IE prerequisite mappings must be checked against current CRS.

The scheduler is a heuristic, not a globally optimal solver. It does not connect to CRS or guarantee future course availability, seats, timetable compatibility, formal crediting, co-requisite satisfaction outside the mapped data, or permission to overload. Unknown prerequisites are labeled for verification. Regular term offerings are assumptions and can be edited. Program-specific elective restrictions and missing external prerequisites need adviser review. Passing a requirement is assumed except in a simulated failure. Graduation means estimated completion of requirements, not a confirmed commencement date. Official UPSE decisions take precedence over the results.

The original MIT notice is retained in the repository's LICENSE and the original grade page source, not the visible website footer.
