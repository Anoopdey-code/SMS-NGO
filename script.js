function toggleMenu() {
  const nav = document.getElementById("nav-links");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

// ?? Replace with your Google Apps Script URL
const scriptURL = "https://script.google.com/macros/s/AKfycbyAktLyND0tsZ3HZXQM6xtlNbHjf2sgu53QyhdKai2oEyYz4WeSjoKHWLKel8JMjIU/exec";

// Generic form handler
function handleForm(formId, msgId) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();

    fetch(scriptURL, {
      method: "POST",
      body: new FormData(form)
    })
    .then(() => {
      document.getElementById(msgId).innerText = "Submitted successfully!";
      form.reset();
    })
    .catch(() => {
      document.getElementById(msgId).innerText = "Error submitting form";
    });
  });
}

handleForm("contactForm", "contactMsg");
handleForm("joinForm", "joinMsg");
handleForm("donateForm", "donateMsg");// JavaScript Document