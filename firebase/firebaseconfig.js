import firebase from '@react-native-firebase/app';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB-gjva72-v2Goj-hY7bznew9jA_4HIMKQ",
  authDomain: "my-project-83a88.firebaseapp.com",
  projectId: "my-project-83a88",
  storageBucket: "my-project-83a88.firebasestorage.app",
  messagingSenderId: "24760048142",
  appId: "1:24760048142:web:929a117ef7c08919e3fa5f",
  measurementId: "G-LZS0BL1RC1"
};

// Initialize Firebase if not already initialized
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
