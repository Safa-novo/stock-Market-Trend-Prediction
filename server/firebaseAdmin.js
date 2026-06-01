import fs from 'node:fs';
import path from 'node:path';
import admin from 'firebase-admin';

const serviceAccountPath = path.resolve('firebase-service-account.json');

function readServiceAccount() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  }

  if (fs.existsSync(serviceAccountPath)) {
    return JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
  }

  return null;
}

const serviceAccount = readServiceAccount();

if (serviceAccount && !admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: process.env.FIREBASE_PROJECT_ID || serviceAccount.project_id
  });
}

export const db = admin.apps.length ? admin.firestore() : null;
export const firebaseEnabled = Boolean(db);
