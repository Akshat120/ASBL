import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { type Project } from '../data/projects';

const COLLECTION_NAME = 'projects';

export const projectService = {
  // Fetch all projects from Firestore
  getAllProjects: async (): Promise<Project[]> => {
    if (!db) {
      throw new Error("Firebase DB is not initialized.");
    }

    try {

      console.log(`Fetching documents from collection: ${COLLECTION_NAME}`);
      const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
      
      if (querySnapshot.empty) {
        console.log("No documents found in 'projects' collection.");
        return [];
      }

      console.log(`Found ${querySnapshot.size} documents`);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Project));
    } catch (error: any) {
      throw error;
    }
  },

  // Fetch a single project by ID
  getProjectById: async (id: string): Promise<Project | null> => {
    if (!db) {
      throw new Error("Firebase DB is not initialized.");
    }

    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data()
        } as Project;
      } else {
        console.log("No such document!");
        return null;
      }
    } catch (error: any) {
      console.error("Error fetching project:", error);
      throw error;
    }
  }
};
