const searchBox = document.querySelector(".search-box");
const btn = document.querySelector(".search-btn");

btn.addEventListener("click", () => {
    searchBox.classList.add("active");
});
