// const heartCounter = document.getElementById("heart-count")

// const heartBtn = document.querySelectorAll(".heart-icon")

// let count = 0;

// heartBtn.forEach(btn => {
//     btn.addEventListener("click", () => {
//         count++;
//         heartCounter.textContent = count
//     })
// })

/*heart icon click event*/
let count = 0;
const countElement = document.getElementById("heart-count")
const heartCounter = document.querySelectorAll(".heart-icon");
console.log(heartCounter.length)

heartCounter.forEach(heart =>{
    heart.addEventListener("click", ()=>{
        count++;
        countElement.innerText = count;
        heart.classList.toggle("fa-solid");
        heart.classList.toggle("fa-regular");
    })
})

// copy option

const copyBtn = document.querySelectorAll(".copy-btn");
copyBtn.forEach(btn =>{
    btn.addEventListener("click", ()=>{
        console.log('copy button clicked')
       const phoneNumber = btn.parentElement.querySelector(".phone-number").innerText;
       navigator.clipboard.writeText(phoneNumber);
       alert("Phone number copied to clipboard: " + phoneNumber) 
       
    })
})