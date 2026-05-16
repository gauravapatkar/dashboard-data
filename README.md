# 🛒 NexaShop — Sales & Products Dashboard

A full-featured, interview-ready React dashboard with a JSON Server mock backend.

## ✨ Features

- **Dashboard** — KPI cards, Revenue vs Profit bar chart, Category pie chart, top products table
- **Products** — Full CRUD (Create / Read / Update / Delete) with search & category filter
- **Sales** — Annual area chart, Orders vs Returns bar chart, monthly breakdown table
- **Users** — Full CRUD, role management, status badges
- **Settings** — Toggle preferences, theme options, password change

## 🛠 Tech Stack

| Layer      | Technology |
|------------|------------|
| UI         | React 18 (functional components + hooks) |
| Routing    | React Router v6 |
| HTTP       | Axios |
| Charts     | Recharts |
| Icons      | React Icons (Material Design) |
| Fonts      | Plus Jakarta Sans + JetBrains Mono |
| Mock API   | JSON Server |
| Dev runner | Concurrently |

## 📁 Project Structure

```
dashboard/
├── db.json                      # JSON Server database
├── public/
│   └── index.html
└── src/
    ├── App.jsx                  # Route definitions
    ├── index.js                 # Entry point
    ├── index.css                # Design tokens + global resets
    ├── components/
    │   ├── Layout.jsx / .css    # App shell
    │   ├── Navbar.jsx / .css    # Top navigation bar
    │   ├── Sidebar.jsx / .css   # Left sidebar with nav links
    │   ├── StatCard.jsx / .css  # KPI summary card
    │   ├── Table.jsx / .css     # Reusable data table
    │   └── Modal.jsx / .css     # Modal dialog + form styles
    ├── pages/
    │   ├── Dashboard.jsx / .css # Overview / home
    │   ├── Products.jsx / .css  # Product catalog + CRUD
    │   ├── Sales.jsx            # Sales analytics
    │   ├── Users.jsx            # User management + CRUD
    │   ├── Settings.jsx / .css  # App settings
    ├── services/
    │   └── api.js               # Axios instance + service functions
    ├── hooks/
    │   └── useFetch.js          # Generic data-fetching hook
    └── utils/
        └── helpers.js           # Formatters and color helpers
```

## 🚀 Setup & Run

### 1. Install dependencies
```bash
cd dashboard
npm install
```

### 2. Run both servers simultaneously
```bash
npm run dev
```

This starts:
- **React app** → http://localhost:3000
- **JSON Server** → http://localhost:3001

### 3. Individual scripts
```bash
npm start        # React only
npm run server   # JSON Server only
npm run build    # Production build
```

## 🔌 API Endpoints (JSON Server)

| Method | Endpoint           | Description          |
|--------|--------------------|----------------------|
| GET    | /products          | List all products    |
| POST   | /products          | Create product       |
| PUT    | /products/:id      | Update product       |
| DELETE | /products/:id      | Delete product       |
| GET    | /sales             | List monthly sales   |
| GET    | /categories        | List categories      |
| GET    | /users             | List all users       |
| POST   | /users             | Create user          |
| PUT    | /users/:id         | Update user          |
| DELETE | /users/:id         | Delete user          |

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| Desktop    | Sidebar fixed left, full content area |
| Tablet     | Charts stack vertically, 2-col cards |
| Mobile     | Sidebar slides in from left, 1-col layout |

## 🎨 Design Highlights

- CSS custom properties (design tokens) for consistent theming
- Skeleton loading states for all data fetches
- Smooth animations with `animation-delay` staggering
- Active donut pie chart with hover interaction
- Color-coded stock levels (red/amber/green)
- Role + status badges throughout
