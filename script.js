const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
  if (inputBox.value === "") {
    alert("Вы должны что-нибудь написать!");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7"; // Символ "x"
    li.appendChild(span);
  }
  inputBox.value = "";
  saveData(); // Сохраняем данные после добавления
}

listContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      saveData(); // Сохраняем данные после отметки
    } else if (e.target.tagName === "SPAN") {
      if (confirm("Are you sure?")) {
        e.target.parentElement.remove();
        saveData(); // Сохраняем данные после удаления
      }
    }
  },
  false
);

// Функция для сохранения данных в localStorage
function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

// Функция для отображения данных при загрузке страницы
function showTasks() {
  listContainer.innerHTML = localStorage.getItem("data");
}

showTasks(); // Вызываем функцию при загрузке
