const formClb = document.querySelector("#frmCLB");
const ketQua = document.querySelector("#ketQua");

formClb.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!formClb.checkValidity()) {
    formClb.reportValidity();
    return;
  }

  const hoTen = document.querySelector("#hoTen").value.trim();
  const maSv = document.querySelector("#maSv").value.trim();
  const lop = document.querySelector("#lop").value;
  const kyNang = formClb.querySelector('input[name="kn"]:checked')?.value ?? "Chưa chọn";

  ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  ketQua.classList.remove("d-none");
});

formClb.addEventListener("reset", () => {
  ketQua.textContent = "";
  ketQua.classList.add("d-none");
});
