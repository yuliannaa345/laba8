// Форма заказа обратного звонка: браузер проверяет HTML5-атрибуты.
document.getElementById("callbackForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("callbackName").value.trim();
    const phone = document.getElementById("callbackPhone").value.trim();
    const email = document.getElementById("callbackEmail").value.trim();
    const time = document.getElementById("callbackTime").value;

    document.getElementById("callbackResult").textContent =
        "Заявка принята! Имя: " + name +
        "; телефон: " + phone +
        "; email: " + email +
        "; удобное время: " + time + ".";
});

// Вторая форма использует novalidate: вся проверка выполняется на JavaScript.
document.getElementById("feedbackForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("feedbackName").value.trim();
    const email = document.getElementById("feedbackEmail").value.trim();
    const ageText = document.getElementById("feedbackAge").value.trim();
    const message = document.getElementById("feedbackMessage").value.trim();
    let isValid = true;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("ageError").textContent = "";
    document.getElementById("messageError").textContent = "";
    document.getElementById("feedbackResult").textContent = "";

    if (name.length < 2) {
        document.getElementById("nameError").textContent = "Введите имя (не менее 2 символов).";
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent = "Введите корректный адрес электронной почты.";
        isValid = false;
    }

    const age = Number(ageText);
    if (ageText === "" || !Number.isInteger(age) || age < 14 || age > 100) {
        document.getElementById("ageError").textContent = "Возраст должен быть целым числом от 14 до 100.";
        isValid = false;
    }

    if (message.length < 5) {
        document.getElementById("messageError").textContent = "Сообщение должно содержать не менее 5 символов.";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("feedbackResult").textContent =
            "Данные успешно отправлены!\nИмя: " + name +
            "\nEmail: " + email +
            "\nВозраст: " + age +
            "\nСообщение: " + message;
        document.getElementById("feedbackForm").reset();
    }
});

// Изменение CSS первого элемента: переключение цвета фона страницы.
document.getElementById("backgroundButton").addEventListener("click", function () {
    if (document.body.style.backgroundColor === "rgb(230, 240, 255)") {
        document.body.style.backgroundColor = "#f2f5fa";
    } else {
        document.body.style.backgroundColor = "#e6f0ff";
    }
});

// Изменение CSS второго элемента: переключение цвета главного заголовка.
document.getElementById("titleButton").addEventListener("click", function () {
    const title = document.getElementById("pageTitle");
    if (title.style.color === "rgb(198, 40, 40)") {
        title.style.color = "#315da8";
    } else {
        title.style.color = "#c62828";
    }
});
