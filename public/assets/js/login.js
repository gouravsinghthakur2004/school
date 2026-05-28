document.addEventListener('DOMContentLoaded', function () {

    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', function(e){

        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if(!email || !password){
            alert('Please fill all fields');
            return;
        }

        const users = JSON.parse(localStorage.getItem('registeredUsers')) || [];

        const user = users.find(u =>
            u.email === email &&
            u.password === password
        );

        if(user){

            localStorage.setItem('token', 'auth-token-' + Date.now());

            localStorage.setItem('currentUser', JSON.stringify(user));

            localStorage.setItem('isLoggedIn', 'true');

            alert('Login Successful');

            window.location.href = '/dashboard';

        } else {

            alert('Invalid Email or Password');

        }

    });

});

function togglePassword()
{
    const passwordInput = document.getElementById('password');

    if(passwordInput.type === 'password'){
        passwordInput.type = 'text';
    } else {
        passwordInput.type = 'password';
    }
}