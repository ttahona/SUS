// teacher_dashboard.js

// Function to render the Teacher Dashboard
function renderTeacherDashboard() {
    // Analytics Data
    const stats = {
        students: 15,
        sessions: 48,
        rating: 4.9,
        skills: ["Graphic Design", "Canva", "Photoshop"]
    };

    const dashboardHTML = `
        <div class="dashboard-page" id="page-11" style="display:block;">
            <div class="dashboard-header">
                <h1>Welcome, Ahmed</h1>
            </div>
            
            <div style="display: flex; gap: 20px; flex-wrap: wrap; justify-content: center;">
                <div class="progress-card">
                    <h3>Teaching Stats</h3>
                    <p>Students: ${stats.students}</p>
                    <p>Sessions: ${stats.sessions}</p>
                    <p>Rating: ⭐ ${stats.rating}</p>
                    <div class="progress-bar-container"><div class="progress-bar-fill" style="width: 90%;"></div></div>
                </div>

                <div class="progress-card">
                    <h3>Teaching Skills</h3>
                    ${stats.skills.map(s => `<li>✓ ${s}</li>`).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', dashboardHTML);
}