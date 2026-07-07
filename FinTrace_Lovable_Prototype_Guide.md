# FinTrace SME — How to Build a Clickable Prototype in Lovable (No Code)

> **What you'll have at the end:** A real, shareable, browser-testable web app covering every core screen in your PRD — onboarding, unified dashboard, cashflow forecast, payout tracker, risk scoring, reconciliation, and true profit view. Anyone with the link can click through it.

---

## Before You Start — What Is Lovable?

Lovable (lovable.dev) is an AI-powered web app builder. You describe what you want in plain English — it generates a fully working React app you can share instantly. No coding. No installs. You iterate by chatting.

---

## PHASE 1 — Account Setup (5 minutes)

**Step 1 — Create your account**
Go to [lovable.dev](https://lovable.dev) → click **Get Started** → sign up with Google or email.

**Step 2 — Start a new project**
Click **New Project** → choose **Blank App** (not a template — you'll describe exactly what you need).

**Step 3 — Name your project**
Name it: `FinTrace SME Prototype`

---

## PHASE 2 — The Master Prompt (Copy This In Exactly)

This is your first message to Lovable. It sets the entire product context. Paste this verbatim into the chat box:

---

```
Build a clickable web app prototype for FinTrace SME — an AI-powered financial 
intelligence SaaS platform for UK micro-sellers who sell across multiple platforms 
(Shopify, TikTok Shop, PayPal, Stripe, Etsy).

The app has 8 screens connected by a sidebar navigation. Use a dark navy and 
electric teal colour scheme, clean modern fintech design, and a left sidebar 
that persists across all screens.

The persona using this app is Amara — a solo UK seller with 3 connected stores 
and monthly revenue of ~£8,000–£12,000.

The 8 screens are:

1. Sign Up / Onboarding (connect platforms)
2. Unified Dashboard (overview of all channels)
3. Cashflow Forecast (7, 14, 30-day chart)
4. Payout Tracker (upcoming payouts by provider)
5. Order Risk Scoring (order list with risk badges)
6. Reconciliation (matched vs unmatched transactions)
7. True Profit (net profit per channel)
8. Alerts & Notifications centre

Use realistic mock data throughout — real-looking numbers, dates, and platform names. 
Make every screen navigable by clicking. No placeholder lorem ipsum text.

Start with Screen 1: the onboarding / platform connection screen.
```

---

**Why this works:** You're giving Lovable the full product context upfront so every screen it builds is consistent. You're also telling it to start with just one screen so you can review before moving forward.

---

## PHASE 3 — Build Each Screen One at a Time

Once Lovable generates Screen 1, review it visually. Then use the follow-up prompts below — one per screen — to build out the rest.

---

### Screen 1 — Onboarding / Platform Connection

**Review what Lovable generated for Screen 1**, then send this follow-up:

```
Good. Now refine Screen 1 — the platform connection screen. 

Show 5 platform tiles in a grid: Shopify, TikTok Shop, PayPal, Stripe, and Etsy.

Each tile should have:
- The platform logo or icon (use a coloured circle with initials if no logo)
- A "Connect" button in teal
- After clicking Connect, the tile should change to show a green tick and "Connected" status

Add a progress bar at the top showing "2 of 5 connected" that updates as tiles are clicked.
Add a "Continue to Dashboard →" button that appears once at least 1 platform is connected.

The headline at the top should read: "Connect your selling platforms — takes under 60 seconds"
```

---

### Screen 2 — Unified Dashboard

```
Build Screen 2: the Unified Dashboard.

Show a top summary bar with 4 metric cards:
- Total Revenue This Month: £9,340 (across all channels)
- Net Profit This Month: £6,102
- Pending Payouts: £2,480
- Open Orders: 47

Below the summary bar, show a table of recent orders with columns:
Order ID | Channel | Date | Item | Gross Value | Status | Risk Score

Use 8 mock orders mixing Shopify, TikTok Shop, and Etsy. 
Risk scores should show as coloured badges: green = Low, amber = Medium, red = High.

Two orders should be flagged High risk (red badge).

At the top right, show a notification bell icon with a red dot indicating 3 unread alerts.
```

---

### Screen 3 — Cashflow Forecast

```
Build Screen 3: the Cashflow Forecast screen.

Show a line chart forecasting cashflow over the next 30 days.
- X axis: dates (today through 30 days from now)
- Y axis: cash position in GBP (£)
- The line should start at £4,200, dip to a low of £340 around Day 10, 
  then recover to £5,800 by Day 28
- Add a shaded confidence band around the forecast line
- Add a horizontal dashed red line at £500 labelled "Your minimum cash threshold"

Below the chart, show 3 toggle buttons: "7 days" | "14 days" | "30 days"
When clicked, each should update the chart range.

Add a yellow warning card below the chart that reads:
"⚠️ Cash Warning — Your balance is projected to fall below £500 in 10 days. 
Consider delaying your restock or requesting early payout."

Add a "Set Cash Threshold" button in the top right.
```

---

### Screen 4 — Payout Tracker

```
Build Screen 4: the Payout Tracker.

Show a card-based payout timeline. Each card represents an upcoming payout 
from a connected provider.

Show 5 payout cards:
1. Shopify Payments — £1,240 — Expected in 3 days — Status: On Track (green)
2. PayPal — £1,400 — Expected in 8 days — Status: Reserve Hold (amber warning)
3. TikTok Shop — £680 — Expected in 12 days — Status: On Track (green)
4. Stripe — £310 — Expected in 2 days — Status: On Track (green)
5. Etsy — £150 — Expected Monday — Status: Below minimum threshold (red)

Each card should show:
- Provider name and icon
- Amount
- Expected date
- Status badge
- A small "Why?" link that when clicked shows a tooltip explaining the status

At the top, show a visual calendar strip for the next 14 days 
with payout amounts marked on each expected date.
```

---

### Screen 5 — Order Risk Scoring

```
Build Screen 5: Order Risk Scoring.

Show a list of 10 recent orders. Each row should show:
Order ID | Channel | Buyer (initials only) | Amount | Payment Method | Risk Score | Risk Level | Action

Risk levels:
- 3 orders: Low (green badge, score 10–25)
- 4 orders: Medium (amber badge, score 40–65)
- 2 orders: High (red badge, score 72–85)
- 1 order: Critical (dark red badge, score 91)

The Critical order should have:
- A flashing red indicator
- A banner at the top of the page: "🚨 Critical Risk Order — Order #1491 requires your review 
  before shipping. Refund probability: 78%."
- An "Review Order" button

Clicking any row should expand it to show:
- Top 3 risk factors in plain English 
  (e.g. "Klarna payment method — higher refund rate", "Late-night order", "New buyer, no history")
- A recommended action (e.g. "Request signature delivery")
```

---

### Screen 6 — Reconciliation

```
Build Screen 6: Automated Reconciliation.

Show a summary at the top:
- Total transactions this month: 312
- Auto-matched: 291 (93%)
- Needs review: 21 (7%)

Below the summary, show two tabs: "Matched" and "Needs Review"

In the "Matched" tab, show a table of 8 matched transactions with columns:
Order ID | Channel | Order Amount | Payment Received | Fees Deducted | Net Deposited | Match Status (green tick)

In the "Needs Review" tab, show 5 unmatched items with:
- A reason for each (e.g. "Payment received but no matching order found", 
  "Refund logged but original order not in system")
- A yellow warning icon
- A "Resolve" button for each

Add a "Download Reconciliation Report (CSV)" button in the top right.
```

---

### Screen 7 — True Profit Intelligence

```
Build Screen 7: True Profit Intelligence.

Show a horizontal bar chart comparing gross revenue vs net profit for 3 channels:
- Shopify: Revenue £4,200 | Net Profit £3,108 | Margin 74%
- TikTok Shop: Revenue £3,140 | Net Profit £1,884 | Margin 60%
- Etsy: Revenue £2,000 | Net Profit -£80 | Margin -4%

Etsy's bar should be highlighted in red with a loss indicator.

Below the chart, show a breakdown table for each channel with rows:
Gross Revenue | Platform Fees | Payment Processor Fees | Refunds | Advertising | Net Profit | Margin %

Add a card at the bottom that reads:
"💡 Insight: Your Etsy channel is currently loss-making. 
Raising prices by 12% or reallocating ad spend to Shopify could return it to profitability."

Add a toggle at the top: "View by Channel" | "View by Product"
```

---

### Screen 8 — Alerts & Notifications

```
Build Screen 8: Alerts and Notifications centre.

Show a list of 10 recent alerts in reverse chronological order. 
Each alert should have:
- An icon (💰 for cash, 🚨 for risk, ⏱ for payout, 📊 for reconciliation)
- A title and plain-English description
- A timestamp
- A "View" button linking to the relevant screen
- Read/unread status (unread ones have a blue dot)

Sample alerts to include:
1. 🚨 High-Risk Order — Order #1489 scored 84/100. Review before shipping. (2 mins ago) UNREAD
2. 💰 Cash Warning — Balance projected to drop below £500 in 10 days. (1 hour ago) UNREAD
3. ⏱ Payout Delay — PayPal reserve hold extended by 5 days. New expected date: 3 June. (3 hours ago) UNREAD
4. 📊 Reconciliation Complete — 312 transactions processed. 21 need review. (Today 6:00am) READ
5. 📊 True Profit Update — Etsy margin dropped to -4% this month. (Yesterday) READ

Add a "Mark All as Read" button.
Add filter tabs: All | Cash | Risk | Payouts | Reconciliation
```

---

## PHASE 4 — Connect Everything Together

Once all 8 screens are built, send this prompt to wire up the navigation:

```
Now connect all 8 screens together through the left sidebar navigation.

The sidebar should have these navigation items with icons:
- Dashboard (grid icon)
- Cashflow Forecast (chart line icon)
- Payout Tracker (calendar icon)
- Order Risk (shield icon)
- Reconciliation (check-circle icon)
- True Profit (pound icon)
- Alerts (bell icon with badge count "3")
- Settings (gear icon)

The active screen should be highlighted in the sidebar.

At the top of the sidebar, show the FinTrace SME logo (text-based is fine) 
and the user's name "Amara Osei" with a small avatar.

At the bottom of the sidebar, show a "Upgrade to Pro" button in teal.

Make sure clicking every sidebar item navigates to the correct screen 
without any page reload.
```

---

## PHASE 5 — Polish and Realism Passes

Send these refinement prompts one at a time:

**Add a top bar:**
```
Add a persistent top navigation bar across all screens showing:
- Page title (changes based on current screen)
- A search bar
- A notification bell with "3" badge in red
- User avatar (initials "AO" in a teal circle)
- A "Free Plan" pill badge with "Upgrade" link next to it
```

**Add an upgrade prompt:**
```
On the Order Risk screen, after the user clicks into a High Risk order, 
show a modal or banner that says:
"🔒 Full risk breakdown available on Premium — £12.99/month. 
See all risk factors, refund probability, and recommended action."
Add an "Upgrade Now" button in teal and a "Maybe Later" dismiss link.
```

**Make it mobile-responsive:**
```
Make the entire app mobile-responsive. On screens narrower than 768px:
- The sidebar should collapse into a bottom tab bar with icons only
- Cards should stack vertically
- Tables should scroll horizontally
- The top bar should show only the logo and notification bell
```

---

## PHASE 6 — Share Your Prototype

**Step 1 — Get the shareable link**
In Lovable, click **Share** (top right) → copy the public URL.

**Step 2 — Test it yourself first**
Open the link in a private browser window and walk through:
- Onboarding → connect 3 platforms → click Continue
- Dashboard → see the orders table and metric cards
- Cashflow → toggle between 7/14/30 days → see the warning card
- Payouts → spot the PayPal reserve hold
- Risk → find the Critical order, click it, see the upgrade prompt
- Reconciliation → switch to "Needs Review" tab
- True Profit → see Etsy flagged as loss-making
- Alerts → mark notifications as read

**Step 3 — Embed in your business plan**
Add the Lovable URL as your Appendix A demo link. Anyone — investors, Innovate UK reviewers, beta sellers — can click through without an account.

---

## PHASE 7 — Iteration Tips

| If you want to... | Send this type of prompt |
|---|---|
| Change colours or branding | "Change the primary accent colour to #00C896 and update all teal elements" |
| Add a screen | "Add a Settings screen with sections for: Connected Platforms, Notification Preferences, Subscription Plan, and Account Details" |
| Make data feel more real | "Replace all mock data in the Dashboard with data for a seller called Amara who sells skincare on TikTok Shop and fashion on Shopify and Etsy" |
| Fix a broken layout | "The Reconciliation table overflows on smaller screens — fix the layout so it scrolls horizontally" |
| Add a landing page | "Add a public landing page (before login) for FinTrace SME with a headline, the 5 core benefits, pricing tiers, and a 'Start Free' CTA button" |
| Show the onboarding flow | "Make the onboarding screen a 3-step wizard: Step 1 = Create Account, Step 2 = Connect Platforms, Step 3 = See Your First Dashboard" |

---

## What Your Prototype Proves

By the end of this process your prototype demonstrates:

- The full user journey described in the PRD (Amara's 5 stages from discovery to ongoing use)
- Every P0 MVP feature from Phase 1 and Phase 2 of your release plan
- The "first value moment" — cashflow dip warning and payout delay — that the PRD identifies as the critical retention hook
- The upgrade trigger at the right moment (post risk alert)
- Mobile-responsive design confirming your "works on mobile from day one" requirement
- A shareable link ready to drop into Appendix A of your Business Plan as your TRL 3–4 evidence

**Total time to build:** 2–4 hours using these prompts, no code written.

---

*Guide prepared from FinTrace SME PRD v1.0, PRD v2.0 (Engineering), and Business Plan — May 2026*
