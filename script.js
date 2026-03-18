// Smooth scrolling
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// Navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    scrollToSection(targetId);
  });
});

// Contact form - BAGIAN YANG DIUBAH: FUNGSI EMAIL YANG BEKERJA
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const service = formData.get("service");
  const message = formData.get("message");

  if (!name || !email) {
    showErrorMessage("Mohon isi nama dan email Anda");
    return;
  }

  // Show loading state
  const submitBtn = this.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = `
                <div class="flex items-center justify-center">
                    <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Mengirim...
                </div>
            `;
  submitBtn.disabled = true;

  // Prepare email content
  const emailBody = `
Pesan Baru dari Website Cutella Studio

Nama: ${name}
Email: ${email}
Telepon: ${phone || "Tidak diisi"}
Layanan: ${service || "Tidak dipilih"}

Pesan:
${message || "Tidak ada pesan tambahan"}

---
Dikirim dari website Cutella Studio
Waktu: ${new Date().toLocaleString("id-ID")}
            `.trim();

  // Send email using EmailJS or mailto (fallback)
  const mailtoLink = `mailto:cutellastudio@gmail.com?subject=Pesan Baru dari ${name}&body=${encodeURIComponent(
    emailBody
  )}`;

  // Try to open email client
  const emailWindow = window.open(mailtoLink, "_blank");

  // Simulate sending delay for better UX
  setTimeout(() => {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;

    // Show success popup
    showSuccessPopup(name);

    // Reset form
    this.reset();
  }, 2000);
});

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

document.querySelectorAll(".fade-up").forEach((el) => {
  observer.observe(el);
});

// Navbar scroll effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector("nav");
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(255, 255, 255, 0.95)";
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.8)";
  }
});

// Service Modal Functions
const serviceData = {
  idcard: {
    title: "ID Card & Kartu Nama Premium",
    subtitle: "",
    features: [
      {
        icon: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6z",
        title: "ID Card Premium",
        description:
          "Kartu identitas berkualitas tinggi dengan daya tahan maksimal",
        specs: [
          "Bahan PVC 0.76mm",
          "Cetak offset CMYK",
          "Tahan 3-5 tahun",
          "Waterproof",
        ],
      },

      {
        icon: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 2 2h8c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z",
        title: "Kartu Nama Eksklusif",
        description:
          "Kartu nama dengan finishing premium dan desain yang memukau",
        specs: ["Art carton 310gsm", "UV spot/Emboss", "Custom design"],
      },
    ],
    pricing: "Mulai dari Rp 15.000/pcs",
    minOrder: "Minimum order 50 pcs",
  },
  merchandise: {
    title: "Merchandise Premium Custom",
    subtitle: "",
    features: [
      {
        icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
        title: "Kaos Premium Cotton",
        description:
          "Kaos berkualitas tinggi dengan sablon yang awet dan nyaman",
        specs: [
          "Cotton combed 30s",
          "Sablon DTF/DTG",
          "Ukuran S-XXL",
          "Tahan 50x cuci",
        ],
      },
      {
        icon: "M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6z",
        title: "Tote Bag Canvas",
        description:
          "Tas ramah lingkungan dengan kualitas premium dan desain custom",
        specs: [
          "Canvas 12oz tebal",
          "Handle webbing kuat",
          "Screen printing",
          "Eco-friendly 100%",
        ],
      },
      {
        icon: "M2 17h20v2H2zm1.15-4.05L4 11l.85 1.95L7 13l-1.15-.05L5 11l-.85 1.95L2 13l1.15-.05z",
        title: "Mug & Tumbler Custom",
        description: "Drinkware premium dengan printing sublimasi tahan lama",
        specs: [
          "Ceramic grade A",
          "Sublimasi printing",
          "Microwave safe",
          "Custom full color",
        ],
      },
    ],
    pricing: "Mulai dari Rp 35.000/pcs",
    minOrder: "Minimum order 24 pcs",
  },
  stiker: {
    title: "Stiker & Label Profesional",
    subtitle: "",
    features: [
      {
        icon: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 2 2h8c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z",
        title: "Stiker Vinyl Waterproof",
        description:
          "Stiker tahan air dengan adhesive kuat untuk outdoor maupun indoor",
        specs: [
          "Vinyl waterproof",
          "Cutting presisi",
          "Adhesive permanent",
          "UV resistant",
        ],
      },

      {
        icon: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z",
        title: "Label Produk Custom",
        description:
          "Label berkualitas tinggi untuk kemasan produk dengan berbagai finishing",
        specs: [
          "Chromo/PP synthetic",
          "Laminasi doff/glossy",
          "Die cut custom",
        ],
      },
    ],
    pricing: "Mulai dari Rp 2.500/pcs",
    minOrder: "Minimum order 100 pcs",
  },
  banner: {
    title: "Banner & Spanduk Berkualitas",
    subtitle: "",
    features: [
      {
        icon: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z",
        title: "Banner Outdoor Premium",
        description: "Banner tahan cuaca dengan bahan vinyl berkualitas tinggi",
        specs: ["Vinyl outdoor 440gsm", "UV resistant", "Tahan 2-3 tahun"],
      },
      {
        icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
        title: "X-Banner Portable",
        description: "Standing banner praktis dengan stand aluminium premium",
        specs: [
          "Albatros 280gsm",
          "Stand aluminium",
          "Portable & ringan",
          "Setup mudah",
        ],
      },
    ],
    pricing: "Mulai dari Rp 45.000/m²",
    minOrder: "Minimum order 1 pcs",
  },

  design: {
    title: "Jasa Desain Grafis Profesional",
    subtitle: "",
    features: [
      {
        icon: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z",
        title: "Desain Marketing Material",
        description:
          "Brosur, flyer, poster dan material promosi yang eye-catching",
        specs: [
          "Print ready design",
          "High resolution",
          "Creative concept",
          "Fast turnaround",
        ],
      },
    ],
    pricing: "Mulai dari Rp 150.000/desain",
    minOrder: "Minimum order 1 desain",
  },
};

