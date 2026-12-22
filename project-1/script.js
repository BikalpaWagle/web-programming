const body = document.body;
const boxes = document.querySelectorAll(".quadrant");

const loginBtn = document.getElementById("login-btn");
const modal = document.getElementById("login-modal");
const form = document.getElementById("login-form");
const username = document.getElementById("username");
const password = document.getElementById("password");
const cancelBtn = document.getElementById("close-btn");

// change page and all 4 boxes to one color
function paintAll(color) {
    body.style.backgroundColor = color;
    boxes[0].style.backgroundColor = color;
    boxes[1].style.backgroundColor = color;
    boxes[2].style.backgroundColor = color;
    boxes[3].style.backgroundColor = color;
}

// hover to paint all, leave to reset white
boxes.forEach(function (box) {
    const color = box.id;

    box.addEventListener("mouseenter", function () {
        paintAll(color);
    });

    box.addEventListener("mouseleave", function () {
        paintAll("white");
    });
});

// open popup
loginBtn.addEventListener("click", function () {
    modal.style.display = "flex";
});

// close popup
cancelBtn.addEventListener("click", function () {
    modal.style.display = "none";
    form.reset();
});

// clear whole page on valid submit
form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (username.value !== "" && password.value !== "") {
        document.body.innerHTML = "";
        document.body.style.backgroundColor = "white";
    }
});