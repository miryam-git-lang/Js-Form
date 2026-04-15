const MyForm = document.getElementById("ValidationForm");

MyForm.addEventListener("submit", function(event) {

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    event.preventDefault();
    
    if (username === "" || email === "" || password === "" || confirmPassword === "") {
        alert("You can not submit an empty form.");
        event.preventDefault();
    }
    
    else {
        alert("Form submitted successfully!");
    }
})
