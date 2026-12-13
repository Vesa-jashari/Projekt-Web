
document.addEventListener("DOMContentLoaded", function() {

    const BtnSubmit = document.getElementById('register-submit');

    const validate = (ngjarja) => {
        ngjarja.preventDefault();

        const emri = document.getElementById('first-name');
        const mbiemri = document.getElementById('last-name');
        const emailin = document.getElementById('email');
        const fjalkalimi = document.getElementById('password');
        const konfirmimi = document.getElementById('password-confirmation');
        const terms = document.getElementById('terms');

        let gabim = false;

        
        if (!emri.value.match(/^[a-zA-Z]{2,}$/)) {
            document.getElementById('first-name-error').innerHTML = "Name must contain at least 2 letters!";
            gabim = true;
        } else {
            document.getElementById('first-name-error').innerHTML = "";
        }

        if (!mbiemri.value.match(/^[a-zA-Z]{2,}$/)) {
            document.getElementById('last-name-error').innerHTML = "Last name must contain at least 2 letters!";
            gabim = true;
        } else {
            document.getElementById('last-name-error').innerHTML = "";
        }

        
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

        
        if (konfirmimi.value === "") {
            document.getElementById('confirm-error').innerHTML = "Please confirm your password!";
            gabim = true;
        } else if (konfirmimi.value !== fjalkalimi.value) {
            document.getElementById('confirm-error').innerHTML = "Passwords do not match!";
            gabim = true;
        } else {
            document.getElementById('confirm-error').innerHTML = "";
        }

        if (!terms.checked) {
            document.getElementById('terms-error').innerHTML = "You must accept Terms & Conditions!";
            gabim = true;
        } else {
            document.getElementById('terms-error').innerHTML = "";
        }

        if (gabim) {
            return false;
        }
    };

    BtnSubmit.addEventListener('click', validate);

});
