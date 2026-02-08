const btn = document.getElementById("surpriseBtn");
const stageBox = document.getElementById("stageBox");
const effects = document.getElementById("effects");

let stage = 0;

const surprises = [
    "🍫 Stage 1: Jaan, you are sweeter than every chocolate in the world.",
    "💖 Stage 2: Every smile of yours melts my heart instantly.",
    "✨ Stage 3: You are my comfort, my happiness, my forever.",
    "❤️ Final Stage: I don’t need chocolate… I only need YOU, Jaan."
];

btn.addEventListener("click", () => {
    if (stage < surprises.length) {
        stageBox.classList.remove("hidden");
        stageBox.innerHTML = surprises[stage];
        createEffects();
        stage++;
        btn.innerText = stage === surprises.length ? "Surprise Completed 💝" : "Next Surprise 🎁";
    }
});

function createEffects() {
    for (let i = 0; i < 15; i++) {
        const el = document.createElement("div");
        el.classList.add("effect");
        el.innerHTML = Math.random() > 0.5 ? "❤️" : "🍫";
        el.style.left = Math.random() * 100 + "vw";
        el.style.animationDuration = (Math.random() * 3 + 3) + "s";
        effects.appendChild(el);

        setTimeout(() => el.remove(), 5000);
    }
}
