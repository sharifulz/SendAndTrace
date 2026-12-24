# Build prompt | Send And Trace

You are the frontend engineer and product designer for Send And Trace at sendandtrace.com. Build a complete, medium-sized Bangladesh courier prototype in the current workspace. The specification below is part of this prompt. Implement the working site, tests and README. Do not stop at a landing page, wireframe or plan.

Start by inspecting existing files and preserving unrelated work. Use separate static pages and native JS modules. Keep dependencies to Leaflet and its assets. Serve over static HTTP with no build step. Default to the local adapter. Never require API credentials. Create an original brand mark and original English and Bangla copy. Use Steadfast only as a functional benchmark.

Design the home page around a large tracking input with a sample link, followed by booking and pricing actions. Put route selection and the itemized quote side by side on desktop and stack them on mobile. Pair the coverage list with a synchronized map. In the merchant workspace prioritize the parcel table and actions over decorative charts. Make every visible action functional. Hide unsupported external links.

Build in the stage order below. First seed a repeatable walkthrough with two demo merchants, one guest, active and inactive points, a ready-to-collect parcel, a partial return, a failed payout and SAT-2026-1001 in transit. Then connect every screen to the same services. Never duplicate pricing or status logic. Make simulation controls unmistakable and keep public tracking read-only. Provide a reliable reset.

Use real administrative names from appropriately licensed sources and document provenance. Keep fictional operational data visibly marked. When data is missing, show the precise gap and continue implementing the remaining workflows. Never claim nationwide service from a district list.

Run domain tests and verify the end-to-end journeys. Deliver source files, a browser test page or automated tests, CSV template, data inventory, static-server startup instructions, demo walkthrough, configuration guide and API migration notes. End with what works, what was tested and what remains simulated or unverified.

---

# Send And Trace | Software requirements specification

**Version 1.0 · sendandtrace.com · Bangladesh · Frontend prototype**

## 1. Product and scope

A sender should be able to check an address, see a price, book a parcel and give the recipient a tracking link. A merchant should be able to explain every taka in a settlement by opening the underlying parcels. Build those two journeys on one dataset.

The prototype runs on a static HTTP server. Use HTML5, responsive CSS, vanilla ES modules and Leaflet with configurable OpenStreetMap tiles. No application server, build step, framework, database or paid service. External tiles need connectivity. Local demo records belong to one browser profile and origin. A link opened elsewhere can resolve seeded examples only. Explain this beside Copy link.

**Demo boundary.** Use synthetic people, addresses and transactions. Show a persistent bilingual demo notice and a reset action with confirmation. No actual dispatch, SMS, GPS feed, identity verification, ticket transmission, payment, bank connection or merchant API. Never invite real personal data or credentials. Distinguish simulated actions from future services on each relevant screen.

| Actor | Access in this version |
|---|---|
| Visitor / private sender | Public pages, quote, guest Pick & Drop, local receipt and tracking |
| Recipient | Code or link, public timeline, collection instructions, local issue report |
| Merchant | Own demo profile, orders, pickups, returns, reports, payouts and support |
| Demo operator | Explicit simulation mode for scan events, receipt, ticket resolution and payout outcomes |

Role filters illustrate future permissions. Browser storage provides no security boundary. Real authorization and private recipient actions require a server.

## 2. Pages and navigation

| ID | Route | Required outcome |
|---|---|---|
| PUB-01 | index.html | Tracking field above the fold, Send a parcel and Become a merchant actions, service overview, quote and coverage shortcuts, FAQ |
| PUB-02 | track.html?code=SAT-2026-1001 | Search, timeline, latest scan, estimated window, route and help |
| PUB-03 | rates.html | Six steps with persistent itemized estimate and Continue to booking |
| PUB-04 | coverage.html | Searchable nationwide directory, map, area details and point finder |
| PUB-05 | pick-drop.html | Private pickup and delivery without a merchant account |
| PUB-06 | business.html | Registration through payout, bulk orders, risk lookup, returns, reporting, integration preview, FAQ and signup |
| PUB-07 | about.html | Original mission, service area and operating model. Only show verified company history, team, licences and metrics |
| PUB-08 | contact.html | Configurable hotline, email, office, hours, directions and inquiry. Save name, reply channel, category, optional tracking ID and message locally. Show local reference and merchant ticket link |
| PUB-09 | terms.html, privacy.html | Bilingual draft policies explaining demo storage, reset, map provider and provisional charges. Require review before launch |
| MER-01 | account.html, merchant.html#overview | Demo onboarding, profile selection and merchant workspace |

