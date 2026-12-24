# Send And Trace | End-user guide

**Only tracking a parcel?** Open **Track**, paste the tracking link or the full serial beginning with `SAT-`, then select **Track parcel**. No account is needed. Choose **Refresh** to check for new updates.

For a complete delivery, follow one serial from booking to handoff. The sender books the parcel, an approved merchant accepts it, and the recipient follows the same serial. An administrator approves the merchant once.

[Choose a mode](#choose-a-mode) · [Create accounts](#1-create-accounts) · [Approve a merchant](#2-approve-a-merchant) · [Book](#3-book-a-parcel) · [Accept and deliver](#4-accept-and-deliver) · [Track and receive](#5-track-and-receive) · [Troubleshooting](#troubleshooting)

## Choose a mode

| If you want to… | Open | Where the data goes |
|---|---|---|
| Send or manage a parcel with other accounts | Your organization's Send And Trace website | The connected API. Registrations and bookings can be visible to other authorized accounts. |
| Practice without creating server records | [Standalone demo](./Send-And-Trace.html) opened directly in your browser, or [local demo](http://localhost:8000/?demo) when served | This browser only. Use fictional details. |

**A local web page can still create server records.** The current [API settings](./api.js) point to `https://samiulenterprise.com:9292/api`, including when the frontend is served at [localhost:8000](http://localhost:8000/). For practice, use demo mode. For multi-account testing, ask the operator for a test environment. The connected steps below require a reachable API.

Use **বাংলা** or **EN** in the header to change language. The moon or sun button changes the theme. This guide uses the English button names.

## 1. Create accounts

1. Select **Sign in**. Under **Create account**, enter your name or business name.
2. Choose **User** to send parcels or **Merchant** to accept pickup requests.
3. Enter your Bangladesh mobile number, such as an 11-digit number beginning with `017`. Use a unique password of at least 10 characters and at most 72 UTF-8 bytes.
4. Select **Register**. Your dashboard opens automatically. For an existing account, use **Sign in** with your mobile number and password.

Senders can book immediately. Merchants can accept pickups after approval. Admin accounts are provisioned by the operator and cannot be selected during registration.

**Walking through all roles yourself?** Use separate mobile numbers for the sender and merchant. Select **Dashboard → Sign out** before switching accounts, or use separate browser profiles. A merchant cannot accept their own booking.

## 2. Approve a merchant

**Administrator** — Sign in with an existing admin account. Open **Dashboard → Accounts**, check the business name and mobile number, and select **Approve merchant** on the correct account. A check mark indicates approval.

**Merchant** — Select **Refresh**. The approval notice should be replaced by **Available pickups**. An empty list means no eligible requests are currently available.

## 3. Book a parcel

**Sender** — Start with **Dashboard → Send parcel** or **Pick & Drop** on the home page. You can also check **Coverage** and **Rates** first, then choose **Continue to Pick & Drop**.

For example, suppose you are sending a book from Dhaka City to Cumilla for home delivery.

| Field | What to enter |
|---|---|
| Pickup and Destination | Dhaka City → Cumilla |
| Item and Weight (kg) | Book, 1 kg including packaging |
| Service and Delivery | Regular, Home |
| Cash to collect | ৳500 if the recipient owes that amount, or 0 if already paid |
| Sender and Sender phone | Check the details filled from your signed-in profile |
| Pickup address | Enter the actual collection address, including building and road |
| Recipient and Recipient phone | Enter the intended recipient's name and reachable mobile |
| Area and address | Enter the complete delivery address. Optionally tap the map to add a pin. |

Check the route, phone number and amount before selecting **Confirm booking**. Document shipments disable cash collection. Express is available only when the selected pickup and destination zones match. Displayed charges are estimates.

**Booking succeeded when you see a new serial and Awaiting merchant.** Save the serial and select **Copy link** to share it privately with the recipient. If your browser address starts with localhost, share the serial instead. A localhost link will not open your site on someone else's device.

If the page closes before you copy the serial, open **Dashboard → My parcels** and select the matching parcel. Check this list before submitting again.

## 4. Accept and deliver

**Merchant** — Open **Dashboard → Available pickups**, locate the sender's serial, and check the route, item and weight. Select **Accepted** to take responsibility for the pickup. The parcel moves to **My parcels** and the pickup and recipient details become visible.

The status at the top of a card shows what has happened. **The buttons record the next event immediately.** Only press one after the corresponding action has happened.

| When this happens | Button to select |
|---|---|
| You collect the parcel from the sender | **Picked up** |
| The parcel reaches the sorting hub | **At hub** |
| A home delivery leaves the hub | **Out for delivery** |
| A point delivery is available for pickup | **Ready for collection** |
| The recipient receives the parcel at home or at the point | **Delivered** |

Use the home or point branch that matches the booking. For the book example, the final three events are **At hub → Out for delivery → Delivered**. The cash amount is recorded with the order. The website does not process payment.

**Administrator** — Use **All parcels → Filter by serial** to find any parcel. Select its serial to review the timeline. Use the status buttons only when handling the shipment yourself or correcting an operational issue with a verified event.

## 5. Track and receive

1. **Sender or recipient** — Open the shared link or enter the serial under **Track**. Signed-in senders and merchants can also select a serial under **My parcels**.
2. Check the latest status and event times. Select **Refresh** to see changes. The map illustrates the district route. It does not show the rider's live position.
3. **Recipient** — For **Out for delivery**, be available at the delivery address. For **Ready for collection**, confirm the pickup location with the merchant before travelling. Verify any cash due with the sender.
4. After handoff, the merchant records **Delivered**. Refresh the tracking page to confirm it. Recipients do not need to sign in or change the status.

The public timeline omits names, phone numbers and street addresses. Anyone with the serial can see the route and status, so share it only with the people involved.

## Cancellation and returns

- **Awaiting merchant** — The sender can select **Cancelled** on the parcel card under **My parcels**.
- **Accepted, before pickup** — Contact the assigned merchant or administrator to record **Cancelled**.
- **After pickup** — The assigned merchant or administrator can select **Returning** when the parcel starts its return journey, then **Returned** after it reaches the sender. Follow the original serial.
- **Delivered, Cancelled or Returned** — The journey is closed. If a status is incorrect, give the serial to the operator for review.

## Troubleshooting

| What you see | What to do |
|---|---|
| Mobile already registered | Choose **Sign in**. Use a different number for a separate account. |
| Merchant approval notice persists | Ask the admin to verify the mobile number, then refresh the dashboard. |
| A pickup disappeared | Check **My parcels**. Another merchant may have accepted it first. |
| Parcel not found | Copy the entire serial and check the site or demo mode. The sample `SAT-2026-1001` is illustrative. |
| API unavailable or booking timed out | Check the connection. Refresh **My parcels** before retrying to avoid duplicates. |
| Session expired | Sign in again and reopen the parcel using its serial. |
| Help needed | Give the operator the serial and latest status. Never send a password. The current Contact form saves messages locally only. |

## Offline demo

The following tools and sample records are for local practice. They do not update connected accounts. Open the [standalone HTML file](./Send-And-Trace.html) directly or visit [demo mode](http://localhost:8000/?demo). To serve the frontend locally, run `python -m http.server 8000 --bind 127.0.0.1` from this folder.
### Demo walkthrough

1. Try SAT-2026-1001. Check the sample timeline and simulated route.
2. Choose Delivery rates, enter 1000 cash and compare the ৳925.65 standard net to the guest booking minimum. Pick & Drop recalculates the charge.
3. Use fictional details only. Sign in to Demo Shop. Send a parcel and use Parcels to simulate pickup, hub, dispatch or point collection and receipt. Use the tracking link to check events. Print from Parcels.
4. Under Bulk upload download the sample CSV. Use exact district names, unique invoice references and text formatting for phone numbers. The entire batch must validate. New orders appear in Parcels.
5. Check 01700000000 in Risk check. Request a simulated payout in Wallet. Use Support to open and resolve a local ticket. Privacy includes a local data reset.

### Demo source and scope

- index.html, style.css, truck.svg and app.js implement hash routes and bilingual views. domain.js contains pricing, state transitions, CSV and storage. Replace service.load/save with scoped asynchronous API operations and move authorization, pricing and accounting to a server before live use. SRS.md describes target requirements beyond this demo.
- Geography from https://github.com/nuhil/bangladesh-geocode (geo-license.txt). Counts describe directory records only. Map markers use district centers, with illustrative hub availability and no verified contacts. Leaflet 1.9.4 (LICENSE), online OpenStreetMap tiles. Public tiles need internet. No GPS or geocoding.
- No real sign-in, dispatch, payments, contact delivery or server-side API. Anyone using this browser can view the demo records. Local file storage varies by browser. Use the same browser and origin for new links. File links may reveal local paths. Do not share them externally.
- Rates are examples. Book and Document share regular base rates. No negotiated rates or return fee. Partial returns use a linked code on the original timeline. Risk history only covers this profile. Native XLSX, pickup scheduling, verified handoff, detailed reconciliation exports, exact point directories and production policies remain future work.
- smoke.cjs uses playwright-core and locally installed Chrome. It serves test resources via route interception and blocks external tiles. Run node smoke.cjs with playwright-core available on NODE_PATH. This is a smoke test, not comprehensive acceptance testing.



