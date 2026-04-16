// --- Navigation Routing ---
const navButtons = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.view');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        views.forEach(v => v.classList.remove('active'));
        
        const targetId = btn.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
        
        if(targetId === 'story-view') {
           setTimeout(() => checkTimelineVisibility(), 100);
        }
    });
});

// --- Timeline Scroll Animation ---
const timelineItems = document.querySelectorAll('.timeline-item');
function checkTimelineVisibility() {
    const triggerBottom = window.innerHeight * 0.9;
    timelineItems.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        if (itemTop < triggerBottom) {
            item.classList.add('show');
        }
    });
}
window.addEventListener('scroll', checkTimelineVisibility);

// --- Open When Letters ---
function openLetter(envelopeElement) {
    envelopeElement.classList.toggle('open');
}

// --- Miss You Button Logic ---
const missYouBtn = document.getElementById('missYouBtn');
const pingStatus = document.getElementById('pingStatus');

missYouBtn.addEventListener('click', () => {
    missYouBtn.style.transform = 'scale(0.9)';
    setTimeout(() => { missYouBtn.style.transform = 'scale(1)'; }, 150);

    pingStatus.innerText = "Sending love across the ocean... ✨";
    pingStatus.classList.add('show');

    setTimeout(() => {
        pingStatus.innerText = "He has been gently nudged! 💌";
        setTimeout(() => { pingStatus.classList.remove('show'); }, 3000);
    }, 1500);
});

// --- Fortune Cookie Logic ---
const fortunes = [
    "You always make my heart take flight! ✈️",
    "You have clearance to land in my heart anytime. 🛬",
    "I can't wait to travel the world with my favorite pilot! 🌍",
    "You're my favorite copilot in life.",
    "Even miles above the clouds, I know you're thinking of me.",
    "Wishing you clear skies, tailwinds, and a great day! 🌤️",
    "My heart soars every time I hear your voice.",
    "I love you to the stratosphere and back! ✨"
];

const cookieContainer = document.getElementById('cookieContainer');
const fortuneText = document.getElementById('fortuneText');
const resetCookieBtn = document.getElementById('resetCookieBtn');
const instruction = document.querySelector('.instruction');

let isCracked = false;

function crackCookie() {
    if (isCracked) return;
    
    // Pick random fortune
    const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    fortuneText.innerText = randomFortune;
    
    // Animate crack
    cookieContainer.classList.add('cracked');
    instruction.classList.add('hidden');
    isCracked = true;
    
    // Show reset button gracefully after animation finishes
    setTimeout(() => {
        resetCookieBtn.classList.add('visible');
    }, 1200);
}

resetCookieBtn.addEventListener('click', () => {
    // Reset cookie logic
    cookieContainer.classList.remove('cracked');
    resetCookieBtn.classList.remove('visible');
    
    // Wait for animation to close before making it clickable again
    setTimeout(() => {
        instruction.classList.remove('hidden');
        isCracked = false;
        fortuneText.innerText = "A message is arriving...";
    }, 600);
});
