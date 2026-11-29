
const bouquet = document.getElementById("bouquet");
const message = document.getElementById("message");
const stars = document.getElementById("stars");

// CREAR ESTRELLAS
for (let i = 0; i < 120; i++) {
    const star = document.createElement("div");
    star.className = "star";

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDuration = (2 + Math.random() * 4) + "s";
    star.style.animationDelay = Math.random() * 5 + "s";

    stars.appendChild(star);
}

// ESTRELLAS FUGACES
function shootingStar() {
    const shooting = document.createElement("div");
    shooting.className = "shooting-star";

    shooting.style.top = (10 + Math.random() * 40) + "%";
    shooting.style.left = (45 + Math.random() * 45) + "%";

    document.body.appendChild(shooting);

    shooting.addEventListener("animationend", () => {
        shooting.remove();
    });
}

// PRIMERA ESTRELLA FUGAZ
setTimeout(shootingStar, 1800);

// REPETIR ESTRELLAS FUGACES
setInterval(shootingStar, 6500);

// CRECIMIENTO DE LOS TALLOS
setTimeout(() => {
    bouquet.classList.add("grow");
}, 300);

// APARICIÓN DE LAS HOJAS
setTimeout(() => {
    bouquet.classList.add("leaves");
}, 1800);

// APARICIÓN DE LAS FLORES
setTimeout(() => {
    bouquet.classList.add("blooming");
}, 3000);

// ABRIR TULIPANES
const flowers = document.querySelectorAll(".flower");

flowers.forEach((flower, index) => {
    setTimeout(() => {
        flower.classList.add("open");
    }, 3800 + index * 1000);
});

// APARECE EL LAZO
setTimeout(() => {
    bouquet.classList.add("tied");
}, 7200);

// FINAL
setTimeout(() => {
    bouquet.classList.add("complete");
    message.classList.add("show");
}, 8500);
