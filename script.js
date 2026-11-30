const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const siteHeader = document.querySelector('.site-header');

if (siteHeader) {
  let previousScrollY = window.scrollY;
  let scrollUpdatePending = false;

  siteHeader.addEventListener('focusin', () => {
    siteHeader.classList.remove('is-hidden');
  });

  window.addEventListener('scroll', () => {
    if (scrollUpdatePending) {
      return;
    }

    scrollUpdatePending = true;
    window.requestAnimationFrame(() => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - previousScrollY;
      const navigationIsOpen = mainNav?.classList.contains('is-open');
      const headerHasFocus = siteHeader.contains(document.activeElement);

      if (currentScrollY <= 80 || scrollDifference < -4) {
        siteHeader.classList.remove('is-hidden');
      } else if (scrollDifference > 4 && !navigationIsOpen && !headerHasFocus) {
        siteHeader.classList.add('is-hidden');
      }

      previousScrollY = currentScrollY;
      scrollUpdatePending = false;
    });
  }, { passive: true });
}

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

const backToProjectsButtons = document.querySelectorAll(".back-to-projects");
const backToBrandsButtons = document.querySelectorAll(".back-to-brands");

const brandTitle = document.getElementById("brandTitle");
const brandSubtitle = document.getElementById("brandSubtitle");
const imageDetail = document.getElementById("imageDetail");
const imageDetailImage = document.getElementById("imageDetailImage");
const imageDetailBrand = document.getElementById("imageDetailBrand");
const imageDetailTitle = document.getElementById("imageDetailTitle");
const imageDetailDescription = document.getElementById("imageDetailDescription");
const closeImageDetail = document.getElementById("closeImageDetail");
const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");
let imageDetailScrollPosition = { x: 0, y: 0 };
let activeBrand = null;
let activeBrandImages = [];
let activeImageIndex = 0;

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
  },
  {
    name: "Aquadux",
    folder: "aquadux",
    cover: "aquadux ad 1 (1).png"
  },
  {
    name: "Bombay Wala Kulfi",
    folder: "bombaywalaKulfi",
    cover: "bombaywala kulfi.png"
  },
  {
    name: "Cloud 7",
    folder: "cloud_7",
    cover: "cloud7 ad.png"
  },
  {
    name: "Fleva",
    folder: "fleva",
    cover: "fleva product highlight carousel.png"
  },
  {
    name: "Manwood",
    folder: "furnitureBrands",
    cover: "manwood ad1.png"
  },
  {
    name: "GSC",
    folder: "gsc",
    cover: "gsc fridge ad.png"
  },
  {
    name: "IICM",
    folder: "iicm",
    cover: "IICM How to Become a Chef.png"
  },
  {
    name: "Kanachur",
    folder: "kanachur",
    cover: "Kanachur  Carousel From student to healthcare professional.png"
  },
  {
    name: "Metafora Learning",
    folder: "metaforaLearning",
    cover: "mern stack ad1.png"
  },
  {
    name: "Red Learning",
    folder: "redLearning",
    cover: "pmp red learning.png"
  },
  {
    name: "Saloon & Beauty",
    folder: "saloonAndBeauty",
    cover: "jasna makeover ad.png"
  },
  {
    name: "Tata",
    folder: "tata",
    cover: "tata.jpg"
  },
  {
    name: "Unity",
    folder: "unity",
    cover: "unity - gastroenterology ad.png"
  },
  {
    name: "Veeto",
    folder: "veeto",
    cover: "veeto logo.png"
  },
];

