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
const brandingsCard = document.getElementById("brandingsCard");
const brandingAssetsCard = document.getElementById("brandingAssetsCard");

const mainView = document.getElementById("mainView");
const brandView = document.getElementById("brandView");
const imageView = document.getElementById("imageView");
const brandingView = document.getElementById("brandingView");
const brandingAssetsView = document.getElementById("brandingAssetsView");

const brandGrid = document.getElementById("brandGrid");
const imageGrid = document.getElementById("imageGrid");
const brandingGrid = document.getElementById("brandingGrid");
const brandingAssetsGrid = document.getElementById("brandingAssetsGrid");

const backToProjectsButtons = document.querySelectorAll(".back-to-projects");
const backToBrandsButtons = document.querySelectorAll(".back-to-brands");

const brandTitle = document.getElementById("brandTitle");
const brandSubtitle = document.getElementById("brandSubtitle");
const imageDetail = document.getElementById("imageDetail");
const imageDetailImage = document.getElementById("imageDetailImage");
const imageDetailPdf = document.getElementById("imageDetailPdf");
const pdfReader = document.getElementById("pdfReader");
const pdfPageContainer = document.getElementById("pdfPageContainer");
const pdfReaderStatus = document.getElementById("pdfReaderStatus");
const pdfZoomOut = document.getElementById("pdfZoomOut");
const pdfZoomIn = document.getElementById("pdfZoomIn");
const pdfZoomLevel = document.getElementById("pdfZoomLevel");
const pdfCurrentPage = document.getElementById("pdfCurrentPage");
const pdfPageCount = document.getElementById("pdfPageCount");
const imageDetailBrand = document.getElementById("imageDetailBrand");
const imageDetailTitle = document.getElementById("imageDetailTitle");
const imageDetailDescription = document.getElementById("imageDetailDescription");
const closeImageDetail = document.getElementById("closeImageDetail");
const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");
const transparentArtwork = new Set([
  "kanachur/2kanachur photo frame  6x5 ft.png",
  "kanachur/3 kanachur photo frame 6x5.png",
  "brandingThumbnail/breanz logo black (1).png",
  "brandingThumbnail/breanz secondary logo (1).png",
  "brandingThumbnail/breanz white logo (1).png",
  "brandingThumbnail/gallivant goa-03 (1).png"
]);
let imageDetailScrollPosition = { x: 0, y: 0 };
let activeBrand = null;
let activeBrandImages = [];
let activeImageIndex = 0;
let selectedBrandFolder = null;
let pdfJsPromise = null;
let activePdfDocument = null;
let pdfPageObserver = null;
let pdfPageElements = [];
let pdfRenderTasks = new Map();
let pdfZoomScale = 1;
let pdfLoadId = 0;
let pdfRenderVersion = 0;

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

const brandingWorks = [
  { name: "Emerald Isle Resort", folder: "emeraldIsleResort", image: "emerald logo.png" },
  { name: "Veeto", folder: "veeto", image: "veeto logo.png" },
  ...[
    "Does Stock Market Guarantee Profit  inkomax thumbnail.png",
    "Inkomax  Stop guessing which prop firm to choose!   thumb_.png",
    "THUMBNAIL ARE U STILL  CONFUSED.png",
    "abikka thumbnail.png",
    "anandhu november thumbnail.png",
    "anandhu nw thumbnail.png",
    "brain vs mind.png",
    "campus diaries thumb.png",
    "chef sujatha thumbnail.png",
    "choux pastry thumbnail3.png",
    "elvora thumbnail_.png",
    "ente learn  thumbnail How to Choose the Right AI Course for YOU!.png",
    "ente learn  thumbnail Struggling to learn ai.png",
    "french cake cancake thumbnail.png",
    "hayrrrr.png",
    "ibrahim kutty video thumbnail.png",
    "inkomax CPI thumbnail.png",
    "inkomax thumbnail Thinking about starting your trading journey__.png",
    "kanachur ayurvedha dept thumbnail.png",
    "metafora rocked santa shocked.png",
    "pureplate thumbnail.png",
    "pureplate thumbnail2.png",
    "risks of carelessness thumb psd.png",
    "seo vs sem 2.png",
    "seo vs sem.png",
    "smart q thumbnail.png",
    "they are coming thumbnail.png",
    "thumbnail  germany workshop.png",
    "thumbnail aim of inkomax.png",
    "thumbnail podcast 1.jpg",
    "thumbnail sumayya mernstack.png",
    "thumbnail youtube anandhu.png",
    "walk with chef campus diaries.png",
    "what is data science.png",
    "yt thumb pink3.png"
  ].map((image) => ({ name: getImageTitle(image), folder: "../brandings", image }))
];

