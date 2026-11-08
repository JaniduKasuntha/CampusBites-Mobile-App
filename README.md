# 🍔 CampusBites — Smart Campus Food Logistics & Contactless Mobile Platform

[![React Native](https://img.shields.io/badge/React%20Native-0.83-61DAFB?logo=react&logoColor=black)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK%2055-000020?logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.21-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Vercel](https://img.shields.io/badge/Deployment-Vercel%20Serverless-000000?logo=vercel&logoColor=white)](https://vercel.com/)
[![Leaflet](https://img.shields.io/badge/GIS%20Mapping-Leaflet%20Maps-199900?logo=leaflet&logoColor=white)](https://leafletjs.com/)

> **A high-performance, cross-platform campus food ordering, stall logistics, and contactless pickup ecosystem. Featuring universal mobile/web clients (Android, iOS, Web via Expo Router), integrated QR-code pickup verification, geospatial campus stall navigation, and automated payment gateways.**

---

## 🔗 Live Deployments & Essential Links

| Resource | Target Link | Description |
| :--- | :--- | :--- |
| 🚀 **Live Web Application Demo** | **[campus-bites-mobile-app.vercel.app/login](https://campus-bites-mobile-app.vercel.app/login)** | Production cross-platform web client deployed on Vercel |
| 🌐 **Live Production API** | **[wmt-assignment-theta.vercel.app/api](https://wmt-assignment-theta.vercel.app/api)** | Serverless Express & MongoDB Atlas backend API |
| 📦 **GitHub Source Repository** | **[JaniduKasuntha/CampusBites-Mobile-App](https://github.com/JaniduKasuntha/CampusBites-Mobile-App)** | Monorepo containing fullstack client and server |

---

## 📌 Executive Summary

Long cafeteria queues, mismatched orders, and communication friction often challenge campus dining. **CampusBites** modernizes university dining by connecting students, food stall operators, and campus administrators into a unified digital ecosystem.

Built with a **Universal React Native (Expo Router)** frontend and an event-driven **Express.js + MongoDB Atlas** backend, CampusBites provides real-time meal ordering, contactless QR verification, interactive geolocation mapping, dual payment channels (online + bank slips), and automated dispute/support ticketing.

---

## 🏗️ Architecture & Technology Blueprint

```
 ┌────────────────────────────────────────────────────────────────────────┐
 │                      Universal Client Layer                            │
 │     Mobile (Android & iOS via React Native)  •  Web (React Native Web) │
 │     Expo Router File-Based Navigation  •  Ant Design Mobile UI         │
 └───────────────────────────────────┬────────────────────────────────────┘
                                     │
                     Axios REST API Calls (JWT Bearer)
                                     │
                                     ▼
 ┌────────────────────────────────────────────────────────────────────────┐
 │                   Serverless Backend API (Vercel)                      │
 │     Express.js Engine  •  Rate Limiting  •  Auth & Role Guard          │
 └───────┬──────────────┬──────────────┬──────────────┬─────────────┬─────┘
         │              │              │              │             │
         ▼              ▼              ▼              ▼             ▼
  ┌────────────┐ ┌─────────────┐ ┌───────────┐ ┌────────────┐ ┌───────────┐
  │ Auth &     │ │ Stalls &    │ │ Orders &  │ │ Reviews &  │ │ Support   │
  │ Profiles   │ │ Menus       │ │ QR Verify │ │ Ratings    │ │ Tickets   │
  └─────┬──────┘ └──────┬──────┘ └─────┬─────┘ └─────┬──────┘ └─────┬─────┘
        │               │              │             │              │
        └───────────────┼──────────────┼─────────────┴──────────────┘
                        ▼              ▼
 ┌─────────────────────────────┐ ┌────────────────────────────────────────┐
 │     MongoDB Atlas Cloud     │ │       Third-Party Cloud Services       │
 │   • Connection Caching      │ │   • Cloudinary (Image & Receipt CDN)   │
 │   • Mongoose ODM Schemas    │ │   • Nodemailer (Transactional Emails)  │
 │   • Indexes for fast lookup │ │   • Leaflet / Map APIs (Geospatial)    │
 └─────────────────────────────┘ └────────────────────────────────────────┘
```

---

## ⭐ Core Engineering Highlights

### 1. 📱 Universal Cross-Platform Codebase
Powered by **Expo SDK 55** and **Expo Router**, CampusBites shares over **95% of its code** between native mobile platforms (Android, iOS) and the browser (React Native Web). Platform-specific features gracefully fall back using dedicated extensions (e.g., `leaflet_map.web.tsx` vs. `stall-location-map-view.tsx`).

### 2. 🔐 Zero-Fraud Contactless QR Pickup Verification
- Upon order completion, customers receive an encrypted, dynamically generated QR code (`react-native-qrcode-svg`).
- Stall owners utilize the integrated in-app hardware camera scanner (`expo-camera` / `OwnerPickupQrScanner`) to authenticate the pickup code instantaneously.
- Eliminates manual receipt checking, food handoff mistakes, and pickup disputes.

### 3. 🗺️ Geospatial Campus Stall Mapping
- Interactive map powered by **Leaflet & React-Leaflet** for web users and **React Native Maps** on mobile devices.
- Allows students to discover stalls, view real-time open/closed business hours, inspect distance metrics, and receive turn-by-turn directions.

### 4. 💳 Flexible Dual-Method Checkout
- **Instant Digital Checkout**: Direct card processing integration.
- **Verified Bank Transfers**: Students can upload bank deposit slips directly to Cloudinary. Receipts queue in an administrative approval table (`PendingBankTransfer`) for manual verification before kitchen dispatch.

### 5. 👥 Multi-Role Campus Workflows
- **Students / Users**: Search meals, filter diets (vegan, halal, vegetarian), order ahead, track statuses (`Pending` $\rightarrow$ `Preparing` $\rightarrow$ `Ready` $\rightarrow$ `Completed`), submit reviews.
- **Stall Owners / Staff**: Real-time kitchen management Kanban, toggle meal availability, manage pricing, scan customer QR codes.
- **Campus Admins**: Approve vendor licenses, oversee dispute tickets, and view platform transaction summaries.

---

## 🛠️ Complete Tech Stack

| Domain | Technology / Service |
| :--- | :--- |
| **Mobile & Web Frontend** | React Native 0.83, React 19, Expo SDK 55, Expo Router, TypeScript |
| **UI Components & Styling** | Ant Design Mobile (`@ant-design/react-native`), React Native Reanimated, Safe Area Context |
| **Maps & Location** | Leaflet 1.9, React-Leaflet 5.0, React Native Maps |
| **Camera & Hardware** | Expo Camera (`expo-camera`), Expo Image Picker, SVG Barcode Engine |
| **Backend Framework** | Node.js, Express.js 4.21, Serverless Vercel Architecture |
| **Database & ODM** | MongoDB Atlas, Mongoose 8.12 (with serverless connection reuse) |
| **Authentication & Security**| JWT (JSON Web Tokens), Bcrypt.js, Role-Based Access Control |
| **Media & File Storage** | Cloudinary CDN via Multer memory uploads |
| **Email & Alerts** | Nodemailer automated notification service |
| **Cloud Hosting** | Vercel (Production Frontend & Serverless Backend) |

---

## 👥 Academic Team & Project Contributions

**Coursework Project**: Web & Mobile Technologies (WMT)  
**Academic Cohort Group**: `Y2-S2-WD-AI-01-02-G11`

| Member | IT Number | Name | Functional Specialization |
| :--- | :---: | :--- | :--- |
| **Member 1** | `IT24102257` | Senadheera P.V.S.T. | Support Ticket & Helpdesk Management |
| **Member 2** | `IT24103522` | Dolamulla H.D.K.P.D. | Meals & Nutritional Catalog Management |
| **Member 3** | `IT24101236` | **Rajapaksha R.A.J.K.** | **Reviews & Ratings Engine, Core Fullstack Integration** |
| **Member 4** | `IT24101981` | Nandanayaka H.P.N.M. | Stall Owner & Vendor Logistics Management |
| **Member 5** | `IT24102082` | Kavishka P. H. K. D. | Payment Gateways & Bank Transfer Verification |
| **Member 6** | `IT24104192` | Weerasooriya W.H.M.S.P. | Order Processing Lifecycle & Real-time Tracking |

---

## 📡 Backend API Endpoints (Summary)

Base Route: `/api`

| Endpoint | Method | Purpose |
| :--- | :---: | :--- |
| `/api/auth/register` | `POST` | User & vendor registration |
| `/api/auth/login` | `POST` | Issues signed JWT token |
| `/api/stalls` | `GET/POST/PUT` | Stall profiles, locations, operating hours |
| `/api/meals` | `GET/POST/PUT/DELETE` | Menu catalog CRUD, pricing, availability |
| `/api/orders` | `GET/POST/PUT` | Order dispatch, status updates, QR generation |
| `/api/payments` | `GET/POST` | Payment verification and order linkage |
| `/api/pending-bank-transfers`| `GET/POST/PUT` | Bank deposit slip approval workflow |
| `/api/reviews` | `GET/POST` | Star ratings, textual reviews, and metrics |
| `/api/support-tickets` | `GET/POST/PUT` | Customer support ticket threads and replies |
| `/api/uploads` | `POST` | Cloudinary multipart image upload |

---

## 🚀 Local Development Setup

### 1. Clone the Monorepo
```bash
git clone https://github.com/JaniduKasuntha/CampusBites-Mobile-App.git
cd CampusBites-Mobile-App
```

### 2. Configure & Run Backend Server
```bash
cd backend
npm install

# Create environment file (.env)
# Required variables:
# PORT=5000
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret_key
# CLOUDINARY_CLOUD_NAME=your_cloud_name
# CLOUDINARY_API_KEY=your_api_key
# CLOUDINARY_API_SECRET=your_api_secret

npm run dev
```

### 3. Configure & Run Frontend Application
```bash
cd ../frontend
npm install

# Start development bundler
npx expo start

# Run specifically on Web:
npm run web

# Run on Android / iOS Simulator:
npm run android
npm run ios
```

---

## 🚢 Production Deployment

- **Backend on Vercel**: Configured with [`backend/vercel.json`](./backend/vercel.json) as a serverless Node.js lambda.
- **Frontend on Vercel**: Exported via `npx expo export --platform web` and served via [`frontend/vercel.json`](./frontend/vercel.json).
- **Live Demo Available**: [https://campus-bites-mobile-app.vercel.app/login](https://campus-bites-mobile-app.vercel.app/login)
