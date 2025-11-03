import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import { api } from "../api/api";

const firebaseConfig = {
  apiKey: "AIzaSyD4DW9CkKJJwtrVh8WmrF0xmJTyx7QTenw",
  authDomain: "chatapp-f0d6e.firebaseapp.com",
  projectId: "chatapp-f0d6e",
  storageBucket: "chatapp-f0d6e.firebasestorage.app",
  messagingSenderId: "298545401491",
  appId: "1:298545401491:web:4362300a72d58734ec8766",
  measurementId: "G-9NK18BB0E9",
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

export const requestFCMToken = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.warn("❌ Notification permission denied");
      return;
    }

    const token = await getToken(messaging, {
      vapidKey: "BKuFJ9ibW0lVjRW5948zrYb8QjRN8lI6qG5WbiaKuH2I1IuA14v_Vw99R_cbSdwFLhK22x3vEVu0d-Vfon1es6g",
    });

    if (!token) return console.warn("⚠️ No FCM token received");

    console.log("✅ Current FCM Token:", token);

    const savedToken = localStorage.getItem("fcmToken");
    if (token !== savedToken) {
      localStorage.setItem("fcmToken", token);

      const userToken = localStorage.getItem("token");
      if (userToken) {
        await api.post(
          "/user/update-fcm",
          { fcmToken: token },
          { headers: { Authorization: `Bearer ${userToken}` } }
        );
        console.log("✅ FCM token updated on server");
      }
    }

    return token;
  } catch (err) {
    console.error("Error getting FCM token:", err);
  }
};

export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      console.log("📩 Foreground message received:", payload);
      resolve(payload);
    });
  });
