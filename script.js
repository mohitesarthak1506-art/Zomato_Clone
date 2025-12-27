
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.querySelector("main input");
    const text = document.querySelector("main p");
    const navLinks = document.querySelectorAll("header a");

  
    searchInput.addEventListener("focus", () => {
        searchInput.style.boxShadow = "0 0 15px rgba(226, 55, 68, 0.6)";
    });

    searchInput.addEventListener("blur", () => {
        searchInput.style.boxShadow = "none";
    });

    
    text.addEventListener("mouseenter", () => {
        text.style.transform = "translateX(-50%) scale(1.05)";
    });

    text.addEventListener("mouseleave", () => {
        text.style.transform = "translateX(-50%) scale(1)";
    });

   
    navLinks.forEach((link, index) => {
        link.style.opacity = "0";
        link.style.animation = `navFade 0.6s ease forwards ${index * 0.2}s`;
    });
});


const style = document.createElement("style");
style.innerHTML = `
@keyframes navFade {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;
document.head.appendChild(style);
