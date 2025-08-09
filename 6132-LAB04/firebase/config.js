import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  
    apiKey: "AIzaSyBnYBFm9ihFxd1R4lY7Ss0BP4qTCVtd9_Y",
    authDomain: "info-6132-lab04-8c25c.firebaseapp.com",
    projectId: "info-6132-lab04-8c25c",
    storageBucket: "info-6132-lab04-8c25c.firebasestorage.app",
    messagingSenderId: "713470591532",
    appId: "1:713470591532:web:b9cdb40b5a96a9e8f80789"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const firestore = getFirestore(app);