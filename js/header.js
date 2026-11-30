document.addEventListener("DOMContentLoaded", async () => {
    const placeholder = document.getElementById("header-placeholder");

    try {
        const response = await fetch("header.html");
        if (!response.ok) {
            throw new Error("Failed to load header.");
        }

        placeholder.innerHTML = await response.text();
        const currentPath = new URL(window.location.href).pathname.replace(/\/$/, "/index.html");

        for (const link of placeholder.querySelectorAll("nav a")) {
            if (new URL(link.href).pathname === currentPath) {
                link.setAttribute("aria-current", "page");
            }
        }
    } catch (error) {
        console.error(error);
    }
});
