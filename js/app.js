
document.addEventListener("DOMContentLoaded", function () {

    // Current date
    const dateElement = document.getElementById("currentDate");

    if (dateElement) {
        const today = new Date();

        dateElement.textContent = today.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    }

    // Load Lucide icons
    if (window.lucide) {
        lucide.createIcons();
    }

});
