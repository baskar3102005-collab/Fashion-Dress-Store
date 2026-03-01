function addToCart() {
    alert("Item added to cart successfully!");
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("formMessage");

    if (name === "" || email === "") {
        message.style.color = "red";
        message.textContent = "Please fill all fields!";
    } else {
        message.style.color = "green";
        message.textContent = "Thank you! We will contact you soon.";
    }
});