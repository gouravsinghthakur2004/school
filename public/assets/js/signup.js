document.addEventListener('DOMContentLoaded', function () {

   



const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

const strengthFill = document.getElementById('strengthFill');
const strengthLabel = document.getElementById('strengthLabel');

const passwordError = document.getElementById('passwordError');

passwordInput.addEventListener('input', function () {

    const value = passwordInput.value;

    let strength = 0;

    if (value.length >= 8) strength += 25;
    if (value.length >= 12) strength += 25;
    if (/[A-Z]/.test(value)) strength += 25;
    if (/[0-9]/.test(value)) strength += 25;

    strengthFill.style.width = strength + '%';

    if (strength <= 25) {
        strengthFill.style.background = '#E57373';
        strengthLabel.innerText = 'Weak';
    }
    else if (strength <= 50) {
        strengthFill.style.background = '#FFB74D';
        strengthLabel.innerText = 'Fair';
    }
    else if (strength <= 75) {
        strengthFill.style.background = '#7DB4D9';
        strengthLabel.innerText = 'Good';
    }
    else {
        strengthFill.style.background = '#7EC8A3';
        strengthLabel.innerText = 'Strong';
    }

});

confirmPasswordInput.addEventListener('input', function () {

    if (passwordInput.value !== confirmPasswordInput.value) {
        passwordError.innerText = 'Passwords do not match';
    } else {
        passwordError.innerText = '';
    }

});



document.getElementById('signupForm').addEventListener('submit', function(e){

    e.preventDefault();

    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const role = document.getElementById('role').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;

    if(!fullName || !email || !password || !confirmPassword || !role){
        alert('Please fill all fields');
        return;
    }

    if(password !== confirmPassword){
        alert('Passwords do not match');
        return;
    }

    if(password.length < 8){
        alert('Password must be minimum 8 characters');
        return;
    }

    if(!agreeTerms){
        alert('Please agree terms & conditions');
        return;
    }

    let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    const emailExists = users.some(user => user.email === email);

    if(emailExists){
        alert('Email already exists');
        return;
    }

    const newUser = {
        id: Date.now().toString(),
        fullName: fullName,
        email: email,
        password: password,
        role: role,
        createdAt: new Date().toISOString(),
        isActive: true
    };

    users.push(newUser);

    localStorage.setItem('registeredUsers', JSON.stringify(users));

    alert('Account created successfully');

    window.location.href = baseUrl + '/login';
})

});

function togglePassword(id)
{
    const input = document.getElementById(id);

    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}s