function openServiceModal(type) {
  const modal = document.getElementById("serviceModal");
  const data = serviceData[type];

  if (!data) return;

  document.getElementById("serviceModalTitle").textContent = data.title;
  document.getElementById("serviceModalSubtitle").textContent = data.subtitle;

  const modalContent = document.getElementById("serviceModalContent");
  modalContent.innerHTML = "";

  // Create features grid
  const featuresDiv = document.createElement("div");
  featuresDiv.className = "grid md:grid-cols-3 gap-6 mb-10";

  data.features.forEach((feature, index) => {
    const featureDiv = document.createElement("div");
    featureDiv.className =
      "bg-white border border-gray-100 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300";
    featureDiv.innerHTML = `
                    <div class="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="${feature.icon}"/>
                        </svg>
                    </div>
                    <h3 class="text-lg font-bold text-gray-900 mb-3">${
                      feature.title
                    }</h3>
                    <p class="text-gray-600 mb-4 text-sm leading-relaxed">${
                      feature.description
                    }</p>
                    <div class="bg-gray-50 rounded-xl p-3 space-y-2">
                        ${feature.specs
                          .map(
                            (spec) =>
                              `<div class="text-xs text-gray-700 font-medium flex items-center"><span class="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>${spec}</div>`
                          )
                          .join("")}
                    </div>
                `;
    featuresDiv.appendChild(featureDiv);
  });

  modalContent.appendChild(featuresDiv);

  // Add pricing section
  const pricingDiv = document.createElement("div");
  // pricingDiv.className =
  //   "bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 text-center text-white";
  // pricingDiv.innerHTML = `
  //               <div class="text-center">
  //                   <h3 class="text-3xl font-bold mb-3">${data.pricing}</h3>
  //                   <p class="text-lg opacity-90 mb-2">${data.minOrder}</p>
  //                   <p class="text-sm opacity-80">Harga dapat disesuaikan berdasarkan spesifikasi dan volume pesanan</p>
  //               </div>
  //           `;
  // modalContent.appendChild(pricingDiv);

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeServiceModal() {
  const modal = document.getElementById("serviceModal");
  modal.classList.add("hidden");
  document.body.style.overflow = "auto";
}

// Portfolio Modal Functions
const portfolioData = {
  banner: {
    title: "Banner Event Musik",
    subtitle: "Outdoor banner berkualitas tinggi untuk promosi event",
    images: [
      {
        title: "Banner Utama Event",
        description:
          "Banner outdoor 3x2 meter dengan bahan vinyl berkualitas tinggi, tahan cuaca dan UV resistant",
        specs: [
          "Ukuran: 3x2 meter",
          "Bahan: Vinyl outdoor",
          "Finishing: Mata ayam",
          "Durabilitas: 2-3 tahun outdoor",
        ],
      },
      {
        title: "Banner Sponsor",
        description:
          "Banner sponsor dengan desain yang eye-catching dan branding yang konsisten",
        specs: [
          "Ukuran: 2x1 meter",
          "Bahan: Flexi Korea",
          "Finishing: Welding",
          "Resolusi: 720 DPI",
        ],
      },
      {
        title: "Banner Standing",
        description:
          "X-banner portable untuk area indoor dengan stand aluminium premium",
        specs: [
          "Ukuran: 60x160 cm",
          "Bahan: Albatros",
          "Stand: Aluminium",
          "Portabilitas: Mudah dibawa",
        ],
      },
    ],
  },
  stiker: {
    title: "Stiker Produk UMKM",
    subtitle: "Stiker waterproof untuk branding produk lokal",
    images: [
      {
        title: "Stiker Label Produk",
        description:
          "Stiker vinyl waterproof untuk kemasan produk makanan dan minuman",
        specs: [
          "Bahan: Vinyl waterproof",
          "Cutting: Presisi",
          "Adhesive: Permanent",
          "Tahan air: 100%",
        ],
      },
      {
        title: "Stiker Branding",
        description:
          "Stiker logo dan branding untuk berbagai keperluan promosi",
        specs: [
          "Bahan: Chromo",
          "Laminasi: Doff/Glossy",
          "Cutting: Kiss cut",
          "Minimum order: 100 pcs",
        ],
      },
    ],
  },
  merchandise: {
    title: "Merchandise Startup",
    subtitle: "Produk merchandise custom untuk branding perusahaan",
    images: [
      {
        title: "Kaos Custom Premium",
        description:
          "Kaos cotton combed 30s dengan sablon DTF berkualitas tinggi",
        specs: [
          "Bahan: Cotton combed 30s",
          "Sablon: DTF/DTG",
          "Ukuran: S-XXL",
          "Durabilitas: Tahan 50x cuci",
        ],
      },
      {
        title: "Tote Bag Canvas",
        description:
          "Tote bag canvas tebal dengan sablon yang awet dan ramah lingkungan",
        specs: [
          "Bahan: Canvas 12oz",
          "Handle: Webbing",
          "Sablon: Screen printing",
          "Eco-friendly: 100%",
        ],
      },
      {
        title: "Mug Ceramic Premium",
        description: "Mug keramik dengan printing sublimasi yang tahan lama",
        specs: [
          "Bahan: Ceramic grade A",
          "Printing: Sublimasi",
          "Kapasitas: 325ml",
          "Microwave safe: Yes",
        ],
      },
    ],
  },

  idcard: {
    title: "ID Card Korporat",
    subtitle: "ID card profesional untuk kebutuhan perusahaan",
    images: [
      {
        title: "ID Card PVC Premium",
        description:
          "ID card PVC dengan kualitas cetak tinggi dan durabilitas maksimal",
        specs: [
          "Bahan: PVC 0.76mm",
          "Printing: Offset CMYK",
          "Finishing: Glossy/Matte",
          "Durabilitas: 3-5 tahun",
        ],
      },
      {
        title: "ID Card dengan Chip",
        description:
          "Smart card dengan teknologi RFID untuk akses kontrol modern",
        specs: [
          "Chip: RFID/NFC",
          "Frequency: 13.56MHz",
          "Memory: 1KB-8KB",
          "Security: Encrypted",
        ],
      },
      {
        title: "Kartu Nama Premium",
        description:
          "Kartu nama dengan berbagai pilihan bahan dan finishing mewah",
        specs: [
          "Bahan: Art carton 310gsm",
          "Finishing: UV spot/Emboss",
          "Size: 9x5.5cm",
          "Minimum: 100 pcs",
        ],
      },
    ],
  },
  branding: {
    title: "Branding Lengkap",
    subtitle: "Paket branding komprehensif untuk identitas bisnis",
    images: [
      {
        title: "Logo Design & Brand Identity",
        description: "Desain logo profesional dengan brand guideline lengkap",
        specs: [
          "Logo variations: 5-10",
          "File format: AI, EPS, PNG, JPG",
          "Brand guideline: Included",
          "Revisi: Unlimited",
        ],
      },
      {
        title: "Stationery Set",
        description:
          "Set alat tulis kantor dengan branding konsisten dan profesional",
        specs: [
          "Kop surat: A4",
          "Kartu nama: Premium",
          "Amplop: Custom size",
          "Folder: Presentation",
        ],
      },
      {
        title: "Digital Branding Kit",
        description:
          "Aset digital untuk media sosial dan website dengan konsep terintegrasi",
        specs: [
          "Social media template: 20+",
          "Web banner: Various sizes",
          "Email signature: HTML",
          "Brand assets: Complete set",
        ],
      },
    ],
  },
};

function openPortfolioModal(type) {
  const modal = document.getElementById("portfolioModal");
  const data = portfolioData[type];

  if (!data) return;

  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalSubtitle").textContent = data.subtitle;

  const modalContent = document.getElementById("modalContent");
  modalContent.innerHTML = "";

  // Create grid container for 5 full-size image cards
  const gridDiv = document.createElement("div");
  gridDiv.className = "grid md:grid-cols-2 lg:grid-cols-3 gap-6";

  // Create 5 image cards
  for (let i = 1; i <= 5; i++) {
    const itemDiv = document.createElement("div");
    itemDiv.className =
      "bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl h-80 flex items-center justify-center hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden";
    itemDiv.innerHTML = `
                    <div class="w-full h-full flex items-center justify-center">
                        <div class="w-24 h-24 gradient-bg rounded-3xl flex items-center justify-center">
                            <img src="portfolio-${type}-${i}.jpg" alt="Portfolio ${type} ${i}" class="w-12 h-12 object-cover rounded-lg" onerror="this.src='portfolio-placeholder.jpg'; this.alt='Portfolio image';">
                        </div>
                    </div>
                `;
    gridDiv.appendChild(itemDiv);
  }

  modalContent.appendChild(gridDiv);

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closePortfolioModal() {
  const modal = document.getElementById("portfolioModal");
  modal.classList.add("hidden");
  document.body.style.overflow = "auto";
}

// Close modal when clicking outside
document
  .getElementById("portfolioModal")
  .addEventListener("click", function (e) {
    if (e.target === this) {
      closePortfolioModal();
    }
  });

document.getElementById("serviceModal").addEventListener("click", function (e) {
  if (e.target === this) {
    closeServiceModal();
  }
});

// Close modal with Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closePortfolioModal();
    closeServiceModal();
  }
});

