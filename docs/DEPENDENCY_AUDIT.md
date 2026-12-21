# Dependency Security Audit & Remediation Report

**Project:** ShivAstra System — B2B Sales Matching Platform (Public Developer Edition)  
**Audit Date:** 2026-12-21  
**Raw JSON Reports:** Stored outside the public release directory (local scratch storage only).  
**Safety Rule Observed:** `npm audit fix --force` was **never** executed.

---

## Before vs After Totals (Verified via Fresh `npm ci`)

| Severity | Before (All) | Before (`--omit=dev`) | After (All) | After (`--omit=dev`) |
| --- | :---: | :---: | :---: | :---: |
| **Critical** | `3` | `3` | **`0`** | **`0`** |
| **High** | `36` | `30` | **`0`** | **`0`** |
| **Moderate** | `10` | `8` | **`0`** | **`0`** |
| **Low** | `1` | `0` | **`0`** | **`0`** |
| **Total** | **`50`** | **`41`** | **`0`** | **`0`** |

Installed package count reduced from **`741`** → **`561`**.

---

## Verified Key Package Versions & Provenance

| Package | Old Version | Final Version | Source / Integrity | Notes |
| --- | --- | --- | --- | --- |
| `next` | `16.1.1` | **`16.5.3`** | `registry.npmjs.org` | Resolved Critical `next` + High `postcss` & `sharp` |
| `eslint-config-next` | `16.1.1` | **`16.5.3`** | `registry.npmjs.org` | Aligned with `next` |
| `nodemailer` | `7.0.12` | **`10.6.10`** | `registry.npmjs.org/nodemailer/-/nodemailer-10.6.10.tgz` (`MIT-0`) | Verified exact SHA-512 match against `npm view` (`sha512-/KBL4vgOhNpd+PHMs/OgZlRE/wcuMi1yQGqL4vewNNqmDxmnHF4QIx7fTdNEOsTpF/HWQPFVvuekno2YQNfA2Q==`). Resolved 20 High SMTP/TLS advisories. |
| `xlsx` | `0.18.5` | **`0.20.3`** | `https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz` (`Apache-2.0`) | Official SheetJS Community Edition patched tarball (`sha512-oLDq3jw7AcLqKWH2AhCpVTZl8mf6X2YReP+Neh0SJUzV/BdZYjth94tG5toiMB1PPrYtxOCfaoUCkvtuH+3AJA==`). Export-only (`json_to_sheet`, `sheet_to_csv`, `write`, `writeFile`). |
| `fast-xml-parser` | `<=5.12.0` | Patched (transitive) | `registry.npmjs.org` | Resolved via safe `npm audit fix` (AWS SDK tree + 20 `@aws-sdk/*` High advisories) |
| `cross-spawn` | `7.0.0 - 7.1.0` | Patched (transitive) | `registry.npmjs.org` | Resolved via safe `npm audit fix` |
| `rehype-raw` | `7.0.0` | **Removed** | — | Confirmed 0 imports (stored XSS mitigation) |
| `@supabase/supabase-js` | `2.91.1` | **Removed** | — | Confirmed 0 imports |
| `facebook-nodejs-business-sdk` | `24.0.1` | **Removed** | — | Effectively unused (`app/api/admin/analytics/meta/route.ts` uses native `fetch`); eliminated non-OSI Meta Platform License flag |

---

## Remaining Vulnerabilities
- **Critical:** `0`
- **High:** `0`
- **Moderate:** `0`
- **Low:** `0`
- **Total:** **`0`**

---

## Post-Remediation Verification
- `npm ci`: **PASS** (`561` packages installed cleanly)
- `xlsx@0.20.3` export smoke test: **PASS** (`arrayByteLength=16239`, `fileBytes=16239`, `csvLines=3`)
- `npx prisma generate`: **PASS** (`v5.22.0`)
- `npm test`: **PASS** (`11/11`)
- `npm run typecheck`: **PASS** (`tsc --noEmit`)
- `npm run build`: **PASS** (Next.js `16.5.3` Turbopack standalone)
