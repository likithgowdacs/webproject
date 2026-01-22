function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

/* Simple fade-in effect on scroll */
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            sec.style.opacity = 1;
            sec.style.transform = "translateY(0)";
        }
    });
});

/* Initial animation setup */
sections.forEach(sec => {
    sec.style.opacity = 0;
    sec.style.transform = "translateY(40px)";
    sec.style.transition = "all 0.8s ease";
});

// Feedback form: Save to Notepad (txt file)
document.addEventListener("DOMContentLoaded", function () {
    const feedbackForm = document.getElementById("feedbackForm");
    if (feedbackForm) {
        feedbackForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = document.getElementById("fbName").value.trim();
            const email = document.getElementById("fbEmail").value.trim();
            const feedback = document.getElementById("fbText").value.trim();
            const content = `Name: ${name}\r\nEmail: ${email}\r\nFeedback: ${feedback}\r\nDate: ${new Date().toLocaleString()}`;
            const blob = new Blob([content], { type: "text/plain" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `feedback_${Date.now()}.txt`;
            document.body.appendChild(a);
            a.click();
            setTimeout(() => {
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }, 0);
            feedbackForm.reset();
            alert("Thank you for your feedback! Your feedback has been saved as a text file.");
        });
    }
});