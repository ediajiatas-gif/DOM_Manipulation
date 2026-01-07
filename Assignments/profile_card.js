// Button
const updateCardBtn = document.getElementById('update-card');
const toggleThemeBtn = document.getElementById('toggle-theme');

// Inputs
const nameInput = document.getElementById('name-input');
const titleInput = document.getElementById('title-input');
const bioInput = document.getElementById('bio-input');

// Profile display elements
const profileName = document.getElementById('profile-name');
const profileTitle = document.getElementById('profile-title');
const profileBio = document.getElementById('profile-bio');

// Update Card
let updateCount = 0;
const updateCounter = document.getElementById('updateCounter');

updateCardBtn.addEventListener('click', () => {

  // Error handling: stop if any input is empty
  if (!nameInput.value || !titleInput.value || !bioInput.value) {
    alert("Name, Job Title, and Bio are required.");
    return;
  };

  // Update card text
  profileName.textContent = nameInput.value;
  profileTitle.textContent = titleInput.value;
  profileBio.textContent = bioInput.value;

  // Clear inputs
  nameInput.value = '';
  titleInput.value = '';
  bioInput.value = '';

  // Counter  
  updateCount++;
  updateCounter.style.display = 'block';
  updateCounter.textContent = `Card update: ${updateCount}`

});

// Toggle Theme 
const toggleBody = document.querySelector('body')

toggleThemeBtn.addEventListener('click', () => {
  toggleBody.classList.toggle('dark-mode');
});
