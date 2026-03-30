const admin = require('firebase-admin');
const serviceAccount = require('./shafa-9833a-firebase-adminsdk-fbsvc-0a9039c17e.json');

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
});

const sendNotification = async (fcmToken, title, body, data = {}) => {
    try {
        const message = {
            notification: { title, body },
            data,
            token: fcmToken,
        };

        await admin.messaging().send(message);
        console.log(`✅ Notification sent to ${fcmToken}`);
    } catch (error) {
        console.error('❌ Error sending notification:', error);
    }
};

module.exports = { admin, sendNotification };
