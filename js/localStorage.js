

export function isValidRecord(record) {
    if (record === null || typeof record !== 'object' || Array.isArray(record)) return false
    if (!Number.isInteger(record.id) || record.id <= 0) return false
    if (typeof record.title !== 'string') return false
    const titleTrimmed = record.title.trim()
    if (titleTrimmed.length < 1 || titleTrimmed.length > 50) return false
    if (!Number.isInteger(record.minutes) || record.minutes < 10 || record.minutes > 180) return false
    if (record.status !== 'planned' && record.status !== 'done') return false

    return true
}

export function loadSessions() {
    const raw = localStorage.getItem('study:v1');

    if (raw === null) {
        return { sessions: [], error: false };
    }

    let parsed;
    try {
        parsed = JSON.parse(raw);
    } catch (e) {
        return { sessions: [], error: true };
    }
    if (!Array.isArray(parsed)) {
        return { sessions: [], error: true };
    }

    const seenIds = new Set();
    for (const record of parsed) {
        if (!isValidRecord(record)) {
            return { sessions: [], error: true };
        }
        if (seenIds.has(record.id)) {
            return { sessions: [], error: true };
        }
        seenIds.add(record.id);
    }

    return { sessions: parsed, error: false };
}


export function getNextId(sessions) {
    if (sessions.length === 0) return 1
    let maxId = 0
    sessions.forEach(element => {
        if (element.id > maxId) {
            maxId = element.id
        }
    });
    return maxId +1 
}

export function saveSessions (sessions){
    localStorage.setItem("study:v1", JSON.stringify(sessions))
}