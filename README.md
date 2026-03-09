# craftedby.ai

A modern AI-powered web platform for creating, customizing, and managing templates — built with a full-stack architecture using Next.js and Node.js.

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | Next.js, Tailwind CSS, Framer Motion |
| Backend   | Node.js, Express.js               |
| Database  | MongoDB (Atlas)                   |
| Auth      | JWT (JSON Web Tokens), bcryptjs   |

---

## Features

- **Authentication** — Secure register and login with hashed passwords and JWT tokens
- **Protected Routes** — All pages are locked behind authentication; unauthenticated users are redirected to login
- **Template Gallery** — Browse and explore a curated collection of customizable templates
- **Features Showcase** — Animated feature sections highlighting platform capabilities
- **Multi-language Support** — Language switcher (EN / HI) in the navbar
- **Responsive Design** — Fully responsive across mobile, tablet, and desktop
- **Persistent Sessions** — JWT stored in localStorage keeps users logged in across sessions

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Backend
```bash
cd back
npm install
# Edit .env with your MONGO_URI and JWT_SECRET
npm run dev
```

### Frontend
```bash
cd front/d
npm install
# Edit .env.local with your NEXT_PUBLIC_API_URL
npm run dev
```

Frontend runs on `http://localhost:3000`
Backend runs on `http://localhost:5000`

---

## Environment Variables

**Backend** (`back/.env`):
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

**Frontend** (`front/d/.env.local`):
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## Future Implementations

- [ ] **Google OAuth** — One-click sign-in with Google
- [ ] **Forgot Password** — Email-based password reset flow
- [ ] **User Dashboard** — Personal workspace to manage saved templates
- [ ] **Template Editor** — In-browser drag-and-drop template customization
- [ ] **AI Generation** — Prompt-to-template generation using AI models
- [ ] **Subscription & Billing** — Pricing tiers with Stripe integration
- [ ] **Blog System** — Dynamic blog with CMS integration
- [ ] **Admin Panel** — User management and content moderation
- [ ] **Dark / Light Mode** — Theme toggle preference saved per user
- [ ] **Notifications** — In-app alerts for account and activity updates

---

## Project Structure

```
web/
├── back/                  # Node.js + Express backend
│   ├── models/
│   │   └── User.js        # MongoDB user schema
│   ├── routes/
│   │   └── auth.js        # Register & login endpoints
│   ├── server.js          # Entry point
│   └── .env               # Environment variables
│
└── front/d/               # Next.js frontend
    ├── components/
    │   ├── LoginCard.js
    │   ├── RegisterCard.js
    │   └── SiteNavbar.js
    ├── pages/
    │   ├── index.js        # Login page
    │   ├── register.js
    │   ├── home.js
    │   ├── features.js
    │   └── templates.js
    └── .env.local          # Frontend environment variables
```

---

> Built with focus on clean architecture, scalable design, and a seamless user experience.
