function showQuizResult(career) {
    const result = document.getElementById("quiz-result");

    if (career === "technology") {
        result.innerHTML =
            "<h3>Your Career Match: Technology 💻</h3><p>You may enjoy Software Development, Data Science, AI, Cybersecurity, or Web Development.</p>";
    }

    else if (career === "creative") {
        result.innerHTML =
            "<h3>Your Career Match: Creative Field 🎨</h3><p>You may enjoy Graphic Design, UI/UX Design, Content Creation, or Digital Marketing.</p>";
    }

    else if (career === "business") {
        result.innerHTML =
            "<h3>Your Career Match: Business 📈</h3><p>You may enjoy Management, Entrepreneurship, Finance, Marketing, or Business Analytics.</p>";
    }

    else if (career === "science") {
        result.innerHTML =
            "<h3>Your Career Match: Science 🔬</h3><p>You may enjoy Engineering, Research, Medicine, Biotechnology, or Environmental Science.</p>";
    }

    result.style.display = "block";
    result.scrollIntoView({ behavior: "smooth" });
}