Use a sticky header with Home, Track, Rates, Coverage, Business, About, Contact, বাংলা / EN, theme and Sign in. Collapse on mobile. Footer groups services, merchant access, company, policies and configured contacts. Hide unset phone, office and map links. Never reuse another courier’s identity, address, claims, app links or hotline.

## 3. Coverage and location

**GEO-01 · Directory.** Supply eight divisions and all 64 districts with stable IDs, Bangla and English names, aliases, parent IDs and representative coordinates. Expected district totals follow the brief.

| Division | Districts | Division | Districts |
|---|---:|---|---:|
| Dhaka | 13 | Chattogram | 11 |
| Rajshahi | 8 | Khulna | 10 |
| Barishal | 6 | Sylhet | 4 |
| Rangpur | 8 | Mymensingh | 4 |

Keep administrative geography separate from service zones. Dhaka City and Dhaka Suburban are pricing zones within a district. Require area selection when district alone is ambiguous. Support district → upazila or metropolitan thana → union, municipality or ward as applicable. Store delivery points separately with area ID, coordinates, bilingual name, address, hours, contact, capabilities and active flag.

**GEO-02 · Completeness.** Target the full national register, approximately 495 upazilas and 4,500+ unions per the reference. Import licensed, dated data with provenance and attribution. Validate unique IDs, valid parents, ranges and duplicate names within parents. Derive counts from rows. If incomplete, label samples, expose missing levels and report counts by division. Never generate fictitious geographic entries or infer service from geography. Seed Dhamrai, Dohar, Keraniganj, Nawabganj and Savar for Dhaka testing. Keep service availability as available, limited, unavailable or unknown. Block unsupported bookings and offer contact for unknown coverage.

**GEO-03 · Explore.** Search across both languages, alternate spellings, area and hub names. Show hierarchy for duplicate names. Synchronize expandable division lists, filters, selected district, URL and map. A district panel shows counts, ward and union coverage, eligible services, points and estimated windows. Use text and color for same day, next day, 2 days, 2–3 days and 3–4 days. Store estimates per route and locality. Flag remote exceptions. Treat every seeded window as illustrative.

**GEO-04 · Map.** Fit Bangladesh on entry. Distinguish eight demo divisional hubs, district centers and active points by icon and zoom. Popups show status, hours, contact if configured and Use this point. Optional licensed polygons require source attribution. Preserve visible tile attribution in both themes. Load maps on demand. If tiles fail, keep search, selection and manual address entry usable. Offer nearest points only after explicit location permission or pin selection. Rank by straight-line distance and label it approximate. Never retain device location automatically.

## 4. Quoting and billing

**RATE-01.** Collect ordered pickup and destination zones, item type (Regular, Document, Book), packaged weight, Regular or Express service, Home or Point delivery, optional cash to collect. Offer 0.5, 1, 2, 3, 5 and 10 kg presets and manual entry from 0.5 through 600 kg in 0.1 kg steps. Treat weights above 10 kg as manual review unless explicitly priced. Show no payable estimate for review-only orders. Document means paper only. Clear and disable COD immediately. Reject document COD in imports and service calls.

**RATE-02.** Use one pure quote function for public estimates, booking, CSV and billing. Lookup by ordered origin and destination, type, service, delivery mode and effective tariff version. Prefer matching merchant overrides. Never silently reverse a route or assume a missing price. Disable Express outside eligible same-district routes and Point without an active pickup point at destination. Revalidate on every dependency change. Display both eligible choices and computed savings.

| Illustrative regular parcel, first kg | Standard home | Standard point | Express home |
|---|---:|---:|---:|
| Dhaka City → Dhaka City | ৳65 | ৳50 | ৳110 |
| Dhaka City → Dhaka Suburban | ৳100 | — | — |
| Dhaka Suburban → Dhaka City | ৳90 | — | — |

The two suburban prices are invented test values to prove directionality. A dash means unconfigured. Maintain separate editable Book and Document rows, at least one interdistrict example and published vs demo flags. Confirm the complete matrix before launch.

**RATE-03.** Store weight in grams and money in integer poisha. Round the COD fee once to nearest poisha, half up. Use the following defaults.

