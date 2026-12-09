# Rekap Penyalur APK v1.6.0

Menambahkan pengaturan timeout Gradle (`60000ms`), konfigurasi memori/daemon aman (`~/.gradle/gradle.properties`), serta retry otomatis (`3x`) saat `./gradlew assembleDebug` mengalami gangguan unduhan artifact/repository di GitHub Actions.
