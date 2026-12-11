# UPD GradeSim

An independent grade simulator, curriculum tracker, and graduation planner for students of the University of the Philippines Diliman School of Economics.

UPD GradeSim helps students track academic progress, estimate their General Weighted Average (GWA), explore hypothetical grades, and plan their remaining semesters in one browser-based tool.

## Supported degree programs

| Degree program | Academic units | Standard duration |
| --- | ---: | --- |
| BS Business Economics | 133 | 4 years |
| BS Economics | 133 | 4 years |

Both curricula follow the UP Diliman University Council approval dated November 4, 2024, and official release dated February 25, 2025 (Appendices H and I, respectively). PE, NSTP, and non-credit Math 20 requirements are tracked separately from the 133 academic units.

## Features

- **Curriculum tracker:** View required courses and electives by year and semester.
- **GWA simulator:** Estimate your GWA using actual or hypothetical grades.
- **Repeated course tracking:** Record multiple attempts without counting passed curriculum units twice.
- **Target GWA:** Estimate the average needed across your remaining academic units.
- **Graduation forecast:** Estimate your final enrollment term and view a projected semester-by-semester plan.
- **Flexible enrollment planning:** Adjust your starting term, regular semester load, and midyear plan, including a PI 100-only option.
- **Elective selection:** Track program-specific electives and alternative course requirements.
- **Local storage and backups:** Maintain separate records for each program and export or import JSON backups.

## How to use

1. Open the published website, or open `index.html` directly in a modern browser.
2. Select BS Business Economics or BS Economics.
3. Enter your grades and select your electives. Leave courses you have not taken blank.
4. For repeated attempts, enter grades separated by commas (e.g., `5, 2.25`).
5. Set your target GWA and future enrollment preferences to explore possible graduation scenarios.
6. Export a backup to keep a copy of your records, especially before switching browsers or devices. Export each program separately if you use both.

## Deployment

The standalone website uses HTML, CSS, and JavaScript. No server, database, package installation, or build step is required.

To publish through GitHub Pages:

1. Upload `index.html` to the root of your repository.
2. Go to **Settings → Pages**.
3. Select **Deploy from a branch**, then choose `main` and `/ (root)`.
4. Save and open the published URL shown in the Pages settings once deployment succeeds.

## Data privacy

Grade entries and preferences are stored in your browser using local storage when available. The standalone application does not require a login or send grade records to an application server. GitHub Pages hosts the application files, not your entered grades.

Clearing browser data or changing browsers, devices, or website addresses may make previous records unavailable. Keep JSON backups and do not commit personal grade records to a public repository.

## Limitations and disclaimer

UPD GradeSim is an unofficial student planning tool and is not affiliated with or endorsed by the University of the Philippines or its School of Economics.

GWA results are estimates, not official academic records. EWA, official Latin honors eligibility, CRS integration, and comprehensive prerequisite and course-availability checks are not implemented. Some elective, substitution, and validation requirements require manual verification.

Graduation forecasts assume successful completion of planned courses and sufficient enrollment capacity. They estimate the last enrollment term, not an official commencement date. Actual graduation depends on prerequisites, course offerings, academic policies, and completion of all graduation requirements.

Always verify your academic standing and graduation eligibility with the School of Economics and the appropriate university offices.

## Acknowledgments and license

Adapted from [Elbi GradeSim](https://github.com/uplbtools/gradesim), developed by UPLB Tools, with modifications for the UP Diliman School of Economics curricula.

Original copyright © 2026 Simonee Ezekiel Mariquit. The original project is distributed under the MIT License. The original copyright and full permission notice are retained in the standalone HTML. Please preserve these notices when redistributing or modifying the software.
