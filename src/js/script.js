const developer = {
    name: "Азирет",
    position: "Frontend Developer",
    age: 19,
    projectCount: 2,
    monthsLearning: 4,
    isAvailable: true,

    contacts: {
        email: "student@example.com",
        phone: "+996 555 000 000",
        city: "Бишкек"
    },

    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};

console.log("--- Задание 2 ---");
console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);

console.log("--- Задание 3 ---");
console.log("typeof name:", typeof developer.name); // "string"
console.log("typeof age:", typeof developer.age); // "number"
console.log("typeof projectCount:", typeof developer.projectCount); // "number"
console.log("typeof isAvailable:", typeof developer.isAvailable); // "boolean"

console.log("--- Задание 4 ---");
console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);

console.log("--- Задание 5 ---");
console.log('developer["name"]:', developer["name"]);
console.log('developer["contacts"]["city"]:', developer["contacts"]["city"]);

console.log("--- Задание 6 ---");
console.log("Прежняя профессия:", developer.position);
console.log("Прежнее projectCount:", developer.projectCount);
console.log("Прежнее monthsLearning:", developer.monthsLearning);

developer.position = "JavaScript Developer";
developer.projectCount = developer.projectCount + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;

console.log("Новая профессия:", developer.position);
console.log("Новое projectCount:", developer.projectCount);
console.log("Новое monthsLearning:", developer.monthsLearning);

console.log("--- Задание 7 ---");
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log("status:", developer.status);
console.log("contacts.telegram:", developer.contacts.telegram);

console.log("--- Задание 8 ---");
console.log('"name" in developer:', "name" in developer); // true
console.log('"portfolioUrl" in developer:', "portfolioUrl" in developer); // false
console.log('"contacts" in developer:', "contacts" in developer); // true
console.log('"email" in developer.contacts:', "email" in developer.contacts); // true

console.log("--- Задание 9 ---");
developer.middleName = undefined;
developer.contacts.telegram = null;
console.log('"middleName" in developer:', "middleName" in developer); // true
console.log("developer.middleName === undefined:", developer.middleName === undefined); // true
console.log('"telegram" in developer.contacts:', "telegram" in developer.contacts); // true
console.log("developer.contacts.telegram === null:", developer.contacts.telegram === null); // true

console.log("--- Задание 10 ---");
developer.tempNote = "Временная запись";
delete developer.tempNote;
console.log('"tempNote" in developer:', "tempNote" in developer); // false
console.log("developer.tempNote:", developer.tempNote); // undefined

document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";

document.querySelector("#developer-position").textContent = developer.position;

document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;

document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;

if (developer.isAvailable === true) {
    document.querySelector("#developer-availability").textContent = "Открыт к новым проектам";
} else {
    document.querySelector("#developer-availability").textContent = "Сейчас не принимаю проекты";
}

console.log("--- Задание 15 ---");
console.log("isAvailable:", developer.isAvailable);
console.log("Статус на странице:", document.querySelector("#developer-availability").textContent);

console.log("=== ЛАБА 9 ===");
console.log("--- Задание 2 ---");
console.log("developer.skills:", developer.skills);
console.log("typeof []:", typeof []); // "object"

console.log("--- Задание 3 ---");
console.log("Первый (индекс 0):", developer.skills[0]); // HTML
console.log("Третий (индекс 2):", developer.skills[2]); // JavaScript
console.log("Последний (length - 1):", developer.skills[developer.skills.length - 1]); // Figma
console.log("skills[5]:", developer.skills[5]); // undefined

console.log("--- Задание 4 ---");
let oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было:", oldSkill);
console.log("Стало:", developer.skills[2]);
developer.skills[2] = "JavaScript";
console.log("Вернули:", developer.skills[2]);

document.querySelector("#skills-count").textContent = developer.skills.length;
console.log("--- Задание 5 ---");
console.log("Навыков (length):", developer.skills.length);

console.log("--- Задание 6 ---");
let newLength = developer.skills.push("React");
console.log("push вернул (новая длина):", newLength);
console.log("Длина массива:", developer.skills.length); // 6
console.log("Добавленный элемент:", developer.skills[developer.skills.length - 1]); // React

