import { db, storage } from '../lib/firebase';
import { collection, doc, getDocs, getDoc, query, orderBy, where } from 'firebase/firestore';
import { ref, getDownloadURL } from 'firebase/storage';

const EXAMS_COLLECTION = 'exams';

/**
 * Fetch all available exams with their metadata
 * @returns {Promise<Array>} List of exams
 */
export const fetchExams = async () => {
    try {
        const examsRef = collection(db, EXAMS_COLLECTION);
        const q = query(examsRef, where("active", "==", true));
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error("Error fetching exams:", error);
        return [];
    }
};

/**
 * Fetch subjects for a specific exam
 * Path: exams/{examId}/subjects
 */
export const fetchSubjects = async (examId) => {
    try {
        if (!examId) return [];
        const subjectsRef = collection(db, EXAMS_COLLECTION, examId, 'subjects');
        const q = query(subjectsRef, orderBy('order', 'asc'));
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error(`Error fetching subjects for ${examId}:`, error);
        return [];
    }
};

/**
 * Fetch units for a specific subject
 * Path: exams/{examId}/subjects/{subjectId}/units
 */
export const fetchUnits = async (examId, subjectId) => {
    try {
        if (!examId || !subjectId) return [];
        const unitsRef = collection(db, EXAMS_COLLECTION, examId, 'subjects', subjectId, 'units');
        const q = query(unitsRef, orderBy('order', 'asc')); // Assuming 'order' field exists
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error(`Error fetching units for ${subjectId}:`, error);
        return [];
    }
};

/**
 * Fetch topics for a specific unit
 * Path: exams/{examId}/subjects/{subjectId}/units/{unitId}/topics
 */
export const fetchTopics = async (examId, subjectId, unitId) => {
    try {
        if (!examId || !subjectId || !unitId) return [];
        const topicsRef = collection(db, EXAMS_COLLECTION, examId, 'subjects', subjectId, 'units', unitId, 'topics');
        const q = query(topicsRef, orderBy('order', 'asc')); // Assuming 'order' field exists
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error(`Error fetching topics for ${unitId}:`, error);
        return [];
    }
};

// Storage Helpers

import { collectionGroup } from 'firebase/firestore';

/**
 * Fetch a single topic by ID across all exams
 * Uses Collection Group Query since path is unknown
 * Assumes 'id' field exists on topic documents for global lookup
 */
export const fetchTopicById = async (topicId) => {
    try {
        // NOTE: Collection Group Query on 'topics' requires 'id' field to be indexed/present 
        // OR requires knowing the full path. Given only topicId, we try 'id' field.
        const topicsQuery = query(collectionGroup(db, 'topics'), where('id', '==', topicId));
        const snapshot = await getDocs(topicsQuery);

        if (!snapshot.empty) {
            const doc = snapshot.docs[0];
            const pathSegments = doc.ref.path.split('/');
            // Path: exams/{examId}/subjects/{subjectId}/units/{unitId}/topics/{topicId}
            // Index: 0      1        2          3          4        5        6        7
            const examId = pathSegments[1];
            const subjectId = pathSegments[3];
            const unitId = pathSegments[5];

            return {
                id: doc.id,
                ...doc.data(),
                examId,
                subjectId,
                unitId
            };
        }
        return null;
    } catch (error) {
        console.error("Error fetching topic:", error);
        return null;
    }
};

/**
 * Fetch a single unit by ID across all exams
 * Uses Collection Group Query since path is unknown
 */
export const fetchUnitById = async (unitId) => {
    try {
        const unitsQuery = query(collectionGroup(db, 'units'), where('id', '==', unitId));
        const snapshot = await getDocs(unitsQuery);

        if (!snapshot.empty) {
            const doc = snapshot.docs[0];
            const pathSegments = doc.ref.path.split('/');
            // Path: exams/{examId}/subjects/{subjectId}/units/{unitId}
            // Index: 0      1        2          3          4        5
            const examId = pathSegments[1];
            const subjectId = pathSegments[3];

            return {
                id: doc.id,
                ...doc.data(),
                examId,
                subjectId
            };
        }
        return null;
    } catch (error) {
        console.error("Error fetching unit:", error);
        return null;
    }
};

/**
 * Get download URL for a video path
 * @param {string} path - Storage path (e.g., "videos/jee/...")
 */
export const getVideoURL = async (path) => {
    if (!path) return null;
    try {
        const fileRef = ref(storage, path);
        return await getDownloadURL(fileRef);
    } catch (error) {
        console.error("Error getting video URL:", error);
        return null; // Return null so UI can handle missing video gracefully
    }
};

/**
 * Get download URL for a PDF path
 * @param {string} path - Storage path
 */
export const getPdfURL = async (path) => {
    if (!path) return null;
    try {
        const fileRef = ref(storage, path);
        return await getDownloadURL(fileRef);
    } catch (error) {
        console.error("Error getting PDF URL:", error);
        return null;
    }
};

// Legacy Helpers (Optional, simplified)
export const fetchChapters = fetchUnits; 