const brandingAssets = [
  { type: "image", name: "Aster Logo", folder: "../brandingThumbnail", image: "aster logo (1).png" },
  { type: "image", name: "Breanz Logo Black", folder: "../brandingThumbnail", image: "breanz logo black (1).png" },
  { type: "image", name: "Breanz Secondary Logo", folder: "../brandingThumbnail", image: "breanz secondary logo (1).png" },
  { type: "image", name: "Breanz White Logo", folder: "../brandingThumbnail", image: "breanz white logo (1).png" },
  { type: "image", name: "Elvora Logo", folder: "../brandingThumbnail", image: "elvora logo-01 (1).png" },
  { type: "image", name: "Gallivant Goa", folder: "../brandingThumbnail", image: "gallivant goa-03 (1).png" },
  {
    type: "pdf",
    name: "Ajay Ravi Brandbook",
    folder: "../brandingThumbnail",
    file: "Ajay ravi brandbook (1).pdf",
    cover: "ajay-ravi-brandbook.png"
  },
  {
    type: "pdf",
    name: "AM Portfolio",
    folder: "../brandingThumbnail",
    file: "am portfolio (1).pdf",
    cover: "am-portfolio.png"
  },
  {
    type: "pdf",
    name: "Breanz Brand Guideline",
    folder: "../brandingThumbnail",
    file: "breanz brand guideline (1).pdf",
    cover: "breanz-brand-guideline.png"
  },
  {
    type: "pdf",
    name: "Elvora Mockup",
    folder: "../brandingThumbnail",
    file: "elvora mockup  (1).pdf",
    cover: "elvora-mockup.png"
  },
  {
    type: "pdf",
    name: "French Cake New Portfolio",
    folder: "../brandingThumbnail",
    file: "french cake new portfolio (1).pdf",
    cover: "french-cake-new-portfolio.png"
  }
];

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

function focusAndScroll(element) {
  if (!element) {
    return;
  }

  element.focus({ preventScroll: true });
  element.scrollIntoView({
    behavior: prefersReducedMotion ? "instant" : "smooth",
    block: "center"
  });
}

function markTransparentArtwork(image, folder, filename) {
  const normalizedFolder = folder.replace(/^\.\.\//, "");

  if (transparentArtwork.has(`${normalizedFolder}/${filename}`)) {
    image.classList.add("transparent-artwork");

    if (filename === "breanz white logo (1).png") {
      image.classList.add("dark-artwork-background");
    }
  }
}

function loadPdfJs() {
  if (!pdfJsPromise) {
    const pdfJsBase = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build";

    pdfJsPromise = import(`${pdfJsBase}/pdf.min.mjs`)
      .then((pdfjs) => {
        pdfjs.GlobalWorkerOptions.workerSrc = `${pdfJsBase}/pdf.worker.min.mjs`;
        return pdfjs;
      })
      .catch((error) => {
        pdfJsPromise = null;
        throw error;
      });
  }

  return pdfJsPromise;
}

function clearPdfReader() {
  pdfLoadId += 1;
  pdfRenderVersion += 1;

  if (pdfPageObserver) {
    pdfPageObserver.disconnect();
    pdfPageObserver = null;
  }

  pdfRenderTasks.forEach((task) => task.cancel());
  pdfRenderTasks.clear();
  pdfPageElements = [];
  pdfPageContainer.replaceChildren();
  pdfReaderStatus.classList.add("hidden");
  pdfReaderStatus.textContent = "";
  pdfPageCount.textContent = "0";
  pdfCurrentPage.value = "1";
  pdfCurrentPage.max = "1";
  pdfZoomScale = 1;
  pdfZoomLevel.textContent = "100%";

  if (activePdfDocument) {
    const documentToDestroy = activePdfDocument;
    activePdfDocument = null;
    documentToDestroy.destroy().catch((error) => {
      console.error("Unable to release the PDF document", error);
    });
  }
}

function resizePdfPageElement(pageElement) {
  const width = Number(pageElement.dataset.pageWidth);
  const height = Number(pageElement.dataset.pageHeight);

  pageElement.style.width = `${width * pdfZoomScale}px`;
  pageElement.style.height = `${height * pdfZoomScale}px`;
  pageElement.dataset.rendering = "";
  pageElement.replaceChildren();
}

function observePdfPages() {
  if (pdfPageObserver) {
    pdfPageObserver.disconnect();
  }

  pdfPageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const pageNumber = Number(entry.target.dataset.pageNumber);

      if (entry.isIntersecting) {
        renderPdfPage(entry.target);
        return;
      }

      const task = pdfRenderTasks.get(pageNumber);
      if (task) {
        task.cancel();
        pdfRenderTasks.delete(pageNumber);
      }

      const canvas = entry.target.querySelector("canvas");
      if (canvas) {
        canvas.remove();
      }
    });
  }, {
    root: pdfPageContainer,
    rootMargin: "150% 0px"
  });

  pdfPageElements.forEach((pageElement) => pdfPageObserver.observe(pageElement));
}

