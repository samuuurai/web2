const message = `to,
the love of my life,
varsha.

happy anniversary baby, i can't believe its been a year, a whole year of some of the best memories of my life, all with you. i never thought i could love, and be loved so deeply, i'm not who i was a year ago and in a very good way. your love and companionship has made me a better person in all aspects and i'm immensely grateful that someone amazing like you chose me, i love you so much baby, i see you in my future, in my plans, you're the centre of my attention, i hope you like this little gift i made for you ♥

click anywhere to continue`;

// --- SPECIAL DATES FOR CALENDAR ---
const specialDates = {
    "2025-8-7": {
        text: "Moving into the flat in Delhi NCR! It was chaotic but exciting. Between sorting out the rent backdates and setting up the place, your support meant everything to me.",
        images: ["photo1.png"]
    },
    "2025-11-15": { 
        text: "Managing the college event interviews for Crossroads. It was exhausting, but seeing you afterward always made the stress melt away.",
        images: ["photo2.png"]
    },
    "2026-1-12": {
        text: "Our trip to Mussoorie! The cold mountain air, the beautiful views, and hunting down the best vegetarian spots for you. A perfect getaway.",
        images: ["photo3.png"]
    }
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    // Audio Setup
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('toggle-btn');
    const icon = document.getElementById('btn-icon');
    const playIcon = "./images/play.webp";
    const pauseIcon = "./images/pause.webp";

    const handleToggle = () => {
        if (audio.paused) {
            audio.play().then(() => icon.src = pauseIcon).catch(err => console.log("Interaction required"));
        } else {
            audio.pause();
            icon.src = playIcon;
        }
    };

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        handleToggle();
    });

    window.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().then(() => icon.src = pauseIcon);
        }
    }, { once: true });

    // Title Animation Setup
    const title = document.querySelector('.frutiger-aero-sway');
    if (title) {
        const text = title.textContent;
        title.innerHTML = text.split('').map((char, i) => {
            if (char === ' ') return `<span style="min-width: 0.3em;">&nbsp;</span>`;
            return `<span data-text="${char}" style="animation-delay: ${i * 0.2}s">${char}</span>`;
        }).join('');
    }

    // Petal Generation Setup
    const container = document.getElementById('petal-container');
    const petalImages = ['./images/petal1.webp','./images/petal2.webp','./images/petal3.webp','./images/petal4.webp'];
    const petalCount = 15;

    for (let i = 0; i < petalCount; i++) {
        createPetal(container, petalImages);
    }
});

function createPetal(container, images) {
    const petal = document.createElement('div');
    const size = Math.random() * 20 + 20 + "px";
    
    petal.className = 'petal';
    petal.style.width = size;
    petal.style.height = size;
    petal.style.left = Math.random() * 100 + "vw";
    
    const randomImg = images[Math.floor(Math.random() * images.length)];
    petal.style.backgroundImage = `url('${randomImg}')`;

    const fallDuration = Math.random() * 5 + 5 + "s";
    const swayDuration = Math.random() * 2 + 2 + "s";
    const delay = Math.random() * 10 + "s";

    petal.style.animationDuration = `${fallDuration}, ${swayDuration}`;
    petal.style.animationDelay = `${delay}, 0s`;

    container.appendChild(petal);
}

// --- GAME LOGIC ---
const cat = document.getElementById('cat');
const cake = document.getElementById('cake');
const fakeItem = document.getElementById('knife');
const headt = document.getElementById('headt');

let gameState = "start"; 
let mouseX = 0;
let mouseY = 0;

cat.addEventListener('click', () => {
    if (gameState === "start") {
        gameState = "hasKnife";
        cat.src = "./images/angry_cat.webp"; 
        fakeItem.src = "./images/knife.webp"; 
        fakeItem.style.display = "block";
        document.body.style.cursor="none";
    } 
    else if (gameState === "hasKnife") {
        gameState = "start"
        cat.src = "./images/start_cat.webp"
        document.body.style.cursor="default";
    }
    else if (gameState === "hasSlice") {
        gameState = "finished";
        cat.src = "./images/cat_final.webp";
        fakeItem.style.display = "none";
        document.body.style.cursor = "default";
        showToast("Yeshhh happy happy cat");
        
        setTimeout(() => {
            cat.classList.add('fade-out');
            cake.classList.add('fade-out');
            headt.classList.add('pull-up');
            window.dispatchEvent(new Event('gameComplete'));
        }, 1000);
    }
});

cake.addEventListener('click', () => {
    if (gameState === "hasKnife") {
        gameState = "hasSlice";
        cake.src="./images/cake_cut.webp";
        fakeItem.src = "./images/cake_slice.webp";
        document.body.style.cursor="none"; 
    } else if (gameState === "start") {
        showToast("Nu beb nu hands!");
    }
});

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function updateCursor() {
    if (gameState === "hasKnife" || gameState === "hasSlice") {
        fakeItem.style.left = mouseX + "px";
        fakeItem.style.top = mouseY + "px";
    } else if (gameState === "start") {
        fakeItem.style.display = 'none'; 
    }
    requestAnimationFrame(updateCursor);
}
updateCursor();

// --- UTILITIES ---
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

let typingTimer;

