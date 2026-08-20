function cekStatusObat(nama, stok) {
  if (stok === 0) {
    return `${nama} habis`;
  } else {
    return `${nama} tersedia`; 
  }
}

console.log(cekStatusObat("Paracetamol", 10));
console.log(cekStatusObat("Amoxicillin", 0));