const contactForm = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");
const formResult = document.getElementById("formResult");
const phoneInput = document.getElementById("phone");

const lettersOnly = /^\p{L}+$/u;
const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneFormat = /^\+370 6\d{2} \d{5}$/;

function checkRating(value) {
  if (value === "") {
    return "This field is required.";
  }
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1 || number > 10) {
    return "Enter a whole number from 1 to 10.";
  }
  return "";
}

const validators = {
  firstName: function (value) {
    if (value === "") return "This field is required.";
    if (!lettersOnly.test(value)) return "First name may contain letters only.";
    return "";
  },
  lastName: function (value) {
    if (value === "") return "This field is required.";
    if (!lettersOnly.test(value)) return "Last name may contain letters only.";
    return "";
  },
  email: function (value) {
    if (value === "") return "This field is required.";
    if (!emailFormat.test(value)) return "Enter a valid email, e.g. name@mail.com.";
    return "";
  },
  phone: function (value) {
    if (value === "") return "This field is required.";
    if (!phoneFormat.test(value)) return "Phone number format: +370 6xx xxxxx.";
    return "";
  },
  address: function (value) {
    if (value === "") return "This field is required.";
    return "";
  },
  rating1: checkRating,
  rating2: checkRating,
  rating3: checkRating
};

const touched = {};

Object.keys(validators).forEach(function (name) {
  const error = document.createElement("div");
  error.className = "field-error";
  error.id = name + "Error";
  contactForm[name].parentElement.appendChild(error);
});

function showFieldError(name) {
  const field = contactForm[name];
  const message = validators[name](field.value.trim());
  const error = document.getElementById(name + "Error");

  if (touched[name] && message !== "") {
    field.classList.add("is-invalid");
    error.textContent = message;
  } else {
    field.classList.remove("is-invalid");
    error.textContent = "";
  }
}

function isFormValid() {
  return Object.keys(validators).every(function (name) {
    return validators[name](contactForm[name].value.trim()) === "";
  });
}

function updateSubmitButton() {
  submitBtn.disabled = !isFormValid();
}

function formatPhone(value) {
  let digits = value.replace(/\D/g, "");

  if (value.startsWith("+370")) {
    digits = digits.slice(3);
  }
  digits = digits.slice(0, 8);

  if (digits === "") {
    return "";
  }
  let formatted = "+370 " + digits.slice(0, 3);
  if (digits.length > 3) {
    formatted += " " + digits.slice(3);
  }
  return formatted;
}

phoneInput.addEventListener("input", function () {
  phoneInput.value = formatPhone(phoneInput.value);
});

Object.keys(validators).forEach(function (name) {
  const field = contactForm[name];

  field.addEventListener("input", function () {
    touched[name] = true;
    showFieldError(name);
    updateSubmitButton();
  });

  field.addEventListener("blur", function () {
    touched[name] = true;
    showFieldError(name);
  });
});

function addResultLine(text, className) {
  const line = document.createElement("p");
  line.textContent = text;
  if (className) {
    line.className = className;
  }
  formResult.appendChild(line);
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!isFormValid()) {
    return;
  }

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

clearBtn.addEventListener("click", function () {
  contactForm.reset();
  formResult.innerHTML = "";

  Object.keys(validators).forEach(function (name) {
    touched[name] = false;
    showFieldError(name);
  });

  submitBtn.disabled = true;
});