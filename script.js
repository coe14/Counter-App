// Get elements
const counter = document.getElementById("counter");

const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

// Counter value
let count = 0;

// Update Counter
function updateCounter() {

    counter.textContent = count;

    // Change color
    if (count > 0) {
        counter.style.color = "green";
    }
    else if (count < 0) {
        counter.style.color = "red";
    }
    else {
        counter.style.color = "black";
    }

    // Animation
    counter.classList.add("animate");

    setTimeout(() => {
        counter.classList.remove("animate");
    }, 200);

}

// Increase
increaseBtn.addEventListener("click", function () {
    count++;
    updateCounter();
});

// Decrease
decreaseBtn.addEventListener("click", function () {
    count--;
    updateCounter();
});

// Reset
resetBtn.addEventListener("click", function () {
    count = 0;
    updateCounter();
});

// Initial display
updateCounter();