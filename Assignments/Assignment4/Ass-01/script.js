
let dec = document.querySelector('.decrement');
let inc = document.querySelector('.increment');
let display = document.querySelector('.counter-display');
let reset = document.querySelector('.reset');

let counter = 0;

// Function to update the counter display
function updateCounter() {
    display.textContent = counter;

    if (counter > 0) {
        display.style.color = "green";
    }
    else if (counter < 0) {
        display.style.color = "red";
    }
    else {
        display.style.color = "black";
    }
}

// Decrement
dec.addEventListener('click', () => {
    counter--;
    updateCounter();
});

// Increment
inc.addEventListener('click', () => {
    counter++;
    updateCounter();
});

// Reset
reset.addEventListener('click', () => {
    counter = 0;
    updateCounter();
});
