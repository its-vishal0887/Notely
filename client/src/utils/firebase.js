import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "authnotely.firebaseapp.com",
  projectId: "authnotely",
  storageBucket: "authnotely.firebasestorage.app",
  messagingSenderId: "693229797130",
  appId: "1:693229797130:web:905d7a71c870224f2e84f3"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export { auth, provider }