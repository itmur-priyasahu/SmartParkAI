# SmartParkAI v2 — Firebase setup

## 1. Install packages

```bash
npm install
npx expo install --fix
```

## 2. Create/configure Firebase

1. Open https://console.firebase.google.com/ and create/select a Firebase project.
2. Add a **Web app** to the project and copy its Firebase config values.
3. In **Authentication → Sign-in method**, enable **Email/Password**.
4. Create a **Cloud Firestore** database.
5. Copy `.env.example` to `.env` and replace every `your_...` value with the matching Firebase web-app config value.
6. Restart the bundler after changing `.env`:

```bash
npx expo start -c
```

The Firebase web config is intended to be included in a client app. Protect data with Firestore Security Rules; never put service-account private keys in the app.

## 3. Firestore security rules

Publish rules like these in Firebase Console → Firestore Database → Rules. They scope each user's booking records to their Firebase UID. Parking slot status is readable to signed-in users and slot writes are limited to signed-in users; for a production multi-user parking service, move reservations into a trusted Cloud Function to prevent clients from manipulating occupancy.

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function signedIn() { return request.auth != null; }
    match /parkingSlots/{slotId} {
      allow read: if signedIn();
      allow create, update: if signedIn();
      allow delete: if false;
    }
    match /bookings/{bookingId} {
      allow create: if signedIn() && request.resource.data.userId == request.auth.uid;
      allow read: if signedIn() && resource.data.userId == request.auth.uid;
      allow update, delete: if false;
    }
  }
}
```

## Features

- Email/password sign up, sign in, password reset and sign out via Firebase Authentication.
- Persistent Firebase Auth session using AsyncStorage.
- Firestore-backed parking slot status and booking history.
- Original 20-slot occupancy pattern retained as first-run seed/demo fallback.
- Five tabs: Home, Nearby, Booking, History and Profile.
- Persisted dark/light theme preference.

## Important notes

- The app displays a setup message and disables authentication until valid Firebase config is added.
- First-run slot seeding creates the original 20 sample slots in Firestore. Replace these sample statuses with your ESP32/CSI backend feed when ready.
- Firestore `bookings` uses a userId query. If you later add compound sorting/filtering, Firebase may ask you to create a composite index.
- The booking flow uses a client Firestore transaction for a starter implementation. For a public production deployment, enforce slot reservation rules on a trusted backend/Cloud Function.
