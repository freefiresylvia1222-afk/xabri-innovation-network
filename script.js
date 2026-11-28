
function toggleMenu() {
    const nav = document.getElementById("navLinks");

    if (nav) {
        nav.classList.toggle("active");
    }
}

document.addEventListener("DOMContentLoaded", function () {

    // Display the current year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Close the mobile menu after selecting a page
    document.querySelectorAll(".nav-links a").forEach(function(link) {
        link.addEventListener("click", function() {
            const nav = document.getElementById("navLinks");

            if (nav) {
                nav.classList.remove("active");
            }
        });
    });

});
