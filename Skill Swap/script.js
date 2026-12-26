function searchSkills() {
    let input = document.getElementById("skillSearch").value.toLowerCase();
    let cards = document.querySelectorAll("#skills .skill-card");

    cards.forEach(function(card) {
        let skillName = card.querySelector("h3").textContent.toLowerCase();

        if (skillName.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
document.getElementById("partnerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("partnerName").value;
    let teach = document.getElementById("teachSkill").value;
    let learn = document.getElementById("learnSkill").value;

    document.getElementById("partnerResult").innerHTML =
        "<h3>Request Submitted Successfully!</h3>" +
        "<p>Name: " + name + "</p>" +
        "<p>You can teach: " + teach + "</p>" +
        "<p>You want to learn: " + learn + "</p>";
});
document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("fullName").value;
    let email = document.getElementById("email").value;
    let location = document.getElementById("location").value;
    let profession = document.getElementById("profession").value;

    document.getElementById("registerResult").innerHTML =
        "<h3>Registration Successful!</h3>" +
        "<p>Name: " + name + "</p>" +
        "<p>Email: " + email + "</p>" +
        "<p>Location: " + location + "</p>" +
        "<p>Profession: " + profession + "</p>";
});