document.addEventListener("DOMContentLoaded", () => {

  /* -------------------------------
     READ CONFIG JSON FROM HTML
  --------------------------------*/
  const config = JSON.parse(document.getElementById("siteConfig").textContent);

  document.getElementById("footerEmail").textContent = config.contactEmail;
  document.getElementById("footerEmail").href = "mailto:" + config.contactEmail;
  document.getElementById("year").textContent = new Date().getFullYear();


  /* -------------------------------
     LOAD SERVICES FROM services.json
  --------------------------------*/
  const serviceContainer = document.getElementById("serviceContainer");

  fetch("services.json")
    .then(res => res.json())
    .then(services => {
      services.forEach(svc => {
        serviceContainer.innerHTML += `
          <article class="service-card">
            <img src="${svc.image}" alt="${svc.name}">
            <h4>${svc.name}</h4>
            <p class="price">₱${svc.price}</p>
            <button class="book-btn btn-outline"
              data-service="${svc.name}"
              data-price="${svc.price}">
              BOOK NOW
            </button>
          </article>
        `;
      });

      attachBookingButtons();
    });


  /* -------------------------------
     MOBILE NAV
  --------------------------------*/
  document.getElementById("mobileToggle").addEventListener("click", () => {
    document.querySelector(".nav").classList.toggle("mobile-open");
  });


  /* -------------------------------
     MAP (USES JSON CONFIG)
  --------------------------------*/
  const map = L.map("map").setView([config.location.lat, config.location.lng], 15);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
  L.marker([config.location.lat, config.location.lng]).addTo(map)
    .bindPopup(`<b>${config.companyName}</b>`);


  /* -------------------------------
     MODAL + FORM FUNCTIONS
  --------------------------------*/
  const modal = document.getElementById("modal");
  const requestForm = document.getElementById("requestForm");
  const formMsg = document.getElementById("formMsg");

  function openModal(){
    modal.setAttribute("aria-hidden","false");
  }

  function closeModal(){
    modal.setAttribute("aria-hidden","true");
    requestForm.reset();
    formMsg.textContent = "";
  }

  document.getElementById("modalClose").onclick = closeModal;
  document.getElementById("cancelBtn").onclick = closeModal;

  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });


  /* -------------------------------
     BOOK NOW BUTTONS
  --------------------------------*/
  function attachBookingButtons() {
    document.querySelectorAll(".book-btn").forEach(btn => {
      btn.addEventListener("click", e => {
        const service = e.target.dataset.service;
        const price = e.target.dataset.price;

        document.getElementById("serviceChoice").value = service;
        document.getElementById("price").value = `₱${price}`;

        openModal();
      });
    });
  }


  /* -------------------------------
     FORM SUBMISSION (SAVE AS JSON)
  --------------------------------*/
  requestForm.addEventListener("submit", e => {
    e.preventDefault();

    const booking = {
      fullname: document.getElementById("fullname").value,
      email: document.getElementById("email").value,
      service: document.getElementById("serviceChoice").value,
      price: document.getElementById("price").value,
      address: document.getElementById("address").value,
      date: document.getElementById("datePref").value,
      details: document.getElementById("details").value
    };

    localStorage.setItem("latestBooking", JSON.stringify(booking));

    formMsg.textContent = `Thanks ${booking.fullname}! Your ${booking.service} request has been saved.`;

    setTimeout(closeModal, 2000);
  });

});
