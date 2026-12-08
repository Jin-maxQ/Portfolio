document.addEventListener("DOMContentLoaded", () => {

    const savedTheme = localStorage.getItem("theme");

    if(savedTheme === "dark"){
        document.body.classList.add("dark-mode");
    }

});

console.log("dark mode loaded");

const darkBtn = document.getElementById("darkModeBtn");

if (darkBtn) {
  darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark");
    }else{
        localStorage.setItem("theme","light");
    }

});
}

const clock = document.getElementById("clock");
function updateClock() {
  if (!clock) return;
  const now = new Date();
  clock.textContent = now.toLocaleTimeString();
}

setInterval(updateClock, 1000);

// skill search
const search = document.getElementById("skillSearch");

if(search){
    search.addEventListener("input", () => {

        const keyword = search.value.toLowerCase();

        document.querySelectorAll(".skill-item")
        .forEach((item) => {

            item.style.display =
                item.textContent
                    .toLowerCase()
                    .includes(keyword)
                ? "list-item"
                : "none";
        });
    });
}