console.log("--- Задание 7 ---");
let removedSkill = developer.skills.pop();
console.log("Удалён:", removedSkill); // React
console.log("Длина после pop:", developer.skills.length); // 5
document.querySelector("#skills-count").textContent = developer.skills.length;

console.log("--- Задание 8 (for) ---");
for (let i = 0; i < developer.skills.length; i++) {
    console.log(i, developer.skills[i]);
}

console.log("--- Задание 9 (while) ---");
let w = 0;
while (w < developer.skills.length) {
    console.log(w, developer.skills[w]);
    w++;
}

console.log("--- Задание 9 (for...of) ---");
for (const skill of developer.skills) {
    console.log(skill);
}

document.querySelector("#stat-skills").textContent = developer.skills.length;
console.log("--- Задание 10 ---");

developer.services = [
    { value: "landing", icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { value: "responsive", icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { value: "interactive", icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
console.log("--- Задание 11 ---");
console.log("services[0].title:", developer.services[0].title); // Лендинги
console.log("services.length:", developer.services.length); // 3
console.log("developer.services.title:", developer.services.title); // undefined

developer.services.push({
    value: "webapp",
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});
console.log("--- Задание 14 ---");
console.log("services.length после push:", developer.services.length); // 4

console.log("--- Задание 15 ---");
console.log("Итоговый объект developer:", developer);

console.log("=== ЛАБА 10 ===");

function sayHello() {
    console.log("Привет, Growing Landing!");
}

console.log("--- Задание 1 ---");
sayHello();
sayHello();

function greet(name) {
    console.log("Привет, " + name + "!");
}

console.log("--- Задание 2 ---");
greet("Айбек");
greet("Алина");

function calculateTotal(price, quantity) {
    return price * quantity;
}

const total = calculateTotal(500, 3);
console.log("--- Задание 3 ---");
console.log("calculateTotal(500, 3):", total); // 1500

function calculateDiscount(price, percent) {
    return price - price * percent / 100;
}

const finalPrice = calculateDiscount(1000, 15);
console.log("--- Задание 4 ---");
console.log("Цена после скидки:", finalPrice); // 850

function printNumber() {
    console.log(10);
}

function returnNumber() {
    return 10;
}

console.log("--- Задание 5 ---");
const a = printNumber();
const b = returnNumber();
console.log("a:", a); // undefined
console.log("b:", b); // 10

function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name + ", " + developer.position;
    return info;
}

console.log("--- Задание 6 ---");
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError

const getProjectCount = function () {
    return developer.projectCount;
};

console.log("--- Задание 7 ---");
console.log("Проектов:", getProjectCount());

const getExperience = () => developer.monthsLearning;

console.log("--- Задание 8 ---");
console.log("Месяцев обучения:", getExperience());

function first() {
    return "JavaScript";
}

const second = function () {
    return "JavaScript";
};

const third = () => "JavaScript";

console.log("--- Задание 9 ---");
console.log(first(), second(), third());

function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(i + 1 + ". " + skills[i]);
    }
}

console.log("--- Задание 10 ---");
showSkills(developer.skills);

function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-tag");
    tag.textContent = skill;
    return tag;
}

function renderSkills(skills) {
    const list = document.querySelector("#skills-list");
    list.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        list.appendChild(createSkillTag(skills[i]));
    }
}

renderSkills(developer.skills);
console.log("--- Задание 12 ---");
console.log("Бейджей на странице:", document.querySelector("#skills-list").children.length);

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0"); // 01, 02, 03, 04

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    const orderButton = document.createElement("button");
    orderButton.type = "button";
    orderButton.classList.add("service-order");
    orderButton.dataset.service = service.value;
    orderButton.textContent = "Заказать";
    orderButton.addEventListener("click", () => chooseService(orderButton.dataset.service));

    card.appendChild(description);
    card.appendChild(orderButton);
    card.appendChild(arrow);

    return card;
}

