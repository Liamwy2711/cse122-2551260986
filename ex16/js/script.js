const formCongViec = document.querySelector("#form-cong-viec");
const oNhapViec = document.querySelector("#o-nhap-viec");
const danhSachViec = document.querySelector("#danh-sach-viec");
const demCongViec = document.querySelector("#dem-cong-viec");

let cacCongViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", daHoanThanh: true },
  { id: 2, ten: "Làm bài tập CSS Grid", daHoanThanh: false },
  { id: 3, ten: "Quay video OBS nộp bài", daHoanThanh: false },
];
let idTiepTheo = 4;

function capNhatGiaoDien() {
  danhSachViec.replaceChildren();

  cacCongViec.forEach((congViec) => {
    const mucViec = document.createElement("li");
    mucViec.className = congViec.daHoanThanh ? "muc-viec done" : "muc-viec";
    mucViec.dataset.id = String(congViec.id);

    const nhanViec = document.createElement("label");
    nhanViec.className = "noi-dung-viec";

    const oKiem = document.createElement("input");
    oKiem.className = "o-kiem";
    oKiem.type = "checkbox";
    oKiem.checked = congViec.daHoanThanh;
    oKiem.setAttribute("aria-label", `Đánh dấu hoàn thành: ${congViec.ten}`);

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = congViec.ten;

    nhanViec.append(oKiem, tenViec);

    const nutXoa = document.createElement("button");
    nutXoa.className = "nut-xoa";
    nutXoa.type = "button";
    nutXoa.dataset.action = "delete";
    nutXoa.textContent = "Xóa";
    nutXoa.setAttribute("aria-label", `Xóa công việc: ${congViec.ten}`);

    mucViec.append(nhanViec, nutXoa);
    danhSachViec.append(mucViec);
  });

  const soViecChuaXong = cacCongViec.filter((congViec) => !congViec.daHoanThanh).length;
  demCongViec.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
}

capNhatGiaoDien();
