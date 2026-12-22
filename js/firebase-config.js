// Firebase-Zugangsdaten für den Sync zwischen Handy und PC.
// Diese Werte sind nicht geheim: Firebase schützt die Daten über die Sicherheitsregeln (siehe SYNC-ANLEITUNG.md).
// Solange hier null steht, läuft die App ohne Sync, nur mit lokalem Speicher.

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyA3YE6x0jLUFIYajcPQEUQKwpBTeEolM88",
  authDomain: "cestina-7d8d1.firebaseapp.com",
  projectId: "cestina-7d8d1",
  storageBucket: "cestina-7d8d1.firebasestorage.app",
  messagingSenderId: "372911213678",
  appId: "1:372911213678:web:9336572a1108715044ea7f"
};

// Schlüssel für Benachrichtigungen (Web-Push), siehe PUSH-ANLEITUNG.md.
// Firebase Console → Projekteinstellungen → Cloud Messaging → Web-Push-Zertifikate → "Schlüsselpaar".
const FIREBASE_VAPID_KEY = "BMbBgPPddQdV5a7iaP793nB6LiHEH0zyypbTgsFkWgqjx0zj8HauGO4aDfI1EczU_4DQyZb4oHU3TqFrp_qRRPc";
