# ICE MASTER Website + Customer Ordering App

This is a modern, installable website for ICE MASTER Philippines.

## What is included

- Responsive marketing website for tube ice and purified water
- Product/pricing cards
- Customer order form with automatic estimate
- SMS and WhatsApp order message generation
- Local order history and simple tracking
- Progressive Web App manifest and service worker
- Install App button for Android/Chrome and desktop browsers
- Offline app shell after first visit

## How customers install it

1. Open the website on Android using Chrome.
2. Tap **Install App** if shown, or Chrome menu → **Add to Home screen**.
3. The ICE MASTER icon appears on the phone like a normal app.

## How to customize

Open `app.js` and edit:

- `BUSINESS.phone`
- `BUSINESS.smsNumber`
- `BUSINESS.whatsappNumber`
- `PRODUCTS`
- `DELIVERY_AREAS`

Open `index.html` to update address, Facebook page, plant photos, and final marketing copy.

## About APK

This build is already a standalone installable PWA. If a real `.apk` file is required for sideloading or Play Store upload, wrap this PWA using either:

- Google Bubblewrap / Trusted Web Activity
- Capacitor Android WebView

Recommended production path:

1. Host these files on HTTPS.
2. Confirm the PWA passes installability checks.
3. Generate Android package using Bubblewrap.
4. Sign the APK/AAB with the business keystore.
5. Publish or distribute the APK.

A backend can be added later for staff dashboard, inventory, payments, driver assignment, push notifications, and real-time status updates.


## Additional pages added

- `install.html` — simple customer instructions for installing the PWA on Android/iPhone.
- `admin.html` — staff console demo using local browser storage. This is not yet a shared live backend, but it shows how the dispatch workflow will look.
- `apk-wrapper/` — placeholder folder for Capacitor/Bubblewrap Android packaging files.

## Suggested next production upgrade

For a serious ICE MASTER rollout, add:

1. Cloud order database.
2. Staff login dashboard.
3. SMS/WhatsApp notification integration.
4. Driver assignment and order status updates.
5. Online GCash/Maya proof-of-payment upload.
6. Inventory and daily production reports.
