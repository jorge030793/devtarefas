
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA_vFM7IznGG9vRYpLSiW83lFGYgdaa2RU",
  authDomain: "tarefasmais-259fb.firebaseapp.com",
  projectId: "tarefasmais-259fb",
  storageBucket: "tarefasmais-259fb.firebasestorage.app",
  messagingSenderId: "974423739116",
  appId: "1:974423739116:web:0c290419e8611da93533c9"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

const db = getFirestore(firebaseApp)

export { db };