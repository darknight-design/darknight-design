// frontend/script.js
console.log("Youth Governance Hub loaded");

const deptMappings = {
    '🏗️ Infrastructure': 'pages/infrastructure.html',
    '🌾 Agriculture': 'pages/agriculture.html',
    '⚡ Energy': 'pages/energy.html',
    '📚 Education': 'pages/education.html',
    '🩺 Health': 'pages/health.html',
    '⚽ Youth & Sport': 'pages/youth-sport.html'
};

document.querySelectorAll('.dept-card').forEach(card => {
    card.addEventListener('click', () => {
        const deptName = card.innerText.trim();
        const pageUrl = deptMappings[deptName];
        if (pageUrl) {
            window.location.href = pageUrl;
        } else {
            alert(`Page for ${deptName} coming soon.`);
        }
    });
    card.tabIndex = 0;
    card.addEventListener('keypress', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            card.click();
        }
    });
});

