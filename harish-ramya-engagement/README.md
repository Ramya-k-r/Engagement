# S. Harish & R. Ramya — Engagement Invitation

A simple, elegant, mobile-first English engagement invitation website built for **Firebase Hosting**, translated from the original Tamil *Nichayathartham* invitation.

## Event Summary
- **Couple:** Chi. S. Harish & Sow. R. Ramya
- **Occasion:** Sri Vinayagar Pooja, Engagement (*Nichayathartham*) & Subha Muhurtha Patrika Reading
- **Date:** Monday, February 8, 2027 (Sri Parabhava Varudam, Thai 25)
- **Venue:** AVR Thirumana Mandapam, Dr. Subbarayan Road (Opposite Palace Theatre), Salem Town – 636 001

## Folder Structure
```text
harish-ramya-engagement/
├── firebase.json          # Firebase Hosting configuration
└── public/
    ├── index.html         # Invitation markup & OpenGraph metadata
    ├── styles.css         # Ivory, temple maroon & antique gold styling
    ├── script.js          # Envelope reveal, IST countdown, Calendar (.ics), Map & Share
    ├── 404.html           # Branded fallback page
    └── assets/            # Traditional fine-line antique gold illustrations
```

## Deploy to Firebase Hosting

1. Open Terminal in this folder:
   ```bash
   cd ~/Desktop/harish-ramya-engagement
   ```
2. Sign in to Firebase (if not already signed in):
   ```bash
   firebase login
   ```
3. Link a Firebase project (one-time setup):
   ```bash
   firebase use --add
   ```
   *(Create a new project in the [Firebase Console](https://console.firebase.google.com/) if you don't have one yet, e.g. `harish-ramya-engagement`.)*
4. Deploy live:
   ```bash
   firebase deploy --only hosting
   ```
   Your invitation will be live at `https://<your-project-id>.web.app`.

### Preview Locally Before Deploying
```bash
firebase emulators:start --only hosting
```
Or with Python:
```bash
python3 -m http.server 8000 --directory public
```
Then visit `http://localhost:8000`.

### Customizing Social Share Preview (`og:image`)
After deploying to Firebase, update the `og:url` and `og:image` meta tags in `public/index.html` with your live `https://<your-project-id>.web.app` URL so WhatsApp previews display nicely when shared.
