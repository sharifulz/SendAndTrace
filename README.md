# Send And Trace

Open Send-And-Trace.html in Chrome or Edge for the standalone demo. For development, serve this folder with python -m http.server 8000 --bind 127.0.0.1 and open http://127.0.0.1:8000/ in a browser. Use node package-demo.cjs after editing to regenerate the standalone file. No build step is needed for the served version.

## Walkthrough

1. Try SAT-2026-1001. Check the sample timeline and simulated route.
2. Choose Delivery rates, enter 1000 cash and compare the ৳925.65 standard net to the guest booking minimum. Pick & Drop recalculates the charge.
3. Use fictional details only. Sign in to Demo Shop. Send a parcel and use Parcels to simulate pickup, hub, dispatch or point collection and receipt. Use the tracking link to check events. Print from Parcels.
4. Under Bulk upload download the sample CSV. Use exact district names, unique invoice references and text formatting for phone numbers. The entire batch must validate. New orders appear in Parcels.
5. Check 01700000000 in Risk check. Request a simulated payout in Wallet. Use Support to open and resolve a local ticket. Privacy includes a local data reset.

## Source and scope

- index.html, style.css, truck.svg and app.js implement hash routes and bilingual views. domain.js contains pricing, state transitions, CSV and storage. Replace service.load/save with scoped asynchronous API operations and move authorization, pricing and accounting to a server before live use. SRS.md describes target requirements beyond this demo.
- Geography from https://github.com/nuhil/bangladesh-geocode (geo-license.txt). Counts describe directory records only. Map markers use district centers, with illustrative hub availability and no verified contacts. Leaflet 1.9.4 (LICENSE), online OpenStreetMap tiles. Public tiles need internet. No GPS or geocoding.
- No real sign-in, dispatch, payments, contact delivery or server-side API. Anyone using this browser can view the demo records. Local file storage varies by browser. Use the same browser and origin for new links. File links may reveal local paths. Do not share them externally.
- Rates are examples. Book and Document share regular base rates. No negotiated rates or return fee. Partial returns use a linked code on the original timeline. Risk history only covers this profile. Native XLSX, pickup scheduling, verified handoff, detailed reconciliation exports, exact point directories and production policies remain future work.
- smoke.cjs uses playwright-core and locally installed Chrome. It serves test resources via route interception and blocks external tiles. Run node smoke.cjs with playwright-core available on NODE_PATH. This is a smoke test, not comprehensive acceptance testing.
