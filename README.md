<div align="center">

# 🌍 WanderLust

**A full-stack accommodation marketplace & reservation platform built with Node.js, Express, MongoDB Atlas, EJS, and Bootstrap.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)](https://wanderlust-7xjh.onrender.com/listings)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB%20Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Bootstrap](https://img.shields.io/badge/Bootstrap%205-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

</div>

---

## 📌 Overview

**WanderLust** is an end-to-end Airbnb-inspired web application where travelers can discover stays by category or destination, inspect interactive maps and guest reviews, and book properties with real-time **date-overlap conflict prevention** and automatic **18% GST pricing**. Hosts can publish, edit, and manage their listings and track incoming reservations from a unified dashboard.

> **Live Application:** [https://wanderlust-7xjh.onrender.com/listings](https://wanderlust-7xjh.onrender.com/listings)
>
> *Note: Hosted on Render's free tier — the first request after inactivity may take ~45 seconds to wake up.*

---

## 📸 Screenshots

| Listings Grid & Category Filters | Reviews & Interactive Mapbox Map |
| :---: | :---: |
| ![WanderLust Listings Grid](docs/screenshots/listings.png) | ![WanderLust Reviews and Map](docs/screenshots/reviews-map.png) |

---

## ✨ Key Features

### 1. Booking & Date-Overlap Conflict Prevention

- **Smart Flatpickr Calendar:** Dynamically greys out already-confirmed booking ranges while keeping same-day check-out/check-in handovers open for back-to-back stays.
- **Timezone-Safe Formatting:** Uses a custom `toLocal` formatter inside EJS to prevent UTC/IST offset bugs when serializing MongoDB dates for the browser calendar.
- **Live Stay & Tax Calculator:** Instantly previews night count, base cost, **18% GST**, and final total as dates change—clearing stale check-out selections automatically if check-in moves forward.
- **Multi-Layer Validation:** Enforces valid date ranges across **Flatpickr (UI)**, **Joi (`schema.js`)**, and **controller-level MongoDB conflict queries** before saving a reservation.

### 2. My Bookings Dashboard

- **Dual Views:** Displays **Your Trips** (as a guest) and **Reservations on Your Listings** (as a host) under `/bookings`.
- **One-Click Cancellation:** Guests can cancel confirmed bookings via a `PATCH` request, immediately freeing those dates on the listing calendar for other users.

### 3. Listings, Discovery & Reviews

- **Full CRUD Lifecycle:** Authenticated hosts can create, update, and delete listings with ownership verification middleware.
- **11 Category Filters & Search:** Filter stays across _Trending, Rooms, Iconic Cities, Mountains, Castles, Amazing Pools, Camping, Farms, Arctic, Boats,_ and _Beach_, plus search by title, location, or country.
- **Tax Toggle:** Switch between base nightly rates and GST-inclusive pricing across the listings grid.
- **Star-Rated Reviews:** Guests can leave and delete their own reviews using `starability` ratings tied directly to their Passport user accounts.

### 4. Security, Media & Maps

- **Authentication:** Session-based authentication with **Passport.js** (`passport-local-mongoose`) and protected route middleware.
- **Cloud Media:** Seamless image upload and storage powered by **Cloudinary** and **Multer**.
- **Interactive Geocoding:** Converts listing locations into coordinates and renders interactive pin maps with **Mapbox**.

---

## 🛠️ Tech Stack

| Layer                 | Technologies                                         |
| :-------------------- | :--------------------------------------------------- |
| **Backend**           | Node.js, Express.js, MVC Architecture                |
| **Database**          | MongoDB Atlas, Mongoose                              |
| **Frontend**          | EJS (`ejs-mate`), Bootstrap 5, Flatpickr, Custom CSS |
| **Validation & Auth** | Joi, Passport.js, Express Session (`connect-flash`)  |
| **Cloud & APIs**      | Cloudinary, Mapbox GL JS & Geocoding API             |
| **Deployment**        | GitHub, Render                                       |

---

## 📂 Project Structure

```text
WanderLust/
├── controllers/        # Route handlers (listings, bookings, reviews, users)
├── models/             # Mongoose schemas (Listing, Booking, Review, User)
├── routes/             # Express routers
├── views/              # EJS templates (layouts, includes, listings, bookings, users)
├── public/             # Static CSS & client-side JS (map.js, script.js)
├── utils/              # ExpressError & wrapAsync helpers
├── cloudConfig.js      # Cloudinary storage configuration
├── middleware.js       # Auth, ownership & Joi validation middleware
├── schema.js           # Joi validation schemas
└── app.js              # Entry point & server configuration
```

---

## 🔌 Core Routes

| Method  | Endpoint                      | Description                                                   |
| :------ | :---------------------------- | :------------------------------------------------------------ |
| `GET`   | `/listings`                   | View all listings (supports `?category=` and `?q=` search)    |
| `POST`  | `/listings`                   | Create a new listing (Auth required)                          |
| `GET`   | `/listings/:id`               | Listing details, Mapbox map, reviews & Flatpickr booking card |
| `POST`  | `/listings/:id/bookings`      | Create a booking with overlap & GST checks (Auth required)    |
| `GET`   | `/bookings`                   | My Bookings dashboard for guests and hosts (Auth required)    |
| `PATCH` | `/bookings/:bookingId/cancel` | Cancel a confirmed booking (Auth required)                    |
| `POST`  | `/listings/:id/reviews`       | Add a review to a listing (Auth required)                     |

---

## 🚀 Run Locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/poojagurjar03/WanderLust.git
   cd WanderLust
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:

   ```env
   ATLASDB_URL=your_mongodb_atlas_connection_string
   SECRET=your_session_secret
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   MAP_TOKEN=your_mapbox_access_token
   ```

4. **Start the server**
   ```bash
   nodemon app.js
   ```
   Visit `http://localhost:8080/listings`.

---

## 🗺️ Roadmap

- [ ] **Geo-Radius Search & Dynamic Pricing** based on location proximity and demand
- [ ] **AI Vibe & Itinerary Concierge** with automated review sentiment summaries

---

## 👩‍💻 Author

**Pooja Gurjar**

- GitHub: [@poojagurjar03](https://github.com/poojagurjar03)
- Project: [WanderLust Live](https://wanderlust-7xjh.onrender.com/listings)
