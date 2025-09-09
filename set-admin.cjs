// set-admin.js
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json"); // download from Firebase console

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const email = "emmaxshoes@gmail.com";

admin
  .auth()
  .getUserByEmail(email)
  .then((user) => {
    return admin.auth().setCustomUserClaims(user.uid, { admin: true });
  })
  .then(() => {
    console.log(`✅ ${email} is now an admin!`);
    process.exit();
  })
  .catch((error) => {
    console.error("❌ Error setting admin:", error);
    process.exit(1);
  });
