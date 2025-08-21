// Show hint on focus
function showHint(message) {
  let activeInput = document.activeElement;
  let hint = activeInput.nextElementSibling;
  hint.textContent = message;
}

// Reset hint on blur
function resetHint() {
  let activeInput = document.activeElement;
  document.querySelectorAll('.hint').forEach(h => h.textContent = "");
}

// Toggle favourite on double click
function toggleFav(card) {
  card.classList.toggle("favourite");
}

// Form validation
document.getElementById("profileForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let bio = document.getElementById("bio").value.trim();

  if(name === "") {
    alert("Name cannot be empty");
    return;
  }
  if(!email.includes("@") || !email.includes(".")) {
    alert("Enter a valid email");
    return;
  }
  if(bio.length < 5) {
    alert("Bio must be at least 5 characters");
    return;
  }

  // update profile card
  document.getElementById("nameDisplay").textContent = name;
  document.getElementById("bioDisplay").textContent = bio;
  alert("Profile Updated!");
});
