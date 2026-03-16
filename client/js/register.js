const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const studentId = document.getElementById("studentId").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !studentId || !email || !password) {
    message.textContent = "Please fill all fields";
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/students/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, studentId, email, password })
    });

    const data = await response.json();
    message.textContent = data.message;

    if (response.ok) {
      registerForm.reset();
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1000);
    }
  } catch (error) {
    message.textContent = "Error registering student";
  }
});