async function renderPdfPage(pageElement) {
  const pageNumber = Number(pageElement.dataset.pageNumber);

  if (
    !activePdfDocument
    || pageElement.dataset.rendering === String(pdfRenderVersion)
    || pageElement.querySelector("canvas")
  ) {
    return;
  }

  const renderVersion = pdfRenderVersion;
  pageElement.dataset.rendering = String(renderVersion);
  const documentToRender = activePdfDocument;
  let page;
  let task;

  try {
    page = await documentToRender.getPage(pageNumber);

    if (renderVersion !== pdfRenderVersion || !pageElement.isConnected) {
      return;
    }

    const viewport = page.getViewport({ scale: pdfZoomScale });
    const outputScale = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { alpha: false });

    if (!context) {
      throw new Error("Canvas rendering is unavailable.");
    }

    canvas.width = Math.floor(viewport.width * outputScale);
    canvas.height = Math.floor(viewport.height * outputScale);
    canvas.style.width = `${viewport.width}px`;
    canvas.style.height = `${viewport.height}px`;

    task = page.render({
      canvasContext: context,
      viewport,
      transform: outputScale === 1 ? null : [outputScale, 0, 0, outputScale, 0, 0]
    });
    pdfRenderTasks.set(pageNumber, task);
    await task.promise;

    if (renderVersion === pdfRenderVersion && pageElement.isConnected) {
      pageElement.appendChild(canvas);
    }
  } catch (error) {
    if (
      error.name !== "RenderingCancelledException"
      && renderVersion === pdfRenderVersion
    ) {
      pdfReaderStatus.textContent = `Unable to render PDF page ${pageNumber}.`;
      pdfReaderStatus.classList.remove("hidden");
      console.error("PDF page rendering failed", error);
    }
  } finally {
    if (pageElement.dataset.rendering === String(renderVersion)) {
      pageElement.dataset.rendering = "";
    }

    if (pdfRenderTasks.get(pageNumber) === task) {
      pdfRenderTasks.delete(pageNumber);
    }

    if (page) {
      page.cleanup();
    }
  }
}

async function preparePdfPages(pdfDocument, loadId) {
  const firstPage = await pdfDocument.getPage(1);
  const firstViewport = firstPage.getViewport({ scale: 1 });
  firstPage.cleanup();
  pdfZoomScale = Math.min(
    1,
    Math.max(0.35, (pdfPageContainer.clientWidth - 40) / firstViewport.width)
  );

  for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber += 1) {
    const page = await pdfDocument.getPage(pageNumber);

    if (loadId !== pdfLoadId) {
      return;
    }

    const viewport = page.getViewport({ scale: 1 });
    page.cleanup();

    const pageElement = document.createElement("div");
    pageElement.className = "pdf-reader-page";
    pageElement.dataset.pageNumber = String(pageNumber);
    pageElement.dataset.pageWidth = String(viewport.width);
    pageElement.dataset.pageHeight = String(viewport.height);
    pageElement.setAttribute("aria-label", `Page ${pageNumber}`);
    resizePdfPageElement(pageElement);
    pdfPageElements.push(pageElement);
    pdfPageContainer.appendChild(pageElement);
  }

  pdfZoomLevel.textContent = `${Math.round(pdfZoomScale * 100)}%`;
  observePdfPages();
}