function typeWriter(text, elementId, speed) {
    let i = 0;
    const element = document.getElementById(elementId);
    const formattedText = text.replace(/\n/g, "<br>"); 
    element.innerHTML = "";
    
    function type() {
        if (element.classList.contains('fade-out')) {
            clearTimeout(typingTimer);
            return; 
        }

        if (i < formattedText.length) {
            if (formattedText.charAt(i) === '<') {
                let tagEnd = formattedText.indexOf('>', i);
                element.innerHTML += formattedText.substring(i, tagEnd + 1);
                i = tagEnd + 1;
            } else {
                element.innerHTML += formattedText.charAt(i);
                i++;
            }
            typingTimer = setTimeout(type, speed);
        }
    }
    type();
}

// --- PHASE 2: STORY TEXT ---
window.addEventListener('gameComplete', () => {
    setTimeout(() => {
        typeWriter(message, "final-message", 1);

        setTimeout(() => {
            console.log("Paragraph finished. Click to continue enabled.");
            
            window.addEventListener('click', () => {
                const msg = document.getElementById('final-message');
                clearTimeout(typingTimer);
                msg.classList.add('fade-out');
                void msg.offsetWidth;
                
                setTimeout(() => {
                    window.dispatchEvent(new Event('startCalendar'));
                }, 1000);
            }, { once: true });

            document.getElementById('final-message').style.cursor = "pointer";
            
        }, 1000); 
    }, 1200); 
});

// --- PHASE 3: HORIZONTAL CALENDAR TIMELINE ---
let resumeSignal;

window.addEventListener('startCalendar', async () => {
    const calendarSection = document.getElementById('calendar-section');
    const wrapper = document.getElementById('calendar-wrapper');

    calendarSection.classList.remove('hidden');
    
    setTimeout(async () => {
        calendarSection.classList.add('fade-in');

        const startYear = 2025;
        const startMonth = 4; // April
        const totalMonths = 14; 

        wrapper.innerHTML = "";
        let allDays = []; // Array to store all day elements for the scanning loop

        // 1. Build the entire 14-month DOM upfront
        for (let i = 0; i < totalMonths; i++) {
            let currentMonth = ((startMonth - 1 + i) % 12) + 1;
            let currentYear = startYear + Math.floor((startMonth - 1 + i) / 12);

            const monthBlock = document.createElement('div');
            monthBlock.className = 'month-container';

            const mLabel = document.createElement('h3');
            mLabel.className = 'month-label';
            mLabel.innerText = new Date(currentYear, currentMonth - 1).toLocaleString('default', { month: 'long', year: 'numeric' });
            monthBlock.appendChild(mLabel);

            const grid = document.createElement('div');
            grid.className = 'calendar-grid';

            const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();

            for (let d = 1; d <= daysInMonth; d++) {
                const day = document.createElement('div');
                day.className = "day unscanned"; 
                day.innerText = d;
                grid.appendChild(day);

                let dateKey = `${currentYear}-${currentMonth}-${d}`;
                
                // Store the reference so we can animate it later
                allDays.push({
                    el: day,
                    dateKey: dateKey,
                    isSpecial: !!specialDates[dateKey],
                    monthBlock: monthBlock
                });
            }
            monthBlock.appendChild(grid);
            wrapper.appendChild(monthBlock);
        }

        // Wait a second for the UI to settle before starting the scan
        await new Promise(r => setTimeout(r, 800));
        let hasShownClickToast = false;
        // 2. Animate the timeline horizontally
        for (let i = 0; i < allDays.length; i++) {
            let d = allDays[i];

            await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

            // Reveal the day
            d.el.classList.remove('unscanned');
            d.el.classList.add('highlight');

            // Auto-scroll the wrapper when a new month starts
            if (d.el.innerText === "1" && i > 0) {
                wrapper.scrollTo({
                    left: d.monthBlock.offsetLeft - wrapper.offsetLeft - 20, 
                    behavior: 'smooth'
                });
            }

            if (d.isSpecial) {
                // Add styling to make it look like a button
                d.el.classList.add('special-date', 'pulse-highlight');
                if (!hasShownClickToast) {
                    showToast("click on the date <3");
                    hasShownClickToast = true; // Lock it so it never shows again
                }

                // WAIT for the user to physically click the date element
                await new Promise(resolve => {
                    d.el.addEventListener('click', function onClick() {
                        d.el.removeEventListener('click', onClick); // Remove this specific listener
                        d.el.classList.remove('pulse-highlight'); // Stop the pulse
                        
                        openModal(specialDates[d.dateKey]);
                        
                        // Set the signal. The loop stays paused until the modal is closed.
                        resumeSignal = resolve; 
                    });
                });

                // Re-attach a permanent listener so it works after the timeline is over
                d.el.addEventListener('click', () => openModal(specialDates[d.dateKey]));
            }
        }

        showToast("one year completed!!");

    }, 50);
});

function openModal(data) {
    const modal = document.getElementById('modal-overlay');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <p>${data.text}</p>
        <div class="modal-images">
            ${data.images.map(img => `<img src="${img}" alt="memory" onerror="this.style.display='none'">`).join('')}
        </div>
    `;
    modal.classList.remove('hidden');
}

function resumeTimeline() {
    const modal = document.getElementById('modal-overlay');
    if (!modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
        if (resumeSignal) {
            const signal = resumeSignal;
            resumeSignal = null;
            signal(); // Resume the calendar loop
        }
    }
}