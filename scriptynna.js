// affirmation list
const affirmations = [
    "You are strong and resilient.",
    "Your feelings are valid.",
    "Small steps lead to big change.",
    "Rest is productive.",
    "You deserve happiness.",
    "Your story matters.",
    "You are enough, just as you are.",
];
function showAffirmation() {
    const result = document.getElementById('affirmation-result');
    const rand = affirmations[Math.floor(Math.random() * affirmations.length)];
    if (result) result.textContent = rand;
}

// self-care tips
const tips = [
    "Take 5 deep breaths.",
    "Drink a glass of water.",
    "Go for a short walk.",
    "Write down one thing you are grateful for.",
    "Listen to your favorite music.",
    "Stretch your body gently.",
    "Reach out to a friend.",
];
function showTip() {
    const result = document.getElementById('tip-result');
    const rand = tips[Math.floor(Math.random() * tips.length)];
    if (result) result.textContent = rand;
}

// Story submission fomr
function toggleStoryForm() {
    const form = document.getElementById('story-form');
    if (!form) return;
    form.classList.toggle('hidden');
    const res = document.getElementById('story-result');
    if (res) res.textContent = '';
}
function submitStory(e) {
    e.preventDefault();
    const textarea = e.target.querySelector('textarea');
    const value = textarea.value.trim();
    if (value) {
        const res = document.getElementById('story-result');
        if (res) res.textContent = "Thank you for sharing. 💜";
        textarea.value = "";
        const form = document.getElementById('story-form');
        if (form) form.classList.add('hidden');
    } else {
        const res = document.getElementById('story-result');
        if (res) res.textContent = "Please write something first.";
    }
}

/* navigation interactivity: */
document.addEventListener('DOMContentLoaded', () => {
    // set active nav button based on currnet pathname
    const path = window.location.pathname.split('/').pop().toLowerCase() || 'ynnaweb.html';
    const mapping = {
        'ynnaweb.html': 'home',
        '': 'home',
        'index.html': 'home',
        'services.html': 'services',
        'about.html': 'about',
        'contact.html': 'contact'
    };
    const currentPage = mapping[path] || 'home';
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        const page = btn.getAttribute('data-page');
        // alternative interact... (use tab and enter)
        btn.addEventListener('keydown', (ev) => {
            if (ev.key === ' ' || ev.key === 'Enter') {
                ev.preventDefault();
                btn.click();
            }
        });
        if (page === currentPage) btn.classList.add('active');
    });
});