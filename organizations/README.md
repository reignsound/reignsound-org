# Reignsound Organizations — Application Preview

Static, noindex interface prototype for the Reignsound Organizations Registry.

## Current scope
- Directory search and classification/status filters.
- Internal, external, partner, and platform views.
- Organization detail panels with RSID references.
- Publication-specific preferred flags and placement preview.
- Configurable logo-wall limit (12, 20, or 50).
- CSV export and local-only sample record intake.

## Data and security boundary
This prototype is **not connected** to Supabase. It contains only four sample organization records created in the registry foundation migration, plus the user-supplied registered-agent relationship. It does not fetch or expose database records, and local interactions are not persisted.

The Organizations and Registry schemas remain private to backend service access. A future integration must use an authenticated server-side boundary, validate user authorization, and expose only explicitly approved views. Never place a Supabase service-role key in browser code.

The page is marked \`noindex,nofollow\` and is not linked from the public homepage or sitemap. It is not an authentication boundary; do not treat an unlinked route or noindex directive as access control.

## Next integration phase
1. Implement Reignsound authentication and role/assignment checks.
2. Build a server-side API or Edge Function with narrow read/write operations.
3. Map the UI to registry and organizations records using RSIDs.
4. Add approved brand-asset management and evidence-backed relationship review.
5. Connect publication placements and the approved-logo selection query.
6. Add audit events for record creation, classification changes, verification, publication, and asset approval.

No production publication or public API grants are part of this prototype.
