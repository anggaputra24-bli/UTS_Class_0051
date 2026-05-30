
// TYPING TEXT EFFECT

const typingText = document.getElementById("typingText");

const typingWords = [
  "Sewa Kamera Mudah & Cepat",
  "Peralatan Lengkap untuk Konten",
  "Rental Kamera Profesional",
  "Booking Alat Lebih Praktis"
];

let wordIndex = 0;

setInterval(function () {
  wordIndex++;

  if (wordIndex >= typingWords.length) {
    wordIndex = 0;
  }

  typingText.textContent = typingWords[wordIndex];
}, 2000);


// ============================
// COUNTER ANIMATION
// ============================
const counters = document.querySelectorAll(".counter");
let counterStarted = false;

function startCounter() {
  counters.forEach(function (counter) {
    const target = Number(counter.getAttribute("data-target"));
    let count = 0;
    const speed = Math.ceil(target / 80);

    const updateCounter = setInterval(function () {
      count += speed;

      if (count >= target) {
        counter.textContent = target;
        clearInterval(updateCounter);
      } else {
        counter.textContent = count;
      }
    }, 20);
  });
}

window.addEventListener("scroll", function () {
  const aboutSection = document.getElementById("about");

  if (!aboutSection) return;

  const sectionPosition = aboutSection.getBoundingClientRect().top;
  const screenPosition = window.innerHeight - 100;

  if (sectionPosition < screenPosition && counterStarted === false) {
    startCounter();
    counterStarted = true;
  }
});


// ============================
// FILTER KATALOG
// ============================
const filterButtons = document.querySelectorAll(".btn-filter");
const catalogItems = document.querySelectorAll(".catalog-item");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const filterValue = button.getAttribute("data-filter");

    catalogItems.forEach(function (item) {
      const itemCategory = item.getAttribute("data-category");

      if (filterValue === "all" || filterValue === itemCategory) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});


// ============================
// MODAL DETAIL PRODUK
// ============================
const detailButtons = document.querySelectorAll(".detail-btn");
const modalTitle = document.getElementById("modalTitle");
const modalDetail = document.getElementById("modalDetail");
const detailModalElement = document.getElementById("detailModal");

detailButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const productName = button.getAttribute("data-name");
    const productDetail = button.getAttribute("data-detail");

    modalTitle.textContent = productName;
    modalDetail.textContent = productDetail;

    const detailModal = new bootstrap.Modal(detailModalElement);
    detailModal.show();
  });
});


// ============================
// KALKULATOR ESTIMASI HARGA
// ============================
const packageSelect = document.getElementById("packageSelect");
const dayInput = document.getElementById("dayInput");
const calculateBtn = document.getElementById("calculateBtn");
const estimateResult = document.getElementById("estimateResult");

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(number);
}

function calculateEstimate() {
  const price = Number(packageSelect.value);
  const days = Number(dayInput.value);

  if (days < 1 || isNaN(days)) {
    estimateResult.textContent = "Jumlah hari tidak valid";
    return;
  }

  const total = price * days;
  estimateResult.textContent = formatRupiah(total);
}

calculateBtn.addEventListener("click", calculateEstimate);
packageSelect.addEventListener("change", calculateEstimate);
dayInput.addEventListener("input", calculateEstimate);


// ============================
// TESTIMONIAL SLIDER
// ============================
const testimonials = [
  {
    text: "“Kameranya lengkap, kondisi alat bagus, dan proses sewanya mudah. Cocok untuk content creator pemula.”",
    name: "Nadia Putri"
  },
  {
    text: "“Saya pakai LensRent Studio untuk dokumentasi event kampus. Pelayanannya cepat dan alatnya bersih.”",
    name: "Raka Pratama"
  },
  {
    text: "“Paket sewanya jelas, harganya masuk akal, dan adminnya membantu memilih alat sesuai kebutuhan.”",
    name: "Dimas Arya"
  }
];

let testimonialIndex = 0;

const testimonialText = document.getElementById("testimonialText");
const testimonialName = document.getElementById("testimonialName");
const prevTestimonial = document.getElementById("prevTestimonial");
const nextTestimonial = document.getElementById("nextTestimonial");

function showTestimonial(index) {
  testimonialText.textContent = testimonials[index].text;
  testimonialName.textContent = testimonials[index].name;
}

nextTestimonial.addEventListener("click", function () {
  testimonialIndex++;

  if (testimonialIndex >= testimonials.length) {
    testimonialIndex = 0;
  }

  showTestimonial(testimonialIndex);
});

prevTestimonial.addEventListener("click", function () {
  testimonialIndex--;

  if (testimonialIndex < 0) {
    testimonialIndex = testimonials.length - 1;
  }

  showTestimonial(testimonialIndex);
});


// ============================
// VALIDASI FORM KONTAK
// ============================
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const messageInput = document.getElementById("messageInput");
const formAlert = document.getElementById("formAlert");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  formAlert.classList.remove("d-none", "alert-success", "alert-danger");

  if (name === "" || email === "" || message === "") {
    formAlert.classList.add("alert-danger");
    formAlert.textContent = "Semua field wajib diisi.";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    formAlert.classList.add("alert-danger");
    formAlert.textContent = "Format email tidak valid.";
    return;
  }

  formAlert.classList.add("alert-success");
  formAlert.textContent = "Pesan berhasil dikirim. Tim LensRent Studio akan segera menghubungi Anda.";

  contactForm.reset();
});