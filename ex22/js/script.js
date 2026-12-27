const congGat = document.querySelector("#cong-gat");
const trangThai = document.querySelector("#trang-thai");
const thanTrang = document.body;

function capNhatTrangThai() {
  const dangBatCheDoToi = thanTrang.classList.contains("toi");

  congGat.setAttribute("aria-checked", String(dangBatCheDoToi));
  trangThai.textContent = dangBatCheDoToi
    ? "Đây là giao diện ở chế độ Tối (đang bật)."
    : "Đây là giao diện ở chế độ Sáng (đang bật).";
}

congGat.addEventListener("click", () => {
  thanTrang.classList.toggle("toi");
  capNhatTrangThai();
});

capNhatTrangThai();
