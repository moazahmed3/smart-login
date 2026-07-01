const transfarToRegister = document.querySelector("#transfar-to-register");
const transfarToLogin = document.querySelector("#transfar-to-login");
const loginForm = document.querySelector(".login-form");
const welcomePage = document.querySelector(".welcome");
const registerForm = document.querySelector(".register-form");
const btnRegister = document.querySelector("#btn-register");
const btnLogin = document.querySelector("#btn-login");

let users = JSON.parse(localStorage.getItem("users")) || [];

// login to register
transfarToRegister.addEventListener("click", function () {
  loginForm.classList.add("d-none");
  registerForm.classList.remove("d-none");
});

// register to login

transfarToLogin.addEventListener("click", function () {
  registerForm.classList.add("d-none");
  loginForm.classList.remove("d-none");
});

//& btn register

btnRegister.addEventListener("click", function (e) {
  e.preventDefault();
  // validation
  if (
    document.querySelector("#name-register").value === "" ||
    document.querySelector("#email-register").value === "" ||
    document.querySelector("#password-register").value === ""
  ) {
    alert("Please Enter Fields");
  } else if (
    users.find(
      (user) => user.email === document.querySelector("#email-register").value
    )
  ) {
    alert("Email is founded Already");
  } else {
    const user = {
      name: document.querySelector("#name-register").value,
      email: document.querySelector("#email-register").value,
      password: document.querySelector("#password-register").value,
    };
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    registerForm.reset();

    alert("Sing up successful");

    registerForm.classList.add("d-none");
    loginForm.classList.remove("d-none");
  }
});

//^ btn login

btnLogin.addEventListener("click", function (e) {
  e.preventDefault();
  const email = document.querySelector("#email-login").value;
  const password = document.querySelector("#password-login").value;

  if (email === "" || password === "") {
    alert("please file Inputs");
  } else {
    const currentUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (
      users.find((user) => user.email === email && user.password === password)
    ) {
      alert("login successful");

      loginForm.classList.add("d-none");
      welcomePage.classList.remove("d-none");
      document.querySelector("#user-name-current").innerHTML = currentUser.name;
      localStorage.setItem("current-user", JSON.stringify(currentUser));
      loginForm.reset();
    } else {
      alert("invalid email or password");
    }
  }
});

// logout
const btnLogout = document.querySelector("#btn-logout");
btnLogout.addEventListener("click", function () {
  loginForm.classList.remove("d-none");
  welcomePage.classList.add("d-none");
  localStorage.removeItem("current-user")
});


///~onload
window.onload = () => {
  if (localStorage.getItem("current-user")) {
    const currentUser = JSON.parse(localStorage.getItem("current-user"));
    welcomePage.classList.remove("d-none");
    loginForm.classList.add("d-none");
    document.querySelector("#user-name-current").innerHTML = currentUser.name;
  }
};
