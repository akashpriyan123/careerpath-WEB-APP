import { fetchSubjects, fetchChapters, fetchTopics } from './contentService';

// Cache structure: { subjectId: topicCount }
const subjectTopicCounts = {};

export const getSubjectStats = async (subjectId) => {
    if (subjectTopicCounts[subjectId]) {
        return subjectTopicCounts[subjectId];
    }

    try {
        const chapters = await fetchChapters(subjectId);
        const topicPromises = chapters.map(ch => fetchTopics(ch.id));
        const topicsArrays = await Promise.all(topicPromises);
        const count = topicsArrays.flat().length;

        subjectTopicCounts[subjectId] = count;
        return count;
    } catch (error) {
        console.error("Error calculating subject stats:", error);
        return 0;
    }
};
