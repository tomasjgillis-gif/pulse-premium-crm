# AI Usage Log — Pulse Premium Club CRM

**Project:** Pulse Premium Club CRM  
**Course:** ESIC Individual Project 2026–2027

## 1. Purpose of AI Usage

Artificial Intelligence was used as a development assistant throughout the creation of Pulse Premium Club CRM.

Its main purpose was to accelerate technical development, support problem-solving and help implement the CRM's database, frontend and marketing functionalities.

AI was used for:

- Designing the database structure and relationships.
- Generating and reviewing SQL queries for Supabase.
- Implementing customer identity resolution rules.
- Developing the frontend using Next.js, React and TypeScript.
- Creating customer segmentation and audience calculations.
- Troubleshooting technical errors.
- Preparing project documentation.

All AI-generated suggestions were reviewed and tested before being incorporated into the project.

## 2. Examples of AI Assistance and Errors

### Example 1 — Duplicate records during data import

**Task:** Import membership, booking and shop records into Supabase.

**AI contribution:** Provided SQL queries and instructions to import and connect the source datasets.

**Problem:** An import process was accidentally executed twice, resulting in duplicate interactions and additional contact records.

**Human intervention:** Database counts and duplicate records were checked. The duplicated interactions and affected records were corrected. The final database was verified to contain 772 unified contacts and 850 interactions.

### Example 2 — Database relationships and identity resolution

**Task:** Connect records from different business sources to unified customer profiles.

**AI contribution:** Suggested identity-matching rules based on normalized email addresses and phone numbers.

**Problem:** Initial assumptions about source identifiers did not fully match the actual database structure.

**Human intervention:** The database schema was inspected and the matching process was adapted to use the `contact_source_link` table. Conflicting phone numbers associated with different non-empty emails were sent for manual review instead of being automatically merged.

### Example 3 — Frontend and Supabase integration

**Task:** Display live customer records and marketing metrics in the CRM interface.

**AI contribution:** Generated React components and Supabase data-fetching logic.

**Problem:** Some initial screens contained static demonstration values rather than live database information. The project also required correcting a local import path to match the actual folder structure.

**Human intervention:** The frontend was connected to Supabase, the import path was corrected and the displayed contact and segment information was tested against database results.

### Example 4 — Production deployment

**Task:** Deploy the CRM using Vercel.

**AI contribution:** Assisted with deployment configuration and troubleshooting.

**Problem:** The first production build failed because the Supabase environment variables contained placeholder values instead of valid configuration values.

**Human intervention:** The environment variables were corrected in Vercel and a new deployment was triggered. The subsequent production deployment completed successfully.

## 3. Manual Verification

The following checks were performed to validate the final implementation:

| Verification | Result |
|---|---:|
| Membership source records | 400 |
| Booking source records | 300 |
| Shop source records | 150 |
| Total source records | 850 |
| Unified customer profiles | 772 |
| Source-to-contact links | 850 |
| Customer interactions | 850 |
| Pending identity reviews | 12 |
| Unresolved source records | 0 |

Additional checks included:

- Testing the customer segmentation calculations.
- Verifying consent and reachable-channel eligibility.
- Checking the customer activity metrics.
- Testing the activation journey entries.
- Confirming that the public Vercel deployment loaded successfully.

## 4. Limitations and Human Responsibility

AI occasionally made incorrect assumptions about the database structure, generated instructions that did not match the project's configuration or suggested code that required adaptation.

These outputs were not accepted automatically. Database queries, application behaviour and deployment results were used to identify and correct problems.

The final responsibility for implementation decisions, validation and project results remained with the developer.

## 5. Final Reflection

AI was particularly valuable in accelerating SQL development, frontend implementation and technical troubleshooting.

However, this project demonstrated that generating code is not the same as producing a reliable CRM system. Every important output needed to be checked against the actual database and application.

The combination of AI assistance, manual verification and iterative testing made it possible to develop a working CRM prototype.

**Data and communication disclaimer:** All customer records are synthetic and used exclusively for academic demonstration. The activation journey represents a simulated campaign audience. No real marketing communications have been sent.