function renderServices(services) {
    const list = document.querySelector("#services-list");
    list.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        list.appendChild(createServiceCard(services[i], i));
    }
}

renderServices(developer.services);
console.log("--- Задание 14 ---");
console.log("Карточек на странице:", document.querySelector("#services-list").children.length);

console.log("--- Задание 15 ---");

if (developer.services.length === 3) {
    developer.services.push({
        value: "webapp",
        icon: "⚙",
        title: "Веб-приложения",
        description: "Разработка интерактивных веб-приложений."
    });
}
console.log("Услуг в массиве:", developer.services.length); // 4

renderSkills(developer.skills);
renderServices(developer.services);

developer.services[0].title = "Лендинги под ключ";
renderServices(developer.services);

console.log("Карточек после повторного вызова:", document.querySelector("#services-list").children.length); // 4
console.log("Первая карточка:", document.querySelector(".service-card h3").textContent);
console.log("Итоговый объект developer:", developer);

console.log("=== ЛАБА 11 ===");

const themeButton = document.querySelector(".theme-toggle");
console.log("--- Задание 2 ---");
console.log(themeButton);

themeButton.addEventListener("click", (event) => {
    console.log(event.type, event.target);
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeButton.textContent = isDark ? "☀" : "☾";
    themeButton.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
    themeButton.setAttribute("aria-pressed", String(isDark));
});

const faqQuestions = document.querySelectorAll(".faq-question");
const faqItems = document.querySelectorAll(".faq-item");

console.log("--- Задание 6 ---");
console.log("Вопросов:", faqQuestions.length);
for (const question of faqQuestions) {
    console.log(question.textContent.trim());
}

