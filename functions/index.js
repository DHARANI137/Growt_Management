const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

const db = admin.firestore();

/**
 * Promotes a user to the 'authority' role.
 * Expects { uid: "user-uid-to-promote" } in the request body.
 * Should be called from a secure admin environment.
 */
exports.promoteUserToAuthority = functions.https.onCall(async (data, context) => {
  // Check if the caller is an admin (you should implement your own admin check logic)
  if (context.auth.token.admin !== true) {
    throw new functions.https.HttpsError(
      "permission-denied",
      "Must be an administrative user to promote others."
    );
  }

  const { uid } = data;
  if (!uid) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "The function must be called with a 'uid' argument."
    );
  }

  await admin.auth().setCustomUserClaims(uid, { role: "authority" });
  await db.collection("users").doc(uid).set({ role: "authority" }, { merge: true });

  return { result: `User ${uid} has been promoted to authority.` };
});

/**
 * A dummy function to update the pilgrim count every minute.
 * In a real scenario, this would involve a more complex model.
 */
exports.pilgrimCountModel = functions.pubsub
  .schedule("every 1 minutes")
  .onRun(async (context) => {
    const currentCountDoc = await db.collection("metrics").doc("current_counts").get();
    const currentCount = currentCountDoc.data()?.pilgrim_count || 4000;
    
    // Simulate fluctuations: random change between -50 and +50
    const change = Math.floor(Math.random() * 101) - 50;
    let newCount = currentCount + change;
    if (newCount < 0) newCount = 0;

    await db.collection("metrics").doc("current_counts").set({
      pilgrim_count: newCount,
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
    });

    console.log(`Updated pilgrim count to ${newCount}`);
    return null;
  });

/**
 * Estimates waiting time based on a simple queuing model.
 * Inputs: { numberOfPeopleInBooking: 2 }
 */
exports.estimateWaitingTime = functions.https.onCall(async (data, context) => {
  // Ensure user is authenticated
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "The function must be called while authenticated."
    );
  }

  // Fetch queuing model parameters from a config document
  const configDoc = await db.collection("config").doc("queuing_model").get();
  const { 
    avg_service_rate_per_gate_per_min = 10, // pilgrims/min/gate
    number_of_active_dharshan_gates = 5 
  } = configDoc.data() || {};
  
  // Fetch current pilgrim count
  const metricsDoc = await db.collection("metrics").doc("current_counts").get();
  const current_pilgrims = metricsDoc.data()?.pilgrim_count || 0;

  if (avg_service_rate_per_gate_per_min <= 0 || number_of_active_dharshan_gates <= 0) {
    return { estimatedWaitTimeMinutes: -1, message: "System not configured." };
  }

  const totalServiceRate = avg_service_rate_per_gate_per_min * number_of_active_dharshan_gates;
  const estimatedWaitTimeMinutes = Math.round(current_pilgrims / totalServiceRate);

  return { estimatedWaitTimeMinutes };
});


/**
 * Sends a push notification to all authority devices when a new SOS is created.
 */
exports.notifyAuthorityOnSOS = functions.firestore
  .document("sos_requests/{requestId}")
  .onCreate(async (snap, context) => {
    const sosData = snap.data();

    // 1. Get all users with 'authority' role
    const authoritiesSnapshot = await db.collection("users").where("role", "==", "authority").get();
    if (authoritiesSnapshot.empty) {
      console.log("No authorities found to notify.");
      return;
    }

    // 2. For each authority, get their FCM tokens (assuming tokens are stored in a subcollection)
    const tokens = [];
    for (const doc of authoritiesSnapshot.docs) {
      const userTokensSnapshot = await db.collection("users").doc(doc.id).collection("tokens").get();
      userTokensSnapshot.forEach(tokenDoc => tokens.push(tokenDoc.id));
    }
    
    if (tokens.length === 0) {
      console.log("No FCM tokens found for authorities.");
      return;
    }
    
    // 3. Send FCM message
    const payload = {
      notification: {
        title: "New SOS Request!",
        body: `New SOS from pilgrim. Message: ${sosData.message || "No message."}`,
        clickAction: "/dashboard" // Directs them to the dashboard on click
      }
    };

    return admin.messaging().sendToDevice(tokens, payload);
  });
  
// Add other notification functions (ticket confirmation, emergency alerts) following a similar pattern.
