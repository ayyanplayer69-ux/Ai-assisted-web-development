// new: using fetch to load a JSON file
fetch('data.json')
    .then(response => {
        // new: checking response.ok before parsing to catch failed requests
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        return response.json();
    })
    .then(data => {
        const nameEl = document.getElementById('user-name');
        const emailEl = document.getElementById('user-email');
        const birthdayEl = document.getElementById('user-birthday');
        const picEl = document.getElementById('profile-pic');

        if (nameEl) nameEl.textContent = data.personalInfo.name;
        if (emailEl) emailEl.textContent = data.personalInfo.email;
        if (birthdayEl) birthdayEl.textContent = data.personalInfo.birthday;
        if (picEl) picEl.src = data.personalInfo.avatar;

        const eduList = document.getElementById('education-list');
        if (eduList) {
            // new: using forEach with createElement to build list items dynamically from an array
            data.education.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                eduList.appendChild(li);
            });
        }

        const skillsList = document.getElementById('skills-list');
        if (skillsList) {
            data.skills.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                skillsList.appendChild(li);
            });
        }
    })
    .catch(err => console.error('Failed to load data.json:', err));


// new: generating multiple elements in a loop and randomising them
const cubeField = document.getElementById('cube-field');
const cubeCount = 18;

if (cubeField) {
    for (let i = 0; i < cubeCount; i++) {
        const size = Math.random() * 60 + 30;
        const cube = document.createElement('div');
        cube.classList.add('cube');

        // new: using setProperty to set a custom CSS variable (--s) from JavaScript
        cube.style.setProperty('--s', `${size}px`);
        cube.style.width = `${size}px`;
        cube.style.height = `${size}px`;
        cube.style.left = `${Math.random() * 100}vw`;
        cube.style.top = `${Math.random() * 100}vh`;
        cube.style.animationDuration = `${Math.random() * 15 + 10}s`;
        cube.style.animationDelay = `${Math.random() * -20}s`;

        const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
        faces.forEach(face => {
            const faceDiv = document.createElement('div');
            faceDiv.classList.add('cube-face', `face-${face}`);
            cube.appendChild(faceDiv);
        });

        cubeField.appendChild(cube);
    }
}


// new: To draw text and manipulate pixel data directly
const canvas = document.getElementById('static-name');
if (canvas) {
    const ctx = canvas.getContext('2d');
    const name = "MUHAMMAD AYYAN";

    function drawStaticName() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.font = 'bold 60px Poppins, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff';
        ctx.fillText(name, canvas.width / 2, canvas.height / 2);

        // new: using getImageData to read individual pixel RGBA values from a canvas
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        // new: looping through pixel data in steps of 4  to randomise colour per pixel
        for (let i = 0; i < data.length; i += 4) {
            const alpha = data[i + 3];
            if (alpha > 0) {
                const gray = Math.random() * 255;
                data[i] = gray;
                data[i + 1] = gray;
                data[i + 2] = gray;
            }
        }

        // new: using putImageData to write the modified pixels 
        ctx.putImageData(imageData, 0, 0);
    }

    // new: using document.fonts.ready to wait for the font to load before drawing
    document.fonts.ready.then(() => {
        setInterval(drawStaticName, 50);
    });
}


// new: using addEventListener to toggle visibility between two sections on click
const showSkillsBtn = document.getElementById('show-skills-trigger');
const showEduBtn = document.getElementById('show-edu-trigger');
const eduSection = document.getElementById('education-section');
const skillsSection = document.getElementById('skills-section');

if (showSkillsBtn && eduSection && skillsSection) {
    showSkillsBtn.addEventListener('click', () => {
        eduSection.style.display = 'none';
        skillsSection.style.display = 'table';
    });
}

if (showEduBtn && eduSection && skillsSection) {
    showEduBtn.addEventListener('click', () => {
        skillsSection.style.display = 'none';
        eduSection.style.display = 'table';
    });
}


// new: building an SVG path dynamically to draw a line that follows the mouse
(function initCursorTrail() {
    const container = document.createElement('div');
    container.id = 'cursor-trail';
    container.innerHTML = `<svg><path id="trail-path"></path></svg>`;
    document.body.appendChild(container);

    const path = document.getElementById('trail-path');
    const points = [];
    const maxPoints = 20;

    // new: tracking mousemove  to build a trail effect
    document.addEventListener('mousemove', (e) => {
        points.push({ x: e.clientX, y: e.clientY });
        if (points.length > maxPoints) points.shift();

        if (points.length > 1) {
            let d = `M ${points[0].x} ${points[0].y}`;
            for (let i = 1; i < points.length; i++) {
                d += ` L ${points[i].x} ${points[i].y}`;
            }
            path.setAttribute('d', d);
        }
    });

    // new: to gradually shrink the trail so it fades out over time
    setInterval(() => {
        if (points.length > 0) {
            points.shift();
            if (points.length > 1) {
                let d = `M ${points[0].x} ${points[0].y}`;
                for (let i = 1; i < points.length; i++) {
                    d += ` L ${points[i].x} ${points[i].y}`;
                }
                path.setAttribute('d', d);
            } else {
                path.setAttribute('d', '');
            }
        }
    }, 40);
})();


// new: calculating rotation angles from cursor position relative to an element for a 3D tilt effect
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('mousemove', (e) => {
        const rect = link.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;

        link.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px) scale(1.08)`;
    });

    link.addEventListener('mouseleave', () => {
        link.style.transform = '';
    });
});


// new: using window load event with setTimeout to sequence an animation after the page loads
window.addEventListener('load', () => {
    const nameCanvas = document.getElementById('static-name');
    if (nameCanvas) {
        setTimeout(() => nameCanvas.classList.add('shrink-through'), 1200);
    }
});


function updateClock() {
    const clockEl = document.getElementById('datetime-display');
    if (clockEl) {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], {
            hour: '2-digit', minute: '2-digit', second: '2-digit'
        });
        const dateStr = now.toLocaleDateString([], {
            day: '2-digit', month: 'short', year: 'numeric'
        });
        clockEl.textContent = `${dateStr} — ${timeStr}`;
    }
}

updateClock();
setInterval(updateClock, 1000);

// new: using recursive setTimeout with a random delay to trigger an effect at irregular intervals
function triggerProfileGlitch() {
    const pic = document.getElementById('profile-pic');
    const wrapper = document.getElementById('profile-pic-wrapper');
    if (!pic || !wrapper) return;

    pic.classList.add('glitching');
    wrapper.classList.add('glitching');

    setTimeout(() => {
        pic.classList.remove('glitching');
        wrapper.classList.remove('glitching');
    }, 900);
}

function scheduleNextGlitch() {
    const delay = Math.random() * 3000 + 2000; // every 2-5 seconds
    setTimeout(() => {
        triggerProfileGlitch();
        scheduleNextGlitch();
    }, delay);
}

scheduleNextGlitch();