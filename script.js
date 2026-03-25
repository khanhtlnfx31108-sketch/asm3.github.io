const emailInput = document.getElementById("email");
const submitBtn = document.getElementById("submitBtn");
const errorText = document.getElementById("error");

const formContainer = document.querySelector(".form-container");
const infoContainer = document.querySelector(".info-container");

const regex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

submitBtn.addEventListener("click", function () {
  const emailValue = emailInput.value.trim();
  if (emailValue === "") {
    errorText.innerText = "Không được để trống";
    return;
  }

  if (!regex.test(emailValue)) {
    errorText.innerText = "Email không đúng định dạng";
    return;
  }

  errorText.innerText = "";

  formContainer.classList.add("hide");
  infoContainer.classList.remove("hide");
});

const buttons = document.querySelectorAll(".toggle-btn");

buttons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const skillItem = btn.closest(".skill-item");

    const content = skillItem.querySelector(".skill-content");

    if (content.classList.contains("hide")) {
      content.classList.remove("hide");
      btn.innerText = "View Less";
    } else {
      content.classList.add("hide");
      btn.innerText = "View More";
    }
  });
});
