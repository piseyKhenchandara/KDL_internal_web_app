# KDL Sales Order Management System

<p align="center">
  <img src="assets/screenshots/role_menu.png" alt="Role selection screen" width="220">
  <img src="assets/screenshots/customer_catalog.png" alt="Product catalog for sales" width="220">
  <img src="assets/screenshots/admin_management.png" alt="Admin management screen" width="220">
</p>

## What is this app?
A mobile web app for KDL (Khmer Distribution Limited) that lets Sales Reps and Depot staff place orders on their phone. When they submit an order, it **automatically sends to a Telegram group** so the warehouse/team can process it immediately.

---

## The Problem (Before This App)

### How orders worked before:
1. An **outlet** (shop) calls their **Sales Rep** on the phone: *"I need 50 cases of water, 20 cases of beer..."*
2. The Sales Rep writes it down on paper or remembers it
3. The Sales Rep **manually types** the order into the Telegram group for the warehouse to process

### What went wrong:
- ❌ **Sales Reps forgot** to type orders into Telegram → orders never got processed
- ❌ **No record** of which outlets ordered what → no accountability
- ❌ **Wrong quantities** — handwriting or memory led to mistakes
- ❌ **No tracking** — managers didn't know which outlets were visited or overdue
- ❌ **Delayed deliveries** — orders sat unreported for hours or days

---

## The Solution (This App)

### How it works now:
1. Sales Rep visits an outlet and **opens the app on their phone**
2. Selects the outlet → picks products → applies promotions → **hits submit**
3. **Order instantly appears in Telegram** — no manual typing needed
4. Warehouse sees it immediately and processes the delivery

### Result:
- ✅ No more forgotten orders
- ✅ No more manual typing in Telegram
- ✅ Real-time order tracking
- ✅ Managers can see all activity

---

## 3 Core Features (3 User Roles)

---

### 1. 🧑‍💼 SALE (តំណាងចែកចាយ) — Sales Rep

**Who**: The person who visits shops/outlets to collect orders

**What they do**:
1. **Select their district** (e.g., តាខ្មៅ) — only see outlets in their area
2. **View outlet list** — see all shops with status:
   - 🔴 **Overdue** (red) — haven't ordered in a while, needs visit
   - 🟢 **On track** (green) — ordered recently
   - ⚪ **No data** — never ordered
3. **Tap an outlet** → goes to order screen
4. **Pick products**:
   - Tab 1: កម្មង់ (regular products — water, beer, beverages)
   - Tab 2: ដូរក្រវិល (ringpull/bottle cap rewards)
5. **Apply promotions** — tap the red "ប្រម៉ូសិន" button on products to select deals like "Buy 50 get 15 free"
6. **Review order** — edit quantities, remove items
7. **Confirm** → order is **instantly sent to Telegram group**

**Key benefit**: No more forgetting to report orders. One tap and it's done.

---

### 2. 🏭 DEPOT (ដេប៉ូ) — Depot Staff

**Who**: The person managing inventory at the depot/warehouse

**What they do**:
1. **Same interface** as Sales Rep
2. **Place orders** for depot stock (restocking inventory)
3. **Same product catalog** with promotions
4. **Same auto-notify** — orders sent to Telegram group

**Key benefit**: Depot can manage their own restocking orders through the same system.

---

### 3. 👔 ADMIN (អ្នកគ្រប់គ្រង) — Manager/Admin

**Who**: The manager who oversees all sales activity

**What they do**:
1. **View dashboard** with statistics:
   - Total orders placed
   - Orders by status (pending, completed)
   - Performance by sales rep
2. **Monitor real-time activity** — see who is placing orders
3. **Track outlet coverage** — which outlets are being visited
4. **View order history** — all orders across all regions

**Key benefit**: Full visibility into sales operations without asking reps for reports.

---

## Complete Step-by-Step Process

### SALE ROLE — Full Workflow

```
STEP 1: OPEN APP
├── Go to http://localhost:3000
└── See role selection screen

STEP 2: CHOOSE "SALE"
├── App redirects to /outlet
└── See outlet list for default district (តាខ្មៅ)

STEP 3: SELECT DISTRICT (optional)
├── Tap district dropdown at top
├── Choose from: តាខ្មៅ, កណ្ដាលស្ទឹង, ស្អាង, ដង្កោ, etc.
└── Outlets filter to selected district

STEP 4: VIEW OUTLETS
├── See list of outlets with:
│   ├── Outlet name (Khmer)
│   ├── District + Code
│   └── Status badge:
│       ├── 🔴 Overdue (red bg) — needs visit
│       ├── 🟢 On track (normal) — ordered recently
│       └── ⚪ No data — never ordered
└── Overdue outlets appear first (sorted automatically)

STEP 5: TAP AN OUTLET
├── App navigates to /order
└── See order screen with outlet name in header

STEP 6: BROWSE PRODUCTS
├── Two tabs:
│   ├── Tab 1: កម្មង់ (water, beer, beverages)
│   └── Tab 2: ដូរក្រវិល (ringpull items)
└── Each product shows:
    ├── Product image
    ├── Product name
    ├── Red "ប្រម៉ូសិន" badge (if promotion available)
    └── Quantity input field

STEP 7: ADD PRODUCTS
├── Option A: Type quantity directly
│   └── Tap input field → type number → done
│
└── Option B: Use promotion
    ├── Tap red "ប្រម៉ូសិន" badge
    ├── Bottom sheet slides up with tiers
    ├── Tap a tier (e.g., "50 + 15")
    └── Quantity fills automatically with base + free

STEP 8: EDIT QUANTITY
├── Tap on filled quantity field
├── Field becomes editable input
├── Type new number
└── Tap outside or press Enter to save

STEP 9: REVIEW ORDER
├── Tap green cart button (bottom right)
├── App navigates to /review
├── See all ordered products with:
│   ├── Product image + name
│   ├── Quantity (editable)
│   ├── Free qty label (if promo applied)
│   └── Delete button (trash icon)
└── Edit or remove items as needed

STEP 10: CONFIRM ORDER
├── Tap green "បញ្ជាក់ការកម្មង់" button
├── App navigates to /confirm
├── See success screen with:
│   ├── Order code
│   ├── Outlet name
│   ├── Product breakdown
│   └── Telegram preview
└── ✅ Order automatically sent to Telegram group!

STEP 11: NEW ORDER
├── Tap "ចាប់ផ្តើមការកម្មង់ថ្មី"
├── Cart clears
└── Back to outlet list
```

