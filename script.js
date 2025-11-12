alert('script.js loaded');
console.log('script.js loaded');

const affirmations = [
    "You are safe right now.",
    "Your body knows how to be calm.",
    "You do not need to know everything.",
    "You are growing at your on pace.",
    "You deserve peace.",
    "You are allowed to rest.",
    "You have survived every hard moment so far.",
];

function newAffirmation() {
    const randomIndex = Math.floor(Math.random() * affirmations.length);
    const out = document.getElementById("affirmation");
    if (!out) { console.error("No #affirmation element found"); return; }
    out.innnerText = affirmations[randomIndex];
    document.getElementById("affirmation").innerText = affirmations[randomIndex];

    
}

document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btn");
    const out = document.getElementById("affirmation");
    console.log("DOMContentLoaded. btn:", !!btn, "affirmation:", !!out);
    if (btn) {
        btn.addEventListener("click", () => {
            console.log("Button clicked");
            newAffirmation();
        });
    } else {
        console.error("No #btn element found");
    }
});