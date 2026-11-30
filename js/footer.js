const footerTemplateUrl = new URL("footer.html", document.baseURI);
footerTemplateUrl.search = new URL(document.currentScript.src).search;

document.addEventListener("DOMContentLoaded", function () {
    const footerPlaceholder = document.getElementById("footer-placeholder");

    fetch(footerTemplateUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to load footer.");
            }
            return response.text();
        })
        .then(html => {
            footerPlaceholder.innerHTML = html;
        })
        .catch(error => {
            console.error(error);
        });
});
