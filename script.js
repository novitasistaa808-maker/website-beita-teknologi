$(document).ready(function() {
  const newsData = [
    {
      title: "Apple Rilis Chip M4 dengan Efisiensi Super",
      desc: "Chip terbaru Apple diklaim 40% lebih cepat dan hemat energi, mendukung perangkat masa depan.",
      full: "Apple resmi memperkenalkan chip M4 yang dibangun dengan arsitektur 3 nanometer terbaru. Chip ini memiliki efisiensi daya yang lebih baik dan performa grafis yang ditingkatkan secara signifikan dibanding generasi sebelumnya. Chip M4 dirancang untuk mendukung teknologi kecerdasan buatan di perangkat Mac dan iPad masa depan.",
      img: "img/apple.jpeg"
    },
    {
      title: "Google Luncurkan Fitur AI di Gmail",
      desc: "Kini pengguna dapat menulis email otomatis dengan gaya bahasa alami berbasis AI.",
      full: "Google menambahkan fitur 'Help Me Write' di Gmail yang menggunakan model AI canggih untuk membantu pengguna menulis email dengan cepat. Fitur ini mampu memahami konteks pesan dan menyusun kalimat yang sopan serta profesional, cocok untuk pekerjaan atau komunikasi bisnis.",
      img: "img/Google-Luncurkan.jpg"
    },
    {
      title: "Samsung Umumkan Layar Lipat Generasi Baru",
      desc: "Layar fleksibel generasi baru mampu dilipat hingga 500 ribu kali tanpa kerusakan.",
      full: "Samsung memperkenalkan layar lipat terbaru yang menggunakan bahan ultra-thin glass generasi ketiga. Teknologi ini memungkinkan layar dilipat berkali-kali tanpa retak, menjadikannya lebih tahan lama dan fleksibel untuk berbagai perangkat masa depan.",
      img: "img/samsung.jpeg"
    },
    {
      title: "Indonesia Siap Uji Jaringan 6G",
      desc: "Pemerintah mulai uji coba jaringan 6G di beberapa kota besar pada tahun 2025.",
      full: "Kementerian Kominfo bersama sejumlah operator seluler tengah mempersiapkan infrastruktur 6G di Indonesia. Teknologi ini diharapkan membawa koneksi internet super cepat, latensi rendah, dan efisiensi energi tinggi untuk mendukung era Internet of Things.",
      img: "img/indonesia.jpeg"
    },
    {
      title: "Tesla Kembangkan Mobil Tanpa Stir",
      desc: "Kendaraan ini diklaim bisa beroperasi sepenuhnya otomatis berkat sistem AI terbaru.",
      full: "Tesla sedang menguji kendaraan otonom tanpa kemudi fisik yang sepenuhnya dikendalikan oleh sistem kecerdasan buatan. Mobil ini mampu mengenali kondisi jalan, pejalan kaki, dan lalu lintas dengan tingkat akurasi yang tinggi.",
      img: "img/tesla.jpeg"
    },
    {
      title: "Startup Lokal Luncurkan Aplikasi Edukasi",
      desc: "Aplikasi ini memudahkan pelajar belajar coding dengan metode interaktif dan menyenangkan.",
      full: "Startup Indonesia bernama CodeLearn meluncurkan platform pembelajaran coding berbasis game. Pengguna bisa belajar sambil bermain, dengan level yang meningkat sesuai kemampuan pengguna, menjadikan proses belajar lebih seru dan efektif.",
      img: "img/starup.jpeg"
    },
    {
      title: "Microsoft Tambahkan Copilot ke Windows",
      desc: "AI Copilot kini hadir di Windows untuk bantu navigasi, tulis dokumen, hingga coding.",
      full: "Microsoft memperluas integrasi AI Copilot di Windows 11, memberikan pengalaman pengguna yang lebih cerdas. Copilot bisa membantu membuat jadwal, menjelaskan error di kode, hingga merangkum dokumen secara otomatis.",
      img: "img/download.jpeg"
    },
    {
      title: "Meta Uji Dunia Virtual Tanpa Headset",
      desc: "Meta menghadirkan realitas virtual cukup melalui layar biasa dengan teknologi terbaru.",
      full: "Meta mengembangkan teknologi AR/VR yang dapat diakses tanpa headset khusus. Pengguna cukup menggunakan layar biasa untuk merasakan pengalaman dunia virtual dengan kedalaman visual tinggi berkat sistem pelacakan kamera real-time.",
      img: "img/meta.jpeg"
    }
  ];

  let html = "";
  newsData.forEach((news, index) => {
    html += `
      <div class="col-md-3 col-sm-6">
        <div class="card shadow-sm h-100">
          <img src="${news.img}" class="card-img-top" alt="${news.title}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${news.title}</h5>
            <p class="card-text text-muted short-text">${news.desc}</p>
            <p class="card-text text-muted full-text" style="display:none;">${news.full}</p>
            <button class="btn btn-outline-primary mt-auto read-more" data-index="${index}">Baca Selengkapnya</button>
          </div>
        </div>
      </div>
    `;
  });

  $("#news-container").html(html);

  // Fitur tombol Baca Selengkapnya
  $(document).on("click", ".read-more", function() {
    const index = $(this).data("index");
    const card = $(this).closest(".card-body");
    const shortText = card.find(".short-text");
    const fullText = card.find(".full-text");

    if (fullText.is(":visible")) {
      fullText.slideUp();
      shortText.slideDown();
      $(this).text("Baca Selengkapnya");
    } else {
      shortText.slideUp();
      fullText.slideDown();
      $(this).text("Tutup");
    }
  });
});