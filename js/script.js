const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav__link");

burger.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("nav--open");
  burger.classList.toggle("burger--active");
  burger.setAttribute("aria-expanded", isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("nav--open");
    burger.classList.remove("burger--active");
    burger.setAttribute("aria-expanded", false);
  });
});

const themeBtn = document.getElementById("themeBtn");

function setTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Светлая тема";
  } else {
    document.body.classList.remove("dark");
    themeBtn.textContent = "Тёмная тема";
  }
}

setTheme(localStorage.getItem("theme"));

themeBtn.addEventListener("click", () => {
  const theme = document.body.classList.contains("dark") ? "light" : "dark";
  setTheme(theme);
  localStorage.setItem("theme", theme);
});

const tabButtons = document.querySelectorAll(".tabs__btn");
const tabContents = document.querySelectorAll(".cards");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((item) => item.classList.remove("tabs__btn--active"));
    tabContents.forEach((item) => item.classList.remove("cards--active"));

    button.classList.add("tabs__btn--active");
    document
      .querySelector(`[data-content="${button.dataset.tab}"]`)
      .classList.add("cards--active");
  });
});

const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const guestsInput = document.getElementById("guests");
const formMessage = document.getElementById("formMessage");

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = `form__message form__message--${type}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const inputs = [nameInput, emailInput, guestsInput];
  inputs.forEach((input) => input.classList.remove("form__input--error"));

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const guests = Number(guestsInput.value);

  if (nameInput.value.trim().length < 2) {
    nameInput.classList.add("form__input--error");
    showMessage("Введите имя (минимум 2 буквы)", "error");
    return;
  }

  if (!emailPattern.test(emailInput.value.trim())) {
    emailInput.classList.add("form__input--error");
    showMessage("Введите корректный email", "error");
    return;
  }

  if (guests < 1 || guests > 10) {
    guestsInput.classList.add("form__input--error");
    showMessage("Количество гостей от 1 до 10", "error");
    return;
  }

  showMessage(`Спасибо, ${nameInput.value.trim()}! Столик забронирован.`, "success");
  form.reset();
});
