import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
  apiKey: "AIzaSyCG90Hd1io_gLQvn8slRWMF3OnmiL2kB6s",
  authDomain: "olx-clone-react-project-70bd7.firebaseapp.com",
  projectId: "olx-clone-react-project-70bd7",
  storageBucket: "olx-clone-react-project-70bd7.firebasestorage.app",
  messagingSenderId: "329967051656",
  appId: "1:329967051656:web:789dc2807fc992b80d503d"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();