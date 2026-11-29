# ServiceSphere release checklist

## Scope
Public showcase, customer booking, owner/admin/staff workspace and customer portal. Demo-only deployment; no live Supabase connection, real email, payments or real customer records. Existing upstream MIT licence retained.

## Pending verification (do not interpret as passed)
- npm ci; npm run lint; npm test; npm run build using Node 22.
- Netlify preview: home, booking, deep links, asset loading and noindex headers.
- Login with all four roles, sign out/switch role; customer must reach /portal rather than onboarding.
- Book a fictional appointment; check staff availability and duplicate-slot prevention; inspect invoice and simulated payment flows.
- Admin: customers, services, staff, calendar, appointments, reports, settings; customer: bookings, invoices, profile.
- Mobile 390px/tablet 768px/desktop 1440px: all management modules accessible via horizontal mobile nav; no viewport overflow.
- Reset data on showcase home; verify sign-out and seeded records.
- Confirm no external payments/messages and no real CRM integration; demo data persists locally per browser, not a secure production backend.
- Verify upstream asset licences separately before public release.