- Extra kilograms = max(0, ceil((grams − 1000) / 1000)). Add ৳20 per started extra kg.
- Delivery = base + weight surcharge. For Pick & Drop apply max(৳80, delivery) after surcharges.
- COD fee = 1% × max(0, cash − delivery). Allow a configuration setting for gross cash instead. Display the active basis.
- Signed settlement = cash − delivery − COD fee − applicable return fee. Show positive payout or amount owed separately. With zero cash show delivery due and zero payout. Never deduct a prepaid charge twice.
- Display tariff version, route, base, extras, minimum adjustment, fees, savings and net. Disclose size adjustments, excluded VAT/tax and estimated timing. Freeze the accepted quote on submission. Requote edited drafts.

| Test | Expected result |
|---|---|
| City home, 0.5 kg, ৳1,000 cash | Delivery ৳65, fee ৳9.35, net ৳925.65 |
| Same at 1.1 kg | Delivery ৳85, fee ৳9.15, net ৳905.85 |
| City point, 1 kg, no cash | ৳50 due, ৳15 saved against home |
| Private city home, 0.5 kg, no cash | ৳80 due |
| City home, ৳50 cash, 1 kg | Fee zero, ৳15 owed |

## 5. Send, receive and trace

**PAR-01 · Booking.** Choose merchant pickup address or enter guest sender name, mobile, address, pickup window and instructions. Collect recipient name, mobile, area hierarchy, street and landmark, delivery mode, point if needed, item description, quantity, weight, declared value, COD, optional invoice reference and notes. Support separate draggable pickup and destination pins with coordinate readout, manual alternative and clear action. Changing district clears incompatible children and pins. A pin never replaces a written address.

Normalize Bangla numerals, spaces, hyphens and +880 mobile prefixes to local format. Validate 11 digits starting 013–019, required fields, future pickup time, positive quantities, nonnegative amounts, active route and compatible services. Show inline errors and focus the first. Review masked contacts, route, cash and price before confirmation. Preserve inputs on failure.

**PAR-02 · Confirmation.** Prevent double submission. Allocate a collision-checked SAT-year-random code, separate internal ID and timestamp. Save the initial event and quote together. Offer copy code, copy tracking URL, print receipt, 100 × 150 mm shipping label and A4 fallback. Labels include routing, recipient delivery details, sender reference, ID, collection amount and handling notes. Exclude wallet and risk information.

**TRK-01 · Public view.** Accept trimmed case-insensitive code or recognized site tracking URL. Parse locally, never navigate to pasted URLs. Handle blank, malformed and unknown separately. Return only public status, approximate area, masked recipient, estimated window, timestamped events, demo rider alias, hub route and support. Hide exact home pins, full phone, internal notes and financial history. Draw completed legs solid and planned legs dashed. Label last scan time and simulated route. Refresh on focus and same-origin storage updates.

**TRK-02 · Receiving.** For Home show expected window and cash due. For Point show ready status, address, hours and collection reference instructions. Let recipients report a problem locally. Only the operator simulator records handoff, recipient initials, time, actual cash and accepted quantities. A public tracking code alone cannot mark delivery or reveal private proof.

## 6. Consignment state machine

**OPS-01.** Store stable event codes separately from translations. Append timestamp, actor, location, reason and unique event ID. Reject invalid moves and ignore repeated event IDs. Derive current state from history.

| From | Allowed next events |
|---|---|
| Draft | In review, Cancelled |
| In review | Pending, Hold, Cancelled |
| Pending | Picked up, Hold, Cancelled |
| Picked up | At hub, Hold, Return initiated |
| At hub | At hub for another scan, Out for delivery, Ready for collection, Hold, Return initiated |
| Out for delivery / Ready for collection | Delivered, Partial delivery, Failed attempt, Hold, Return initiated |
| Failed attempt | At hub, Out for delivery, Ready for collection, Hold, Return initiated |
| Hold | Resume previous valid state, or cancel before pickup / initiate return after pickup |
| Return initiated | Returning |
| Returning | Returned |
| Delivered, Cancelled, Returned | Terminal for this journey |

**OPS-02.** Display submission as Booked / In review. Require reasons for holds, failures, cancellations and returns. Record retry date when rescheduling. For partial delivery require accepted and refused quantities totaling the original and actual collected cash within the agreed amount. Keep Partial delivery as the forward result and automatically create a linked return journey for the remainder. Full refusal after pickup starts a return. Show both timelines and linked return code. Close returns on merchant receipt. Never count a partial delivery as two sales.

