
// ASTER STUDIO MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.textContent = isOpen ? "×" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}


// CONTACT FORM DEMO

const inquiryForm = document.getElementById("inquiryForm");
const formStatus = document.getElementById("formStatus");

if (inquiryForm && formStatus) {
  inquiryForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!inquiryForm.reportValidity()) {
      return;
    }

    const name = document.getElementById("clientName").value.trim();

    formStatus.textContent =
      `Thank you, ${name}! Your demo inquiry has been prepared successfully. No information was sent or saved.`;

    inquiryForm.reset();
  });
}

// PROJECT DETAILS POPUP

const projectDetails = [
  {
    name: "Northstar Collective",
    type: "Brand Identity",
    description: "A complete visual identity concept featuring a distinctive brand style, typography and creative direction."
  },
  {
    name: "Form & Function",
    type: "Digital Design",
    description: "A modern website design concept focused on clean layouts, user experience and visual clarity."
  },
  {
    name: "Sol Studio",
    type: "Creative Direction",
    description: "A creative branding concept exploring warm colours, expressive typography and visual storytelling."
  }
];

const projectButtons = document.querySelectorAll(".project-open");

projectButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    const project = projectDetails[index];

    alert(
      project.name + "\n\n" +
      "Category: " + project.type + "\n\n" +
      project.description + "\n\n" +
      "This is a portfolio demonstration project."
    );
  });
});
