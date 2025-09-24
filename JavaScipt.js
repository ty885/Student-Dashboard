// Define the student object
const student = {
  name: "Alex",
  age: 22,
  city: "Vegas",
  subjects: ["Math", "Science", "History"]
};

// Reference to DOM elements
const nameEl = document.getElementById("student-name");
const infoEl = document.getElementById("student-info");
const subjectListEl = document.getElementById("subject-list");
const subjectInput = document.getElementById("new-subject");
const addSubjectBtn = document.getElementById("add-subject-btn");
const updateCityBtn = document.getElementById("update-city-btn");

// Function to render the student profile
function renderStudent() {
  // Update name
  nameEl.textContent = student.name;

  // Use template string to update age and city
  infoEl.textContent = `${student.name} is ${student.age} years old and lives in ${student.city}.`;

  // Clear and repopulate the subject list
  subjectListEl.innerHTML = "";
  student.subjects.forEach(subject => {
    const li = document.createElement("li");
    li.textContent = subject;
    subjectListEl.appendChild(li);
  });
}

// Handle adding a new subject
addSubjectBtn.addEventListener("click", () => {
  const newSubject = subjectInput.value.trim();
  if (newSubject) {
    student.subjects.push(newSubject);
    subjectInput.value = "";
    renderStudent();
  }
});

// Handle updating the city
updateCityBtn.addEventListener("click", () => {
  const newCity = prompt("Enter a new city:");
  if (newCity && newCity.trim()) {
    student.city = newCity.trim();
    renderStudent();
  }
});

// Initial render
renderStudent();
