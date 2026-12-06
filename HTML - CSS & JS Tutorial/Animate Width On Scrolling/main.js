let section = document.querySelector(".three");
let spans = section.querySelectorAll("span");

window.addEventListener("scroll", function () {
    if (window.scrollY >= section.offsetTop + 100) {
        spans.forEach((span) => {
            span.style.width = span.getAttribute("width");
        });
    }
})