const items = [
    { id: 1, dimension: "Cognitive Failure", text: "I feel mentally slow even when I haven't done much work." },
    { id: 2, dimension: "Cognitive Failure", text: "I easily lose focus on tasks I'm supposed to be doing." },
    { id: 3, dimension: "Cognitive Failure", text: "I struggle to think clearly when I am under pressure." },
    { id: 4, dimension: "Cognitive Failure", text: "I forget things while doing a task." },
    { id: 5, dimension: "Cognitive Failure", text: "I find it hard to process information quickly." },
    { id: 6, dimension: "Cognitive Failure", text: "I feel mentally confused at times during the day." },
    { id: 7, dimension: "Cognitive Failure", text: "I lose track of conversations easily." },
    { id: 8, dimension: "Cognitive Failure", text: "I feel the need to mentally prepare myself before doing something." },
    { id: 9, dimension: "Cognitive Failure", text: "I try to concentrate but still get distracted easily." },
    { id: 10, dimension: "Cognitive Failure", text: "I find it difficult to recall what I learned recently." },
    { id: 11, dimension: "Cognitive Failure", text: "I struggle to prioritize thoughts when solving a problem." },
    { id: 12, dimension: "Cognitive Failure", text: "My thinking feels slower than it usually does." },
    { id: 13, dimension: "Cognitive Failure", text: "I find it hard to make decisions even in simple situations." },
    { id: 14, dimension: "Cognitive Failure", text: "I frequently re-read the same content because I fail to retain it." },
    { id: 15, dimension: "Cognitive Failure", text: "I experience mental blankness during tasks that require thinking." },
    
    { id: 16, dimension: "Emotional Fatigue", text: "Minor issues affect my mood more frequently than they should." },
    { id: 17, dimension: "Emotional Fatigue", text: "Social interactions leave me feeling emotionally drained." },
    { id: 18, dimension: "Emotional Fatigue", text: "I feel emotionally distant from others around me." },
    { id: 19, dimension: "Emotional Fatigue", text: "I find it hard to feel excited about things I used to enjoy." },
    { id: 20, dimension: "Emotional Fatigue", text: "I struggle to stay calm in daily situations." },
    { id: 21, dimension: "Emotional Fatigue", text: "I feel overwhelmed by my emotions unexpectedly." },
    { id: 22, dimension: "Emotional Fatigue", text: "I lose patience more quickly than I normally do." },
    { id: 23, dimension: "Emotional Fatigue", text: "I find it difficult to regulate my emotions effectively." },
    { id: 24, dimension: "Emotional Fatigue", text: "I feel emotionally tired even after resting." },
    { id: 25, dimension: "Emotional Fatigue", text: "I get annoyed easily over minor things." },
    { id: 26, dimension: "Emotional Fatigue", text: "It takes longer for me to recover from emotional stress." },
    { id: 27, dimension: "Emotional Fatigue", text: "I feel a general sense of emotional numbness." },
    { id: 28, dimension: "Emotional Fatigue", text: "I find myself crying or feeling tearful without a clear reason." },
    { id: 29, dimension: "Emotional Fatigue", text: "I feel detached from activities that I usually enjoy." },
    { id: 30, dimension: "Emotional Fatigue", text: "I struggle to feel motivated even when I know what needs to be done." },
    
    { id: 31, dimension: "Behavioural Fatigue", text: "I delay starting things that require effort." },
    { id: 32, dimension: "Behavioural Fatigue", text: "I avoid activities that need a lot of concentration." },
    { id: 33, dimension: "Behavioural Fatigue", text: "I tend to leave tasks incomplete." },
    { id: 34, dimension: "Behavioural Fatigue", text: "I always try to choose easy work over challenging tasks." },
    { id: 35, dimension: "Behavioural Fatigue", text: "I take frequent breaks while working." },
    { id: 36, dimension: "Behavioural Fatigue", text: "I procrastinate easily even on important deadlines." },
    { id: 37, dimension: "Behavioural Fatigue", text: "I get distracted easily while working." },
    { id: 38, dimension: "Behavioural Fatigue", text: "I lose consistency in my daily routine." },
    { id: 39, dimension: "Behavioural Fatigue", text: "I avoid responsibilities and depend on others to complete tasks." },
    { id: 40, dimension: "Behavioural Fatigue", text: "I switch tasks to avoid completing work." },
    { id: 41, dimension: "Behavioural Fatigue", text: "I hesitate to begin work even when I have enough time." },
    { id: 42, dimension: "Behavioural Fatigue", text: "I cut tasks short often to end them faster." },
    { id: 43, dimension: "Behavioural Fatigue", text: "I feel inactive during work and prefer to remain idle." },
    { id: 44, dimension: "Behavioural Fatigue", text: "I struggle to stick to plans I set for myself." },
    { id: 45, dimension: "Behavioural Fatigue", text: "I find myself avoiding social commitments due to lack of energy." },
    
    { id: 46, dimension: "Performance Fatigue", text: "I cannot maintain efficiency throughout the day." },
    { id: 47, dimension: "Performance Fatigue", text: "I take longer to complete familiar tasks than I used to." },
    { id: 48, dimension: "Performance Fatigue", text: "The quality of my work is inconsistent." },
    { id: 49, dimension: "Performance Fatigue", text: "I struggle to meet my deadlines on time." },
    { id: 50, dimension: "Performance Fatigue", text: "I feel tired soon after starting work." },
    { id: 51, dimension: "Performance Fatigue", text: "My work output is lower than usual." },
    { id: 52, dimension: "Performance Fatigue", text: "I fail to give consistent effort to my tasks." },
    { id: 53, dimension: "Performance Fatigue", text: "My performance drops gradually throughout the day." },
    { id: 54, dimension: "Performance Fatigue", text: "I feel my work speed has decreased compared to the past." },
    { id: 55, dimension: "Performance Fatigue", text: "I cannot sustain productivity for long periods." },
    { id: 56, dimension: "Performance Fatigue", text: "I struggle to meet my own performance expectations." },
    { id: 57, dimension: "Performance Fatigue", text: "I cannot deliver work that meets my usual standards." },
    { id: 58, dimension: "Performance Fatigue", text: "I feel less capable while working under pressure." },
    { id: 59, dimension: "Performance Fatigue", text: "I struggle to maintain quality in my work output." },
    { id: 60, dimension: "Performance Fatigue", text: "I make more errors than usual when completing routine tasks." }
];

