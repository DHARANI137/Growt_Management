import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { PanicAlert, ResponderAssignment, Barricade } from '../src/types/safety';

admin.initializeApp();
const db = admin.firestore();
const fcm = admin.messaging();

// Handle new panic alerts
export const handlePanicAlert = functions.firestore
  .document('panic_alerts/{alertId}')
  .onCreate(async (snap, context) => {
    const alert = snap.data() as PanicAlert;
    
    try {
      // Find nearest available responder
      const responders = await db.collection('responders')
        .where('status', '==', 'available')
        .where('type', 'in', ['medical', 'security'])
        .get();

      if (!responders.empty) {
        // Simple distance calculation for demo
        const nearestResponder = responders.docs[0];
        const responderData = nearestResponder.data();

        // Create responder assignment
        const assignment: ResponderAssignment = {
          alertId: snap.id,
          responderId: nearestResponder.id,
          responderType: responderData.type,
          status: 'assigned',
          assignedAt: new Date().toISOString(),
          eta: 5, // Simulated 5-minute ETA
          location: responderData.location
        };

        await db.collection('responder_assignments').add(assignment);

        // Update alert status
        await snap.ref.update({ status: 'assigned' });

        // Update responder status
        await nearestResponder.ref.update({ status: 'busy' });

        // Send FCM notification to authorities
        const message = {
          topic: 'authorities',
          notification: {
            title: 'New Emergency Alert',
            body: `Alert #${snap.id.slice(-4)} has been assigned to Responder #${nearestResponder.id.slice(-4)}`
          },
          data: {
            alertId: snap.id,
            priority: alert.priority
          }
        };

        await fcm.send(message);
      }
    } catch (error) {
      console.error('Error handling panic alert:', error);
    }
  });

// Update barricade status based on crowd density
export const updateBarricadeStatus = functions.firestore
  .document('crowd_density/{zoneId}')
  .onUpdate(async (change, context) => {
    const newData = change.after.data();
    const zoneId = context.params.zoneId;

    try {
      // Get barricades in the affected zone
      const barricades = await db.collection('barricades')
        .where('zoneId', '==', zoneId)
        .where('isManualOverride', '==', false)
        .get();

      const batch = db.batch();

      barricades.docs.forEach(doc => {
        const status: Barricade['status'] = 
          newData.density > 80 ? 'closed' :
          newData.density > 50 ? 'caution' :
          'open';

        batch.update(doc.ref, {
          status,
          crowdDensity: newData.density,
          lastUpdated: new Date().toISOString()
        });
      });

      await batch.commit();
    } catch (error) {
      console.error('Error updating barricade status:', error);
    }
  });

// Handle barricade manual override
export const handleBarricadeOverride = functions.https.onCall(async (data, context) => {
  // Verify authority role
  if (!context.auth || !context.auth.token.isAuthority) {
    throw new functions.https.HttpsError(
      'permission-denied',
      'Only authorities can override barricades'
    );
  }

  const { barricadeId, status } = data;

  try {
    await db.collection('barricades').doc(barricadeId).update({
      status,
      isManualOverride: true,
      lastUpdated: new Date().toISOString(),
      overriddenBy: context.auth.uid
    });

    return { success: true };
  } catch (error) {
    throw new functions.https.HttpsError('internal', 'Failed to override barricade');
  }
});