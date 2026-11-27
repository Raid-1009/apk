let count = 0;
const tambah = document.querySelector("#tambah");
const reset = document.querySelector("#reset");
const kurang = document.querySelector("#kurang");
let pesan = document.getElementById("pesan");

tambah.addEventListener("click", function () {
  count++;
  document.getElementById("count").textContent = count;
    if (count >= 10) {
      pesan.textContent = "angka maksimal tercapai";
      tambah.classList.add('disabled')
      tambah.disabled = true;
    }

});

reset.addEventListener("click", function () {
  count = 0;
  document.getElementById("count").textContent = count;
  tambah.disabled = false;
  pesan.textContent = '';
});

kurang.addEventListener("click", function () {
  count--;
  document.getElementById("count").textContent = count;
});
