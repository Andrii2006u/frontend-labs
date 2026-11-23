// Завдання 1
// Варіант 5, тому номер елемента (5 mod 10) + 1 = 6.
// Рахуємо елементи, які лежать прямо в body: h2, p, p, h3, ul, h3 (це шостий).
// Наступний, сьомий елемент - нумерований список.

var el6 = document.getElementById("el6");
var el7 = document.querySelector(".el7");

var changed6 = false;
var changed7 = false;

// перший клік - шостий елемент, шукаємо через getElementById
el6.onclick = function () {
    if (changed6 == false) {
        el6.style.backgroundColor = "#058f8f";
        el6.style.color = "white";
        changed6 = true;
    } else {
        el6.style.backgroundColor = "#f5f505";
        el6.style.color = "black";
        changed6 = false;
    }
};

// сьомий елемент шукаємо через querySelector
el7.onclick = function () {
    if (changed7 == false) {
        el7.style.backgroundColor = "#f5f505";
        el7.style.color = "red";
        changed7 = true;
    } else {
        el7.style.backgroundColor = "#bde58b";
        el7.style.color = "black";
        changed7 = false;
    }
};

// Завдання 2
// 4 кнопки під зображенням
var imgBox = document.getElementById("imgBox");

function getImg() {
    return document.getElementById("cityImg");
}

// додати зображення (якщо його ще немає)
document.getElementById("btnAdd").onclick = function () {
    if (getImg() == null) {
        var img = document.createElement("img");
        img.id = "cityImg";
        img.src = "images/city.jpg";
        img.alt = "Луцький замок";
        img.width = 500;
        imgBox.appendChild(img);
    }
};

// збільшити на 10%
document.getElementById("btnBigger").onclick = function () {
    var img = getImg();
    if (img != null) {
        img.width = img.width * 1.1;
    }
};

// зменшити на 10%
document.getElementById("btnSmaller").onclick = function () {
    var img = getImg();
    if (img != null) {
        img.width = img.width * 0.9;
    }
};

// видалити
document.getElementById("btnDelete").onclick = function () {
    var img = getImg();
    if (img != null) {
        img.remove();
    }
};
