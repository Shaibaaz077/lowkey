# LOWKEY: skincare and beauty store (Next.js)

## Run
    npm install
    npm run dev        # http://localhost:3000

## Features
Home, shop (category filter, search, sort), product pages, bag, wishlist,
demo checkout with validation, saved in localStorage, responsive.

## Where things are
| File | What it does |
|---|---|
| lib/products.js | All products and price formatting |
| components/StoreProvider.jsx | Cart and wishlist state (React Context) |
| app/shop/ShopClient.jsx | Filter, search, sort |
| app/product/[slug]/page.jsx | Product page (dynamic route) |
| app/checkout/page.jsx | Form validation |
| app/globals.css | Colours and all styling |

Product images are 3D renders (made in Blender) in public/products, served through next/image. No backend or payment: it is a demo.

## Interview prep: likely changes
- **Add a product:** copy an object in lib/products.js, give it a new slug, and add public/products/<slug>.webp (800x1040).
- **Change a colour:** edit the variables at the top of app/globals.css.
- **Free shipping limit:** `shipping` in StoreProvider.jsx (also the header banner text).
- **New sort option:** add an `<option>` and an `if` in ShopClient.jsx.
- **Discount code:** add state in cart page or provider, subtract from total.

## Be ready to explain
- **Server vs client components:** files with "use client" use state or browser APIs.
- **Context:** shares the bag across pages without passing props.
- **`ready` flag:** localStorage is read after mount, avoiding hydration mismatch.
- **generateStaticParams:** pre-builds each product page.
- **Suspense on shop:** needed because of useSearchParams.
