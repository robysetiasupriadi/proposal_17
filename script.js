// =========================================================
// script.js — HUT RI Ke-81
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

  /* ---------------------------------------------------------
     1) NAV TOGGLE (mobile)
  --------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  /* ---------------------------------------------------------
     2) REVEAL ON SCROLL
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("in-view"));
  }

  /* ---------------------------------------------------------
     3) BUNTING — pennant flags, digambar prosedural per divider
  --------------------------------------------------------- */
  const svgNS = "http://www.w3.org/2000/svg";
  const buntingColors = ["#C8102E", "#FBF5E9", "#B8862E"];

  document.querySelectorAll("svg.bunting").forEach((svg, sIdx) => {
    const width = 1200, height = 42;
    const flagW = 40, gap = 6;
    const count = Math.ceil(width / (flagW + gap)) + 1;

    // tali penghubung
    const string = document.createElementNS(svgNS, "path");
    string.setAttribute("d", buildStringPath(width, height, count, flagW, gap));
    string.setAttribute("stroke", "#B8862E");
    string.setAttribute("stroke-width", "2");
    string.setAttribute("fill", "none");
    string.setAttribute("opacity", "0.6");
    svg.appendChild(string);

    for (let i = 0; i < count; i++) {
      const x = i * (flagW + gap);
      const sway = Math.sin(i * 0.6 + sIdx) * 5; // variasi ayunan tiap divider
      const y0 = height * 0.28 + sway;
      const yTip = height * 0.92 + sway * 0.4;

      const tri = document.createElementNS(svgNS, "path");
      const d = `M ${x} ${y0} L ${x + flagW} ${y0} L ${x + flagW / 2} ${yTip} Z`;
      tri.setAttribute("d", d);
      tri.setAttribute("fill", buntingColors[i % buntingColors.length]);
      tri.setAttribute("stroke", "rgba(43,36,32,0.15)");
      tri.setAttribute("stroke-width", "0.5");
      svg.appendChild(tri);
    }
  });

  function buildStringPath(width, height, count, flagW, gap) {
    let d = `M 0 ${height * 0.28}`;
    for (let i = 0; i <= count; i++) {
      const x = i * (flagW + gap);
      const sway = Math.sin(i * 0.6) * 5;
      d += ` L ${x} ${height * 0.28 + sway}`;
    }
    return d;
  }

  /* ---------------------------------------------------------
     4) GALLERY LIGHTBOX
  --------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxFrame = document.getElementById("lightboxFrame");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".polaroid").forEach(card => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const cap = card.querySelector(".cap");
      lightboxFrame.innerHTML = "";
      if (img) {
        const cloned = document.createElement("img");
        cloned.src = img.src;
        cloned.alt = img.alt || "";
        lightboxFrame.appendChild(cloned);
      }
      lightboxCap.textContent = cap ? cap.textContent : "";
      lightbox.classList.add("open");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
  }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---------------------------------------------------------
     5) SALIN NOMOR REKENING
  --------------------------------------------------------- */
  const copyBtn = document.getElementById("copyBtn");
  const rekNomor = document.getElementById("rekNomor");
  if (copyBtn && rekNomor) {
    copyBtn.addEventListener("click", async () => {
      const nomor = rekNomor.textContent.replace(/[^0-9]/g, "");
      try {
        await navigator.clipboard.writeText(nomor);
      } catch (err) {
        // fallback untuk browser lama
        const ta = document.createElement("textarea");
        ta.value = nomor;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      const label = copyBtn.textContent;
      copyBtn.textContent = "Tersalin ✓";
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.textContent = label;
        copyBtn.classList.remove("copied");
      }, 1800);
    });
  }

});