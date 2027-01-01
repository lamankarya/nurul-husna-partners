/* SEMUA maklumat firma diubah di sini. Biarkan '' jika belum ada. */
window.FIRMA = {
  telefon: '',          // contoh format: '03-1234 5678'
  whatsapp: '',         // format antarabangsa tanpa +, contoh '60123456789'
  emel: '',
  alamat: '',
  waktu: '',            // contoh: 'Isnin hingga Jumaat, 9.00 pagi hingga 5.30 petang'
  peta: ''              // pautan Google Maps
};

/* contoh:true memaparkan label "untuk disahkan". Tukar ke false selepas disahkan firma. */
window.BIDANG = {
  contoh: true,
  senarai: [
    { id:'hartanah', nama:'Hartanah dan pinjaman', ringkas:'Jual beli, pindah milik, dokumen pinjaman',
      huraian:'Urusan membeli, menjual atau memindahkan hak milik rumah, tanah dan premis perniagaan, termasuk dokumen pinjaman bank.',
      urusan:['Perjanjian jual beli','Pindah milik, termasuk antara ahli keluarga','Dokumentasi pinjaman dan gadaian','Perjanjian sewa'],
      dokumen:['Kad pengenalan semua pihak','Salinan geran atau perjanjian jual beli lama','Surat tawaran pinjaman bank, jika ada','Resit bayaran booking atau deposit','Bil cukai tanah dan cukai taksiran terkini'] },
    { id:'pusaka', nama:'Pusaka dan wasiat', ringkas:'Probet, surat kuasa mentadbir, wasiat',
      huraian:'Menguruskan harta peninggalan si mati, sama ada dengan wasiat atau tanpa wasiat, dan menyediakan wasiat bagi orang bukan Islam.',
      urusan:['Permohonan geran probet','Permohonan surat kuasa mentadbir','Penyediaan wasiat','Pindah milik harta kepada waris'],
      dokumen:['Sijil kematian','Kad pengenalan si mati dan semua waris','Sijil nikah dan sijil lahir waris','Wasiat asal, jika ada','Senarai harta dan hutang: geran, penyata bank, kenderaan'] },
    { id:'keluarga', nama:'Keluarga', ringkas:'Perceraian sivil, hak jagaan, nafkah',
      huraian:'Urusan keluarga di mahkamah sivil bagi pasangan bukan Islam. Kes keluarga orang Islam didengar di Mahkamah Syariah dan memerlukan Peguam Syarie bertauliah.',
      urusan:['Perceraian secara persetujuan bersama','Petisyen perceraian yang dipertikaikan','Hak jagaan dan lawatan anak','Nafkah dan pembahagian harta'],
      dokumen:['Sijil perkahwinan','Kad pengenalan suami dan isteri','Sijil lahir anak','Penyata pendapatan dan perbelanjaan bulanan','Senarai harta bersama'] },
    { id:'sivil', nama:'Tuntutan sivil', ringkas:'Hutang, pelanggaran kontrak, saman',
      huraian:'Membuat tuntutan atau membela diri dalam pertikaian wang, kontrak dan ganti rugi di mahkamah.',
      urusan:['Surat tuntutan','Memfailkan atau membela saman','Tuntutan hutang','Rundingan dan penyelesaian luar mahkamah'],
      dokumen:['Saman, writ atau surat tuntutan yang diterima','Perjanjian atau sebut harga','Resit, invois dan bukti pembayaran','Mesej dan emel berkaitan','Catatan tarikh mengikut urutan kejadian'] },
    { id:'jenayah', nama:'Jenayah', ringkas:'Jaminan, pembelaan, rayuan',
      huraian:'Mewakili orang yang ditahan, disiasat atau dituduh, dari peringkat siasatan hingga perbicaraan.',
      urusan:['Permohonan jaminan','Pembelaan di mahkamah','Rayuan hukuman','Representasi kepada Timbalan Pendakwa Raya'],
      dokumen:['Kertas pertuduhan','Salinan laporan polis','Dokumen jaminan','Kad pengenalan orang yang dituduh dan penjamin','Nama balai dan pegawai penyiasat'] },
    { id:'perniagaan', nama:'Syarikat dan perniagaan', ringkas:'Kontrak, pemegang saham, sewaan',
      huraian:'Dokumen dan nasihat undang-undang untuk perniagaan, dari perjanjian pertama hingga pertikaian antara rakan kongsi.',
      urusan:['Menyemak dan menyediakan kontrak','Perjanjian pemegang saham','Perjanjian perkhidmatan dan pembekalan','Sewaan premis perniagaan'],
      dokumen:['Maklumat pendaftaran SSM','Draf atau perjanjian sedia ada','Kad pengenalan pengarah atau pemilik','Ringkasan perkara yang telah dipersetujui','Surat-menyurat dengan pihak lain'] }
  ]
};

/* Tambah foto: letak fail dalam img/ dan isi medan foto */
window.PEGUAM = {
  contoh: true,
  senarai: [
    { nama:'Nama peguam', jawatan:'Rakan kongsi', bidang:'Bidang amalan', kelayakan:'Kelayakan dan tahun diterima sebagai peguam', foto:'' },
    { nama:'Nama peguam', jawatan:'Rakan kongsi', bidang:'Bidang amalan', kelayakan:'Kelayakan dan tahun diterima sebagai peguam', foto:'' },
    { nama:'Nama peguam', jawatan:'Peguam bersekutu', bidang:'Bidang amalan', kelayakan:'Kelayakan dan tahun diterima sebagai peguam', foto:'' }
  ]
};
