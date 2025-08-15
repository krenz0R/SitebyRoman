const titleBtnEl = document.querySelector(".title-btn");

titleBtnEl.addEventListener("click", function () {
  let name = prompt("как тебя зовут");
  alert(`${name} начал(а) пользоваться бесплатно`);
});
