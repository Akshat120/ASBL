import { cert, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { config } from 'dotenv';
import { readFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Handle __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
config();

const serviceAccountPath = join(__dirname, '../serviceAccountKey.json');

try {
  const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'));

  initializeApp({
    credential: cert(serviceAccount),
    databaseId: '(default)' // Explicitly specify the database ID, usually '(default)'
  });

  const db = getFirestore();

  // Project Data to Seed
  const projects = [
    {
      name: 'ASBL Spire',
      location: 'Kokapet, Hyderabad',
      description: 'Luxury 3 BHK apartments with modern amenities and breathtaking views. Designed for contemporary living.',
      priceRange: '₹1.5 Cr - ₹2.2 Cr',
      status: 'Under Construction',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      units: '3 BHK',
      area: '1900 - 2500 sq.ft'
    },
    {
      name: 'ASBL Springs',
      location: 'Pocharam, Hyderabad',
      description: 'Spacious apartments with lush green surroundings. Perfect for families looking for peace and tranquility.',
      priceRange: '₹80 L - ₹1.2 Cr',
      status: 'Ready to Move',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      units: '2 & 3 BHK',
      area: '1200 - 1800 sq.ft'
    },
    {
      name: 'ASBL Spectra',
      location: 'Gachibowli, Hyderabad',
      description: 'Premium high-rise apartments in the heart of the financial district. Unmatched connectivity and luxury.',
      priceRange: '₹2.0 Cr - ₹3.5 Cr',
      status: 'Pre-Launch',
      image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      units: '3 & 4 BHK',
      area: '2200 - 3500 sq.ft'
    },
    {
      name: 'ASBL Loft',
      location: 'Hitech City, Hyderabad',
      description: 'Smart homes for the modern professional. Compact yet luxurious, with state-of-the-art automation.',
      priceRange: '₹1.1 Cr - ₹1.8 Cr',
      status: 'Under Construction',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      units: '2 BHK',
      area: '1100 - 1400 sq.ft'
    }
  ];

  const seedDatabase = async () => {
    try {
      const collectionRef = db.collection('projects');
      
      // Check if data exists
      const snapshot = await collectionRef.get();
      if (!snapshot.empty) {
        console.log('Database already has data. Skipping seed.');
        return;
      }

      console.log('Seeding database...');
      
      const batch = db.batch();
      
      projects.forEach((project) => {
        const docRef = collectionRef.doc();
        batch.set(docRef, project);
      });

      await batch.commit();
      console.log('Database seeded successfully!');
    } catch (error) {
      console.error('Error seeding database:', error);
      // Log more details if available
      if (error.code === 5) {
        console.error('\nPossible Fix:\n1. Go to Firebase Console -> Build -> Firestore Database.\n2. Ensure you have clicked "Create Database".\n3. Select a location and "Test mode".\n4. Wait 1-2 minutes and try again.');
      }
    }
  };

  seedDatabase();

} catch (error) {
  console.error('Error: serviceAccountKey.json not found or invalid.');
  console.error('Please download your service account key from Firebase Console -> Project Settings -> Service Accounts');
  console.error('Save it as "serviceAccountKey.json" in the root directory.');
  process.exit(1);
}
