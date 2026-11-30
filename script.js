const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
    });
  });
}

const metricCounters = document.querySelectorAll(".hero-metrics [data-count]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animateMetricCounter(counter) {
  const target = Number(counter.dataset.count);
  const suffix = counter.dataset.suffix || "";

  if (prefersReducedMotion || target <= 1) {
    counter.textContent = `${target}${suffix}`;
    return;
  }

  const duration = 1400;
  let startTime;

  function updateCounter(timestamp) {
    if (startTime === undefined) {
      startTime = timestamp;
    }

    const progress = Math.min((timestamp - startTime) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.round(1 + (target - 1) * easedProgress);

    counter.textContent = `${progress === 1 ? target : currentValue}${suffix}`;

    if (progress < 1) {
      window.requestAnimationFrame(updateCounter);
    }
  }

  window.requestAnimationFrame(updateCounter);
}

if ("IntersectionObserver" in window) {
  const metricObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll("[data-count]").forEach(animateMetricCounter);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  const metrics = document.querySelector(".hero-metrics");
  if (metrics && metricCounters.length) {
    metricObserver.observe(metrics);
  }
} else {
  metricCounters.forEach(animateMetricCounter);
}

const socialCard = document.getElementById("socialCard");

const mainView = document.getElementById("mainView");
const brandView = document.getElementById("brandView");
const imageView = document.getElementById("imageView");

const brandGrid = document.getElementById("brandGrid");
const imageGrid = document.getElementById("imageGrid");

const backToProjects = document.getElementById("backToProjects");
const backToBrands = document.getElementById("backToBrands");

const brandTitle = document.getElementById("brandTitle");
const brandSubtitle = document.getElementById("brandSubtitle");

// Brand folders and their artwork
const brands = [
  {
    name: "Maqure",
    folder: "maqureImage",
    cover: "Maqure Angele Divino  perfume Carousel.png"
  },
  {
    name: "Pureplate",
    folder: "pureplate",
    cover: "product poster pure plate.png"
  },
  {
    name: "French Cakes",
    folder: "frenchCakes",
    cover: "french cakes choux pastry.png"
  },
  {
    name: "Ishkhan Aviation",
    folder: "ishkhanAviation",
    cover: "Get into the vr Experience in aviation.png"
  },
  {
    name: "Nilavara",
    folder: "nilavara",
    cover: "nilavara chicken.png"
  },
  {
    name: "MAJ Hospital",
    folder: "majHospital",
    cover: "MAJ Hospital Ad 1.png"
  },
  {
    name: "Beauty Gods",
    folder: "beautyGods",
    cover: "beauty gods 22 may poster.jpg"
  },
  {
    name: "Emerald Isle Resort",
    folder: "emeraldIsleResort",
    cover: "emerald logo.png"
  },
  {
    name: "Inkomax",
    folder: "inkoMax",
    cover: "Inkomax Poster- Turn your free time into income time.png"
  },
  {
    name: "Brokker.in",
    folder: "broker-in",
    cover: "broker.in poster.png"
  },
  {
    name: "Delago",
    folder: "delago",
    cover: "delago ad.png"
  }
];

const brandFiles = {
  maqureImage: [
    "Maqure Angele Divino  perfume Carousel.png",
    "Maqure senor superio perfume Carousel.png",
    "aquadux ad 1.png",
    "maqure divine supreno perfume Carousel.png",
    "maqure perfume carousel vanila.png",
    "maqure red perfume carousel.png",
    "midnight meridian maqure poster.png",
    "uae national day maqure.png"
  ],
  pureplate: [
    "poster 2 pure plate.png",
    "product poster pure plate.png",
    "pure plate arab poster 04.png",
    "pure plate poster 2.2.png",
    "pureplate poster  5 (3.png",
    "pureplate poster 4.png",
    "pureplate poster 5 (2).png",
    "pureplate poster 5.png"
  ],
  frenchCakes: [
    "FC halloween poster 7.png",
    "french cake halloween poster.png",
    "french cakes choux pastry.png",
    "halloween FC 2.png",
    "halloween fc2.2.png"
  ],
  ishkhanAviation: [
    "Get into the vr Experience in aviation.png",
    "air hostess ad 1.png",
    "air hostess ad 2.png",
    "air hostess ad 3.png",
    "air hostess ad 4.png",
    "air hostess ad 5.png",
    "air hostess ad 6.png",
    "air hostess ad 7.png",
    "air hostess ad 8.png",
    "air hostess ad 9.png",
    "air hostess ad 10.png",
    "air hostess ad 11.png",
    "air hostess ad 12.png",
    "airport management ad 1.png",
    "airport management ad 2.png",
    "aviation ad 1.png",
    "aviation ad 2.png",
    "aviation ad 3.png",
    "aviation ad 4.png",
    "aviation ad 5.png",
    "degree aviation poster.png",
    "scholarship poster.png",
    "vr experience workshop eng.png"
  ],
  nilavara: [
    "IMG-20260604-WA0099.jpg.jpeg",
    "nilavara chicken.png",
    "nilavara duck roast.png",
    "nilavara fish.png"
  ],
  majHospital: [
    "MAJ Hospital Ad 1.png",
    "MAJ Hospital Ad 2.png",
    "MAJ Hospital Ad 3.png",
    "MAJ Hospital Ad 4.png",
    "MAJ Hospital Ad 5.png"
  ],
  beautyGods: [
    "Cleanse Deeply, Glow Naturally beautygods2.jpg",
    "Light on Skin. Heavy on Hydration. beautygods.jpg",
    "Soft Lips, Natural Shine beauty gods2.jpg",
    "Your Night Cream Dream Team! beauty gods2.jpg",
    "beauty gods 22 may poster.jpg",
    "beauty gods combo poster.jpg",
    "sun got you down beauty gods.jpg"
  ],
  emeraldIsleResort: [
    "emerald Resort ad 2.png",
    "emerald Resort ad 3.png",
    "emerald Resort ad 4.png",
    "emerald Resort ad.png",
    "emerald logo.png"
  ],
  inkoMax: [
    "Inkomax Poster- Turn your free time into income time.png",
    "Qualities of a good trader  Inkomax.png",
    "college mudangathe post size inkomax.png",
    "colleginoppam part time inkomax.png",
    "dropshipping poster.1.png",
    "dussehra inkomax.png",
    "forex ad poster inkomax.png",
    "inkomax 04-05 posterC.png",
    "inkomax dropshipping poster.png",
    "inkomax freedom webinar3.png",
    "inkomax onam carousel.png",
    "inkomax onam post.png",
    "ningal Trading Ad.png",
    "nithin kamath story inkomax.png"
  ],
  "broker-in": [
    "broker.in poster.png",
    "brokker.in poster 2.png"
  ],
  delago: [
    "delago ad 2.png",
    "delago ad.png"
  ]
};

function getBrandFiles(folder) {
  return brandFiles[folder] || [];
}

function openSocialProject() {
  mainView.classList.add("hidden");
  brandView.classList.remove("hidden");
  displayBrands();
}

if (socialCard && mainView && brandView) {
  socialCard.addEventListener("click", openSocialProject);
  socialCard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openSocialProject();
    }
  });
}