---

### DEPOT ROLE — Full Workflow

```
STEP 1: OPEN APP
├── Go to http://localhost:3000
└── See role selection screen

STEP 2: CHOOSE "DEPOT"
├── App redirects to /depot
└── See order screen (no outlet selection)

STEP 3: BROWSE PRODUCTS
├── Same two tabs: កម្មង់ / ដូរក្រវិល
└── Same product cards with promotions

STEP 4: ADD PRODUCTS
├── Type quantity OR use promotions
└── Same flow as Sale role

STEP 5: REVIEW → CONFIRM
├── Same review screen
├── Same confirmation screen
└── ✅ Order sent to Telegram with "ដេប៉ូ" label
```

---

### ADMIN ROLE — Full Workflow

```
STEP 1: OPEN APP
├── Go to http://localhost:3000
└── See role selection screen

STEP 2: CHOOSE "ADMIN"
├── App redirects to /admin
└── See dashboard with statistics

STEP 3: VIEW DASHBOARD
├── See:
│   ├── Total orders
│   ├── Orders by status
│   ├── Sales rep performance
│   └── Outlet coverage
└── Monitor real-time activity
```

---

## Promotion System

Some products have special deals. When a product has a deal, you see a **red "ប្រម៉ូសិន" button** on the card.

**Tap it** → choose a tier:

| Product | Deal Options |
|---------|-------------|
| ទឹកកម្ពុជា ១៥០០ ម.ល | 5+1, 25+6, 50+15, 100+35, 200+75, 400+160 |
| ទឹកកម្ពុជា ៥០០ ម.ល | 10+1, 50+6, 100+20, 200+47, 400+104 |
| កម្ពុជា ឡាយស៍ | 25+7, 50+15, 100+32 |
| កម្ពុជា ខ្មៅ | 10+1, 50+6 |

**Example**: "50+15" means order 50 cases, get 15 free. The app automatically adds the free quantity.

---

## Telegram Message Example

When an order is submitted, this appears in the Telegram group:

```
 ការកម្មង់ថ្មី-ស្លេ
 ជាន់ ណា (9797111)

 ការកម្មង់ធម្មតា:
  • ទឹកកម្ពុជា ១៥០០: 50 កេស (+15 ថែម)
  • ទឹកកម្ពុជា ៥០០: 20 កេស

 ដូរក្រវិល:
  • កម្ពុជា ព្រីមៀម: 25

 សរុប: 70 កេស + 25 កង់
 28/8/2026, 14:32
```

---

## Technical Info

- **Built with**: Next.js 16, TypeScript
- **Data**: 841 outlets from `assets/data/KPI 2026.xlsx`
- **Storage**: Works offline with localStorage
- **Notifications**: Telegram Bot API

---

## Project Structure

```
app/                       # Next.js App Router pages and API routes
  page.tsx                 # role selection screen (Depot / Sale / Admin)
  outlet/                  # legacy outlet page
  order/                   # sales order screen
  review/                  # order review
  confirm/                 # order confirmation
  sale/                    # sale role routes (outlets, order, ringpull, review, confirm, account)
  depot/                   # depot role routes (order, ringpull, review, confirm, orders, account)
  admin/                   # admin dashboard, products, promotions, districts, sales
  account/                 # shared account page
  api/telegram/            # Telegram bot routes (send order, webhook, reactions)
  layout.tsx               # root layout
  globals.css              # global styles

components/                # UI components (OrderScreen, OutletScreen, DepotScreen, Admin*, ...)
lib/                       # product data, outlet data, types, helpers
public/                    # runtime assets served by the app (product images, icons)
assets/                    # repository assets not served by the app
  screenshots/             # README screenshots
  images/                  # source/reference images (ringpull opener artwork, mockup captures)
  data/                    # outlet source data (KPI 2026.xlsx, kpi_outlet_extract.csv, ...)
  archive/                 # old backup files (index.html.bak, image.png.bak)

AGENTS.md / CLAUDE.md      # Next.js 16 agent guidance
```

---

## How to Run

```bash
npm install
npm run dev
```

Open http://localhost:3000 on your phone or browser.

---

## License

KDL Internal Use Only
