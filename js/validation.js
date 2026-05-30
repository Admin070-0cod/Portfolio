const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const subject = document.getElementById("subject").value.trim();
const message = document.getElementById("message").value.trim();

const errorBox = document.getElementById("errorBox");

let errors = [];

if(name === ""){
errors.push("Full Name is required.");
}

if(email === ""){
errors.push("Email Address is required.");
}

if(subject === ""){
errors.push("Subject is required.");
}

if(message === ""){
errors.push("Message is required.");
}

if(errors.length > 0){

event.preventDefault();

errorBox.innerHTML = errors.join("<br>");

}
else{

errorBox.innerHTML = "";

}

});