async function openPdfReader(url) {
  clearPdfReader();
  const loadId = pdfLoadId;

  pdfReader.classList.remove("hidden");
  pdfReaderStatus.textContent = "Loading PDF…";
  pdfReaderStatus.classList.remove("hidden");

  try {
    const pdfjs = await loadPdfJs();

    if (loadId !== pdfLoadId) {
      return;
    }

    const loadingTask = pdfjs.getDocument(url);
    const pdfDocument = await loadingTask.promise;

    if (loadId !== pdfLoadId) {
      await pdfDocument.destroy();
      return;
    }

    activePdfDocument = pdfDocument;
    pdfPageCount.textContent = String(pdfDocument.numPages);
    pdfCurrentPage.max = String(pdfDocument.numPages);
    await preparePdfPages(pdfDocument, loadId);

    if (loadId === pdfLoadId) {
      pdfReaderStatus.classList.add("hidden");
    }
  } catch (error) {
    if (loadId === pdfLoadId) {
      pdfReaderStatus.textContent = "Unable to load this PDF.";
      pdfReaderStatus.classList.remove("hidden");
      console.error("PDF loading failed", error);
    }
  }
}

function changePdfZoom(amount) {
  if (!activePdfDocument) {
    return;
  }

  const currentPageNumber = Number(pdfCurrentPage.value);
  pdfZoomScale = Math.min(3, Math.max(0.35, pdfZoomScale + amount));
  pdfRenderVersion += 1;
  pdfRenderTasks.forEach((task) => task.cancel());
  pdfRenderTasks.clear();

  pdfPageElements.forEach(resizePdfPageElement);
  pdfZoomLevel.textContent = `${Math.round(pdfZoomScale * 100)}%`;
  observePdfPages();

  const currentPage = pdfPageElements[currentPageNumber - 1];
  if (currentPage) {
    const pageOffset = currentPage.getBoundingClientRect().top
      - pdfPageContainer.getBoundingClientRect().top;
    pdfPageContainer.scrollTo({
      top: pdfPageContainer.scrollTop + pageOffset,
      behavior: "instant",
    });
  }

  updatePdfPageFromScroll();
}

function jumpToPdfPage() {
  const pageNumber = Number(pdfCurrentPage.value);
  const pageElement = pdfPageElements[pageNumber - 1];

  if (!Number.isInteger(pageNumber) || !pageElement) {
    pdfCurrentPage.value = "1";
    return;
  }

  const pageOffset = pageElement.getBoundingClientRect().top
    - pdfPageContainer.getBoundingClientRect().top;
  pdfPageContainer.scrollTo({
    top: pdfPageContainer.scrollTop + pageOffset,
    behavior: prefersReducedMotion ? "instant" : "smooth",
  });
}

function updatePdfPageFromScroll() {
  if (!pdfPageElements.length || document.activeElement === pdfCurrentPage) {
    return;
  }

  const visibleLine = pdfPageContainer.getBoundingClientRect().top + 32;
  const pageElement = pdfPageElements.find(
    (element) => element.getBoundingClientRect().bottom > visibleLine
  );

  if (pageElement) {
    pdfCurrentPage.value = pageElement.dataset.pageNumber;
  }
}

