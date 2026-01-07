// Content Manipulation 

// === Expanded Event Listeners ===
// Change Text

// Adding event lisenters to buttons

const changeTextButton = document.getElementById('change-text'); //Grabbing element by id of 'change-text'
// console.log(changeTextButton);

changeTextButton.addEventListener('click', changeText) // changeText is a callback function (function passed as an argument)

function changeText() { // hoisted (Saved in memory)
    const paragraph = document.querySelector('#demo-card p');
    paragraph.innerText = "CHANGED WITJ JS.. WOW"
}

// Slightly Stream - Lined

// Change HTML

document.getElementById('change-html').addEventListener('click', changeHTML)

function changeHTML() {
    const span = document.getElementsByTagName('span')[0] // index because it is a collection
    span.innerHTML = `
    <strong>I HAVE CHANGED</strong> <em>WOW! VERY COOL!</em>
    `
};

// === MOST Stream-Lined ===

const demoCard = document.getElementById("demo-card")
console.log(demoCard.classList);

document.getElementById("toggle-style").addEventListener('click', ()=>{
    if(demoCard.classList.contains('highlight')) {
        demoCard.classList.remove('highlight')
    } else {
        demoCard.classList.add("highlight")
    }
});

// === Creating new HTML
const createElementBtn = document.getElementById('create-element');

createElementBtn.addEventListener('click', () => {
    const newDiv = document.createElement('div') // Creating new div
    newDiv.className = "card new-item"
    // <div class = "card new-item"></div>
    newDiv.innerHTML = `
        <h3>New Card</h3>
        <p>This was creating from clicking a button.</p>
        <span>SUPER DUPER COOL!</span> 
    `
    const container = document.getElementsByClassName("container")[0];
    container.appendChild(newDiv)
});


const userNameBtn = document.getElementById("username-btn");

userNameBtn.addEventListener('click', (e) => {
    e.preventDefault(); //Prevents page refresh
    console.log(e);

    const userInput = document.getElementById("username");
    const newDiv = document.createElement('div')

    newDiv.className = 'card'
    newDiv.innerHTML = `
        <h3>${userInput.value}</h3>
    `
    const container = document.getElementsByClassName("container")[0];
    container.appendChild(newDiv)

    userInput.value = '';
});