document.addEventListener('DOMContentLoaded', function() {
    var currentPage = window.location.pathname.split('/').pop();
    var navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(function(item) {
        var link = item.querySelector('a').getAttribute('href');
        if (link === currentPage) {
            item.classList.add('active');
        }
    });
});

function validateForm() {
    let name = document.getElementById("name-data").value;
    let email = document.getElementById("email-data").value;
    let password = document.getElementById("pass-data").value;
    let age = document.getElementById("age-data").value;
    let check = document.getElementById("agreement").checked;

    let isValid = true;

    if (name.length < 6) {
        document.getElementById("error-name").innerHTML = "Name must be at least 6 characters";
        document.getElementById("error-name").classList.add("error-message");
        isValid = false;
    } else {
        document.getElementById("error-name").innerHTML = "";
    }

    if (!email.endsWith("@gmail.com")) {
        document.getElementById("error-email").innerHTML = "Email must end with @gmail.com";
        document.getElementById("error-email").classList.add("error-message");
        isValid = false;
    } else {
        document.getElementById("error-email").innerHTML = "";
    }

    if (!alphanumeric(password)) {
        document.getElementById("error-pass").innerHTML = "Password must be alphanumeric";
        document.getElementById("error-pass").classList.add("error-message");
        isValid = false;
    } else {
        document.getElementById("error-pass").innerHTML = "";
    }

    if (isNaN(age) || age <= 0) {
        document.getElementById("error-age").innerHTML = "Age must be a valid number greater than 0";
        document.getElementById("error-age").classList.add("error-message");
        isValid = false;
    } else {
        document.getElementById("error-age").innerHTML = "";
    }
    
    if (!check) {
        alert("You must agree to the EULA");
        isValid = false;
    }

    if (isValid) {
        alert("You have successfully created an account");
        window.location.href = "index.html";
    }
}

function alphanumeric(password) {
    let isAlpha = false;
    let isNumeric = false;
    for (let i = 0; i < password.length; i++) {
        if (isNaN(password[i])) {
            isAlpha = true;
        } else {
            isNumeric = true;
        }
    }
    return isAlpha && isNumeric;
}

document.addEventListener("DOMContentLoaded", function() {
    const signupButton = document.getElementById('signup-button');
    const loginButton = document.getElementById('login-button');

    signupButton.addEventListener('click', function() {
        window.location.href = 'signup.html';
    });

    loginButton.addEventListener('click', function() {
        window.location.href = 'login.html';
    });
});


function togglePopup() {
    document.getElementById("popup-1").classList.toggle("active");
}