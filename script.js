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

const countElement = document.getElementById("heart-count");
const heartCounter = document.querySelectorAll(".heart-icon");
console.log(heartCounter.length);

heartCounter.forEach((heart) => {
  heart.addEventListener("click", () => {
    count++;
    countElement.innerText = count;
    heart.classList.toggle("fa-solid");
    heart.classList.toggle("fa-regular");
  });
});

// copy option

const copyBtn = document.querySelectorAll(".copy-btn");
copyBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    console.log("copy button clicked");
    const phoneNumber =
      btn.parentElement.querySelector(".phone-number").innerText;
    navigator.clipboard.writeText(phoneNumber);
    alert("Phone number copied to clipboard: " + phoneNumber);
  });
});
// let coins = 100;

// const coinBtn = document.querySelector("header button:nth-child(2)");
// const callButtons = document.querySelectorAll(".call-container button.bg-green-500");
// const historyList = document.getElementById("call-history-list");
// const clearBtn = document.getElementById("clear-history");

// // coin text update
// function updateCoins() {
//   coinBtn.innerText = coins + " 🪙";
// }

// // call button click
// callButtons.forEach(btn => {
//   btn.addEventListener("click", () => {
//     const container = btn.closest(".call-container");

//     const serviceName = container.querySelector("h1").innerText;
//     const phoneNumber = container.querySelector(".phone-number").innerText;

//     if (coins < 20) {
//       alert("Not enough coins!");
//       return;
//     }

//     const confirmCall = confirm(
//       `Calling ${serviceName}\nNumber: ${phoneNumber}\n\n20 coins will be deducted.`
//     );

//     if (!confirmCall) return;

//     // deduct coin
//     coins -= 20;
//     updateCoins();

//     // time
//     const time = new Date().toLocaleTimeString();

//     // add to history
//     const historyItem = document.createElement("div");
//     historyItem.className = "bg-white p-3 rounded-lg text-sm";

//     historyItem.innerHTML = `
//       <p class="font-semibold">${serviceName}</p>
//       <p class="text-gray-600">${phoneNumber}</p>
//       <p class="text-gray-400 text-xs">${time}</p>
//     `;

//     historyList.prepend(historyItem);
//   });
// });

// // clear history
// clearBtn.addEventListener("click", () => {
//   historyList.innerHTML = "";
// });

let coins = 100;
const coinButton = document.querySelector("header button:nth-child(2)");
const callButtons = document.querySelectorAll(
  ".call-container button.bg-green-500",
);
const historyList = document.getElementById("call-history-list");
const clearHistoryBtn = document.getElementById("clear-history");
// update coin

function updateCoins() {
  coinButton.innerText = coins + " 🪙";
}

// click call button
callButtons.forEach((callbtn) => {
  callbtn.addEventListener("click", () => {
    const container = callbtn.closest(".call-container");
    const serviceName = container.querySelector("h1").innerText;
    const phoneNumber = container.querySelector(".phone-number").innerText;

    if (coins < 20) {
      alert("Not enough coins!");
      return;
    }
    const confirmcall = confirm(
      `Calling ${serviceName}\nNumber: ${phoneNumber}\n\n20 coins will be reduced.`,
    );
    if (!confirmcall) return;
    coins -= 20;
    updateCoins();
    // set time
    const setTime = new Date().toLocaleTimeString();

    // add to call history
    const callHistoryItem = document.createElement("div");
    callHistoryItem.className = "bg-white p-3 rounded-lg text-sm";
    callHistoryItem.innerHTML = `
<p class= "font-semibold" >${serviceName}</p>
<p class = "text-gray-700" >${phoneNumber}</p>
<p class = "text-gray-400 text-xs">${setTime}</p>
`;
    historyList.prepend(callHistoryItem);
  });
});



// clear call history
clearHistoryBtn.addEventListener("click", () => {
  historyList.innerHTML = "";
});