const brandFiles = {
  maqureImage: [
    "Maqure Angele Divino  perfume Carousel.png",
    "Maqure senor superio perfume Carousel.png",
    "maqure red perfume carousel1.png",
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
  ],
  aquadux: [
    "aquadux ad 1 (1).png",
    "quadux ad2.png"
  ],
  bombaywalaKulfi: [
    "bombaywala kulfi poster.png",
    "bombaywala kulfi.png"
  ],
  cloud_7: [
    "cloud7 DM ad.png",
    "cloud7 ad.png"
  ],
  fleva: [
    "flava instagram pin poster.png",
    "fleva 29-4..png",
    "fleva independance day post.png",
    "fleva product highlight carousel.png",
    "fleva yes or no poster.png",
    "mood sheryavan fleva poster.png"
  ],
  furnitureBrands: [
    "manwood ad 2.png",
    "manwood ad 3.png",
    "manwood ad 4.png",
    "manwood ad1.png",
    "manwood diary page.png",
    "manwood post.png",
    "manwood promotion ad 2.png",
    "manwood promotion ad 3.png",
    "manwood promotion ad.png"
  ],
  gsc: [
    "gsc fridge ad.png",
    "gsc oven ad.png",
    "gsc washing machine.png"
  ],
  iicm: [
    "+2 IICM 2.png",
    "CAROUSEL  STUDENT LIFE AT IICM2.png",
    "Carousel- skills you learn in IICM.jpg",
    "IICM How to Become a Chef.png",
    "IICM limited seat alert.png",
    "behind every chef Carousel IICM.png",
    "kodai post IICM.png"
  ],
  kanachur: [
    "2kanachur photo frame  6x5 ft.png",
    "3 kanachur photo frame 6x5.png",
    "5 real medical skill you learn at Kanachur (Carousel).png",
    "Kanachur  Carousel From student to healthcare professional.png",
    "May carousel kanachur   222.png",
    "What happens during your first hospital training.png",
    "doctor day post kanachur.png",
    "kanachur Eid poster.png",
    "kanachur national pharmacist day.jpg",
    "mockup photo frame2.png",
    "teacher's day poster kanachur.png",
    "world aids day kanachur.png",
    "world population day kanachur.png"
  ],
  metaforaLearning: [
    "data analytist poster.png",
    "festival of learning ad.png",
    "mern stack Endless Opportunities!.png",
    "mern stack ad1.png",
    "onam offer digital marketting.png",
    "python onam offer large.png",
    "yolo carousel campaign.png"
  ],
  redLearning: [
    "fidic poster.png",
    "pmp red learning.png"
  ],
  saloonAndBeauty: [
    "jasna makeover ad 2.png",
    "jasna makeover ad.png",
    "onam saloon ad.png",
    "saree draping ad.png",
    "thudarum aveda.png"
  ],
  tata: [
    "tata 2.jpg",
    "tata.jpg"
  ],
  unity: [
    "Unity liverday.png",
    "unity - gastroenterology ad.png",
    "unity Dentistry ad.png",
    "unity ENT ad.png",
    "unity anaesthesiology ad.png",
    "unity gastroenterology ad.png",
    "unity gynecology ad.png",
    "unity neurology ad.png",
    "unity ortho Ad 2.png",
    "unity ortho ad.png"
  ],
  veeto: [
    "IMG-20260604-WA0040.jpg.jpeg",
    "IMG-20260604-WA0043.jpg.jpeg",
    "IMG-20260604-WA0049.jpg.jpeg",
    "veeto carwash.png",
    "veeto dishwash 7apr.png",
    "veeto logo.png",
    "veeto toilet cln apr8.png"
  ]
};

function getBrandFiles(folder) {
  return brandFiles[folder] || [];
}

function getImageTitle(filename) {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b[a-z]/g, (character) => character.toUpperCase());
}

function updateImageDetail() {
  const image = activeBrandImages[activeImageIndex];
  const title = getImageTitle(image);

  imageDetailImage.src = `images/${activeBrand.folder}/${encodeURIComponent(image)}`;
  imageDetailImage.alt = `${activeBrand.name}: ${title}`;
  imageDetailBrand.textContent = activeBrand.name;
  imageDetailTitle.textContent = title;
  imageDetailDescription.textContent = `An original portfolio design created for ${activeBrand.name}.`;
}

function openImageDetail(brand, images, index) {
  imageDetailScrollPosition = { x: window.scrollX, y: window.scrollY };
  activeBrand = brand;
  activeBrandImages = images;
  activeImageIndex = index;
  updateImageDetail();
  imageDetail.showModal();
}

function navigateImageDetail(direction) {
  activeImageIndex = (activeImageIndex + direction + activeBrandImages.length) % activeBrandImages.length;
  updateImageDetail();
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

// Display all brands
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
    const title = getImageTitle(image);
    const card = document.createElement("button");

    card.type = "button";
    card.className = "image-card";
    card.style.animationDelay = `${index * 0.05}s`;
    card.setAttribute("aria-label", `View ${title} for ${brand.name}`);

    const thumbnail = document.createElement("img");
    thumbnail.src = `${brandFolder}/${encodeURIComponent(image)}`;
    thumbnail.alt = `${brand.name}: ${title}`;
    thumbnail.loading = "lazy";

    const caption = document.createElement("h3");
    caption.textContent = title;

    card.appendChild(thumbnail);
    card.appendChild(caption);
    card.addEventListener("click", () => openImageDetail(brand, brandFiles, index));
    imageGrid.appendChild(card);
  });

  const firstImageCard = imageGrid.querySelector(".image-card");
  if (firstImageCard) {
    firstImageCard.focus({ preventScroll: true });
    firstImageCard.scrollIntoView({
      behavior: prefersReducedMotion ? "instant" : "smooth",
      block: "center"
    });
  }
}

previousImage.addEventListener("click", () => navigateImageDetail(-1));
nextImage.addEventListener("click", () => navigateImageDetail(1));

closeImageDetail.addEventListener("click", () => {
  imageDetail.close();
});

imageDetail.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    navigateImageDetail(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    navigateImageDetail(1);
  }
});

imageDetail.addEventListener("click", (event) => {
  if (event.target === imageDetail) {
    imageDetail.close();
  }
});

imageDetail.addEventListener("close", () => {
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      window.scrollTo({
        left: imageDetailScrollPosition.x,
        top: imageDetailScrollPosition.y,
        behavior: "instant"
      });
    });
  });
});

// Back to main project
backToProjectsButtons.forEach((button) => {
  button.addEventListener("click", () => {
    brandView.classList.add("hidden");
    mainView.classList.remove("hidden");
  });
});

// Back to brands
backToBrandsButtons.forEach((button) => {
  button.addEventListener("click", () => {
    imageView.classList.add("hidden");
    brandView.classList.remove("hidden");
  });
});
