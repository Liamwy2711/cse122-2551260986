function capNhatLoiChao() {
  const gio = new Date().getHours();
  const elLoiChao = document.getElementById("loi-chao");

  if (gio < 12) {
    elLoiChao.textContent = "Chào buổi sáng!";
  } else if (gio <= 17) {
    elLoiChao.textContent = "Chào buổi chiều!";
  } else {
    elLoiChao.textContent = "Chào buổi tối!";
  }
}

function inToLich(ngay, thang, nam) {
  const ngayChon = new Date(nam, thang - 1, ngay);

  if (
    ngayChon.getFullYear() !== nam ||
    ngayChon.getMonth() !== thang - 1 ||
    ngayChon.getDate() !== ngay
  ) {
    alert("Ngày tháng năm không hợp lệ. Vui lòng nhập lại!");
    return;
  }

  const thuTiengViet = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
  }).format(ngayChon);

  const thuVietHoa =
    thuTiengViet.charAt(0).toUpperCase() + thuTiengViet.slice(1);

  document.getElementById("hien-nam").textContent = nam;
  document.getElementById("hien-thang").textContent = "Tháng " + thang;
  document.getElementById("hien-ngay").textContent = ngay;
  document.getElementById("hien-thu").textContent = thuVietHoa;
}

document.addEventListener("DOMContentLoaded", function () {
  capNhatLoiChao();

  const ngayMacDinh = parseInt(document.getElementById("nhap-ngay").value, 10);
  const thangMacDinh = parseInt(document.getElementById("nhap-thang").value, 10);
  const namMacDinh = parseInt(document.getElementById("nhap-nam").value, 10);
  inToLich(ngayMacDinh, thangMacDinh, namMacDinh);

  const formLich = document.getElementById("form-lich");
  formLich.addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = parseInt(document.getElementById("nhap-ngay").value, 10);
    const thang = parseInt(document.getElementById("nhap-thang").value, 10);
    const nam = parseInt(document.getElementById("nhap-nam").value, 10);

    inToLich(ngay, thang, nam);
  });
});
