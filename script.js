const heartCounter = document.getElementById("heart-count")

const heartBtn = document.querySelectorAll(".heart-icon")

let count = 0;

heartBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        count++;
        heartCounter.textContent = count
    })
})