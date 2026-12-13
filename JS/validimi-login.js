document.addEventListener("DOMContentLoaded", function() {
   
    const BtnSubmit = document.getElementById('login-submit');

    const validate = (ngjarja) => {
    ngjarja.preventDefault();

    const emailin = document.getElementById('email');
    const fjalkalimi = document.getElementById('password');

    let gabim = false;

    if (!emailin.value.match(/^[a-z0-9]+@[a-z]+\.[a-z]{2,4}$/)) {
        document.getElementById('email-error').innerHTML = "Please enter a valid email!";
        gabim = true;
    } else {
        document.getElementById('email-error').innerHTML = "";
    }

    if (fjalkalimi.value.length < 8) {
        document.getElementById('password-error').innerHTML = "Password must be at least 8 characters!";
        gabim = true;
    } else {
        document.getElementById('password-error').innerHTML = "";
    }

    if (gabim) {
        return false;
    }
};

    BtnSubmit.addEventListener('click', validate);
});