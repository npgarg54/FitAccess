# FitAccess — Phase 2 (Final polish)

React + Vite demo project with a consistent light/dark theme, role-based sign-in and an account workspace with separate sections. UI interactions use React state, Context API and localStorage so the project stays understandable for a frontend viva.

## Run locally

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
```

## Demo accounts

| Account | Email | Password |
|---|---|---|
| Customer | `user@test.com` | `password` |
| Gym owner | `owner@test.com` | `password` |

Choose the account type on the login page. Demo authentication is frontend-only and must not be used for real accounts or payments.

## Phase 2 features

- React Router navigation and page structure
- Light/dark theme persisted in localStorage, including landing-page CTA and store hero
- Context API for shared user, wallet, cart, bookings, order history, transaction history, reviews and membership state
- Store cart with quantity controls and simulated wallet checkout
- Gym day-pass booking with date/time-slot picker
- Membership purchase and wallet deduction simulation
- Account workspace with Overview, My Orders, Transaction History, Gym Bookings, Wallet & Passes and Profile Settings for customers
- Separate owner workspace with gym overview, access/check-ins, gym profile and account settings
- Demo QR/attendance flow and editable profile form
- Mock data separated in `src/data` to make Phase 3 API integration easier

All authentication, wallet, booking and payment behavior is simulated in the browser. No backend or real payment API is connected.


## Latest Phase 2 refinements

- Sign up with name, age, phone, email, password, city and account type (customer or gym owner).
- Gym-owner dashboard includes an attendance register populated by successful demo QR scans, plus gym and membership publishing tools.
- Owners see their own published listings on the Gyms and Memberships pages rather than customer booking/purchase flows.
- Customers can save address entries and payment labels (only card label + last four digits; never full card data).
- App data is persisted in browser local storage for demonstration. This is not production authentication or payment processing; passwords are stored locally for this prototype, so use only demo credentials.
- Shared CSS files live under `src/styles/`; `refinements.css` contains styles for the newest additions.


## Clean demo workflow (Phase 2)
- On the first launch after this update, stale local demo bookings, attendance, orders, cart and owner listings are cleared once. Two demo gyms and two matching memberships are seeded for `owner@test.com`.
- Customer demo login: `user@test.com` / `password`. Owner demo login: `owner@test.com` / `password`.
- Sign in as the customer, open Gym Locator, book **Iron Temple Fitness** or **Pulse Yard Gym**, then open the QR pass page and choose the booking before pressing **Simulate Scan**.
- Sign out and sign in as the gym owner. Open **Account → Attendance register** to see the scanned customer marked **Present**, along with their booking reference and scan time. The owner can also manage the two published gyms and memberships.
- Data is stored locally in the browser for demonstration. The demo reset runs once using a version marker; clearing browser local storage and refreshing will restore the clean demo seed.


## Clean demo workflow (Phase 2)
- On the first launch after this update, stale local demo bookings, attendance, orders, cart and owner listings are cleared once. Two demo gyms and two matching memberships are seeded for `owner@test.com`.
- Customer demo login: `user@test.com` / `password`. Owner demo login: `owner@test.com` / `password`.
- Sign in as the customer, open Gym Locator, book **Iron Temple Fitness** or **Pulse Yard Gym**, then open the QR pass page and choose the booking before pressing **Simulate Scan**.
- Sign out and sign in as the gym owner. Open **Account → Attendance register** to see the scanned customer marked **Present**, along with their booking reference and scan time. The owner can also manage the two published gyms and memberships.
- Data is stored locally in the browser for demonstration. The demo reset runs once using a version marker; clearing browser local storage and refreshing will restore the clean demo seed.

## Project structure (CSS separated per file)

Every page and component now lives in its own folder with a matching stylesheet:

```
src/
  main.jsx
  App/                 App.jsx + App.css
  components/          Navbar/, Footer/, CartDrawer/, Toast/, FormControls/  (each: X.jsx + X.css)
  pages/               LandingPage/, AuthPage/, LocationsPage/, MembershipsPage/, StorePage/,
                       ReviewsPage/, AccountPage/, ProfileEditPage/, QrAttendance/, NotFoundPage/
  context/ data/ routes/
  styles/
    global.css         design tokens, theme variables, base elements, keyframes
    shared.css         classes reused across pages (.btn, .glass-panel, layout helpers)
    unused.css         old rules whose class names no component uses (safe to delete after review)
```

Component CSS is imported by its own `.jsx` file. `global.css` and `shared.css` load first in `main.jsx`.
