// firebase-config.js - SHADOWGAMESITALIA-CHAT - NON CONDIVIDERE QUESTO FILE
// Progetto Firebase: shadowgamesitalia-chat-8c909
const firebaseConfig = {
  apiKey: "AIzaSyBComk2Mz9xI8IMxrkYthkASLjHekREvh8",
  authDomain: "shadowgamesitalia-chat-8c909.firebaseapp.com",
  projectId: "shadowgamesitalia-chat-8c909",
  storageBucket: "shadowgamesitalia-chat-8c909.firebasestorage.app",
  messagingSenderId: "958658726589",
  appId: "1:958658726589:web:8b757d68b0bd54c4a985d4",
  measurementId: "G-HK8XRCQDY6"
};
window.firebaseConfig = firebaseConfig;
try{ if(typeof firebase!=='undefined' && !firebase.apps.length){ firebase.initializeApp(firebaseConfig); } }catch(e){}
