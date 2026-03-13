// menampilkan tanggal sekarang
let tanggal = new Date();

document.getElementById("tanggal").innerHTML =
"Akses website pada: " + tanggal.toLocaleString();


// tombol info investasi
function tampil(){
alert("Tips investasi: Jangan membeli saham hanya karena ikut tren. Lakukan analisis terlebih dahulu.");
}


// tombol mulai belajar
function show(){
alert("Selamat datang di StockVision! Website ini membantu Anda belajar investasi saham.");
}


// tombol kembali ke atas
let mybutton = document.getElementById("topBtn");

window.onscroll = function() {

if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {

mybutton.style.display = "block";

} else {

mybutton.style.display = "none";

}

};


function topFunction() {

document.body.scrollTop = 0;

document.documentElement.scrollTop = 0;

}