const messages = ["<h1>Hello, Beautiful!!", "<h2>Did you drink water today?", "<h2>Good, Take some sunflowers!!!", "<h3>They are white!! If you can't see them white it means you are in love with me."];

const text = document.getElementById("text");
const btn = document.getElementById("btn");
const img = document.getElementById("image")
const label = document.getElementById("label");

text.innerHTML = messages[0];

btn.addEventListener("click", function () {
    img.src = "./images/Water.jpg";
    text.innerHTML = messages[1];
    btn.innerHTML = "YES";
    btn.addEventListener("click", function () {
        img.src = "./images/Sunflower.jpg";
        text.innerHTML = messages[2];
        label.innerHTML = "<h3> Are they white? ";
        btn.innerHTML = "No";
        
        btn.addEventListener("click", function () {
            label.innerHTML = "";
            img.src = "./images/Yea.jpg";
            text.innerHTML = messages[3];
            btn.style.visibility = "hidden";
        })
    });
})

