// backend/utils/classifier.js (KEYWORD-BASED)

/**
 * Robust Keyword Dictionaries for each Dept.
 * Keys = keywords to search for (lowercase).
 * Values = Score weight (default 1).
 */
const KEYWORDS = {
    Road: [
        'road', 'pothole', 'asphalt', 'street', 'highway', 'lane', 'pavement', 'sidewalk',
        'traffic', 'signal', 'zebra', 'crossing', 'bump', 'barrier', 'divider'
    ],
    Electricity: [
        'electricity', 'light', 'pole', 'wire', 'cable', 'voltage', 'current', 'power',
        'blackout', 'outage', 'spark', 'fuse', 'transformer', 'shock', 'lamp', 'dark'
    ],
    Water: [
        'water', 'pipe', 'leak', 'supply', 'tap', 'pressure', 'tank', 'sewer',
        'flood', 'drinking', 'dirty', 'polluted', 'contamination', 'river', 'lake'
    ],
    Sanitation: [
        'garbage', 'trash', 'waste', 'dustbin', 'cleaning', 'clean', 'smell', 'odor',
        'dump', 'rubbish', 'filth', 'scavenger', 'hygiene', 'sweep', 'litter'
    ],
    Drainage: [
        'drain', 'sewage', 'gutter', 'clog', 'blocked', 'overflow', 'manhole', 'cover',
        'stagnant', 'mosquito', 'blockage', 'flow'
    ],
    Medical: [
        'hospital', 'clinic', 'doctor', 'nurse', 'medicine', 'ambulance', 'health',
        'vaccine', 'virus', 'disease', 'patient', 'emergency', 'dispensary'
    ],
    Education: [
        'school', 'college', 'teacher', 'student', 'class', 'book', 'library',
        'university', 'exam', 'fees', 'scholarship', 'playground'
    ],
    Transport: [
        'bus', 'train', 'metro', 'station', 'stop', 'ticket', 'driver', 'conductor',
        'schedule', 'route', 'fare', 'vehicle', 'parking', 'transport'
    ],
    Environment: [
        'pollution', 'smoke', 'air', 'tree', 'plant', 'park', 'green', 'noise',
        'loudspeaker', 'forest', 'garden', 'animal', 'dog', 'stray'
    ]
};

/**
 * Classifies the given text into one of the predefined department tags.
 * uses a scoring system based on keyword matches.
 * @param {string} text - The complaint description.
 * @returns {string} - The classified department tag.
 */
function classifyComplaint(text) {
    if (!text) return 'General';

    const lowerText = text.toLowerCase();
    const scores = {};

    // Initialize scores
    for (const dept in KEYWORDS) {
        scores[dept] = 0;
    }

    // Calculate scores
    for (const [dept, words] of Object.entries(KEYWORDS)) {
        words.forEach(word => {
            if (lowerText.includes(word)) {
                scores[dept] += 1;
            }
        });
    }

    // Find highest score
    let maxScore = 0;
    let bestDept = 'General';

    for (const [dept, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            bestDept = dept;
        }
    }

    // Threshold: if no keywords matched (score 0), return General
    return bestDept;
}

/**
 * Determines urgency based on Keywords.
 * @param {string} text 
 * @returns {string} 'Normal' | 'High' | 'Critical'
 */
function classifyPriority(text) {
    if (!text) return 'Normal';
    const lower = text.toLowerCase();

    const criticalKeywords = [
        'fire', 'accident', 'blood', 'explosion', 'shock', 'current', 'collapsed',
        'death', 'danger', 'gas leak', 'spark', 'emergency', 'ambulance', 'heart attack',
        'short circuit', 'live wire', 'open manhole', 'child', 'stuck',
        'robbery', 'theft', 'crime', 'murder', 'assault', 'weapon', 'gun', 'knife',
        'fight', 'harassment', 'kidnapping', 'suicide', 'bomb', 'terror', 'poison', 'acid',
        'rape', 'molestation', 'abuse', 'kill', 'shot', 'drowning',
        'wire', 'electric', 'cable', 'fallen', 'break', 'broken'
    ];

    const highKeywords = [
        'blocked', 'overflow', 'no water', 'dark', 'broken', 'smell', 'mosquito',
        'dengue', 'malaria', 'fight', 'argument', 'traffic jam'
    ];

    if (criticalKeywords.some(k => lower.includes(k))) return 'Critical';
    if (highKeywords.some(k => lower.includes(k))) return 'High';

    return 'Normal';
}

module.exports = { classifyComplaint, classifyPriority };