function setFaqState(item, isOpen) {
    const button = item.querySelector(".faq-question");
    item.classList.toggle("active", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.querySelector("span").textContent = isOpen ? "−" : "＋";
}

for (const button of faqQuestions) {
    button.addEventListener("click", () => {
        const item = button.closest(".faq-item");
        const willOpen = !item.classList.contains("active");
        for (const other of faqItems) {
            setFaqState(other, false);
        }
        setFaqState(item, willOpen);
    });
}

const reviews = [
    { text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»", author: "Алина М.", rating: 5 },
    { text: "«Понятная структура страницы и аккуратные карточки. Хорошо видно, как сайт развивается от лекции к лекции.»", author: "Бексултан К.", rating: 4 },
    { text: "«Сайт быстро открывается и удобно читается на телефоне. Есть куда расти, но основа сильная.»", author: "Данияр Т.", rating: 5 }
];
let currentIndex = 0;
console.log("--- Задание 11 ---");
console.log(reviews[currentIndex]);

const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewAvatar = document.querySelector(".review-avatar");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");

function renderSlide() {
    const review = reviews[currentIndex];
    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewAvatar.textContent = review.author.replace(".", "").split(" ").map((word) => word[0]).join("");
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", "Рейтинг: " + review.rating + " из 5");
    reviewCounter.textContent = String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

document.querySelector("#prev-review").addEventListener("click", prevSlide);
document.querySelector("#next-review").addEventListener("click", nextSlide);
renderSlide();

// 12 ////////////////////////////////////////////////////////////////////////////////////

const projects = [
    { id: 1, title: "Creative Studio", description: "Лендинг студии дизайна с крупным первым экраном и формой связи.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2025, image: "assets/images/project-01.svg" },
    { id: 2, title: "Digital Space", description: "Одностраничный сайт-портфолио с адаптивной сеткой и плавными переходами.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "assets/images/project-02.svg" },
    { id: 3, title: "Coffee Corner", description: "Лендинг кофейни: меню, адрес, время работы и кнопка заказа.", category: "landing", technologies: ["HTML", "CSS"], rating: 4, year: 2024, image: "assets/images/project-03.svg" },
    { id: 4, title: "Travel Diary", description: "Дневник путешествий с карточками мест и галереей фотографий.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2026, image: "assets/images/project-04.svg" },
    { id: 5, title: "Sneaker Hub", description: "Магазин кроссовок: каталог, карточки товаров и корзина.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "assets/images/project-05.svg" },
    { id: 6, title: "Book Nook", description: "Небольшой книжный магазин с подборками по жанрам.", category: "shop", technologies: ["HTML", "CSS"], rating: 3, year: 2024, image: "assets/images/project-06.svg" },
    { id: 7, title: "Green Market", description: "Интернет-магазин фермерских продуктов с фильтрами по категориям.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2026, image: "assets/images/project-07.svg" },
    { id: 8, title: "Tech Store", description: "Каталог электроники с рейтингами и сравнением характеристик.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "assets/images/project-08.svg" },
    { id: 9, title: "Task Planner", description: "Планировщик задач с отметкой выполнения и списком на неделю.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "assets/images/project-09.svg" },
    { id: 10, title: "Weather Now", description: "Приложение прогноза погоды с карточками по дням.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 4, year: 2025, image: "assets/images/project-10.svg" },
    { id: 11, title: "Habit Tracker", description: "Трекер привычек с календарём и счётчиком серий.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 3, year: 2024, image: "assets/images/project-11.svg" },
    { id: 12, title: "Budget Tracker", description: "Учёт доходов и расходов с итогами по категориям.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "assets/images/project-12.svg" }
];
console.log("--- Задание 1 ---");
console.log("Проектов:", projects.length);

const projectTitles = projects.map((project) => project.title);
console.log("--- Задание 4 ---");
console.log(projectTitles);

const foundProject = projects.find((project) => project.id === 5);
const missingProject = projects.find((project) => project.id === 99);
console.log("--- Задание 5 ---");
console.log(foundProject);
console.log(missingProject); // undefined
if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log("Проект с таким ID не найден");
}

console.log("--- Задание 6 ---");
console.log(projects.some((project) => project.technologies.includes("React"))); // true
console.log(projects.some((project) => project.technologies.includes("Vue"))); // false

let query = "";
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const projectsList = document.querySelector("#projects-list");
const counter = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const art = document.createElement("div");
    art.classList.add("project-art");
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = "Превью проекта " + project.title;
    art.appendChild(image);

    const body = document.createElement("div");
    body.classList.add("project-body");

    const title = document.createElement("h3");
    title.classList.add("project-title");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.classList.add("project-desc");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.classList.add("project-tags");
    project.technologies.forEach((tech) => {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = tech;
        tags.appendChild(tag);
    });

    const footer = document.createElement("div");
    footer.classList.add("project-footer");
    const rating = document.createElement("span");
    rating.classList.add("project-rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
    const year = document.createElement("span");
    year.classList.add("project-year");
    year.textContent = project.year;
    footer.appendChild(rating);
    footer.appendChild(year);

    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(footer);
    card.appendChild(art);
    card.appendChild(body);
    return card;
}

function renderProjects(list, limit = 4) {
    projectsList.textContent = "";
    list.slice(0, limit).forEach((project) => {
        projectsList.appendChild(createProjectCard(project));
    });
}

function filterProjects(list, category = "all") {
    if (category === "all") {
        return list;
    }
    return list.filter((project) => project.category === category);
}

function filterByTechnology(list, technology = "all") {
    if (technology === "all") {
        return list;
    }
    return list.filter((project) => project.technologies.includes(technology));
}

function sortProjects(list, sortBy = "default") {
    const copy = [...list];
    if (sortBy === "title-asc") {
        copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "title-desc") {
        copy.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "rating") {
        copy.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "year") {
        copy.sort((a, b) => b.year - a.year);
    }
    return copy;
}

function updateCounter(count) {
    const shown = Math.min(count, limit);
    counter.textContent = "Найдено: " + count + " из " + projects.length + " · Показано: " + shown;
}

function updateEmptyState(list) {
    emptyState.classList.toggle("hidden", list.length > 0);
    showMoreButton.classList.toggle("hidden", limit >= list.length);
}

function updateProjects() {
    const found = searchProjects(projects, query);
    const byCategory = filterProjects(found, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const sorted = sortProjects(byTechnology, sortBy);
    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}

function showMore() {
    limit = limit + 4;
    updateProjects();
}

categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        category = button.dataset.category;
        categoryButtons.forEach((item) => item.classList.toggle("active", item === button));
        limit = 4;
        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
});

showMoreButton.addEventListener("click", showMore);

// 13 ////////////////////////////////////////////////////////////////////////////////////

const searchInput = document.querySelector("#project-search");
const clearSearchButton = document.querySelector("#clear-search");

function searchProjects(list, query = "") {
    query = query.trim().toLowerCase();
    return list.filter((project) =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query))
    );
}

console.log("--- Задание 3–4 ---");
console.log(searchProjects(projects, "").length); // 12
console.log(searchProjects(projects, " REACT ").length); // 3
console.log(searchProjects(projects, "студии").length); // 1
console.log(searchProjects(projects, "xyz").length); // 0

searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
});

clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
});

updateProjects();

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceSelect = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreementInput = document.querySelector("#contact-agreement");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");
const messageCounter = document.querySelector("#message-counter");
const formFeedback = document.querySelector("#form-feedback");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

function validateName() {
    const value = nameInput.value.trim();
    let message = "";
    if (value.length < 2 || value.length > 50) {
        message = "Имя должно содержать от 2 до 50 символов";
    } else if (!nameRe.test(value)) {
        message = "Имя может содержать только буквы, пробел и дефис";
    }
    return showResult(nameInput, nameError, message);
}

function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError, valid ? "" : "Введите корректный email");
}

function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(phone);
    return showResult(phoneInput, phoneError, valid ? "" : "Введите номер в формате +996 (700) 123-456");
}

function validateService() {
    return showResult(serviceSelect, serviceError, serviceSelect.value !== "" ? "" : "Выберите услугу");
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    const valid = length >= 10 && length <= 500;
    return showResult(messageInput, messageError, valid ? "" : "Сообщение должно содержать от 10 до 500 символов");
}

function validateAgreement() {
    return showResult(agreementInput, agreementError, agreementInput.checked ? "" : "Нужно дать согласие на обработку данных");
}

function formatPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, "");
    if (rawValue.trim().startsWith("+996") || (digits.startsWith("996") && digits.length > 9)) {
        digits = digits.slice(3);
    } else if (digits.length === 10 && digits.startsWith("0")) {
        digits = digits.slice(1);
    }
    digits = digits.slice(0, 9);
    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

phoneInput.addEventListener("input", () => {
    phoneInput.value = formatPhone(phoneInput.value);
});

messageInput.addEventListener("input", () => {
    messageCounter.textContent = messageInput.value.length + " / 500";
});

const validators = [
    [nameInput, validateName],
    [emailInput, validateEmail],
    [phoneInput, validatePhone],
    [serviceSelect, validateService],
    [messageInput, validateMessage],
    [agreementInput, validateAgreement]
];

for (const [field, validator] of validators) {
    const eventName = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input";
    field.addEventListener(eventName, () => {
        if (field.classList.contains("invalid")) {
            validator();
        }
    });
}

function clearValidation() {
    for (const [field] of validators) {
        field.classList.remove("valid", "invalid");
        field.removeAttribute("aria-invalid");
    }
    for (const error of [nameError, emailError, phoneError, serviceError, messageError, agreementError]) {
        error.textContent = "";
    }
    messageCounter.textContent = "0 / 500";
}

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.textContent = "";

    const a = validateName(), b = validateEmail();
    const c = validatePhone(), e = validateService();
    const f = validateMessage(), g = validateAgreement();
    if (!(a && b && c && e && f && g)) return;

    const data = Object.fromEntries(new FormData(contactForm));
    console.log(data);

    contactForm.reset();
    clearValidation();
    formFeedback.textContent = "Спасибо, " + data.name.trim() + "! Заявка принята. Данные обработаны локально, на сервер ничего не отправлено.";
});

function chooseService(value) {
    serviceSelect.value = value;
    if (serviceSelect.classList.contains("invalid")) {
        validateService();
    }
    contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
    nameInput.focus({ preventScroll: true });
}
