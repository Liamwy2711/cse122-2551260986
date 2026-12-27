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
      bieuThuc = manHinhKetQua.textContent;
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
      bieuThuc += soCuoi === "" ? "0." : ".";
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

luoiPhim.addEventListener("click", (suKien) => {
  const phim = suKien.target.closest("button");
  if (!phim) {
    return;
  }

  if (phim.dataset.action === "clear") {
    xoaManHinh();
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

  const phimTuBanPhim = {
    "*": "×",
    "/": "÷",
    "-": "−",
  };
  const kyTu = phimTuBanPhim[suKien.key] || suKien.key;
  if (/^\d$/.test(kyTu) || [".", "+", "−", "×", "÷", "%"].includes(kyTu)) {
    nhapKyTu(kyTu);
  } else if (kyTu === "(" || kyTu === ")") {
    bieuThuc += kyTu;
    capNhatManHinh();
  }
});