function updateImageDetail() {
  const isPdf = activeBrand.type === "pdf";
  const title = isPdf ? activeBrand.name : getImageTitle(activeBrandImages[activeImageIndex]);

  imageDetail.classList.toggle("pdf-reading-view", isPdf);
  imageDetailImage.classList.remove("transparent-artwork", "dark-artwork-background");
  imageDetailImage.classList.toggle("hidden", isPdf);
  previousImage.classList.toggle("hidden", isPdf);
  nextImage.classList.toggle("hidden", isPdf);

  if (isPdf) {
    imageDetailPdf.title = `${title} PDF`;
    const pdfUrl = `images/${activeBrand.folder}/${encodeURIComponent(activeBrand.file)}`;

    if (window.location.protocol === "file:") {
      clearPdfReader();
      pdfReader.classList.add("hidden");
      imageDetailPdf.classList.remove("hidden");
      imageDetailPdf.src = `${pdfUrl}#navpanes=0&view=FitH`;
    } else {
      imageDetailPdf.src = "about:blank";
      imageDetailPdf.classList.add("hidden");
      openPdfReader(pdfUrl);
    }

    imageDetailImage.removeAttribute("src");
    imageDetailImage.alt = "";
    imageDetailBrand.textContent = "PDF";
    imageDetailDescription.textContent = `PDF document: ${title}.`;
  } else {
    const image = activeBrandImages[activeImageIndex];
    clearPdfReader();
    imageDetailPdf.src = "about:blank";
    imageDetailPdf.classList.add("hidden");
    pdfReader.classList.add("hidden");
    imageDetailImage.loading = "eager";
    imageDetailImage.fetchPriority = "high";
    imageDetailImage.decoding = "async";
    imageDetailImage.src = `images/${activeBrand.folder}/${encodeURIComponent(image)}`;
    markTransparentArtwork(imageDetailImage, activeBrand.folder, image);
    imageDetailImage.alt = `${activeBrand.name}: ${title}`;
    imageDetailBrand.textContent = activeBrand.name;
    imageDetailDescription.textContent = `An original portfolio design created for ${activeBrand.name}.`;
  }

  imageDetailTitle.textContent = title;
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
  if (activeBrand.type === "pdf") {
    return;
  }

  activeImageIndex = (activeImageIndex + direction + activeBrandImages.length) % activeBrandImages.length;
  updateImageDetail();
}

function clearPdfPreview() {
  clearPdfReader();
  imageDetailPdf.src = "about:blank";
  imageDetailPdf.classList.add("hidden");
  pdfReader.classList.add("hidden");
}

function openSocialProject() {
  mainView.classList.add("hidden");
  imageView.classList.add("hidden");
  brandingView.classList.add("hidden");
  brandingAssetsView.classList.add("hidden");
  brandView.classList.remove("hidden");
  displayBrands();
}

function openBrandingsProject() {
  mainView.classList.add("hidden");
  brandView.classList.add("hidden");
  imageView.classList.add("hidden");
  brandingAssetsView.classList.add("hidden");
  brandingView.classList.remove("hidden");
  displayBrandingWorks();
}

function openBrandingAssetsProject() {
  mainView.classList.add("hidden");
  brandView.classList.add("hidden");
  imageView.classList.add("hidden");
  brandingView.classList.add("hidden");
  brandingAssetsView.classList.remove("hidden");
  displayBrandingAssets();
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

if (brandingsCard && mainView && brandingView) {
  brandingsCard.addEventListener("click", openBrandingsProject);
  brandingsCard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openBrandingsProject();
    }
  });
}

if (brandingAssetsCard && mainView && brandingAssetsView) {
  brandingAssetsCard.addEventListener("click", openBrandingAssetsProject);
  brandingAssetsCard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openBrandingAssetsProject();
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
    card.dataset.brandFolder = brand.folder;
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
    markTransparentArtwork(card.querySelector(".brand-logo"), brand.folder, brand.cover);

    card.addEventListener("click", () => {
      displayImages(brand);
    });

    brandGrid.appendChild(card);
  });
}

function displayBrandingWorks() {
  brandingGrid.innerHTML = "";

  brandingWorks.forEach((work, index) => {
    const card = document.createElement("button");
    const title = getImageTitle(work.image);
    const thumbnail = document.createElement("img");
    const caption = document.createElement("h3");

    card.type = "button";
    card.className = "image-card branding-work-card";
    card.style.animationDelay = `${index * 0.05}s`;
    card.setAttribute("aria-label", `View ${work.name} logo`);

    thumbnail.src = `images/${work.folder}/${encodeURIComponent(work.image)}`;
    markTransparentArtwork(thumbnail, work.folder, work.image);
    thumbnail.alt = `${work.name} logo`;
    thumbnail.loading = "lazy";
    caption.textContent = work.name;

    card.appendChild(thumbnail);
    card.appendChild(caption);
    card.addEventListener("click", () => openImageDetail(work, [work.image], 0));
    brandingGrid.appendChild(card);
  });

  const firstBrandingCard = brandingGrid.querySelector(".image-card");
  if (firstBrandingCard) {
    firstBrandingCard.focus({ preventScroll: true });
    firstBrandingCard.scrollIntoView({
      behavior: prefersReducedMotion ? "instant" : "smooth",
      block: "center"
    });
  }
}

