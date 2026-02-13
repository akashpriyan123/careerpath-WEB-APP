import { subjects, examTypes } from '../data/mockData';

const STORAGE_KEY_PLAN = 'ep_daily_plan';
const STORAGE_KEY_PREFS = 'ep_study_prefs';

/**
 * Get User Study Preferences
 */
export const getStudyPrefs = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY_PREFS);
        return saved ? JSON.parse(saved) : {
            dailyStudyTimeMins: 120, // Default 2 hours
            examDate: null
        };
    } catch (e) {
        return { dailyStudyTimeMins: 120, examDate: null };
    }
};

/**
 * Save User Study Preferences
 */
export const saveStudyPrefs = (prefs) => {
    localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify(prefs));
};

/**
 * Get Today's Plan (or generate if missing/expired)
 */
export const getTodayPlan = (user, progress = {}) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const savedPlanStr = localStorage.getItem(STORAGE_KEY_PLAN);

    let currentPlan = null;
    if (savedPlanStr) {
        try {
            const parsed = JSON.parse(savedPlanStr);
            if (parsed.date === todayStr) {
                // Check if progress is up to date (filter out completed)
                const pendingTasks = parsed.tasks.filter(t => !t.completed);
                if (pendingTasks.length > 0 || parsed.tasks.length > 0) {
                    currentPlan = parsed;
                }
            }
        } catch (e) {
            console.error("Error parsing plan", e);
        }
    }

    if (!currentPlan) {
        // Generate new plan
        currentPlan = generateDailyPlan(user, progress);
        if (currentPlan) {
            savePlan(currentPlan);
        }
    }

    return currentPlan;
};

/**
 * Save Plan to Storage
 */
export const savePlan = (plan) => {
    localStorage.setItem(STORAGE_KEY_PLAN, JSON.stringify(plan));
};

/**
 * Generate Daily Plan Algorithm
 */
export const generateDailyPlan = (user, topicProgress = {}) => {
    const prefs = getStudyPrefs();

    // 1. Get Exam Config
    let examId = user?.targetExam;
    // Fallback if user has no exam set but we want to show generic plan?
    // If no exam, we can't really prioritize well.
    if (!examId) return null; // Or return empty plan structure

    const examConfig = examTypes.find(e => e.id === examId);
    if (!examConfig) return null;

    // 2. Identify Candidates (Uncompleted Topics)
    const candidates = [];
    const mySubjects = examConfig.subjects; // ['physics', 'chemistry', ...]

    mySubjects.forEach(subKey => {
        const subjectData = subjects[subKey];
        if (!subjectData) return;

        // Support new Units structure
        const allTopics = [];
        if (subjectData.units) {
            subjectData.units.forEach(unit => {
                if (unit.topics) {
                    allTopics.push(...unit.topics.map(t => ({ ...t, unitId: unit.id, unitName: unit.name })));
                }
            });
        } else if (subjectData.topics) {
            // Fallback for old structure or flat subjects
            allTopics.push(...subjectData.topics);
        }

        allTopics.forEach(topic => {
            const isCompleted = topicProgress[topic.id]?.completed;
            if (!isCompleted) {
                candidates.push({
                    ...topic,
                    subjectId: subjectData.id,
                    subjectName: subjectData.name,
                    subjectColor: subjectData.color
                });
            }
        });
    });

    if (candidates.length === 0) {
        return {
            date: new Date().toISOString().split('T')[0],
            tasks: [],
            message: "All topics completed! Time for revision."
        };
    }

    // 3. calculate Urgency / Weightage Scores
    // Urgency = 1 / DaysLeft (Higher is more urgent)
    // We can just use strict priority for now:
    // Sort by:
    // 1. Subject Priority (based on exam config)
    // 2. Weightage (High to Low)
    // 3. Difficulty ranking? (maybe variable)
    // 4. Prerequisites met? (Simple check: if prereq is in candidates list, skip this one? No, we might want to schedule prereq first)

    // Helper to get priority index
    const getSubjectPriority = (subName) => {
        const idx = examConfig.priorityOrder ? examConfig.priorityOrder.indexOf(subName.toLowerCase()) : -1;
        return idx === -1 ? 99 : idx;
    };

    // Sort Candidates
    candidates.sort((a, b) => {
        // 1. Prerequisites Order
        // If 'a' is a prereq of 'b', 'a' comes first.
        if (b.prerequisites?.includes(a.id)) return -1;
        if (a.prerequisites?.includes(b.id)) return 1;

        // 2. Subject Priority
        const pA = getSubjectPriority(a.subjectName);
        const pB = getSubjectPriority(b.subjectName);
        if (pA !== pB) return pA - pB;

        // 3. Weightage (Desc)
        return (b.weightage || 0) - (a.weightage || 0);
    });

    // 4. Select Topics to fill Time
    const planTasks = [];
    let timeUsed = 0;
    const timeLimit = prefs.dailyStudyTimeMins;

    // Mix Logic: We want some variety. 
    // Instead of just taking top N, let's try to pick one from top subject, one from next, etc?
    // Or just simple greedy for MVP.
    // Let's use the 'Mix Difficulty' rule: 60% Medium, 20% Easy, 20% Hard.
    // This is hard to enforce strictly with small N. 
    // Let's just pick in order but ensure we don't exceed time massively.

    for (const topic of candidates) {
        if (timeUsed + topic.estimatedTimeMins <= timeLimit + 15) { // Allow slight overflow
            // Construct Task
            // Determine Activity Type based on estimated time or difficulty?
            // For now static mapping: > 60m = "Deep Dive", < 30m = "Practice", else "Lecture + Notes"
            let taskType = "Learn";
            if (topic.estimatedTimeMins <= 30) taskType = "Practice Quiz";
            else if (topic.estimatedTimeMins > 60) taskType = "Deep Dive";
            else taskType = "Video Lecture";

            planTasks.push({
                id: `task_${Date.now()}_${topic.id}`,
                topicId: topic.id,
                subjectId: topic.subjectId,
                subjectName: topic.subjectName,
                subjectColor: topic.subjectColor,
                title: `${topic.subjectName}: ${topic.name}`,
                subtitle: `${taskType} • ${topic.estimatedTimeMins} mins`,
                duration: topic.estimatedTimeMins,
                completed: false,
                type: taskType
            });

            timeUsed += topic.estimatedTimeMins;
        }

        if (timeUsed >= timeLimit) break;
    }

    return {
        date: new Date().toISOString().split('T')[0],
        tasks: planTasks,
        totalDuration: timeUsed
    };
};

/**
 * Mark Task as Done
 */
export const markTaskAsDone = (plan, taskId) => {
    if (!plan) return null;
    const newTasks = plan.tasks.map(t =>
        t.id === taskId ? { ...t, completed: true } : t
    );
    const newPlan = { ...plan, tasks: newTasks };
    savePlan(newPlan);
    return newPlan;
};
