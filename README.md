# Boutigue frontend

React, Vite and Tailwind CSS storefront with an inventory administration interface.

## Run locally

1. Install a Node.js version supported by Vite 8 (Node.js 20.19+ or 22.12+).
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `VITE_API_URL` to your backend base URL. The example port is illustrative. If unset, the existing API configuration uses its original hosted default.
4. Run `npm run dev`.

Run `npm run build` for a production build.

## Routes

- / — storefront
- /collection — product collection
- /collection/:id — product details from navigation state
- /login and /register — account forms
- /admindashboard — inventory dashboard
- /admindadd — add collection form

The original API service and image URL helpers are retained. Dashboard totals are calculated from the collection response. Product details require navigation state, as in the original frontend. The original .env was excluded from the archive. Reuse your existing local configuration if needed.