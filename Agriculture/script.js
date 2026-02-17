document.addEventListener("DOMContentLoaded", function () {
    let registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
let loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
if (loggedInUser) {
    document.getElementById('login').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    document.querySelector('#dashboard h2').textContent = `Welcome, ${loggedInUser.name}`;
}

    // Function to toggle password visibility
    function togglePasswordVisibility(passwordInput, eyeIcon) {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        eyeIcon.classList.toggle('fa-eye');
        eyeIcon.classList.toggle('fa-eye-slash');
    }

    // Function to handle login
    function login() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const emailError = document.getElementById('loginEmailError');
        const passwordError = document.getElementById('loginPasswordError');

        emailError.textContent = "";
        passwordError.textContent = "";

        let valid = true;

        if (!email) {
            emailError.textContent = "Email/Username is required.";
            valid = false;
        }

        if (!password) {
            passwordError.textContent = "Password is required.";
            valid = false;
        }

        if (valid) {
            const user = registeredUsers.find(user => user.email === email && user.password === password);
            if (user) {
                document.getElementById('login').style.display = 'none';
                document.getElementById('dashboard').style.display = 'block';
                localStorage.setItem('loggedInUser', JSON.stringify(user));
document.querySelector('#dashboard h2').textContent = `Welcome, ${user.name}`;
            } else {
                alert("Invalid email or password. Please try again or signup.");
            }
        }
    }
    // Function for logout 
function logout() {
    localStorage.removeItem('loggedInUser');
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('login').style.display = 'block';
}
document.getElementById("logoutBtn").addEventListener("click", logout);
    // Function to show signup form
    function showSignup() {
        document.getElementById("login").style.display = "none";
        document.getElementById("signup").style.display = "block";
    }

    // Function to handle signup validation
    function signup() {
        const name = document.getElementById("signupName").value;
        const email = document.getElementById("signupEmail").value;
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        let isValid = true;

        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";
        document.getElementById("passwordError").textContent = "";
        document.getElementById("confirmPasswordError").textContent = "";

        if (!name) {
            document.getElementById("nameError").textContent = "Please enter your name.";
            isValid = false;
        }

        if (!email.endsWith("@gmail.com")) {
            document.getElementById("emailError").textContent = "Invalid email format. Must end with @gmail.com";
            isValid = false;
        }

        const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/;
        if (!passwordRegex.test(password)) {
            document.getElementById("passwordError").textContent = "Must be 8 characters with 1 capital, 1 number, and 1 special character.";
            isValid = false;
        }

        if (password !== confirmPassword) {
            document.getElementById("confirmPasswordError").textContent = "Passwords do not match.";
            isValid = false;
        }

        if (isValid) {
            registeredUsers.push({ name: name, email: email, password: password });
            localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
            alert("Signup successful! You can now login.");
            showLogin();
        }
    }

    // Function to show login form
    function showLogin() {
        document.getElementById("signup").style.display = "none";
        document.getElementById("login").style.display = "block";
    }

    // Event listeners for signup and login navigation
    document.getElementById("signupLink").addEventListener("click", showSignup);
    document.getElementById("signupButton").addEventListener("click", signup);
    document.getElementById("backToLogin").addEventListener("click", showLogin);
    document.getElementById('loginButton').addEventListener('click', login);

    // Handle section navigation in the dashboard
    document.getElementById("motorizedPumpBtn").addEventListener("click", function () {
        showSection('motorizedPump');
    });
    document.getElementById("soilMoistureBtn").addEventListener("click", function () {
        showSection('soilMoisture');
    });
    document.getElementById("waterConsumptionBtn").addEventListener("click", function () {
        showSection('waterConsumption');
    });
    document.getElementById("weatherForecastBtn").addEventListener("click", function () {
        showSection('weatherForecast');
    });
    document.getElementById("schedulingBtn").addEventListener("click", function () {
        showSection('scheduling');
    });
    document.getElementById("backupBtn").addEventListener("click", function () {
        showSection('backup');
    });

    // Function to show specific sections inside the dashboard
    function showSection(sectionId) {
        document.querySelectorAll(".section").forEach(section => {
            section.style.display = "none";
        });
        document.getElementById(sectionId).style.display = "block";
        document.getElementById("dashboard").style.display = "none";
    }

    // Function to go back to the dashboard
    function showDashboard() {
        document.querySelectorAll(".section").forEach(section => {
            section.style.display = "none";
        });
        document.getElementById("dashboard").style.display = "block";
    }

    // Function to navigate to the dashboard when Home button is clicked
    function showDashboardFromSection() {
        document.querySelectorAll(".section").forEach(section => {
            section.style.display = "none";
        });
        document.getElementById("dashboard").style.display = "block";
    }

    // Add event listeners to the home buttons
    const homeButtons = document.querySelectorAll(".home-button");
    homeButtons.forEach(button => {
        button.addEventListener("click", showDashboardFromSection);
    });

    // Password visibility toggles
    const loginPasswordInput = document.getElementById('loginPassword');
    const loginEyeIcon = document.getElementById('loginEyeIcon');
    const signupPasswordInput = document.getElementById('signupPassword');
    const signupEyeIcon = document.getElementById('signupEyeIcon');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const confirmEyeIcon = document.getElementById('confirmEyeIcon');

    if (loginEyeIcon) {
        loginEyeIcon.addEventListener('click', function () {
            togglePasswordVisibility(loginPasswordInput, loginEyeIcon);
        });
    }

    if (signupEyeIcon) {
        signupEyeIcon.addEventListener('click', function () {
            togglePasswordVisibility(signupPasswordInput, signupEyeIcon);
        });
    }

    if (confirmEyeIcon) {
        confirmEyeIcon.addEventListener('click', function () {
            togglePasswordVisibility(confirmPasswordInput, confirmEyeIcon);
        });
    }
});