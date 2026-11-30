const imageDialog = document.getElementById("imageModal");
const dialogImage = document.getElementById("modalImage");
const caption = document.getElementById("caption");

for (const button of document.querySelectorAll(".image-open")) {
    button.addEventListener("click", () => {
        const image = button.querySelector("img");
        dialogImage.src = image.dataset.fullSrc || image.src;
        caption.textContent = image.alt;
        imageDialog.showModal();
    });
}

imageDialog.querySelector(".dialog-close").addEventListener("click", () => {
    imageDialog.close();
});

imageDialog.addEventListener("click", (event) => {
    if (event.target !== imageDialog) {
        return;
    }

    const bounds = imageDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
        imageDialog.close();
    }
});

imageDialog.addEventListener("close", () => {
    dialogImage.removeAttribute("src");
});

const gallery = document.querySelector(".gallery");

if (gallery) {
    const title = gallery.querySelector("h1");
    const backLink = gallery.querySelector(".album-back");
    const albumGrid = gallery.querySelector(".album-grid");
    const albums = Array.from(gallery.querySelectorAll(".gallery-location"), (section, index) => {
        const heading = section.querySelector("h2");
        const photos = section.querySelectorAll(".gallery-photo img");
        const coverPhoto = section.querySelector("[data-album-cover]") || photos[0];
        const item = document.createElement("li");
        const link = document.createElement("a");
        const cover = document.createElement("img");
        const details = document.createElement("div");
        const name = document.createElement("h2");
        const count = document.createElement("p");

        link.className = "album-card";
        link.href = `#${section.id}`;
        cover.className = "album-cover";
        cover.src = coverPhoto.getAttribute("src");
        cover.alt = "";
        cover.loading = index < 3 ? "eager" : "lazy";
        cover.decoding = "async";
        details.className = "album-details";
        name.textContent = heading.textContent;
        count.textContent = `${photos.length} ${photos.length === 1 ? "photo" : "photos"}`;

        details.append(name, count);
        link.append(cover, details);
        item.append(link);
        albumGrid.append(item);

        return { section, heading, link };
    });

    let currentAlbum;

    function showAlbum(moveFocus) {
        const previousAlbum = currentAlbum;
        currentAlbum = albums.find(({ link }) => link.hash === window.location.hash);

        albumGrid.hidden = Boolean(currentAlbum);
        backLink.hidden = !currentAlbum;
        title.textContent = currentAlbum ? currentAlbum.heading.textContent : "Gallery";
        document.title = currentAlbum ? `${title.textContent} | Gallery - Ximeng Tao` : "Gallery - Ximeng Tao";

        for (const album of albums) {
            album.section.hidden = album !== currentAlbum;
            album.heading.hidden = true;
        }

        if (moveFocus) {
            const focusTarget = currentAlbum ? title : previousAlbum?.link || title;
            focusTarget.focus();
            if (currentAlbum) {
                window.scrollTo(0, 0);
            }
        }
    }

    showAlbum(false);
    window.addEventListener("hashchange", () => showAlbum(true));
}
