let names = ["Alice", "Bob", "Charlie", "David", "Eve"];

let greetings = document.getElementById("greeting");

names.forEach(name =>{
    let message = document.createElement("div");
    message.className = "greeting";
    message.textContent = `Hello! ${name}! Welcome to Coding!`;
    greetings.appendChild(message);
})