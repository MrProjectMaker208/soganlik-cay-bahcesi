// Map pop-up on the Contact page.
// Clicking the red dot opens the box, and the page behind it goes grey.

const dot = document.getElementById("kartal-dot");
const dialog = document.getElementById("map-dialog");
const closeButton = document.getElementById("map-close");

// Open the box when the dot is clicked
dot.addEventListener("click", function () {
    dialog.showModal();
});

// The X button closes it
closeButton.addEventListener("click", function () {
    dialog.close();
});

// Clicking the grey area outside the box also closes it
dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
        dialog.close();
    }
});