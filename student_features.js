// student_features.js

// 1. Rendering the Student Learning Dashboard
function renderStudentDashboard() {
    const dashboard = `
        <div class="dashboard-page" id="page-learning" style="display:block;">
            <h1>🎓 My Learning</h1>
            <div class="masonry-grid">
                <div class="skill-card">
                    <h3>English Speaking</h3>
                    <div class="progress-bar-container"><div class="progress-bar-fill" style="width: 40%;"></div></div>
                    <p>40% Complete</p>
                </div>
            </div>
            <h3>Upcoming Sessions</h3>
            <div class="request-card">
                <div><strong>Wednesday 7 PM</strong> - Session with Sarah</div>
                <button class="req-btn btn-accept">Join</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', dashboard);
}

// 2. AI Learning Roadmap Logic
function generateRoadmap(skill) {
    const roadmap = `
        <div class="dashboard-page" id="page-roadmap" style="display:block;">
            <h1>Roadmap: ${skill}</h1>
            <ul class="completed-list">
                <li><span>✓</span> Basic Vocabulary</li>
                <li><span>✓</span> Daily Conversations</li>
                <li>...</li>
            </ul>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', roadmap);
}