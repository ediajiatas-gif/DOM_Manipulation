// DOM Exploration

// Access the document
console.log("Document Object:", document);
console.log("Document Title:", document.title);

// Selecting Items by ID (IDs unique to one element)
const mainH1 = document.getElementById('main-title');
console.log("Main Title:", mainH1);

// Selecting items by class
const highlighted = document.getElementsByClassName('highlight')
console.log("Highlighted Items:", highlighted);
console.log("First Highlighted:", highlighted[0]);

// Selecting elements by tag name (p, h1, div, nav)
const elements = document.getElementsByTagName('p')
console.log("Paragraph:", elements);

const firstP = document.getElementsByTagName('p')[0]
console.log("First Paragraph:", firstP);

// Selector Menu
// className - .classname
// id - #idname
// tag - tag

// Modern Query Selector
// Returns the FIRST item matching the selector 
const container  = document.querySelector('.container');
console.log("First Container:", container);

const listItems = document.querySelectorAll('li');
console.log(listItems);
console.log(listItems[0]); // Produces node list