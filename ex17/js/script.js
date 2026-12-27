const formDangKy = document.querySelector("#form-dang-ky");
const thongBaoChung = document.querySelector("#phan-hoi-chung");

const cacTruong = {
  hoTen: document.querySelector("#ho-ten"),
  email: document.querySelector("#email"),
  matKhau: document.querySelector("#mat-khau"),
  xacNhan: document.querySelector("#xac-nhan-mat-khau"),
};

const cacThongBao = {
  hoTen: document.querySelector("#tb-ho-ten"),
  email: document.querySelector("#tb-email"),
  matKhau: document.querySelector("#tb-mat-khau"),
  xacNhan: document.querySelector("#tb-xac-nhan"),
};

function kiemTraHoTen() {
  const hoTen = cacTruong.hoTen.value.trim();
  if (hoTen.length === 0) {
    return { hopLe: false, lyDo: "Họ và tên không được để trống" };
  }
  if (Array.from(hoTen).length < 2) {
    return { hopLe: false, lyDo: "Họ và tên phải có ít nhất 2 ký tự" };
  }
  return { hopLe: true };
}

function kiemTraEmail() {
  const email = cacTruong.email.value.trim();
  if (email.length === 0) {
    return { hopLe: false, lyDo: "Email không được để trống" };
  }

  const dinhDangEmail = /^[^\s@]+@[^\s@]+(?:\.[^\s@]+)+$/;
  const mien = email.includes("@") ? email.slice(email.lastIndexOf("@") + 1) : "";
  const cacNhanMien = mien.split(".");
  const mienHopLe = cacNhanMien.every((nhan) =>
    nhan.length > 0 && !nhan.startsWith("-") && !nhan.endsWith("-")
  );
  if (!dinhDangEmail.test(email) || email.includes("..") || !mienHopLe) {
    const lyDo = email.includes("@") && !mien.includes(".")
      ? "Email không hợp lệ (thiếu tên miền)"
      : "Email không đúng định dạng";
    return { hopLe: false, lyDo };
  }

  return { hopLe: true };
}

function kiemTraMatKhau() {
  const matKhau = cacTruong.matKhau.value;
  if (matKhau.length === 0) {
    return { hopLe: false, lyDo: "Mật khẩu không được để trống" };
  }
  if (Array.from(matKhau).length < 6) {
    return { hopLe: false, lyDo: "Mật khẩu phải có ít nhất 6 ký tự" };
  }
  return { hopLe: true };
}

function kiemTraXacNhan() {
  const xacNhan = cacTruong.xacNhan.value;
  if (xacNhan.length === 0) {
    return { hopLe: false, lyDo: "Vui lòng xác nhận mật khẩu" };
  }
  if (xacNhan !== cacTruong.matKhau.value) {
    return { hopLe: false, lyDo: "Mật khẩu xác nhận không khớp" };
  }
  return { hopLe: true };
}

const hamKiemTra = {
  hoTen: kiemTraHoTen,
  email: kiemTraEmail,
  matKhau: kiemTraMatKhau,
  xacNhan: kiemTraXacNhan,
};

function hienThiKetQua(tenTruong) {
  const truong = cacTruong[tenTruong];
  const thongBao = cacThongBao[tenTruong];
  const ketQua = hamKiemTra[tenTruong]();

  truong.classList.remove("loi", "ok");
  thongBao.classList.remove("loi", "ok");
  truong.classList.add(ketQua.hopLe ? "ok" : "loi");
  thongBao.classList.add(ketQua.hopLe ? "ok" : "loi");
  truong.setAttribute("aria-invalid", String(!ketQua.hopLe));
  thongBao.textContent = ketQua.hopLe ? "✓ Hợp lệ" : `✗ ${ketQua.lyDo}`;

  return ketQua.hopLe;
}

Object.keys(cacTruong).forEach((tenTruong) => {
  cacTruong[tenTruong].addEventListener("input", () => {
    thongBaoChung.textContent = "";
    hienThiKetQua(tenTruong);

    if (tenTruong === "matKhau" && cacTruong.xacNhan.value.length > 0) {
      hienThiKetQua("xacNhan");
    }
  });
});

formDangKy.addEventListener("submit", (suKien) => {
  suKien.preventDefault();
  const tatCaHopLe = Object.keys(cacTruong).map(hienThiKetQua).every(Boolean);

  if (tatCaHopLe) {
    thongBaoChung.textContent = "✓ Tất cả thông tin hợp lệ.";
    return;
  }

  thongBaoChung.textContent = "";
  const truongLoi = Object.keys(cacTruong).find((tenTruong) =>
    cacTruong[tenTruong].getAttribute("aria-invalid") === "true"
  );
  if (truongLoi) {
    cacTruong[truongLoi].focus();
  }
});
