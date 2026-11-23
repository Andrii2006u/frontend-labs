// Варіант 5. У таблиці 1 для варіанта 5 вказані рядки 1, 3, 5, 7, 9 таблиці 2:
// picture, cell, country, email, coordinates

var btn = document.getElementById("btnLoad");
var info = document.getElementById("info");
var message = document.getElementById("message");

btn.onclick = function () {
    message.textContent = "";

    fetch("https://randomuser.me/api/")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            var user = data.results[0];

            document.getElementById("pictureBox").innerHTML = "<img src='" + user.picture.large + "' alt='Фото'>";
            document.getElementById("cell").textContent = user.cell;
            document.getElementById("country").textContent = user.location.country;
            document.getElementById("email").textContent = user.email;
            document.getElementById("coordinates").textContent =
                user.location.coordinates.latitude + ", " + user.location.coordinates.longitude;

            info.classList.remove("hidden");
        })
        .catch(function (error) {
            message.textContent = "Не вдалося отримати дані: " + error;
        });
};
