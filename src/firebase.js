
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBkO80ueyALcNjkhUevSdhjueKmSKKBYTw",
  authDomain: "renteasy-project.firebaseapp.com",
  projectId: "renteasy-project",
  storageBucket: "renteasy-project.firebasestorage.app",
  messagingSenderId: "938545028976",
  appId: "1:938545028976:web:bf89346bd2e5cbdfc239b5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
