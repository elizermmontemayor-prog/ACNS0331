# ACNS 0331 Doctor

Open index.html or the standalone ACNS 0331 Doctor.html in a modern browser. The app works locally without a server. It generates exactly two Word files (endorsement and landscape protocol) and the selected-cycle Oncopharm PDF. It does not generate an inpatient document.

Aquamarine theme. Patient details, Diagnosis/PWI, height in cm or feet/inches, weight in kg or lb, treatment dates, doses, maintenance cycle count, separate A/B cycle lengths, and drug preparations/prices are adjustable. Pricing starts collapsed. The Oncopharm date is independent. Lomustine is excluded from the Oncopharm PDF and retained in the Word documents and pricing.

## Regimen

The supplied ACNS 0331 endorsement defines weekly vincristine during radiotherapy, followed by nine maintenance cycles in A–A–B sequence, repeated three times. Defaults: A cycles 42 days; B cycles 28 days. Changing the maintenance count continues or truncates that pattern. Cycle dates accumulate the applicable preceding cycle length.

A: vincristine 1.5 mg/m² on days 1, 8, 15; cisplatin 75 mg/m² and lomustine 75 mg/m² on day 1. B: vincristine on days 1, 8; cyclophosphamide 1,000 mg/m² on days 1, 2; MESNA 360 mg/m² per dose, three doses on each cyclophosphamide day. The supplied clinical instructions are retained, incorporating the user's confirmed corrections: filgrastim 300 mcg, pre/post-cisplatin hydration at 250/150 mL/hour, and vincristine over 10 minutes.

Du Bois BSA is rounded to two decimals. Lomustine rounds down to a 40 mg increment; cisplatin, cyclophosphamide and MESNA round to the nearest 10 mg; vincristine is capped at 2 mg. Adjusted capsule strengths must supply the lomustine dose in whole capsules.

## Pricing

Vincristine 1 mg/vial Php 400; cisplatin 50 mg/vial Php 512.50; lomustine 40 mg/capsule, 6 capsules/box, Php 12,000/box; cyclophosphamide 500 mg/vial Php 200; MESNA 400 mg/vial Php 200.

Costs purchase whole vials per administration and whole lomustine boxes per A cycle, without carrying unused capsules between cycles. The total shown covers maintenance only. Selecting concomitant radiotherapy shows one weekly vincristine dose and its cost; the source does not specify a radiotherapy duration, so none is invented. The Word endorsement retains the concomitant phase description.

## Verification

Automated checks cover A–A–B dates, dose rounding boundaries and caps, MESNA counts, whole-box prices, altered settings, imperial conversions, input validation, generated Word/PDF content, and mocked form/download handlers. Generated Word files were rendered with bundled LibreOffice and inspected, along with PDFs for radiotherapy and A/B cycles. Interactive browser testing was not performed. These are implementation checks, not independent clinical validation of the source regimen.
