# Christie's Place Website

Astro static site for **Christie's Place** — non-medical senior supportive living in Las Vegas, NV.

**Owner:** Christie Falk  
**Phone:** (725) 577-6511  
**Email:** manny.barela2026@gmail.com  
**Address:** 105 S Cimarron Rd, Las Vegas, NV 89145  
**Domain:** https://christiesplacevegas.com (GoDaddy)  
**GitHub:** https://github.com/mblv89117/christiesplace

---

## Quick Start

```bash
cd christies-place-website
npm install
cp .env.example .env
npm run dev
```

Visit http://localhost:4321

---

## Setup Before Launch

### 1. Contact Form (Formspree)

1. Create a free account at [formspree.io](https://formspree.io)
2. Create a form with notification email: `manny.barela2026@gmail.com`
3. Copy the form ID (e.g. `xyzabcde`)
4. Add to `.env`:
   ```
   FORMSPREE_FORM_ID=your-form-id
   ```

### 2. Analytics (Optional but Recommended)

```bash
# .env
GA4_MEASUREMENT_ID=G-XXXXXXXXXX
CLARITY_PROJECT_ID=XXXXXXXXXX
```

### 3. Google Business Profile Review Link

After GBP is verified, add the review URL to `.env`:
```
GBP_REVIEW_URL=https://g.page/r/XXXXX/review
```

### 4. Update Availability

Edit `CURRENT_AVAILABILITY` in `.env` when rooms open or fill.

---

## Build & Deploy

```bash
npm run build    # Output in ./dist/
npm run preview  # Test production build locally
```

### Deploy to Cloudflare Pages (Recommended — Free)

**Repo:** [github.com/mblv89117/christiesplace](https://github.com/mblv89117/christiesplace)

1. Push this folder to GitHub (if not already):
   ```bash
   git remote add origin https://github.com/mblv89117/christiesplace.git
   git push -u origin main
   ```
2. [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. Select **mblv89117/christiesplace**
4. Build settings:

   | Setting | Value |
   |---------|--------|
   | Production branch | `main` |
   | Framework preset | **Astro** |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

5. Environment variables (Production):

   | Variable | Value |
   |----------|--------|
   | `SITE_URL` | `https://christiesplacevegas.com` |
   | `NODE_VERSION` | `20` |
   | `FORMSPREE_FORM_ID` | *(after Formspree setup)* |
   | `CURRENT_AVAILABILITY` | `2` |

6. **Save and Deploy**
7. **Custom domains** → add `christiesplacevegas.com` and `www.christiesplacevegas.com`
8. Point GoDaddy nameservers to Cloudflare (recommended) — see below

### GoDaddy DNS (christiesplacevegas.com)

After deploying to Cloudflare Pages or Netlify, update DNS in GoDaddy:

**Option A — Cloudflare Pages (recommended)**
1. Add `christiesplacevegas.com` as a custom domain in Cloudflare Pages
2. In GoDaddy → DNS, update records as Cloudflare instructs (usually):
   - `@` → CNAME to `[your-project].pages.dev` (or A records if provided)
   - `www` → CNAME to `[your-project].pages.dev`
3. Enable SSL in Cloudflare (automatic)

**Option B — Netlify**
1. Add custom domain in Netlify dashboard
2. In GoDaddy, set `@` and `www` CNAME to your Netlify URL

**Option C — VPS / SSH hosting**
1. In GoDaddy, set `@` A record to your server IP
2. Set `www` CNAME to `christiesplacevegas.com`

Lower TTL to 300 before changing records. Propagation may take up to 48 hours.

### Deploy via SSH/rsync

See [../christies-place-launch-system/deployment/ssh-implementation-protocol.md](../christies-place-launch-system/deployment/ssh-implementation-protocol.md)

```bash
npm run build
rsync -avz --delete \
  -e "ssh -i $SSH_KEY_PATH -p $SSH_PORT" \
  ./dist/ "$SSH_USER@$SSH_HOST:$REMOTE_WEB_ROOT/"
```

---

## Pages

| Page | URL |
|------|-----|
| Home | `/` |
| About | `/about` |
| Services | `/services` |
| Senior Living Home | `/services/senior-living-home` |
| Meals & Daily Support | `/services/meals-daily-support` |
| Transportation | `/services/transportation-companionship` |
| Pricing | `/pricing` |
| Reviews | `/reviews` |
| FAQ | `/faq` |
| Location | `/location` |
| Contact | `/contact` |
| Thank You | `/thank-you` |
| Privacy Policy | `/privacy-policy` |

---

## Still Needed from Client

- [ ] Professional photos (exterior, living room, kitchen, bedroom, activities)
- [ ] Owner headshot for About page
- [ ] Confirm current room availability count
- [ ] Google Business Profile setup + review link
- [x] Domain: christiesplacevegas.com (GoDaddy)
- [ ] GoDaddy DNS pointed to hosting
- [ ] Real testimonials (with permission)

---

## Launch System Reference

Full marketing, SEO, and traffic plan: [../christies-place-launch-system/](../christies-place-launch-system/)
