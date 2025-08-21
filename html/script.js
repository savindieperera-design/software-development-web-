let themeToggle = false;
function changeTheme() {
  let color = themeToggle ? '#044381ff' : '#740303ff';
  document.documentElement.style.setProperty('--main-color', color);
  themeToggle = !themeToggle;
}

let textToggle = false;
function changeTextStyle() {
  let name = document.getElementById('name');
  let bio = document.getElementById('bio');
  if (textToggle) {
    name.style.background = 'none';
    bio.style.color = '#000';
  } else {
    name.style.background = '#ffe4b5';
    bio.style.color = '#820548ff';
  }
  textToggle = !textToggle;
}