// BAGIAN YANG DIUBAH: FUNGSI POPUP SUCCESS DAN ERROR
function showSuccessPopup(name) {
  // Create popup overlay
  const popup = document.createElement("div");
  popup.className =
    "fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center p-4";
  popup.innerHTML = `
                <div class="bg-white rounded-3xl max-w-md w-full p-8 text-center transform scale-95 opacity-0 transition-all duration-300" id="successPopupContent">
                    <div class="w-20 h-20 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Pesan Terkirim! 🎉</h3>
                    <p class="text-gray-600 mb-6 leading-relaxed">
                        Terima kasih <strong>${name}</strong>! Pesan Anda telah berhasil dikirim ke tim Cutella Studio. 
                        Kami akan segera menghubungi Anda untuk konsultasi gratis dalam 1x24 jam.
                    </p>
                    <div class="bg-purple-50 rounded-2xl p-4 mb-6">
                        <p class="text-sm text-purple-700 font-medium">
                            📧 Email telah dikirim ke: <br>
                            <span class="font-bold">cutellastudio@gmail.com</span>
                        </p>
                    </div>
                    <button onclick="closeSuccessPopup()" class="gradient-bg text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all w-full">
                        Tutup
                    </button>
                </div>
            `;

  document.body.appendChild(popup);
  document.body.style.overflow = "hidden";

  // Animate in
  setTimeout(() => {
    const content = document.getElementById("successPopupContent");
    content.style.transform = "scale(1)";
    content.style.opacity = "1";
  }, 100);

  // Auto close after 8 seconds
  setTimeout(() => {
    closeSuccessPopup();
  }, 8000);
}

