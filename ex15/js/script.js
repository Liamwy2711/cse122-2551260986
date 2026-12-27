const manHinhBieuThuc = document.querySelector("#phep-tinh");
const manHinhKetQua = document.querySelector("#ket-qua");
const luoiPhim = document.querySelector(".luoi-phim");
const cacPhepToan = new Set(["+", "−", "×", "÷", "%"]);

let bieuThuc = "";
let daTinh = false;

function capNhatManHinh() {
  manHinhBieuThuc.textContent = bieuThuc || "0";
  if (!daTinh) {
    manHinhKetQua.textContent = "0";
  }
}

function nhapKyTu(kyTu) {
  if (daTinh) {
    if (cacPhepToan.has(kyTu)) {
      bieuThuc = manHinhKetQua.textContent === "Lỗi" ? "" : manHinhKetQua.textContent;
    } else {
      bieuThuc = "";
    }
    daTinh = false;
  }

  const kyTuCuoi = bieuThuc.at(-1);

  if (/^\d$/.test(kyTu)) {
    if (kyTuCuoi === ")") {
      bieuThuc += "×";
    }
    bieuThuc += kyTu;
  } else if (kyTu === ".") {
    const soCuoi = bieuThuc.split(/[+−×÷%()]/).at(-1);
    if (!soCuoi.includes(".")) {
      bieuThuc += kyTuCuoi === ")" ? "×0." : soCuoi === "" ? "0." : ".";
    }
  } else if (cacPhepToan.has(kyTu)) {
    if (bieuThuc === "") {
      if (kyTu === "−") {
        bieuThuc = kyTu;
      }
    } else if (kyTuCuoi === "(") {
      if (kyTu === "−") {
        bieuThuc += kyTu;
      }
    } else if (cacPhepToan.has(kyTuCuoi)) {
      if (kyTu === "−" && kyTuCuoi !== "−") {
        bieuThuc += kyTu;
      } else {
        bieuThuc = bieuThuc.slice(0, -1) + kyTu;
      }
    } else {
      bieuThuc += kyTu;
    }
  }

  capNhatManHinh();
}

function nhapDauNgoac() {
  if (daTinh) {
    bieuThuc = "";
    daTinh = false;
  }

  const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
  const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
  const kyTuCuoi = bieuThuc.at(-1);

  if (!bieuThuc || cacPhepToan.has(kyTuCuoi) || kyTuCuoi === "(") {
    bieuThuc += "(";
  } else if (soNgoacMo > soNgoacDong) {
    bieuThuc += ")";
  } else if (/\d|\)/.test(kyTuCuoi)) {
    bieuThuc += "×(";
  } else {
    bieuThuc += "(";
  }

  daTinh = false;
  capNhatManHinh();
}

function xoaManHinh() {
  bieuThuc = "";
  daTinh = false;
  manHinhKetQua.textContent = "0";
  capNhatManHinh();
}

function phanTichBieuThuc(chuoi) {
  const chuanHoa = chuoi
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replaceAll("−", "-")
    .replace(/\s/g, "");
  const cacToken = chuanHoa.match(/\d+(?:\.\d*)?|\.\d+|[()+\-*/%]/g) || [];

  if (cacToken.length === 0 || cacToken.join("") !== chuanHoa) {
    throw new Error("Biểu thức không hợp lệ");
  }

  let viTri = 0;

  function docNgoacHoacSo() {
    const token = cacToken[viTri];

    if (token === "+" || token === "-") {
      viTri += 1;
      const giaTri = docNgoacHoacSo();
      return token === "-" ? -giaTri : giaTri;
    }

    if (token === "(") {
      viTri += 1;
      const giaTri = docCongTru();
      if (cacToken[viTri] !== ")") {
        throw new Error("Thiếu dấu ngoặc đóng");
      }
      viTri += 1;
      return giaTri;
    }

    if (token === undefined || token === ")" || !/^\d+(?:\.\d*)?$|^\.\d+$/.test(token)) {
      throw new Error("Thiếu số trong biểu thức");
    }

    viTri += 1;
    return Number(token);
  }

  function docNhanChia() {
    let giaTri = docNgoacHoacSo();

    while (["*", "/", "%"].includes(cacToken[viTri])) {
      const toanTu = cacToken[viTri];
      viTri += 1;
      const soHang = docNgoacHoacSo();

      if ((toanTu === "/" || toanTu === "%") && soHang === 0) {
        throw new Error("Không thể chia cho 0");
      }

      if (toanTu === "*") {
        giaTri *= soHang;
      } else if (toanTu === "/") {
        giaTri /= soHang;
      } else {
        giaTri %= soHang;
      }
    }

    return giaTri;
  }

  function docCongTru() {
    let giaTri = docNhanChia();

    while (cacToken[viTri] === "+" || cacToken[viTri] === "-") {
      const toanTu = cacToken[viTri];
      viTri += 1;
      const soHang = docNhanChia();
      giaTri = toanTu === "+" ? giaTri + soHang : giaTri - soHang;
    }

    return giaTri;
  }

  const ketQua = docCongTru();
  if (viTri !== cacToken.length || !Number.isFinite(ketQua)) {
    throw new Error("Biểu thức không hợp lệ");
  }

  return ketQua;
}

function tinhKetQua() {
  if (!bieuThuc) {
    return;
  }

  try {
    const giaTri = phanTichBieuThuc(bieuThuc);
    manHinhKetQua.textContent = String(Number(giaTri.toPrecision(12)));
  } catch {
    manHinhKetQua.textContent = "Lỗi";
  }
  daTinh = true;
}

luoiPhim.addEventListener("click", (suKien) => {
  const phim = suKien.target.closest("button");
  if (!phim) {
    return;
  }

  if (phim.dataset.action === "clear") {
    xoaManHinh();
  } else if (phim.dataset.action === "calculate") {
    tinhKetQua();
  } else if (phim.dataset.action === "parenthesis") {
    if (daTinh) {
      bieuThuc = "";
      daTinh = false;
    }
    nhapDauNgoac();
  } else if (phim.dataset.value) {
    nhapKyTu(phim.dataset.value);
  }
});

document.addEventListener("keydown", (suKien) => {
  if (suKien.altKey || suKien.ctrlKey || suKien.metaKey) {
    return;
  }

  if (suKien.key === "Escape") {
    xoaManHinh();
    return;
  }

  if (suKien.key === "Backspace") {
    bieuThuc = bieuThuc.slice(0, -1);
    daTinh = false;
    capNhatManHinh();
    return;
  }

  if (suKien.key === "Enter" || suKien.key === "=") {
    suKien.preventDefault();
    tinhKetQua();
    return;
  }

  const phimTuBanPhim = {
    "*": "×",
    "/": "÷",
    "-": "−",
  };
  const kyTu = phimTuBanPhim[suKien.key] || suKien.key;
  if (/^\d$/.test(kyTu) || [".", "+", "−", "×", "÷", "%"].includes(kyTu)) {
    nhapKyTu(kyTu);
  } else if (kyTu === "(" || kyTu === ")") {
    if (kyTu === "(") {
      nhapDauNgoac();
    } else {
      bieuThuc += kyTu;
      capNhatManHinh();
    }
  }
});
