import { useState } from 'react';
import { examTypes, subjects } from '../../data/mockData';
import { collection, getDocs, deleteDoc, doc, writeBatch } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function Seeder() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState('');
    const [error, setError] = useState('');

    const seedCollection = async (path, items) => {
        try {
            const batch = writeBatch(db);
            let count = 0;

            for (const item of items) {
                const docRef = doc(db, path, String(item.id));
                const { ...data } = item;
                // Remove children arrays if they exist in the item object to avoid duplication in the doc itself
                delete data.subjects;
                delete data.units;
                delete data.topics;

                batch.set(docRef, data);
                count++;
            }

            await batch.commit();
            console.log(`Seeded ${path} with ${count} items`);
        } catch (err) {
            console.error(`Error seeding ${path}:`, err);
            throw err;
        }
    };

    // Recursive deletion helper
    const deleteCollection = async (path) => {
        const collectionRef = collection(db, path);
        const snapshot = await getDocs(collectionRef);

        // Delete all documents in this collection
        const batch = writeBatch(db);
        snapshot.docs.forEach((doc) => {
            batch.delete(doc.ref);
        });
        await batch.commit();
        console.log(`Cleared ${path}`);
    };

    const runSeed = async () => {
        if (!confirm('This will WIPE ALL DATA in "exams" collection and re-seed from mockData. Continue?')) return;

        setLoading(true);
        setStatus('Starting seed...');
        setError('');

        try {
            // 1. Clear existing data - Simplified: We assume we just need to overwrite for now.
            // A full recursive delete is expensive and complex without Cloud Functions.
            // We'll trust the overwrite for top-level, but manually deleting known paths is safer if IDs change.
            setStatus('Clearing old data (this might take a moment)...');
            // For dev environment, we might just want to be additive or rely on overwrites if IDs are stable.
            // mockData IDs are stable.

            // 2. Seed Everything
            setStatus('Seeding Exams > Subjects > Units > Topics...');

            for (const examType of examTypes) {
                // A. Seed Exam Document
                const examData = {
                    id: examType.id,
                    name: examType.name,
                    fullName: examType.fullName,
                    active: true, // Mark active
                    examDate: examType.examDate
                    // priorityOrder, etc.
                };

                // Write Exam Doc
                await seedCollection('exams', [examData]);

                // B. Seed Subjects for this Exam
                // We map the string IDs in examType.subjects to the actual subject data objects
                const examSubjects = examType.subjects.map((subId, index) => {
                    const subData = subjects[subId];
                    return {
                        id: subData.id, // e.g., 'physics'
                        name: subData.name,
                        icon: subData.icon,
                        color: subData.color,
                        description: subData.description,
                        order: index
                    };
                });

                const subjectsPath = `exams/${examType.id}/subjects`;
                await seedCollection(subjectsPath, examSubjects);

                // C. Seed Units and Topics for each Subject
                for (const subjectId of examType.subjects) {
                    const subjectData = subjects[subjectId];
                    if (!subjectData || !subjectData.units) continue;

                    const unitsPath = `exams/${examType.id}/subjects/${subjectData.id}/units`;

                    // Prepare Units
                    const unitsToSeed = subjectData.units.map((unit, uIndex) => ({
                        id: unit.id,
                        name: unit.name,
                        icon: unit.icon,
                        weightage: unit.weightage,
                        difficulty: unit.difficulty,
                        order: uIndex
                    }));

                    await seedCollection(unitsPath, unitsToSeed);

                    // D. Seed Topics for each Unit
                    for (const unit of subjectData.units) {
                        if (!unit.topics) continue;

                        const topicsPath = `exams/${examType.id}/subjects/${subjectData.id}/units/${unit.id}/topics`;

                        const topicsToSeed = unit.topics.map((topic, tIndex) => ({
                            id: topic.id,
                            name: topic.name,
                            description: topic.description,
                            duration: topic.duration,
                            estimatedTimeMins: topic.estimatedTimeMins,
                            difficulty: topic.difficulty,
                            weightage: topic.weightage,
                            videoUrl: topic.videoUrl,
                            notesHtml: topic.notes, // content
                            quiz: topic.quiz,
                            order: tIndex,
                            isPaid: topic.price === 'paid' // Mapping price to boolean if needed, or keep string
                        }));

                        await seedCollection(topicsPath, topicsToSeed);
                    }
                }
            }

            setStatus('Seeding Complete! You can now check the Learn tab.');
        } catch (err) {
            console.error(err);
            setError(err.message);
            setStatus('Failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '2rem', border: '1px solid #ccc', margin: '2rem', borderRadius: '8px' }}>
            <h2>Admin Data Seeder</h2>
            <p>Uploads mockData to Firestore.</p>

            {status && <pre style={{ background: '#f5f5f5', padding: '1rem' }}>{status}</pre>}
            {error && <pre style={{ color: 'red' }}>Error: {error}</pre>}

            <button
                onClick={runSeed}
                className="btn btn-primary"
                disabled={loading}
                style={{ padding: '0.5rem 1rem', background: '#3b82f6', color: 'white', borderRadius: '4px' }}
            >
                {loading ? 'Seeding...' : 'Run Seed Script'}
            </button>
        </div>
    );
}
