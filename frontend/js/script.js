const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if (bar) {
  /* bar click */
  bar.addEventListener("click", () => {
    /* arrow funtion */
    nav.classList.add("active");
  });
}
if (close) {
  /* bar click */
  close.addEventListener("click", () => {
    /* arrow funtion */
    nav.classList.remove("active");
  });
}

/* LOGIN PAGE */
let signUpBtn = document.getElementById("sign-up-btn");
let signInBtn = document.getElementById("sign-in-btn");
let nameFld = document.getElementById("name-fld");
let title = document.getElementById("title");
let emailInput = document.querySelector('input[type="email"]');
let passwordInput = document.querySelector('input[type="password"]');
let nameField = document.getElementById("name-field-id");

signInBtn.onclick = function () {
  nameField.style.maxHeight = "0";
  title.innerHTML = "Sign In";
  signUpBtn.classList.add("disabled");
  signInBtn.classList.remove("disabled");
};

signUpBtn.onclick = function () {
  nameField.style.maxHeight = "60px";
  title.innerHTML = "Sign Up";
  signUpBtn.classList.remove("disabled");
  signInBtn.classList.add("disabled");
};

async function loginUser(event) {
  event.preventDefault();
  const formData = {
    email: emailInput.value.trim(),
    password: passwordInput.value.trim(),
  };
  if (formData.email && formData.password) {
    try {
      const response = await fetch("http://localhost:3000/api/v1/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Successful login
        localStorage.setItem("email", data.user);
        localStorage.setItem("token", data.token);
        window.location.href = "../index.html";
      } else {
        // Login failed
        alert(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    }
  }
}

async function registerUser(event) {
  event.preventDefault();
  const formData = {
    name: nameFld.value.trim(),
    email: emailInput.value.trim(),
    password: passwordInput.value.trim(),
  };
  if (formData.email && formData.password && formData.name) {
    try {
      const response = await fetch(
        "http://localhost:3000/api/v1/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        // Successful login
        alert("User is registered successfully. Please sign in to continue.");
      } else {
        // Login failed
        alert(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    }
  }
}

document.getElementById("sign-in-btn").addEventListener("click", loginUser);

document.getElementById("sign-up-btn").addEventListener("click", registerUser);
