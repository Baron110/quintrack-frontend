# QUIN-TRACK frontend

Production hosting: Railway, service `quintrack-frontend` in the existing QUIN-TRACK project.

- Railway URL: https://quintrack-frontend-production.up.railway.app
- Start: `npm start` (Node 22 or newer, port from `PORT`, default 3000).
- Health endpoint: `/health`.
- Checks: `node test/server.test.js` and `node test/ui.test.js`.
- The Dockerfile serves only public pages and browser scripts. The Git repository, tests, and environment files are not public.
- GitHub `main` updates deploy automatically to the Railway service.
- The existing API remains https://quintrack-backend.onrender.com.

## Domain cutover

In Namecheap Advanced DNS for `quintrackship.online`, replace the web routing records with:

| Type | Host | Value |
| --- | --- | --- |
| CNAME | www | 4m5le9vq.up.railway.app |
| ALIAS | @ | hfihu68n.up.railway.app |

Remove conflicting web A/AAAA/CNAME/redirect records for the same host. Preserve email and other unrelated records. Both custom domains are already attached to the Railway frontend. DNS propagation and Railway certificate issuance must complete before the custom domains serve the new site.
