# Hotel Pak Heritage — Website (React + Vite)

## Chalane ka tareeqa
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files -> dist/
```

## Pages
| URL | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/rooms` | Saare rooms + policies |
| `/rooms/:slug` | Har room ka alag page (photos, amenities, booking form) |
| `/restaurant` | Shahjahan Restaurant |
| `/gallery` | Gallery |
| `/blog` | Blog list (category filter) |
| `/blog/:slug` | Blog article |
| `/contact` | Booking form, contact, FAQ, map |

## Content kahan badlein
- **Hotel info, rooms, policies, menu, facilities, photos:** `src/data/hotel.js`
- **Blog posts:** `src/data/blog.js` (naya post = array mein naya object)

Jahan `TODO` likha hai woh client se confirm karna hai:
- WhatsApp number (abhi placeholder `923000000000` hai, is liye booking buttons abhi kaam nahi karein ge)
- Room rates (`price`), room size (`size`), amenities
- Policies, menu dishes aur timings, facilities, email, social links
- Nearby distances (lagbhag hain)
- Photos abhi Unsplash placeholder hain. Asli photos `public/images/` mein daal kar path `'/images/room1.jpg'` likh dein
- Reviews sample hain. Google se asli reviews daal kar `DEMO_MODE = false` kar dein

## Structure
- `src/pages/`: har page
- `src/components/`: sections jo pages mein reuse hote hain
- `src/index.css`: theme colors (`:root` variables) aur saari styling
- Smooth scroll: Lenis (`src/lib/lenis.js`) · Animations: `Reveal.jsx`
- Booking aur contact forms WhatsApp par pre-filled message bhejte hain

## Deploy
`dist/` folder ko Vercel ya Netlify par upload kar dein. `vercel.json` aur `public/_redirects` pehle se maujood hain, is liye `/rooms/deluxe-room` jaise links refresh karne par bhi kaam karein ge.
