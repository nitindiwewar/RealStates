# Horizon Estates — Modern Real Estate Static Website

A modern, responsive static real estate web application built with **React.js**, **Tailwind CSS v4**, **React Router**, and **Lucide React**. Designed with a warm architectural palette (pure white, warm stone, deep charcoal, and terracotta accents), featuring a full-width hero carousel, filterable projects, multi-image property galleries, and validated contact forms powered by local static data.

## Features

- **Homepage (`Home.jsx`)**: Full-bleed hero banner with integrated property search filter, featured properties grid, interactive property categories, Why Choose Us highlights, client testimonials, and CTA banner.
- **Property Listings (`Properties.jsx`)**: Responsive grid of residential listings with live filtering by transaction type (Buy / Rent), city/location, property type, minimum & maximum price, and price sorting (Low to High / High to Low).
- **Property Details (`PropertyDetails.jsx`)**: Dynamic routing (`/properties/:id`), interactive multi-photo gallery, complete property address, specifications (bedrooms, bathrooms, area, year built), amenities checklist, and a validated **Contact Agent** inquiry modal.
- **About Us (`About.jsx`)**: Company story, key performance statistics, mission & vision cards, and service pillars.
- **Contact Us (`Contact.jsx`)**: Office contact details paired with a validated inquiry form (Name, Email, Phone, Message).

## Project Structure

```text
public/
  images/               # Local property exterior & interior photography
src/
  components/
    Navbar.jsx          # Responsive navigation bar & mobile menu drawer
    Footer.jsx          # Company footer with quick links & contact info
    Hero.jsx            # Homepage hero banner with search integration
    PropertyCard.jsx    # Reusable listing card & price formatter
    SearchFilter.jsx    # Reusable search & filter bar (hero + listings variants)
  pages/
    Home.jsx            # Homepage
    Properties.jsx      # Filterable & sortable property listings page
    PropertyDetails.jsx # Dynamic property details & agent inquiry modal
    About.jsx           # About Us page
    Contact.jsx         # Contact Us page with frontend validation
  data/
    properties.js       # Static property listings, locations, types & testimonials
  App.jsx               # Router configuration & scroll restoration
  main.jsx              # Application entry point
  index.css             # Global theme variables & responsive styling
```

## Tech Stack

- **React 19** (Functional Components & Hooks: `useState`, `useEffect`, `useMemo`)
- **Tailwind CSS v4** (`@tailwindcss/vite` + custom `@theme` tokens in `src/index.css`)
- **React Router DOM 7** (`BrowserRouter`, `Routes`, `Route`, `useParams`, `useSearchParams`)
- **Lucide React** (Modern vector icons)
- **Vite** (Fast development server & production bundler)

## Installation & Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open the local URL printed in the terminal (typically `http://localhost:5173`).

3. **Build for production:**

   ```bash
   npm run build
   ```

4. **Preview the production build:**

   ```bash
   npm run preview
   ```
