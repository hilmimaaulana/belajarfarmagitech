let daftarObat = [
  { id: 1, nama: "Paracetamol", stok: 10 },
  { id: 2, nama: "Amoxicillin", stok: 0 },
  { id: 3, nama: "Vitamin C", stok: 25 },
  { id: 4, nama: "Bodrex", stok: 0 }
];


let obatHabis = daftarObat.filter(function(item) {
  return item.stok === 0;
});

console.log("Obat yang habis:");
console.log(obatHabis);


let obatDicari = daftarObat.find(function(item) {
  return item.nama === "Vitamin C";
});

console.log("Obat yang dicari:");
console.log(obatDicari);