export interface HaltePoint {
  no: number;
  name: string;
  road: string;
  direction: 'berangkat' | 'pulang';
  lng: number;
  lat: number;
  isMajor?: boolean;
  landmark?: string;
}

export const KORIDOR_2_STOPS: HaltePoint[] = [
  // ARAH BERANGKAT (1 - 28)
  { no: 1, name: 'Terminal Depok', road: 'Jl. Margonda', direction: 'berangkat', lat: -6.391324, lng: 106.822720, isMajor: true, landmark: 'Titik awal keberangkatan / dekat Stasiun Depok Baru' },
  { no: 2, name: 'Kembang Lio', road: 'Jl. Arif Rahman Hakim', direction: 'berangkat', lat: -6.388917, lng: 106.817109, landmark: 'Seberang area ruko Jl. Arif Rahman Hakim' },
  { no: 3, name: 'SD Anyelir', road: 'Jl. Nusantara Raya', direction: 'berangkat', lat: -6.393483, lng: 106.814745, landmark: 'Dekat sekolah SD Anyelir Depok Jaya' },
  { no: 4, name: 'Komplek SDN Depok Jaya', road: 'Jl. Nusantara Raya', direction: 'berangkat', lat: -6.394575, lng: 106.814472, landmark: 'Depan komplek SDN Depok Jaya' },
  { no: 5, name: 'Jalan Dukuh', road: 'Jl. Nusantara Raya', direction: 'berangkat', lat: -6.398147, lng: 106.813717, landmark: 'Simpang masuk Jl. Dukuh' },
  { no: 6, name: 'Taman Secawan 1', road: 'Jl. Raya Sawangan', direction: 'berangkat', lat: -6.398965, lng: 106.812262, landmark: 'Area Taman Secawan' },
  { no: 7, name: 'Sekolah Setia Negara', road: 'Jl. Raya Sawangan', direction: 'berangkat', lat: -6.398205, lng: 106.809705, landmark: 'Depan Sekolah Setia Negara' },
  { no: 8, name: 'Rs Bakti Yudha', road: 'Jl. Raya Sawangan', direction: 'berangkat', lat: -6.397397, lng: 106.806803, isMajor: true, landmark: 'Depan RS Bakti Yudha' },
  { no: 9, name: 'Cakrabuana 1', road: 'Jl. Raya Sawangan', direction: 'berangkat', lat: -6.394705, lng: 106.802162, landmark: 'Dekat Sekolah Cakrabuana' },
  { no: 10, name: 'Simpang Kodim 1', road: 'Jl. Raya Sawangan', direction: 'berangkat', lat: -6.394743, lng: 106.795365, landmark: 'Persimpangan Makodim 0508 Depok' },
  { no: 11, name: 'Halte DTC', road: 'Jl. Sawangan Raya', direction: 'berangkat', lat: -6.394585, lng: 106.793613, isMajor: true, landmark: 'Depan Depok Town Center (DTC)' },
  { no: 12, name: 'Samudera Jaya', road: 'Jl. Sawangan Raya', direction: 'berangkat', lat: -6.394775, lng: 106.785747 },
  { no: 13, name: 'Tol Sawangan 1', road: 'Jl. Sawangan Raya', direction: 'berangkat', lat: -6.395610, lng: 106.782817, landmark: 'Dekat akses Gerbang Tol Desari / Sawangan' },
  { no: 14, name: 'Simpang Parung Bingung 1', road: 'Jl. Sawangan Raya', direction: 'berangkat', lat: -6.394928, lng: 106.773242, isMajor: true, landmark: 'Simpang lampu merah Parung Bingung' },
  { no: 15, name: 'Pemuda 1 (Villa Casablanca)', road: 'Jl. Muchtar Raya', direction: 'berangkat', lat: -6.397449, lng: 106.771989, landmark: 'Depan perumahan Villa Casablanca' },
  { no: 16, name: 'Terminal Sawangan', road: 'Jl. Muchtar Raya', direction: 'berangkat', lat: -6.402862, lng: 106.771672, isMajor: true, landmark: 'Area Terminal Sawangan' },
  { no: 17, name: 'Yapan', road: 'Jl. Muchtar Raya', direction: 'berangkat', lat: -6.403413, lng: 106.768712 },
  { no: 18, name: 'Rivaria Puskesmas Sawangan 1', road: 'Jl. Muchtar Raya', direction: 'berangkat', lat: -6.405252, lng: 106.763507, landmark: 'Dekat Puskesmas Sawangan / Rivaria' },
  { no: 19, name: 'SDN Sawangan 1', road: 'Jl. Muchtar Raya', direction: 'berangkat', lat: -6.406003, lng: 106.760608 },
  { no: 20, name: 'RSUD KISA Sawangan', road: 'Jl. Muchtar Raya', direction: 'berangkat', lat: -6.405535, lng: 106.758573, isMajor: true, landmark: 'Depan RSUD Khidmat Sehat Afiat (KISA)' },
  { no: 21, name: 'Simpang Pengasinan 1', road: 'Jl. Muchtar Raya', direction: 'berangkat', lat: -6.407698, lng: 106.755255, landmark: 'Pertigaan arah Pengasinan' },
  { no: 22, name: 'Alun Alun 1', road: 'Jl. Muchtar Raya', direction: 'berangkat', lat: -6.405838, lng: 106.747917, isMajor: true, landmark: 'Alun-Alun Kota Depok Wilayah Barat' },
  { no: 23, name: 'BSSN 1', road: 'Jl. Muchtar Raya', direction: 'berangkat', lat: -6.405430, lng: 106.744858, landmark: 'Depan kantor BSSN Sawangan' },
  { no: 24, name: 'Simpang MCD Bojongsari 1', road: 'Jl. Muchtar Raya', direction: 'berangkat', lat: -6.404840, lng: 106.742312, landmark: 'Simpang McDonald’s Bojongsari' },
  { no: 25, name: 'Hypermart', road: 'Jl. Parung - Ciputat', direction: 'berangkat', lat: -6.401372, lng: 106.742230, landmark: 'Area Hypermart / The Park Sawangan' },
  { no: 26, name: 'Kecamatan Bojongsari 1', road: 'Jl. Parung - Ciputat', direction: 'berangkat', lat: -6.393688, lng: 106.743465, landmark: 'Dekat kantor Kecamatan Bojongsari' },
  { no: 27, name: 'Kampus UIN Bojongsari 1', road: 'Jl. Parung - Ciputat', direction: 'berangkat', lat: -6.387970, lng: 106.745683, isMajor: true, landmark: 'Akses Kampus UIN Bojongsari' },
  { no: 28, name: 'Halte Gardens', road: 'Jl. Gardens', direction: 'berangkat', lat: -6.378965, lng: 106.745465, isMajor: true, landmark: 'Titik putar balik / Kawasan Gardens at Candi Sawangan' },

  // ARAH PULANG (29 - 55)
  { no: 29, name: 'Kampus UIN Bojongsari 2', road: 'Jl. Parung - Ciputat', direction: 'pulang', lat: -6.387227, lng: 106.746088, landmark: 'Seberang Kampus UIN Bojongsari' },
  { no: 30, name: 'Kecamatan Bojongsari 2', road: 'Jl. Parung - Ciputat', direction: 'pulang', lat: -6.393900, lng: 106.743540, landmark: 'Seberang Kecamatan Bojongsari' },
  { no: 31, name: 'Halte SDN Bojongsari', road: 'Jl. Parung - Ciputat', direction: 'pulang', lat: -6.397400, lng: 106.743047 },
  { no: 32, name: 'Shila at Sawangan', road: 'Jl. Parung - Ciputat', direction: 'pulang', lat: -6.401503, lng: 106.742315, landmark: 'Kawasan Shila at Sawangan / Telaga Golf' },
  { no: 33, name: 'Simpang MCD Bojongsari 2', road: 'Jl. Muchtar Raya', direction: 'pulang', lat: -6.404777, lng: 106.742532, landmark: 'Simpang McDonald’s Bojongsari' },
  { no: 34, name: 'BSSN 2', road: 'Jl. Muchtar Raya', direction: 'pulang', lat: -6.405330, lng: 106.745059, landmark: 'Seberang kantor BSSN' },
  { no: 35, name: 'Alun Alun 2', road: 'Jl. Muchtar Raya', direction: 'pulang', lat: -6.405669, lng: 106.747832, isMajor: true, landmark: 'Seberang Alun-Alun Wilayah Barat' },
  { no: 36, name: 'Simpang Pengasinan 2', road: 'Jl. Muchtar Raya', direction: 'pulang', lat: -6.407539, lng: 106.755195 },
  { no: 37, name: 'RSUD KISA / Kecamatan Sawangan', road: 'Jl. Muchtar Raya', direction: 'pulang', lat: -6.405412, lng: 106.758725, isMajor: true, landmark: 'Seberang RSUD KISA & Kec. Sawangan' },
  { no: 38, name: 'SDN Sawangan 2', road: 'Jl. Muchtar Raya', direction: 'pulang', lat: -6.405910, lng: 106.760403 },
  { no: 39, name: 'Rivaria Puskesmas Sawangan 2', road: 'Jl. Muchtar Raya', direction: 'pulang', lat: -6.405205, lng: 106.763352 },
  { no: 40, name: 'Enggram 1', road: 'Jl. Enggram', direction: 'pulang', lat: -6.402035, lng: 106.768089, landmark: 'Jalur alternatif Jl. Enggram' },
  { no: 41, name: 'Enggram 2', road: 'Jl. Enggram', direction: 'pulang', lat: -6.400354, lng: 106.768735 },
  { no: 42, name: 'Pemuda', road: 'Jl. Pemuda', direction: 'pulang', lat: -6.397804, lng: 106.770644 },
  { no: 43, name: 'Pemuda 2 (Villa Casablanca)', road: 'Jl. Muchtar Raya', direction: 'pulang', lat: -6.397650, lng: 106.771662 },
  { no: 44, name: 'Simpang Parung Bingung 2', road: 'Jl. Sawangan Raya', direction: 'pulang', lat: -6.394928, lng: 106.773242, isMajor: true, landmark: 'Simpang Parung Bingung arah Depok' },
  { no: 45, name: 'Tol Sawangan 2', road: 'Jl. Sawangan Raya', direction: 'pulang', lat: -6.395440, lng: 106.782825, landmark: 'Dekat akses Tol Sawangan' },
  { no: 46, name: 'Samudera Jaya 2', road: 'Jl. Sawangan Raya', direction: 'pulang', lat: -6.394725, lng: 106.785351 },
  { no: 47, name: 'DTC', road: 'Jl. Sawangan Raya', direction: 'pulang', lat: -6.394492, lng: 106.793593, isMajor: true, landmark: 'Seberang Depok Town Center (DTC)' },
  { no: 48, name: 'Simpang Kodim 2', road: 'Jl. Raya Sawangan', direction: 'pulang', lat: -6.394703, lng: 106.795537 },
  { no: 49, name: 'Cakrabuana 2', road: 'Jl. Raya Sawangan', direction: 'pulang', lat: -6.394722, lng: 106.802565 },
  { no: 50, name: 'Simpang Tanah Baru', road: 'Jl. Raya Sawangan', direction: 'pulang', lat: -6.397530, lng: 106.807918, landmark: 'Simpang arah Tanah Baru' },
  { no: 51, name: 'Taman Secawan 2', road: 'Jl. Salak', direction: 'pulang', lat: -6.398160, lng: 106.810677 },
  { no: 52, name: 'Apotik', road: 'Jl. Margonda', direction: 'pulang', lat: -6.396618, lng: 106.821153, landmark: 'Kawasan Jl. Margonda Raya' },
  { no: 53, name: 'Balai Kota', road: 'Jl. Margonda', direction: 'pulang', lat: -6.395040, lng: 106.822405, isMajor: true, landmark: 'Depan Kantor Wali Kota Depok' },
  { no: 54, name: 'ITC', road: 'Jl. Margonda', direction: 'pulang', lat: -6.392694, lng: 106.824083, isMajor: true, landmark: 'Depan ITC Depok / dekat Stasiun Depok Baru' },
  { no: 55, name: 'Terminal Depok', road: 'Jl. Margonda', direction: 'pulang', lat: -6.391324, lng: 106.822720, isMajor: true, landmark: 'Titik akhir Terminal Depok' },
];
