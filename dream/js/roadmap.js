const modal = document.getElementById("roadmapModal");
const goalTitle = document.getElementById("goalTitle");
const roadmapSteps = document.getElementById("roadmapSteps");
const closeBtn = document.querySelector(".close");

const roadmaps = {
    "fitness": [
        "Start with a simple 10-minute workout routine.",
        "Increase intensity weekly based on comfort.",
        "Add balanced diet and hydration habits.",
        "Track progress every week."
    ],
    "Study Better": [
        "Set a fixed study schedule.",
        "Use active recall & spaced repetition.",
        "Remove distractions and follow Pomodoro.",
        "Revise weekly to strengthen memory."
    ],
    "Learn a Skill": [
        "Choose one skill (coding, painting, cooking).",
        "Dedicate 30 minutes daily to practice.",
        "Follow online tutorials + small projects.",
        "Test yourself every month to measure growth."
    ],
    "Mindfulness": [
        "Start with 5-minute breathing exercises.",
        "Practice daily journaling.",
        "Identify triggers & work on emotional balance.",
        "Do weekly digital detox."
    ],
    "Career Growth": [
        "Set short-term & long-term career goals.",
        "Learn industry-relevant tools.",
        "Build resume + portfolio.",
        "Apply strategically & network regularly."
    ],
    "Spiritual & Emotional Balance": [
        "Practice gratitude journaling.",
        "Read self-help or spiritual books.",
        "Spend time in nature or meditation.",
        "Reflect weekly on emotional well-being."
    ]
};

// OPEN MODAL WHEN POLAROID CLICKED
document.querySelectorAll(".polaroid").forEach(card => {
    card.addEventListener("click", () => {
        const goal = card.dataset.goal;
        goalTitle.textContent = goal + " - Roadmap";

        roadmapSteps.innerHTML = "";
        roadmaps[goal].forEach(step => {
            roadmapSteps.innerHTML += `<p>• ${step}</p>`;
        });

        modal.style.display = "block";
    });
});

// CLOSE MODAL
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };
