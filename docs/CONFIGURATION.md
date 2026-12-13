@"
# Dokumentasi Konfigurasi

## Perbedaan antar environment

| Pengaturan | Development | Testing | Production |
|---|---|---|---|
| appName | Perpustakaan (DEV) | Perpustakaan (TEST) | Perpustakaan Kampus |
| debug | true | true | false |
| dendaPerHari | 1000 | 1000 | 2000 |
| storage | memory | memory | localStorage |
| seedData | - | true | - |

## Cara memilih environment
Atur variabel APP_ENV (development, testing, atau production). Jika tidak diatur, default-nya development.

PowerShell:
    `$env:APP_ENV="testing"; node config/index.js

## Keamanan
- File .env tidak boleh di-commit karena sudah masuk .gitignore.
- Hanya .env.example (berisi contoh tanpa kredensial asli) yang disimpan di repository.
- Tidak ada password atau API key asli di repository.

## Riwayat perubahan konfigurasi
- v1.0.0: pembuatan konfigurasi development, testing, dan production.
"@ | Set-Content -Encoding utf8 docs/CONFIGURATION.md