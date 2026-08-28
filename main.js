// Wait for the DOM to fully load
document.addEventListener("DOMContentLoaded", () => {
    
    // Select elements
    const mainCtaBtn = document.getElementById("main-cta");
    const navCtaBtn = document.getElementById("cta-btn-nav");

    // Add click event to Hero button
    mainCtaBtn.addEventListener("click", () => {
        const featuresSection = document.getElementById("features");
        featuresSection.scrollIntoView({ behavior: "smooth" });
    });

    // Add click event to Navbar Get Started button
    navCtaBtn.addEventListener("click", () => {
        alert("Thank you for your interest! Registration coming soon.");
    });

});

