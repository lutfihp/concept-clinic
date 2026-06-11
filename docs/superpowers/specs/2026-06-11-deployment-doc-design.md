# Deployment Documentation — Design Spec

**Date:** 2026-06-11  
**Project:** Noire Clinic (concept-clinic)  
**Scope:** Write `deployment.md` at the project root — a reusable step-by-step guide for building and deploying this static Next.js site to a VPS via FileZilla.

---

## Output

A single file: `deployment.md` at the project root, committed to git.

It is a human-readable operational runbook, not a script. The user follows it manually.

---

## Document Structure

### Section 1: Prerequisites

Placeholders the user must fill in before using the doc:

| Placeholder | Example |
|---|---|
| `YOUR_SUBDOMAIN` | `concept.codading.com` |
| `YOUR_VPS_IP` | `123.45.67.89` |
| `YOUR_SSH_USER` | `ubuntu` |

### Section 2: First-Time Server Setup *(run once)*

Steps performed over SSH on the VPS:

1. **Create web root and set ownership**
   ```bash
   sudo mkdir -p /var/www/concept-clinic
   sudo chown -R www-data:www-data /var/www/concept-clinic
   sudo chmod -R 755 /var/www/concept-clinic
   ```

2. **Create nginx server block** at `/etc/nginx/sites-available/concept-clinic`:
   ```nginx
   server {
       listen 80;
       listen [::]:80;
       server_name YOUR_SUBDOMAIN;

       root /var/www/concept-clinic;
       index index.html;

       location / {
           try_files $uri $uri/ =404;
       }

       location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }
   ```
   Note: `try_files $uri $uri/ =404` works with Next.js `trailingSlash: true` — each route generates a directory with `index.html` inside.

3. **Enable the site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/concept-clinic /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

4. **Run certbot for SSL**
   ```bash
   sudo certbot --nginx -d YOUR_SUBDOMAIN
   ```
   Certbot rewrites the nginx block automatically to add HTTPS (443) and redirect HTTP → HTTPS.

5. **Final reload**
   ```bash
   sudo systemctl reload nginx
   ```

### Section 3: Build & Deploy Workflow *(repeat for every update)*

Steps performed locally then via FileZilla:

1. Make code changes locally
2. Run `npm run build` — output lands in `out/`
3. Open FileZilla, connect to VPS via SFTP:
   - Host: `sftp://YOUR_VPS_IP`
   - Username: `YOUR_SSH_USER`
   - Port: `22`
4. Navigate to `/var/www/concept-clinic` on the remote panel
5. **Delete all existing remote files** (select all → delete) to avoid stale files from renamed or removed pages
6. Upload the entire **contents** of the local `out/` folder (not the `out/` folder itself — its contents)
7. No nginx restart needed — static files are served directly

---

## Key Technical Notes

- `next.config.ts` uses `output: 'export'` + `trailingSlash: true` + `images: { unoptimized: true }` — these are already set correctly for static VPS deployment
- `trailingSlash: true` means each page is `page-name/index.html`, so nginx `$uri/` resolves correctly
- The `out/` directory is gitignored — it must be built fresh locally each time
- No server-side rendering, no Node.js required on the VPS
