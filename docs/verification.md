# Verification

Run `npm test` at the root for connection lifecycle tests. Build with `docker build -t nexchat .`. Set backend/.env to use a reachable MongoDB service and matching production client origin. Run `docker run --env-file backend/.env -e NODE_ENV=production -p 3000:3000 nexchat`.

Open two tabs as one recipient and a private window as another account. Send a message, close one recipient tab, and send again. Verify presence and delivery on the remaining tab. Future work includes cross-instance presence and automated browser checks.
