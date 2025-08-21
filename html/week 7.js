// let studnet = {
//     "name":"savi",
//     "age":18,
//     "subject":["ssp","sd","webdv"]
// };

// console.log(studnet.subject[0]);
// let studnet2=JSON.stringify(studnet);
// console.log(studnet2);
// let studnet3=JSON.parse(studnet2);
// console.log(studnet3.name);

// let car={
//     "brand":"ferrari",
//     "model":"sf90",
//     "year":2023
// };

// console.log(car.brand[0]);
// let car2=JSON.stringify(car);
// console.log(car2);
// let car3=JSON.parse(car2);
// console.log(car3.brand);

// let settings = {
//     theme:"dark",
//     fontsize:"16px"
// };

// localStorage.setItem("usersettings",
//     JSON.stringify(settings));
// let saved = localStorage.getItem("usersettings");
// console.log(JSON.parse(saved));




const form = document.getElementById("foodForm");
const foodInput = document.getElementById("food");
const foodList = document.getElementById("foodList");


window.onload = function () {
  displayFoods();
};

// Handle form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let foodName = foodInput.value.trim();
  if (foodName === "") return;

  // Get existing foods or start empty
  let foods = JSON.parse(localStorage.getItem("foods")) || [];

  // Add new food
  foods.push(foodName);

  // Save back to localStorage
  localStorage.setItem("foods", JSON.stringify(foods));

  // Clear input
  foodInput.value = "";

  // Update list
  displayFoods();
});

// Function to display all foods
function displayFoods() {
  let foods = JSON.parse(localStorage.getItem("foods")) || [];
  foodList.innerHTML = ""; // clear list

  foods.forEach(food => {
    let li = document.createElement("li");
    li.textContent = food;
    foodList.appendChild(li);
  });
}