const form = document.getElementById('form-number-a-b');
const numberA = document.getElementById('number-a');
const numberB = document.getElementById('number-b');
const containerMessageSuccess = document.querySelector('#success-message');
const containerMessageFail = document.querySelector('#fail-message');

function showMessage(container, message){
    //hide all messages
    containerMessageFail.style.display = 'none';
    containerMessageSuccess.style.display = 'none';

    //show only one message
    container.innerHTML = message;
    container.style.display = 'block';
}

form.addEventListener('submit', function(e){
    e.preventDefault();

    const messageSuccess = `Congrats! <b>${numberB.value}</b> (number B) is greater than <b>${numberA.value}</b> (number A)!`;
    const messageFail = `Try again! <b>${numberA.value}</b> (number A) is greater than <b>${numberB.value}</b> (number B)!`;
    const messageEqual = `Try Again! Numbers are equal!`
    if (numberB.value > numberA.value) {
        showMessage(containerMessageSuccess, messageSuccess);
        numberA.value = '';
        numberB.value = '';
    } else if (numberB.value < numberA.value) {
        showMessage(containerMessageFail, messageFail);
    } else {
        showMessage(containerMessageFail, messageEqual);
    }
});