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

// 13 Social Media Brands
const brands = [
  { name: "Maqure", slug: "images/brandImages/pexels001.jpg", color: "E4405F" },
  { name: "Pureplate", slug: "images/brandImages/pexels-ali-soheil-2154370577-38572963.jpg", color: "1877F2" },
  { name: "French Cakes", slug: "images/brandImages/pexels-avery-arwood-713708816-19489829.jpg", color: "FF0000" },
  { name: "Ishkhan Aviation", slug: "images/brandImages/pexels-caio-mantovani-97605853-40134485.jpg", color: "0A66C2" },
  { name: "Nilavara", slug: "images/brandImages/pexels-gabriel-franco-2165766252-41049092.jpg", color: "FFFFFF" },
  { name: "MAJ Hospital", slug: "images/brandImages/pexels-ken-cheatham-1149801429-40767625 (1).jpg", color: "FFFFFF" },
  { name: "Bombay Wala Kulfi", slug: "images/brandImages/pexels-ken-cheatham-1149801429-40767625.jpg", color: "BD081C" },
  { name: "Beauty Gods", slug: "images/brandImages/pexels-lexi-lauwers-1431940-39401533.jpg", color: "FFFC00" },
  { name: "Emerald Isle Resort", slug: "images/brandImages/pexels-mihaela-joe-2165256436-40949371.jpg", color: "25D366" },
  { name: "Inkomax", slug: "images/brandImages/pexels-sanynjez-gao-2161888371-40003122.jpg", color: "26A5E4" },
  { name: "Manwood", slug: "images/brandImages/pexels-stefany-guedes-2165074865-40595636 (1).jpg", color: "1DB954" },
  { name: "Brokker.in", slug: "images/brandImages/pexels-stefany-guedes-2165074865-40595636 (2).jpg", color: "1769FF" },
  { name: "Delago", slug: "images/brandImages/pexels-vikkirillova-9166151.jpg", color: "EA4C89" }
];

//  images for the 7 cards
const images = [
  "photo-1490481651871-ab68de25d43d",
  "photo-1515886657613-9f3515b0c78f",
  "photo-1529139574466-a303027c1d8b",
  "photo-1483985988355-763728e1935b",
  "photo-1517841905240-472988babdf9",
  "photo-1534528741775-53994a69daeb",
  "photo-1524504388940-b1c1722653e1"
];

const designTitles = [
  "Creative Campaign",
  "Brand Promotion",
  "Social Media Post",
  "Product Showcase",
  "Lifestyle Design",
  "Visual Story",
  "Brand Concept"
];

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
    const logoSrc = brand.slug.startsWith("images/")
      ? brand.slug
      : `https://cdn.simpleicons.org/${brand.slug}/${brand.color}`;

    card.innerHTML = `
            <img
                class="brand-logo"
                src="${logoSrc}"
                alt="${brand.name} brand artwork"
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

// Display 7 images inside selected brand
function displayImages(brand) {
  brandView.classList.add("hidden");
  imageView.classList.remove("hidden");

  brandTitle.textContent = brand.name;
  brandSubtitle.textContent = "SOCIAL MEDIA / " + brand.name.toUpperCase();

  imageGrid.innerHTML = "";

  images.forEach((image, index) => {
    const card = document.createElement("div");

    card.className = "image-card";
    card.style.animationDelay = `${index * 0.05}s`;

    card.innerHTML = `
            <img
                src="https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=85"
                alt="${brand.name} ${designTitles[index]}"
                loading="lazy"
            >

            <h3>${designTitles[index]}</h3>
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
