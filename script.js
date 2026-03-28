function addName() {

    let name = document.getElementById("name").value;

    if(name === "") {
        alert("Enter name!");
        return;
    }

    let list = document.getElementById("list");

    let li = document.createElement("li");

    let time = new Date().toLocaleString();

    li.textContent = name + "  -  " + time;

    list.appendChild(li);

    document.getElementById("name").value = "";
}
window.onload = function() {
    let box = document.getElementById("box");

    box.style.background = "white";
    box.style.width = "350px";
    box.style.margin = "100px auto";
    box.style.padding = "20px";
    box.style.borderRadius = "10px";
    box.style.textAlign = "center";
    box.style.boxShadow = "0px 0px 10px gray";
}