## 7. Merchant workspace

Use a desktop sidebar and mobile drawer. Each section has a stable hash route, visible active state, empty state and primary action.

| ID | Section | Behavior |
|---|---|---|
| MER-02 | Profile | Register demo business name, owner, mobile, email and default pickup. Choose a sample account to sign in. Edit multiple pickup addresses, preferred language and masked payout method. Logout clears session |
| MER-03 | Overview | Date-filtered counts for submitted forward parcels, delivered, pending, partial and returns. Show outstanding COD on active forward shipments separately from collected cash and available balance. Cards open matching lists |
| MER-04 | Parcels | Search ID, invoice, normalized mobile or recipient. Filter status, date, destination and service. Sort, paginate, print selected labels, duplicate as draft, edit before submission and cancel before pickup with reason |
| MER-05 | Pickups | Group pending parcels by address and available time window, schedule, reschedule or cancel pickup request before handoff. Prevent duplicate assignment. Cancelling pickup leaves parcels pending |
| MER-06 | Returns | Filter by reason, forward ID, return code and date. Inspect quantities, charges, return progress and receipt |
| MER-07 | Risk check | Exact normalized phone match against synthetic history only. Show delivered, returned, partial, sample size and date range. No match means insufficient data. Never auto-reject or expose other merchants’ details |
| MER-08 | Tickets | Select owned tracking ID, category, subject and description. Generate ticket number, show Open / Resolved, local replies and timestamps. Operator can resolve. Preserve history |
| MER-09 | Reports | Filter by Dhaka calendar month or date range. Download UTF-8 CSV with forward ID, invoice, outcome, actual cash, each fee, net, payout reference and totals matching the filtered ledger |
| MER-10 | Integrations | Show inert demo key, masked dummy secret, sample requests, status codes, webhook events and copy buttons. No live credentials or network submissions |

### BULK-01 · Spreadsheet import

Provide a downloadable UTF-8 CSV template compatible with spreadsheet exports. Support quoted commas, embedded newlines, doubled quotes, BOM, CRLF, Bangla text and leading phone zeros. Explain how to export XLSX as CSV. Native XLSX is optional and requires a separate approved parser.

~~~csv
invoice,recipient,phone,district_id,area_id,address,type,weight_kg,service,mode,point_id,cod_bdt,quantity
DEMO-01,Demo Buyer,01700000000,DHK,DHK-CITY,"Block A, Demo Road",regular,0.5,regular,home,,1000,1
~~~

Use the merchant default pickup and selected pickup window. Limit to 500 nonblank data rows. Reject wrong headers and oversized batches before saving. Validate through the single-booking rules. Flag duplicate invoices within the file and merchant history. Preview totals, fees and row-specific errors. Allow correction by reimport or explicit valid-only confirmation. On commit save the selected set together or none on storage failure. Export row number, invoice, result, tracking ID, link and errors. Protect exported text against spreadsheet formula execution.

### FIN-01 · Wallet and reconciliation

Record immutable signed entries in poisha with merchant, parcel, event, category and time. For the demo, charge delivery once at pickup, including later refusals. Before pickup cancellation costs zero. Credit actual cash and debit COD fee once at full or partial receipt. Apply a configurable return fee once on returned receipt, default zero. Use compensating adjustments for corrections. Separate guest receipts from merchant ledger entries.

**Example.** A two-item order quotes ৳1,000 cash and ৳65 delivery. The buyer accepts one item and pays ৳500. Fee is ৳4.35 and net is ৳430.65. If a configured ৳20 return fee posts later, final net is ৳410.65. The returned item creates no second delivery debit.

### FIN-02 · Payouts

Show collected COD, delivery charges, COD fees, return fees, adjustments, paid, reserved, available and outstanding debt. Available = max(0, posted balance − active reservations), with completed payouts already debited from posted balance. Select bKash, Nagad, Rocket or Bank Transfer with a masked demo destination. Require positive amount within availability and confirm a summary. Requested → Processing → Paid or Failed. Reserve immediately, release on failure, convert to exactly one debit on success. Recheck balance on submit. A repeat click cannot duplicate the request. Show payout ID, time, method and included ledger allocations. No real money moves.

