const anhHoa = document.querySelector("#anh-hoa");
const thongBaoAnh = document.querySelector("#loi-anh");
const cacNutHieuUng = document.querySelectorAll(".nut-hieu-ung");

const hieuUng = {
  gray: {
    filter: "grayscale(1)",
    transform: "none"
  },
  xray: {
    filter: "invert(1) grayscale(1)",
    transform: "none"
  },
  invert: {
    filter: "invert(1)",
    transform: "none"
  },
  fliph: {
    filter: "none",
    transform: "scaleX(-1)"
  },
  flipv: {
    filter: "none",
    transform: "scaleY(-1)"
  },
  glow: {
    filter: "drop-shadow(0 0 14px #ffd700)",
    transform: "none"
  },
  shadow: {
    filter: "drop-shadow(0 8px 8px rgb(0 0 0 / 70%))",
    transform: "none"
  },
  "bold-shadow": {
    filter: "drop-shadow(2px 3px 0 #050505) drop-shadow(4px 5px 0 #000)",
    transform: "none"
  },
  "drop-shadow": {
    filter: "drop-shadow(0 12px 14px rgb(0 0 0 / 75%))",
    transform: "none"
  },
  blur: {
    filter: "blur(3px)",
    transform: "none"
  },
  wave: {
    filter: "url(#song)",
    transform: "skewX(6deg)"
  },
  mask: {
    filter: "contrast(1.8) brightness(0.85)",
    transform: "none"
  },
  alpha: {
    filter: "opacity(0.4)",
    transform: "none"
  }
};

function chonHieuUng(nutDuocChon) {
  const tenHieuUng = nutDuocChon.dataset.effect;
  const giaTriHieuUng = hieuUng[tenHieuUng];

  if (!giaTriHieuUng) {
    return;
  }

  anhHoa.style.filter = giaTriHieuUng.filter;
  anhHoa.style.transform = giaTriHieuUng.transform;

  cacNutHieuUng.forEach((nut) => {
    const dangDuocChon = nut === nutDuocChon;
    nut.classList.toggle("dang-chon", dangDuocChon);
    nut.setAttribute("aria-pressed", String(dangDuocChon));
  });
}

cacNutHieuUng.forEach((nut) => {
  nut.addEventListener("click", () => chonHieuUng(nut));
});

anhHoa.addEventListener("error", () => {
  thongBaoAnh.hidden = false;
});

chonHieuUng(document.querySelector('.nut-hieu-ung[data-effect="gray"]'));
