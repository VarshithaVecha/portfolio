const texts = ["Graduate Engineer Trainee @ John Deere", "Software Developer", "Java Developer", "Frontend Developer"];
let speed = 100;
let textIndex = 0;
let charIndex = 0;

function typeWriter() {
    if (charIndex < texts[textIndex].length) {
        document.querySelector(".typewriter-text").textContent += texts[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, speed);
    } else {
        setTimeout(eraseText, 1000);
    }
}

function eraseText() {
    let text = document.querySelector(".typewriter-text").textContent;
    
    if (text.length > 0) {
        document.querySelector(".typewriter-text").textContent =
            text.substring(0, text.length - 1);
        setTimeout(eraseText, 50);
    } else {
        textIndex = (textIndex + 1) % texts.length;
        charIndex = 0;
        setTimeout(typeWriter, 500);
    }
}

window.onload = typeWriter;

document
    .getElementById("contact-form")
    .addEventListener("submit", function(event){

        event.preventDefault();

        emailjs.sendForm(
            "service_wb6rbd4",
            "template_wou6nlf",
            this
        )
        .then(function(){

            alert("Message sent successfully!");

            document
                .getElementById("contact-form")
                .reset();

        }, function(error){

            alert("Failed to send message.");

            console.log(error);

        });

});

function hamburg() {
    document.querySelector(".dropdown").style.transform = "translateY(0)";
}

function cancel() {
    document.querySelector(".dropdown").style.transform = "translateY(-500px)";
}