function displayBrandingAssets() {
  brandingAssetsGrid.innerHTML = "";

  brandingAssets.forEach((asset, index) => {
    const isPdf = asset.type === "pdf";
    const card = document.createElement("button");
    const caption = document.createElement("h3");

    card.type = "button";
    card.className = `image-card branding-work-card${isPdf ? " branding-pdf-card" : ""}`;
    card.style.animationDelay = `${index * 0.05}s`;
    card.setAttribute(
      "aria-label",
      isPdf ? `View ${asset.name} PDF` : `View ${asset.name}`
    );

    if (isPdf) {
      const cover = document.createElement("img");
      cover.src = `images/${asset.folder}/pdf-covers/${encodeURIComponent(asset.cover)}`;
      cover.alt = `Cover preview of ${asset.name}`;
      cover.loading = "lazy";
      card.appendChild(cover);
    } else {
      card.type = "button";

      const thumbnail = document.createElement("img");
      thumbnail.src = `images/${asset.folder}/${encodeURIComponent(asset.image)}`;
      markTransparentArtwork(thumbnail, asset.folder, asset.image);
      thumbnail.alt = `${asset.name} branding`;
      thumbnail.loading = "lazy";
      card.appendChild(thumbnail);
    }

    caption.textContent = asset.name;
    card.appendChild(caption);
    card.addEventListener("click", () => {
      openImageDetail(asset, isPdf ? [] : [asset.image], 0);
    });
    brandingAssetsGrid.appendChild(card);
  });

  const firstBrandingAsset = brandingAssetsGrid.querySelector(".image-card");
  if (firstBrandingAsset) {
    firstBrandingAsset.focus({ preventScroll: true });
    firstBrandingAsset.scrollIntoView({
      behavior: prefersReducedMotion ? "instant" : "smooth",
      block: "center"
    });
  }
}

// Display the artwork inside the selected brand
function displayImages(brand) {
  brandView.classList.add("hidden");
  imageView.classList.remove("hidden");
  selectedBrandFolder = brand.folder;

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
    markTransparentArtwork(thumbnail, brand.folder, image);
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

pdfZoomOut.addEventListener("click", () => changePdfZoom(-0.1));
pdfZoomIn.addEventListener("click", () => changePdfZoom(0.1));
pdfCurrentPage.addEventListener("change", jumpToPdfPage);
pdfCurrentPage.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    jumpToPdfPage();
    pdfCurrentPage.blur();
  }
});
pdfPageContainer.addEventListener("scroll", updatePdfPageFromScroll, { passive: true });

previousImage.addEventListener("click", () => navigateImageDetail(-1));
nextImage.addEventListener("click", () => navigateImageDetail(1));

closeImageDetail.addEventListener("click", () => {
  clearPdfPreview();
  imageDetail.close();
});

imageDetail.addEventListener("keydown", (event) => {
  if (activeBrand.type === "pdf") {
    return;
  }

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
  clearPdfPreview();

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
    const galleryView = button.closest(".gallery-view");
    const returnCard = galleryView === brandView
      ? socialCard
      : galleryView === brandingView
        ? brandingsCard
        : brandingAssetsCard;

    brandView.classList.add("hidden");
    imageView.classList.add("hidden");
    brandingView.classList.add("hidden");
    brandingAssetsView.classList.add("hidden");
    mainView.classList.remove("hidden");
    focusAndScroll(returnCard);
  });
});

// Back to brands
backToBrandsButtons.forEach((button) => {
  button.addEventListener("click", () => {
    imageView.classList.add("hidden");
    brandView.classList.remove("hidden");

    const selectedBrandCard = Array.from(brandGrid.querySelectorAll(".brand-card"))
      .find((card) => card.dataset.brandFolder === selectedBrandFolder);
    focusAndScroll(selectedBrandCard);
  });
});
