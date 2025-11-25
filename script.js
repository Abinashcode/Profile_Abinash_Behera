const roles = [
    "Software Developer",
    // "Web Developer",
    // "IoT Engineer",
    "Programmer"
];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;
let speed = 120;

function typingEffect() {
    currentText = roles[index];

    if (!isDeleting) {
        document.getElementById("typing").innerHTML = currentText.substring(0, charIndex++);
    } else {
        document.getElementById("typing").innerHTML = currentText.substring(0, charIndex--);
    }

    if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => {isDeleting = true}, 1000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        index = (index + 1) % roles.length;
    }

    setTimeout(typingEffect, isDeleting ? 50 : 150);
}

typingEffect();
