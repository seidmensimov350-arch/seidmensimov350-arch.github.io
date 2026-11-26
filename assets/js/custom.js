const contactForm = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const formResult = document.getElementById("formResult");
const requiredFields = contactForm.querySelectorAll("[required]");

function checkRequiredFields() {
  let allFilled = true;

  requiredFields.forEach(function (field) {
    if (field.value.trim() === "") {
      allFilled = false;
    }
  });

  submitBtn.disabled = !allFilled;
}

function addResultLine(text, className) {
  const line = document.createElement("p");
  line.textContent = text;
  if (className) {
    line.className = className;
  }
  formResult.appendChild(line);
}

contactForm.addEventListener("input", checkRequiredFields);

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = {
    firstName: contactForm.firstName.value.trim(),
    lastName: contactForm.lastName.value.trim(),
    email: contactForm.email.value.trim(),
    phone: contactForm.phone.value.trim(),
    address: contactForm.address.value.trim(),
    rating1: Number(contactForm.rating1.value),
    rating2: Number(contactForm.rating2.value),
    rating3: Number(contactForm.rating3.value)
  };

  console.log(formData);

  const average = (formData.rating1 + formData.rating2 + formData.rating3) / 3;

  formResult.innerHTML = "";
  addResultLine("First name: " + formData.firstName);
  addResultLine("Last name: " + formData.lastName);
  addResultLine("Email: " + formData.email);
  addResultLine("Phone number: " + formData.phone);
  addResultLine("Address: " + formData.address);
  addResultLine("Question 1: " + formData.rating1);
  addResultLine("Question 2: " + formData.rating2);
  addResultLine("Question 3: " + formData.rating3);
  addResultLine(formData.firstName + " " + formData.lastName + ": " + average.toFixed(2), "form-average");
});