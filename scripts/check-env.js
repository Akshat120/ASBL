import { readFileSync, existsSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');
const envPath = join(rootDir, '.env.local');

console.log("Checking .env.local configuration...");

if (!existsSync(envPath)) {
  console.error("❌ .env.local file not found!");
  console.log("Please create .env.local in the root directory with the following content:");
  console.log(`
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
  `);
  process.exit(1);
}

try {
  const content = readFileSync(envPath, 'utf8');
  const lines = content.split('\n');
  const envVars = {};
  lines.forEach(line => {
    const parts = line.split('=');
    if (parts.length >= 2) {
      const key = parts[0].trim();
      const value = parts.slice(1).join('=').trim();
      if (key && !key.startsWith('#')) {
        envVars[key] = value;
      }
    }
  });

  const requiredKeys = [
    'VITE_FIREBASE_API_KEY',
    'VITE_FIREBASE_AUTH_DOMAIN',
    'VITE_FIREBASE_PROJECT_ID',
    'VITE_FIREBASE_STORAGE_BUCKET',
    'VITE_FIREBASE_MESSAGING_SENDER_ID',
    'VITE_FIREBASE_APP_ID'
  ];

  const missingKeys = requiredKeys.filter(key => !envVars[key]);
  const emptyKeys = requiredKeys.filter(key => envVars[key] === '');

  if (missingKeys.length > 0) {
    console.error("❌ Missing keys in .env.local:");
    missingKeys.forEach(key => console.log(`   - ${key}`));
  } 
  
  if (emptyKeys.length > 0) {
    console.error("❌ keys present but empty in .env.local:");
    emptyKeys.forEach(key => console.log(`   - ${key}`));
  }
  
  if (missingKeys.length === 0 && emptyKeys.length === 0) {
    console.log("✅ All required keys are present and non-empty in .env.local!");
    console.log("If Firebase is still not working, check if the values are correct.");
    console.log("Make sure VITE_FIREBASE_PROJECT_ID matches your Firebase project ID.");
    
    if (envVars['VITE_FIREBASE_API_KEY'] && envVars['VITE_FIREBASE_API_KEY'].length < 20) {
        console.warn("⚠️  VITE_FIREBASE_API_KEY looks suspiciously short.");
    }
  }

} catch (error) {
  console.error("Error reading .env.local:", error);
}

