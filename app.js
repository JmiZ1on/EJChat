import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDdyYEbNLAVcVrS2aq8GE3QDMMJw002Zc",
  authDomain: "ejchat-e0e5f.firebaseapp.com",
  projectId: "ejchat-e0e5f",
  storageBucket: "ejchat-e0e5f.appspot.com",
  messagingSenderId: "630037306720",
  appId: "1:630037306720:web:7afe1d222f8ec47518d205"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const messagesDiv = document.getElementById("messages");

const q = query(collection(db, "messages"), orderBy("time"));
onSnapshot(q, snapshot => {
  messagesDiv.innerHTML = "";
  snapshot.forEach(doc => {
    const m = doc.data();
    messagesDiv.innerHTML += `<div><b>${m.name}:</b> ${m.text}</div>`;
  });
});

window.send = async () => {
  const name = document.getElementById("name").value || "Anon";
  const text = document.getElementById("text").value;
  if (!text) return;

  await addDoc(collection(db, "messages"), {
    name,
    text,
    time: Date.now()
  });

  document.getElementById("text").value = "";
};