// Display 13 brands
function displayBrands() {
  brandGrid.innerHTML = "";

  brands.forEach((brand, index) => {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "brand-card";
    card.style.animationDelay = `${index * 0.05}s`;
    card.innerHTML = `
            <img
                class="brand-logo"
                src="images/${brand.folder}/${encodeURIComponent(brand.cover)}"
                alt="${brand.name} brand artwork"
                loading="lazy"
            >

            <span class="brand-name">
                ${brand.name}
                <span class="brand-arrow"><i class="fa-solid fa-circle-arrow-right"></i></span>
            </span>
        `;

    card.addEventListener("click", () => {
      displayImages(brand);
    });

    brandGrid.appendChild(card);
  });
}

// Display the artwork inside the selected brand
function displayImages(brand) {
  brandView.classList.add("hidden");
  imageView.classList.remove("hidden");

  brandTitle.textContent = brand.name;
  brandSubtitle.textContent = "SOCIAL MEDIA / " + brand.name.toUpperCase();

  imageGrid.innerHTML = "";

  const brandFolder = `images/${brand.folder}`;
  const brandFiles = getBrandFiles(brand.folder);

  brandFiles.forEach((image, index) => {
    const card = document.createElement("div");

    card.className = "image-card";
    card.style.animationDelay = `${index * 0.05}s`;

    card.innerHTML = `
            <img
                src="${brandFolder}/${encodeURIComponent(image)}"
                alt="${brand.name} design ${index + 1}"
                loading="lazy"
            >
        `;

    imageGrid.appendChild(card);
  });
}

// Back to main project
backToProjects.addEventListener("click", () => {
  brandView.classList.add("hidden");
  mainView.classList.remove("hidden");
});

// Back to brands
backToBrands.addEventListener("click", () => {
  imageView.classList.add("hidden");
  brandView.classList.remove("hidden");
});
