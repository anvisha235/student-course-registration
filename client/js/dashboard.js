const courseTableBody = document.getElementById("courseTableBody");
const enrollmentTableBody = document.getElementById("enrollmentTableBody");
const message = document.getElementById("message");

const student = JSON.parse(localStorage.getItem("student"));

if (!student) {
  window.location.href = "login.html";
}

async function fetchCourses() {
  try {
    const response = await fetch("http://localhost:5000/api/courses");
    const courses = await response.json();

    courseTableBody.innerHTML = "";

    courses.forEach((course) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${course.courseCode}</td>
        <td>${course.courseName}</td>
        <td>${course.instructor}</td>
        <td>${course.credits}</td>
        <td><button class="course-btn" onclick="enrollCourse('${course._id}')">Enroll</button></td>
      `;
      courseTableBody.appendChild(row);
    });
  } catch (error) {
    message.textContent = "Error loading courses";
  }
}

async function fetchEnrollments() {
  try {
    const response = await fetch(`http://localhost:5000/api/enrollments/${student._id}`);
    const enrollments = await response.json();

    enrollmentTableBody.innerHTML = "";

    enrollments.forEach((item) => {
      const course = item.courseId;
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${course.courseCode}</td>
        <td>${course.courseName}</td>
        <td>${course.instructor}</td>
        <td>${course.credits}</td>
      `;
      enrollmentTableBody.appendChild(row);
    });
  } catch (error) {
    message.textContent = "Error loading enrollments";
  }
}

async function enrollCourse(courseId) {
  try {
    const response = await fetch("http://localhost:5000/api/enrollments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        studentId: student._id,
        courseId
      })
    });

    const data = await response.json();
    message.textContent = data.message;
    fetchEnrollments();
  } catch (error) {
    message.textContent = "Enrollment failed";
  }
}

fetchCourses();
fetchEnrollments();