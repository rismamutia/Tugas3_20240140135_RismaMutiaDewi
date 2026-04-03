function kirimData(event) {
  event.preventDefault();

  var nama = document.getElementById("nama").value;
  var nim = document.getElementById("nim").value;
  var angkatan = document.getElementById("angkatan").value;
  var minat = document.querySelector("input[name=minat]:checked");
  var tanggal = document.getElementById("tanggal").value;
  var alamat = document.getElementById("alamat").value;

  if (!nama || !nim || !angkatan || !minat || !tanggal || !alamat) {
    alert("Mohon lengkapi semua data.");
    return;
  }

  alert(
    "Nama: " + nama +
    "\nNIM: " + nim +
    "\nAngkatan: " + angkatan +
    "\nMinat: " + minat.value +
    "\nTanggal: " + tanggal +
    "\nAlamat: " + alamat
  );

  document.querySelector("form").reset();
}