const container = document.getElementById('items-container');
const form = document.getElementById('mfas-form');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const resultsSection = document.getElementById('results-section');
const totalScoreEl = document.getElementById('total-score');
const fatigueLevelEl = document.getElementById('fatigue-level');
const fatigueInterpEl = document.getElementById('fatigue-interpretation');
const dimensionScoresEl = document.getElementById('dimension-scores');

// Render Items
function renderItems() {
    let currentDimension = "";
    let html = "";
    
    items.forEach((item, index) => {
        if (item.dimension !== currentDimension) {
            currentDimension = item.dimension;
            html += `<div class="dimension-header"><h3>${currentDimension}</h3></div>`;
        }
        
        html += `
            <div class="item-row" id="q${item.id}-row">
                <div class="item-text">${item.id}. ${item.text}</div>
                <div class="likert-options">
                    ${[1, 2, 3, 4, 5].map(val => `
                        <label class="likert-option">
                            <input type="radio" name="q${item.id}" value="${val}" required onchange="updateProgress()">
                            <div class="likert-dot"></div>
                            <span class="likert-label">${getLabel(val)}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function getLabel(val) {
    const labels = ["Strongly Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Strongly Agree"];
    return labels[val - 1];
}

// Progress Tracking
function updateProgress() {
    const answered = form.querySelectorAll('input[type="radio"]:checked').length;
    const percentage = (answered / items.length) * 100;
    progressFill.style.width = `${percentage}%`;
    progressText.innerText = `${answered}/${items.length} Items Completed`;
}

// Form Submission
form.onsubmit = (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    let totalScore = 0;
    const dimensionScores = {
        "Cognitive Failure": 0,
        "Emotional Fatigue": 0,
        "Behavioural Fatigue": 0,
        "Performance Fatigue": 0
    };
    
    items.forEach(item => {
        const score = parseInt(formData.get(`q${item.id}`));
        totalScore += score;
        dimensionScores[item.dimension] += score;
    });
    
    displayResults(totalScore, dimensionScores);
};

function displayResults(total, dimensions) {
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    totalScoreEl.innerText = total;
    
    let level = "";
    let interpretation = "";
    let color = "";
    
    if (total <= 140) {
        level = "Low Mental Fatigue";
        interpretation = "Individual shows good mental energy and functioning. Cognitive, emotional, behavioural, and performance capacities are largely intact.";
        color = "#10b981"; // Emerald
    } else if (total <= 220) {
        level = "Moderate Mental Fatigue";
        interpretation = "Individual experiences occasional fatigue affecting performance. Some dimensions may be noticeably impaired under stress or sustained effort.";
        color = "#f59e0b"; // Amber
    } else {
        level = "High Mental Fatigue";
        interpretation = "Individual shows high and significant fatigue impacting cognition, emotions, and daily functioning. Immediate intervention or support is recommended.";
        color = "#ef4444"; // Red
    }
    
    fatigueLevelEl.innerText = level;
    fatigueLevelEl.style.color = color;
    totalScoreEl.style.color = color;
    fatigueInterpEl.innerText = interpretation;
    
    dimensionScoresEl.innerHTML = Object.entries(dimensions).map(([name, score]) => `
        <div class="card" style="padding: 1rem; text-align: center; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);">
            <div style="font-size: 0.75rem; color: #94a3b8; text-transform: uppercase;">${name}</div>
            <div style="font-size: 1.5rem; font-weight: 700; color: white;">${score}</div>
            <div style="font-size: 0.65rem; color: #64748b;">Range: 15-75</div>
        </div>
    `).join('');
}

// Initial Render
renderItems();