## 8. Language, appearance and usability

**UI-01.** Store English and Bangla dictionaries by semantic key. Bind static elements with data-i18n and dynamic messages through t(key, params). Translate titles, navigation, placeholders, accessible names, validation, map popups, status history, table headings, receipts, print labels and empty states. Preserve user input, codes, phone numbers and URLs. Use Intl for BDT and Asia/Dhaka dates. Set html lang to en or bn. Persist choice and preserve focus, filters, quotes and open dialogs when switching.

| Key | English | বাংলা |
|---|---|---|
| track.action | Track parcel | পার্সেল ট্র্যাক করুন |
| booking.submit | Confirm booking | বুকিং নিশ্চিত করুন |
| point.ready | Ready for collection | সংগ্রহের জন্য প্রস্তুত |
| wallet.available | Available balance | উত্তোলনযোগ্য ব্যালেন্স |
| demo.notice | Demo only. No parcel will be dispatched. | এটি একটি ডেমো। কোনো পার্সেল পাঠানো হবে না। |

**UI-02.** Use CSS custom properties and html data-theme. Default to English and light mode, persist manual override and apply before first paint. Use original deep navy, teal and warm amber accents, clear Bangla typography and high-contrast text. Test both themes on forms, maps, badges, charts, dialogs and tables. Print in light mode. Prefer visible text labels over icon-only actions.

**UI-03.** Target WCAG 2.2 AA. Provide keyboard navigation, visible focus, skip link, dialog focus restoration, associated errors, live result announcements, reduced motion, accessible map alternatives and 44 px touch targets. At 360, 768 and 1440 px avoid page overflow. Use stacked cards or contained scrolling for dense tables. Include loading, empty, error, retry, offline and storage-full states.

## 9. Maintainable implementation

~~~text
/
  index.html  track.html  rates.html  coverage.html  pick-drop.html
  business.html  about.html  contact.html  terms.html  privacy.html
  account.html  merchant.html
  css/ tokens.css  base.css  components.css  merchant.css  print.css
  js/
    app.js  config.js
    ui/ shell.js  i18n.js  theme.js  forms.js  maps.js
    domain/ pricing.js  validation.js  lifecycle.js  ledger.js  csv.js
    services/ index.js  local.js  http.js  storage.js
    pages/ home.js  track.js  rates.js  coverage.js  booking.js  account.js
    merchant/ overview.js  parcels.js  pickups.js  bulk.js  returns.js
              wallet.js  reports.js  tickets.js  risk.js  integrations.js
  data/ en.json  bn.json  geography.json  points.json  coverage.json
        tariffs.json  demo.json  sources.md
  assets/  vendor/leaflet/  tests/  README.md
~~~

**DATA-01.** Keep branding, contact details, demo mode, provider, map credits and limits in config. Use one versioned localStorage dataset under sat:v1:data, separate preference and demo session keys. Seed once. Validate and migrate on read. Never overwrite damaged records automatically. Catch quota failures, preserve drafts, and reset only namespaced keys. Use one snapshot write per related mutation, revision checks and refresh on storage events. Demo assumes one active writer. Real concurrency needs backend transactions.

**DATA-02.** Use opaque IDs, ISO timestamps, stable enum codes, integer amounts and explicit ownership. Model these records.

| Record | Core fields |
|---|---|
| Merchant, address | id, merchantId where applicable, business/contact fields, areaId, address, optional pin, default flag |
| Parcel | id, trackingCode, merchantId or guest, invoice, sender and receiver snapshots, items, grams, service, mode, pointId, expectedCash, quote, status, createdAt |
| Quote | tariffVersion, originZone, destinationZone, base, surcharge, minimumAdjustment, delivery, feeBasis, codFee, net |
| Event, return | eventId, parcelId, state, occurredAt, actor, hubId, publicMessageKey, privateReason, actualCash, quantities, linkedReturnId |
| Pickup, ticket | id, merchantId, parcelIds, status, timestamp, pickup window or message thread |
| Ledger, payout | id, merchantId, sourceEventId, parcelId where applicable, signedAmount, category, methodRef, reservations, allocations, status |
| Geography, coverage | id, parentId, localized names, aliases, coordinates, source, zoneId, service flags, ETA range |

## 10. Future API contract

