# SnapCart

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![NextAuth.js](https://img.shields.io/badge/NextAuth.js-000000?style=for-the-badge&logo=auth0&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-0C2451?style=for-the-badge&logo=razorpay&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)

</div>

SnapCart is a full-stack grocery delivery application built with Next.js. It supports customer shopping, admin inventory management, delivery assignment, online payments, AI-assisted product help, and real-time order tracking.

## Core Modules

- Customer app for browsing groceries, cart management, checkout, payments, and order tracking.
- Admin dashboard for managing grocery items, orders, and delivery assignments.
- Delivery dashboard for accepting assigned orders and updating delivery progress.
- Socket.IO server for live delivery location, chat, and real-time order events.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS, Redux Toolkit |
| Backend | Next.js API Routes, Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | NextAuth.js, Google OAuth |
| Real-time | Socket.IO |
| Payments | Razorpay |
| Media | Cloudinary |
| Maps | Leaflet, React Leaflet |
| AI | Google Gemini API |
| Email | Nodemailer, SMTP |

## Project Structure

```text
.
|-- snapcart/
|   |-- src/app/          # Next.js pages and API routes
|   |-- src/components/   # Reusable UI components
|   |-- src/models/       # Mongoose schemas
|   |-- src/redux/        # Client state management
|   |-- src/lib/          # Database, socket, mail, and utility code
|   `-- package.json      # Main application scripts and dependencies
|-- socketServer/
|   |-- index.js          # Express and Socket.IO server
|   `-- package.json      # Socket server dependencies
`-- README.md
```

## Environment Variables

Create `snapcart/.env.local` with the required values:

```env
MONGODB_URL=
AUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
NEXT_PUBLIC_RAZORPAY_KEY_ID=
NEXT_BASE_URL=http://localhost:3000
NEXT_PUBLIC_SOCKET_SERVER=http://localhost:4000
GEMINI_API_KEY=
EMAIL=
PASS=
```

Create `socketServer/.env`:

```env
PORT=4000
NEXT_BASE_URL=http://localhost:3000
```

## Run Locally

Install and start the Next.js app:

```bash
cd snapcart
npm install
npm run dev
```

Install and start the Socket.IO server in a separate terminal:

```bash
cd socketServer
npm install
npm run dev
```

Application URL:

```text
http://localhost:3000
```

Socket server URL:

```text
http://localhost:4000
```

## Available Scripts

Main app:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

Socket server:

```bash
npm run dev
```

## User Roles

- `user`: browses groceries, places orders, makes payments, and tracks delivery.
- `admin`: manages grocery items, orders, and delivery assignments.
- `delivery`: accepts assigned orders and updates delivery status.

## Notes

- The Next.js app and Socket.IO server must both be running for real-time tracking and chat.
- Admin access is role-based and should be assigned in the database.
- Keep all secrets in environment files and do not commit them to version control.
