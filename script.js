/// popup
const popup = document.querySelector(".bg-popup");
const levelBtns = document.querySelectorAll(".popup-going .buttons button");
const happyBtn = document.querySelectorAll(
  ".popup-massage-happy .buttons button"
);
const sadBtnAgain = document.querySelector(
  ".container .popup-massage-sad .buttons button:nth-child(1)"
);

/// gus info
const tryCount = document.querySelector(".count-up-gus .info-span span");
const remainingCount = document.querySelector(
  ".count-down-gus .info-span span"
);
const levelCount = document.querySelector(".level-gus .info-span span");
const numberCount = document.querySelector(".count-numbers span");

/////  form
const inputGus = document.querySelector(".input-btn");
const btnGus = document.querySelector(".form-btn");
const massage = document.querySelector(".form-container .massage p");

///// history
const table = document.querySelector("table tbody");

//// variable
let setLevel = "";
let remainingCountNumber = "";
let countGus = "";
let gus = "";
let tryCountNum = 1;

window.addEventListener("load", () => {
  popup.classList.add("active-go");

  levelBtns.forEach((b) => {
    b.addEventListener("click", () => {
      setLevel = b.textContent;
      popup.classList.remove("active-go");
      levelCount.textContent = setLevel;

      if (setLevel == "easy") {
        remainingCountNumber = 12;
        countGus = 2;
        gus = Math.floor(Math.random() * 99);
      } else if (setLevel == "normal") {
        remainingCountNumber = 8;
        countGus = 3;
        gus = Math.floor(Math.random() * 999);
      } else {
        remainingCountNumber = 4;
        countGus = 4;
        gus = Math.floor(Math.random() * 9999);
      }
      remainingCount.textContent = remainingCountNumber;
      numberCount.textContent = countGus;
    });
  });

  btnGus.addEventListener("click", () => {
    console.log(gus);

    if (inputGus.value != "") {
      const value = inputGus.value;
      if (value > gus) {
        massage.textContent = "this is too many";
      } else if (value < gus) {
        massage.textContent = "this is little";
      } else {
        massage.textContent = "this is wight answer";
        popup.classList.add("active-message-happy");
        const text = `<tr>
        <td>${gus}</td>
        <td>${tryCountNum}</td>
        <td>${setLevel}</td>
        </tr>`;
        table.insertAdjacentHTML("beforeend", text);
      }

      tryCountNum++;
      tryCount.textContent = tryCountNum;

      if (tryCountNum > remainingCountNumber) {
        popup.classList.add("active-message-sad");
      }

      inputGus.value = "";
    } else {
      massage.textContent = "write a number";
    }
  });
  window.addEventListener(click,)

  happyBtn.forEach((b) => {
    b.addEventListener("click", () => {
      if (b.textContent == "try again") {
        tryCountNum = 1;
        tryCount.textContent = tryCountNum;
        popup.classList.remove("active-message-happy");
        massage.textContent = "";
        if (setLevel == "easy") {
          gus = Math.floor(Math.random() * 99);
        } else if (setLevel == "normal") {
          gus = Math.floor(Math.random() * 999);
        } else {
          gus = Math.floor(Math.random() * 9999);
        }
      } else {
        if (setLevel == "easy") {
          setLevel = "normal";
          levelCount.textContent = setLevel;
          remainingCountNumber = 8;
          remainingCount.textContent = remainingCountNumber;
          countGus = 3;
          numberCount.textContent = countGus;
          popup.classList.remove("active-message-happy");
          massage.textContent = "";
          tryCountNum = 1;
          tryCount.textContent = tryCountNum;
          gus = Math.floor(Math.random() * 999);
        } else if (setLevel == "normal") {
          setLevel = " hard";
          levelCount.textContent = setLevel;
          remainingCountNumber = 4;
          remainingCount.textContent = remainingCountNumber;
          countGus = 4;
          numberCount.textContent = countGus;
          popup.classList.remove("active-message-happy");
          massage.textContent = "";
          tryCountNum = 1;
          tryCount.textContent = tryCountNum;
          gus = Math.floor(Math.random() * 9999);
        } else {
          setLevel = " easy";
          levelCount.textContent = setLevel;
          remainingCountNumber = 12;
          remainingCount.textContent = remainingCountNumber;
          countGus = 2;
          numberCount.textContent = countGus;
          popup.classList.remove("active-message-happy");
          massage.textContent = "";
          tryCountNum = 1;
          tryCount.textContent = tryCountNum;
          gus = Math.floor(Math.random() * 99);
        }
      }
    });
  });

  sadBtnAgain.addEventListener("click", () => {
    tryCountNum = 1;
    tryCount.textContent = tryCountNum;
    popup.classList.remove("active-message-sad");
    massage.textContent = "";
  });
});
