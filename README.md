# NFC Next.js App

Minimal Next.js (App Router) sample that demonstrates reading and writing NFC tags using the Web NFC API.

Important notes:
- Web NFC is currently available in Chromium-based browsers on Android (Chrome) behind secure contexts (HTTPS or localhost).
- You must open this app on a supported browser (e.g., Chrome for Android) to access NFC hardware.

Run locally:

```bash
cd /home/noname/Desktop/yefetene
npm install
npm run dev
```

Open `http://localhost:3000` from a supported browser on Android or through remote device debugging.

HTTPS dev server (recommended for Web NFC)

Web NFC requires a secure origin (HTTPS). To run the dev server over HTTPS you can create locally-trusted certs using `mkcert` and start the provided secure server.

1. Install `mkcert` (platform instructions at https://github.com/FiloSottile/mkcert)

2. Create a `certs` folder and generate cert + key. Include your machine LAN IP so the certificate is valid when accessed from your phone. Replace `10.152.85.246` with your LAN IP if different.

```bash
cd /home/noname/Desktop/yefetene
mkdir -p certs
# include localhost, loopback and your LAN IP
mkcert -key-file ./certs/localhost.key -cert-file ./certs/localhost.crt localhost 127.0.0.1 ::1 10.152.85.246
```

3. Start the HTTPS dev server:

```bash
npm run dev:https
```

4. On your phone open: `https://10.152.85.246:3000` (use the LAN IP you generated the cert for).

Notes about trusting the cert on mobile:
- `mkcert` usually installs a local CA trust on the machine where it runs. To trust the dev certificate on your phone you may need to export and install the `mkcert` root CA onto the mobile device (Android requires installing user certificates and may need additional steps).
- If you can't trust the cert on the phone, consider using an HTTPS tunnel like `ngrok` (easier: `ngrok http 3000` then open the provided `https://...` URL on your phone).