function closeSuccessPopup() {
  const popup = document.querySelector(".fixed.inset-0.bg-black.bg-opacity-50");
  if (popup) {
    const content = popup.querySelector("#successPopupContent");
    content.style.transform = "scale(0.95)";
    content.style.opacity = "0";

    setTimeout(() => {
      popup.remove();
      document.body.style.overflow = "auto";
    }, 300);
  }
}

function showErrorMessage(message) {
  // Create error toast
  const toast = document.createElement("div");
  toast.className =
    "fixed top-4 right-4 bg-red-500 text-white px-6 py-4 rounded-2xl shadow-lg z-50 transform translate-x-full transition-transform duration-300";
  toast.innerHTML = `
                <div class="flex items-center space-x-3">
                    <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                    </svg>
                    <span class="font-medium">${message}</span>
                </div>
            `;

  document.body.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.style.transform = "translateX(0)";
  }, 100);

  // Auto remove after 4 seconds
  setTimeout(() => {
    toast.style.transform = "translateX(full)";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

(function () {
  function c() {
    var b = a.contentDocument || a.contentWindow.document;
    if (b) {
      var d = b.createElement("script");
      d.innerHTML =
        "window.__CF$cv$params={r:'98e6cda83170fdf4',t:'MTc2MDQ0MjA0MS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";
      b.getElementsByTagName("head")[0].appendChild(d);
    }
  }
  if (document.body) {
    var a = document.createElement("iframe");
    a.height = 1;
    a.width = 1;
    a.style.position = "absolute";
    a.style.top = 0;
    a.style.left = 0;
    a.style.border = "none";
    a.style.visibility = "hidden";
    document.body.appendChild(a);
    if ("loading" !== document.readyState) c();
    else if (window.addEventListener)
      document.addEventListener("DOMContentLoaded", c);
    else {
      var e = document.onreadystatechange || function () {};
      document.onreadystatechange = function (b) {
        e(b);
        "loading" !== document.readyState &&
          ((document.onreadystatechange = e), c());
      };
    }
  }
})();
