function analyzeSkills() {

    let role = document.getElementById("role").value;

    let checked = document.querySelectorAll(".skills input:checked");
    let userSkills = [];

    checked.forEach(skill => {
        userSkills.push(skill.value);
    });

    let requiredSkills = [];

    // ROLE LOGIC
    if (role === "frontend") {
        requiredSkills = ["HTML", "CSS", "JavaScript", "React"];
    }
    else if (role === "backend") {
        requiredSkills = ["Node", "SQL", "JavaScript"];
    }
    else if (role === "data") {
        requiredSkills = ["Python", "SQL"];
    }

    // FIND MISSING SKILLS
    let missing = requiredSkills.filter(skill => !userSkills.includes(skill));

    // OUTPUT
    let output = document.getElementById("output");

    if (missing.length === 0) {
        output.innerHTML = "🎉 Great! You are ready for this role.";
    } else {
        output.innerHTML = `
            <h3>❌ Missing Skills:</h3>
            <ul>
                ${missing.map(s => `<li>${s}</li>`).join("")}
            </ul>

            <h3>📌 Roadmap:</h3>
            <ol>
                ${missing.map(s => `<li>Learn ${s}</li>`).join("")}
            </ol>
        `;
    }
}