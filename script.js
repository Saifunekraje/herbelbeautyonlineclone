const messageform = document.getElementById("messageform")
console.log(messageform, "form");

messageform.addEventListener('messageform'), (event) => {
    event.preventDefault()
}

document.getElementById("name").innerText = ""
document.getElementById("email").innerText = ""
document.getElementById("message").innerText = ""

const name = messageform.name.value;
const email = messageform.email.value;
const message = messageform.message.value;

const emailregaex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

let isvalid = true;
if ("name".trim().length < 4) {
    document.getElementById("usernameerror").innerText = "minimum 3charector "
    isvalid = false
}

if (email.match(!emailregaex)) {
    document.getElementById("emailerror").innerText = "enter valid email"
    isvalid = false
}

let isvalid = true;
if ("message".trim().length < 10) {
    document.getElementById('message').innerText = "minimum 10 charector"
    isvalid = false
}
if (isvalid) {
    messageform.msg()
    messageform.reset()
};