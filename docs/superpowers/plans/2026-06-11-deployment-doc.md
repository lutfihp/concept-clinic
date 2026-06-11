# Deployment Documentation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Write `deployment.md` at the project root — a complete, reusable runbook for building this static Next.js site locally and deploying it to a VPS via FileZilla, including first-time nginx + certbot setup.

**Architecture:** Single markdown file at the project root. Two sections: (1) one-time server setup over SSH, (2) recurring build-and-upload workflow. Uses placeholders for user-specific values (subdomain, VPS IP, SSH user).

**Tech Stack:** Next.js static export, nginx, certbot, FileZilla (SFTP)

---

### Task 1: Write deployment.md

**Files:**
- Create: `deployment.md`

- [ ] **Step 1: Create the file with the full content below**

  Create `deployment.md` at the project root with this exact content:

  ````markdown
  # Deployment Guide — Noire Clinic

  Static site built with Next.js (`output: 'export'`). No server-side rendering — nginx serves the pre-built HTML files directly.

  ---

  ## Before You Begin

  Fill in these values wherever you see them in this guide:

  | Placeholder | Your value |
  |---|---|
  | `YOUR_SUBDOMAIN` | e.g. `concept.codading.com` |
  | `YOUR_VPS_IP` | e.g. `123.45.67.89` |
  | `YOUR_SSH_USER` | e.g. `ubuntu` or `root` |

  ---

  ## Part 1: First-Time Server Setup

  *Run these steps once when setting up a new server or subdomain.*

  ### 1.1 SSH into your VPS

  ```bash
  ssh YOUR_SSH_USER@YOUR_VPS_IP
  ```

  ### 1.2 Create the web root directory

  ```bash
  sudo mkdir -p /var/www/concept-clinic
  sudo chown -R www-data:www-data /var/www/concept-clinic
  sudo chmod -R 755 /var/www/concept-clinic
  ```

  ### 1.3 Create the nginx server block

  ```bash
  sudo nano /etc/nginx/sites-available/concept-clinic
  ```

  Paste the following content:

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

  Save and exit (`Ctrl+X`, then `Y`, then `Enter`).

  > **Note:** `try_files $uri $uri/ =404` works correctly with this site because Next.js is configured with `trailingSlash: true` — each page is built as `page-name/index.html`, so nginx resolves `$uri/` to the correct file.

  ### 1.4 Enable the site and test nginx config

  ```bash
  sudo ln -s /etc/nginx/sites-available/concept-clinic /etc/nginx/sites-enabled/
  sudo nginx -t
  ```

  Expected output:
  ```
  nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
  nginx: configuration file /etc/nginx/nginx.conf test is successful
  ```

  ```bash
  sudo systemctl reload nginx
  ```

  ### 1.5 Issue SSL certificate with certbot

  ```bash
  sudo certbot --nginx -d YOUR_SUBDOMAIN
  ```

  Follow the prompts. Certbot will automatically rewrite your nginx config to add HTTPS (port 443) and redirect HTTP → HTTPS.

  ### 1.6 Reload nginx after certbot

  ```bash
  sudo systemctl reload nginx
  ```

  Your subdomain is now live with HTTPS. Visit `https://YOUR_SUBDOMAIN` — you'll see a 404 until you upload files in Part 2.

  ---

  ## Part 2: Build & Deploy

  *Repeat these steps every time you make changes and want to redeploy.*

  ### 2.1 Make your changes locally

  Edit source files under `src/` as needed.

  ### 2.2 Build the static site

  Run in the project root on your local machine:

  ```bash
  npm run build
  ```

  This produces the `out/` folder containing all static HTML, CSS, JS, and assets.

  ### 2.3 Open FileZilla and connect to the VPS

  - **Host:** `sftp://YOUR_VPS_IP`
  - **Username:** `YOUR_SSH_USER`
  - **Password:** *(your SSH password, or leave blank if using key auth)*
  - **Port:** `22`

  Click **Quickconnect**.

  > **Tip — SSH key auth:** If your VPS uses SSH keys instead of a password, go to **Edit → Settings → Connection → SFTP** and add your private key file before connecting.

  ### 2.4 Navigate to the remote web root

  In the **Remote site** panel on the right, navigate to:

  ```
  /var/www/concept-clinic
  ```

  ### 2.5 Delete all existing remote files

  Select all files and folders inside `/var/www/concept-clinic` and delete them.

  > **Why delete first?** Next.js renames and hashes asset files on each build. Uploading without deleting leaves old files behind, which wastes disk space and can cause stale cache issues.

  ### 2.6 Upload the new build

  In the **Local site** panel on the left, navigate to your project's `out/` folder.

  Select **all contents** inside `out/` (not the `out/` folder itself — its contents: `index.html`, `_next/`, `articles/`, `images/`, etc.) and drag them into the remote `/var/www/concept-clinic` panel.

  Wait for all transfers to complete.

  ### 2.7 Verify

  Open `https://YOUR_SUBDOMAIN` in a browser. The site should load with the updated content.

  No nginx restart is required — nginx serves static files directly and picks up new files immediately.

  ---

  ## Troubleshooting

  | Symptom | Likely cause | Fix |
  |---|---|---|
  | 404 on all pages | Files not in `/var/www/concept-clinic` | Re-upload the `out/` contents |
  | 404 on article pages only | Uploaded `out/` folder itself instead of its contents | Move files up one level on the remote |
  | SSL certificate error | Certbot not run, or domain DNS not pointing to VPS | Check DNS propagation; re-run certbot |
  | Old content still showing | Browser cache | Hard-refresh (`Ctrl+Shift+R`) |
  | nginx won't reload | Config syntax error | Run `sudo nginx -t` to find the error |
  ````

- [ ] **Step 2: Verify the file exists and is not empty**

  ```bash
  wc -l deployment.md
  ```

  Expected: more than 100 lines.

- [ ] **Step 3: Commit**

  ```bash
  git add deployment.md
  git commit -m "docs: add VPS deployment guide"
  ```

- [ ] **Step 4: Push to GitHub**

  ```bash
  git push
  ```

  Expected: `main` pushed to `origin/main` successfully.
