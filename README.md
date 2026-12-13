
# Pulse Premium Club CRM

## 1. Project Overview

Pulse Premium Club CRM is a customer relationship management system developed for a premium fitness club as part of the ESIC Individual Project 2026–2027.

The objective is to unify customer information from different business sources, improve customer intelligence, monitor data quality and create actionable marketing segments.

The CRM integrates three data sources:
- Membership records
- Booking records
- Shop transactions

All customer records are synthetic and created exclusively for demonstration and academic purposes.

## 2. Technology Stack

- **Frontend:** Next.js and React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Version Control:** GitHub
- **Deployment:** Vercel

## 3. Data Model

The CRM uses a unified customer profile supported by source-specific tables.

Main tables:

| Table | Purpose |
|---|---|
| contact | Master customer profile |
| source_memberships | Membership source records |
| source_bookings | Booking source records |
| source_shop | Shop transaction records |
| contact_source_link | Links source records to unified contacts |
| interaction | Unified customer interaction history |
| identity_review | Potential duplicate records requiring review |
| segment | Marketing audience definitions |
| journey_entries | Customer journey entries |

### Customer Identity Resolution

The CRM applies the following matching hierarchy:

1. Exact normalized email match.
2. Exact phone match when email is missing.
3. Different non-empty emails sharing a phone number are flagged for manual review.
4. If no match is found, a new customer profile is created.

This approach reduces duplicate profiles while avoiding unsafe automatic merges.

## 4. Data Integration Results

The demonstration database contains:

- 400 membership records
- 300 booking records
- 150 shop records
- 850 source records in total
- 772 unified customer profiles
- 850 source-to-contact links
- 850 customer interactions
- 12 pending identity reviews

## 5. Customer Intelligence

The CRM calculates customer attributes including:

- Recency: days since the latest interaction.
- Frequency: number of recorded interactions.
- Monetary Value: total value of recorded shop purchases.

Customer activity is classified using recency:

- Active: interaction within the last 90 days.
- At Risk: last interaction between 91 and 180 days ago.
- Inactive: no interaction in more than 180 days.

## 6. Marketing Segmentation

Two rule-based segments are implemented:

### High-Value Customers
Customers with more than €100 in recorded shop purchases and at least one valid, consented communication channel.

### At-Risk Customers
Customers whose last interaction was more than 180 days ago, with at least one valid, consented communication channel.

Segment audience counts are retrieved dynamically from Supabase.

## 7. Activation Plan

### First Membership Welcome Journey

**Trigger:** First membership registration.

**Entry criteria:** A customer has a first membership source record.

**Exclusions:** Customers without valid consent and a reachable communication channel.

**Control group:** 10% of eligible customers.

**Activation group:** Remaining eligible customers.

**Success metric:** Subsequent bookings and customer engagement.

The journey entries represent a simulated campaign audience. No real communications have been sent.

## 8. Data Quality

The CRM monitors six key data-quality indicators:

| Metric | Result |
|---|---:|
| Usable email addresses | 748 |
| Contacts with consent and a reachable channel | 646 |
| Pending identity reviews | 12 |
| Unresolved source records | 0 |
| Contacts without interaction in 24 months | 0 |
| Contacts without a reachable channel | 126 |

These indicators help assess the reliability and activation readiness of the customer database.

## 9. Privacy and Limitations

All records are synthetic. The application is a read-only academic demonstration and does not send marketing communications.

Identity conflicts are retained for manual review rather than automatically merged.

## 10. Future Improvements

Potential next steps include:

- A more advanced customer profile and interaction timeline.
- Automated campaign execution through connected communication platforms.
- Additional behavioral segmentation.
- Improved identity resolution and data enrichment.
- Campaign performance tracking and conversion analysis.
