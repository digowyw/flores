onload = () =>{
  document.body.classList.remove("container");
};

window.addEventListener("load", () => {
    const button = document.getElementById("loveButton");

    setTimeout(() => {
        button.classList.add("show");
    }, 5000);
});