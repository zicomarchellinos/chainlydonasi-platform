# ChainlyDonasi

Platform galang dana demo ekosistem Chainly — live di https://zmsg.my.id/chainlydonasi/

- 6 kampanye (kesehatan, bencana, pendidikan, lingkungan, hewan, zakat & wakaf) dengan progress bar realtime
- Donasi QRIS dari saldo ChainlyBank / ChainlyPay pakai PIN: saldo terdebit persis sebesar nominal, progress naik persis sebesar nominal, mutasi + notifikasi ChainlyBank otomatis (ref idempotent)
- QRIS aplikasi lain (demo), nama anonim + pesan doa, detail kampanye, kabar terbaru, donatur terakhir
- Buat kampanye sendiri, kalkulator zakat maal 2,5%, riwayat donasiku
- Satu akun ChainlySSO, badge ChainlyVerify, ID/EN, iOS-style bottom nav

Demo fiktif untuk portofolio. Semua data hanya di localStorage browser; QR yang ditampilkan adalah QR demo dan tidak bisa dipindai aplikasi pembayaran asli.

## Menjalankan
Buka `public/index.html` lewat server statis apa pun, atau `npm run dev`.

## Tes
`npm test` — memeriksa fungsi progress & debit ada di bundle dan hitungan progress persis.
