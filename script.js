let form = document.getElementById("myForm");
let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let resetBtn = document.getElementById("resetBtn");
let message = document.getElementById("message");

myForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = nameInput.value;
  let email = emailInput.value;
  let password = passwordInput.value;
  //name validation
  if (name === "") {
    message.textContent = "Name is Required";
    return;
  }

  //email validation
  if (!email.includes("@")) {
    message.textContent = "Invalid Email";
    return;
  }

  //password volidation
  if (password.lenght < 6) {
    message.textContent = "password must be at least 6 characters ";
    return;
  }
  message.style.color = "green";
  message.textContent = "Form submitted successfully";
});

//Reset button
resetBtn.addEventListener("click", function () {
  nameInput.value = "";
  emailInput.value = "";
  passwordInput.value = "";
  message.textContent = "";
});
