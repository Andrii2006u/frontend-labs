// ---------- Завдання 1
// Варіант 5. У таблиці 1 для варіанта 5 вказані рядки 1, 6, 7, 8, 9 таблиці 2:
// ПІБ, Факультет, Дата народження, Адреса, e-mail

var form = document.getElementById("myForm");

// регулярні вирази за шаблонами з таблиці 2 (Т - текст, Ч - число)
var patterns = {
    pib: /^[А-ЯІЇЄҐ][а-яіїєґ']+ [А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/,    // Прізвище Т.Т.
    faculty: /^[А-ЯІЇЄҐ]{4}$/,                                 // ТТТТ
    birth: /^\d{2}\.\d{2}\.\d{4}$/,                            // ЧЧ.ЧЧ.ЧЧЧЧ
    address: /^м\. \d{6}$/,                                    // м. ЧЧЧЧЧЧ
    email: /^[a-z0-9._]+@[a-z]+\.com$/                         // тттттт@ттттт.com
};

form.onsubmit = function (event) {
    event.preventDefault();

    var allOk = true;
    var result = "";

    for (var name in patterns) {
        var input = document.getElementById(name);
        var row = document.getElementById("row-" + name);

        if (patterns[name].test(input.value)) {
            row.classList.remove("error");
            result += "<p>" + input.previousElementSibling.textContent + ": " + input.value + "</p>";
        } else {
            row.classList.add("error");
            allOk = false;
        }
    }

    // якщо все правильно, показуємо дані в окремому вікні
    if (allOk) {
        var win = window.open("", "result", "width=400,height=300");
        win.document.write("<html><head><meta charset='UTF-8'><title>Введені дані</title></head><body>");
        win.document.write("<h3>Введені дані</h3>" + result);
        win.document.write("</body></html>");
        win.document.close();
    }
};

// ---------- Завдання 2
// Таблиця 6x6, клітинки від 1 до 36 по рядках.
// Варіант 5, тому працюємо з клітинкою з номером 5:
// наведення - випадковий колір, click - колір з палітри,
// dblclick - змінюємо колір усіх клітинок крім обраної.

var table = document.getElementById("myTable");
var palette = document.getElementById("palette");
var cells = [];
var num = 1;

for (var i = 0; i < 6; i++) {
    var tr = document.createElement("tr");
    for (var j = 0; j < 6; j++) {
        var td = document.createElement("td");
        td.textContent = num;
        tr.appendChild(td);
        cells.push(td);
        num++;
    }
    table.appendChild(tr);
}

var myCell = cells[4]; // клітинка з номером 5

function randomColor() {
    var r = Math.floor(Math.random() * 256);
    var g = Math.floor(Math.random() * 256);
    var b = Math.floor(Math.random() * 256);
    return "rgb(" + r + ", " + g + ", " + b + ")";
}

myCell.onmouseover = function () {
    myCell.style.backgroundColor = randomColor();
};

myCell.onclick = function () {
    myCell.style.backgroundColor = palette.value;
};

myCell.ondblclick = function () {
    for (var k = 0; k < cells.length; k++) {
        if (cells[k] != myCell) {
            cells[k].style.backgroundColor = palette.value;
        }
    }
};