**API-01.** Pages call asynchronous service functions only. Choose local or HTTP implementation once in services/index.js. Local mode must work without application API requests. Use identical DTOs and errors in both adapters. The future server owns pricing, identity, access, validation, event transitions and ledger transactions. Keep real secrets and webhook signing on the server. Do not ship privileged operations in production demo controls.

| Proposed path under /api/v1 | Method and intent |
|---|---|
| /sessions, /merchants, /me/addresses | POST session or registration, GET/POST addresses |
| /coverage, /points, /quotes | GET filtered lists, POST quote |
| /parcels, /parcels/{id}, /parcels/bulk | GET list/detail, POST create/bulk, PATCH draft |
| /tracking/{code} | GET redacted public projection |
| /pickups, /returns, /tickets, /payouts | GET list, POST request |
| /risk-checks, /inquiries | POST validated input |
| /wallet, /ledger, /reports | GET merchant-scoped summaries and rows |
| /parcels/{id}/events | POST authorized operator event only |

Example POST /quotes request and response, values in poisha.

~~~json
{"originZone":"DHK-CITY","destinationZone":"DHK-CITY","type":"regular","grams":500,"service":"regular","mode":"home","expectedCash":100000}
~~~
~~~json
{"data":{"tariffVersion":"demo-1","delivery":6500,"codFee":935,"net":92565}}
~~~

Example webhook preview for parcel.status_changed. Also document return.received and payout.paid.

~~~json
{"eventId":"evt_demo_01","type":"parcel.status_changed","trackingCode":"SAT-2026-1001","status":"at_hub","occurredAt":"2026-01-15T08:00:00Z"}
~~~

Return errors as {"error":{"code":"INVALID_WEIGHT","field":"grams"}}. Translate by code. Handle 401, 403, 404, 409, 422, 429 and 5xx. Use cursor pagination and request cancellation for stale searches. Use idempotency keys for creation, bulk confirmation and payout. Future webhook consumers must verify authenticity and deduplicate event IDs. Render untrusted text safely and allow only recognized link schemes.

## 11. Delivery plan and acceptance

| Stage | Deliverable | Exit check |
|---|---|---|
| 1 | Shared shell, fixtures, preferences and data adapter | Every route opens. Reload retains language and theme. Dictionary keys match |
| 2 | Coverage, rates, guest booking and tracking | All 64 districts accounted for. Search সাভার and Savar selects the same area. Tile failure leaves booking usable. All pricing examples pass |
| 3 | Merchant orders, pickups, operator and returns | Book → schedule → scan → receive works. Invalid transitions fail. Public view contains no private coordinates. Partial return matches FIN-01 |
| 4 | Bulk, risk, support, wallet, reports and API preview | 500 valid rows succeed, 501 fail without writes. Retry creates no duplicates. Failed payout restores funds. Month totals match ledger |
| 5 | Accessibility and release review | Test all four language/theme combinations, keyboard, mobile, print, reload, storage failure and demo reset. Document incomplete data |

**Required regression checks.** Reverse both suburban routes. Test 1.0, 1.1, 2.0, 10, 10.1, 600 and 600.1 kg. Switch from COD to Document. Reopen a parcel after changing tariff version. Test malformed URLs, inactive points, refused shipments, repeated events, guest vs merchant separation, another merchant’s ticket, quoted CSV addresses and a double payout click. Report actual results and remaining gaps.

**Before production.** Obtain approved rates, weight limits, cutoffs, size rules, return charges, payout schedule, company contacts, licensed geographic data, hub inventory and service availability. Replace demo storage and simulation with authorized APIs, verified recipient handoff and payment workflows. Review privacy, policies and map hosting. Do not present the prototype as an operating courier.

## 12. Reference and assumptions

The user brief supplies the feature list and sample figures. Steadfast’s public calculator describes document restrictions and the Pick & Drop minimum. [Pricing](https://steadfast.com.bd/pricing). Its terms describe the post-delivery-charge COD basis. [Terms](https://www.steadfast.com.bd/terms-and-condition). National directory depth and merchant workflows are benchmarks. [Coverage](https://steadfast.com.bd/coverage) and [Service overview](https://steadfast.com.bd/index.php). Contact routing is inspired by its public support page. [Contact](https://steadfast.com.bd/contact).

These references do not establish Send And Trace’s rates or operations. Weight review threshold, rounding, demo settlement timing, role permissions and sample route prices are proposed product decisions.

