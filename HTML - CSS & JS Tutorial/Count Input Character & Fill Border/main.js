const input = document.querySelector("input");
const progress = document.querySelector(".progress");
const counter = document.querySelector(".counter");
const div = document.querySelector("div");
const maxlength = input.getAttribute("maxlength");
counter.textContent = maxlength;


input.addEventListener("input", () => {
    counter.textContent = maxlength - input.value.length;
    progress.style.width = `${((input.value.length / maxlength) * 100)}%`;
    if (((input.value.length / maxlength) * 100) > 80) {
        progress.style.backgroundColor = "red";
    } else if (((input.value.length / maxlength) * 100) > 60) {
        progress.style.backgroundColor = "orange";
    } else {
        progress.style.backgroundColor = "#2196F3";
    }
    counter.textContent == 0 ? counter.style.color = "red" : counter.style.color = "black";
})