// Відкриття і закриття меню на телефоні (кнопка-бургер)
var burger = document.getElementById("burger");
var menu = document.getElementById("menu");

burger.onclick = function () {
    var isOpen = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", isOpen);
};

// після вибору пункту меню на телефоні закриваємо його
var links = menu.getElementsByTagName("a");
for (var i = 0; i < links.length; i++) {
    links[i].onclick = function () {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", false);
    };
}
