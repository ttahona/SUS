// achievements.js
const badges = {
    "first_teacher": { name: "First Teacher", icon: "🏅" },
    "ten_sessions": { name: "10 Sessions Completed", icon: "🏅" },
    "top_mentor": { name: "Top Mentor", icon: "🏅" },
    "community_favorite": { name: "Community Favorite", icon: "🏅" },
    "skill_expert": { name: "Skill Expert", icon: "🏅" }
};

function displayBadges(userBadges) {
    const container = document.getElementById('badge-display-area');
    container.innerHTML = "";
    userBadges.forEach(id => {
        const badge = badges[id];
        const span = document.createElement('span');
        span.className = 'badge';
        span.innerHTML = `${badge.icon} ${badge.name}`;
        container.appendChild(span);
    });
}