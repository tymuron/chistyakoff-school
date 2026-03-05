const STORAGE_KEY = 'chistyakoff_progress';

export function getProgress() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    } catch {
        return {};
    }
}

export function isWeekComplete(weekNum) {
    const progress = getProgress();
    return !!progress[`week_${weekNum}`];
}

export function toggleWeekComplete(weekNum) {
    const progress = getProgress();
    const key = `week_${weekNum}`;
    progress[key] = !progress[key];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return progress[key];
}

export function getOverallProgress(totalWeeks = 12) {
    const progress = getProgress();
    const completed = Object.values(progress).filter(Boolean).length;
    return Math.round((completed / totalWeeks) * 100);
}

export function getMonthProgress(weekNumbers) {
    const progress = getProgress();
    const completed = weekNumbers.filter(w => progress[`week_${w}`]).length;
    return Math.round((completed / weekNumbers.length) * 100);
}

export function getCompletedCount() {
    const progress = getProgress();
    return Object.values(progress).filter(Boolean).length;
}

export function getNextIncompleteWeek(totalWeeks = 12) {
    const progress = getProgress();
    for (let i = 1; i <= totalWeeks; i++) {
        if (!progress[`week_${i}`]) return i;
    }
    return null;
}
