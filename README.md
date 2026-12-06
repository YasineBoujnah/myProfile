# Ahmed Yassine Boujnah — Developer Portfolio & Stage PFE CV

Personal portfolio website and Stage PFE CV built from verified GitHub (`YasineBoujnah`) and LinkedIn (`yasine-boujnah-825601342`) profile data.

## Files

- `index.html` / `styles.css` / `script.js` — Responsive portfolio website featuring About, Skills, Filterable GitHub Projects (with live Vercel & GitHub Pages demo links), ISET Sousse Education, and a Contact Form routed to `yassineboujnah567@gmail.com`.
- `server.js` / `package.json` / `.env.example` — Lightweight Node.js server providing static hosting plus a `POST /api/contact` Gmail SMTP endpoint via `nodemailer`.
- `cv.html` — Print-ready single-page Stage PFE CV matching your reference layout with clickable links for your website, email, LinkedIn, GitHub, and live projects.
- `assets/Ahmed_Yassine_Boujnah_CV_Stage_PFE.pdf` — Exported 1-page A4 PDF version of the Stage PFE CV.

## Email Contact Delivery Options

`script.js` supports three delivery methods automatically (and includes instant **Gmail Web Compose**, **Mail App**, and **Copy Message** buttons):

### Option A — Free Static Delivery on GitHub Pages / Vercel (Web3Forms, 15 seconds)
1. Go to [https://web3forms.com/#start](https://web3forms.com/#start), enter `yassineboujnah567@gmail.com`, and copy the free Access Key emailed to you.
2. Paste it into `WEB3FORMS_ACCESS_KEY` at the top of `script.js`:
   ```js
   const WEB3FORMS_ACCESS_KEY = "your-access-key-here";
   ```
3. Push to GitHub (`https://github.com/YasineBoujnah/myProfile`) and enable **Settings → Pages → Deploy from branch `main` / `(root)`** (or import on Vercel) — your portfolio will be live at `https://yasineboujnah.github.io/myProfile/`.

### Option B — Direct Gmail SMTP Backend (`server.js`)
1. Run `npm install` in this folder.
2. Copy `.env.example` to `.env` and add a 16-character [Google App Password](https://myaccount.google.com/apppasswords) for `yassineboujnah567@gmail.com`.
3. Run `npm start` and open `http://127.0.0.1:4173`. `POST /api/contact` will deliver emails directly via Gmail SMTP.

## Customizing the CV (`cv.html`)

If you deploy to a custom URL (other than `https://yasineboujnah.github.io/myProfile`) or want to add a phone number to the CV header, edit `cv.html` and click **Print / Save as PDF** (or re-run headless Chrome `--print-to-pdf`).
