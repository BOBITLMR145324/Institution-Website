const showpopupbtn = document.querySelector(".login-btn");
const hidepopupbtn = document.querySelector(".form-popup .close-btn");
const formpopup = document.querySelector(".form-popup");
const loginsignuplink = document.querySelectorAll(".form-box .bottom-link a");

//show popup
showpopupbtn.addEventListener("click", () => {
    document.body.classList.toggle("show-popup");
});

//hide popup
hidepopupbtn.addEventListener("click", () => showpopupbtn.click());

loginsignuplink.forEach(link => {
link.addEventListener("click", (e) => {
    e.preventDefault();
    formpopup.classList[link.id === "Signup-link" ? 'add' : 'remove']("show-signup");
});
});





