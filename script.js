const enterButton = document.getElementById("enter-button");
const welcomeScreen = document.getElementById("welcome-screen");
const portfolio = document.getElementById("portfolio");

enterButton.addEventListener("click", () => {
    welcomeScreen.style.display = "none";
    portfolio.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
