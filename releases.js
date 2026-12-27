// Set an entry only after the corresponding installer has been built and checked.
window.johhnySinesReleases = Object.freeze({
  windows: Object.freeze({
    version: '0.1.8',
    size: '157 MB',
    url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.8/JohhnySines-Windows-x64-Setup-0.1.8.exe',
    sha256: '7e70d9478f0f14fcde247433b070b57d231e1ab1d23ba61eceb54a531496f2ad',
  }),
  'android-tv': Object.freeze({
    version: '0.1.8',
    size: '91 MB',
    url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.8/JohhnySines-Android-v0.1.8.apk',
    sha256: '91bfe89a2fba847438ee2b3d1d2d38d4e33bb756e5627dfb05c870b71182a2ce',
    variants: Object.freeze([
      Object.freeze({
        label: '32-bit Android TV (armeabi-v7a · 51 MB)',
        version: '0.1.8',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.8/JohhnySines-Android-armv7-v0.1.8.apk',
        sha256: '89b34c7f01f05d2f99f7ccf5c886d29c05fbdb38650703a6f12e18cfe7302513',
      }),
      Object.freeze({
        label: '64-bit Android TV (arm64-v8a · 53 MB)',
        version: '0.1.8',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.8/JohhnySines-Android-arm64-v0.1.8.apk',
        sha256: '047e08d1c79c260ed0ec359712d6e11067cc23348c4bbd0b8f532eba62b4c974',
      }),
    ]),
  }),
  'android-mobile': Object.freeze({
    version: '0.1.8',
    size: '91 MB',
    url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.8/JohhnySines-Android-v0.1.8.apk',
    sha256: '91bfe89a2fba847438ee2b3d1d2d38d4e33bb756e5627dfb05c870b71182a2ce',
    variants: Object.freeze([
      Object.freeze({
        label: '64-bit phones (arm64-v8a · 53 MB)',
        version: '0.1.8',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.8/JohhnySines-Android-arm64-v0.1.8.apk',
        sha256: '047e08d1c79c260ed0ec359712d6e11067cc23348c4bbd0b8f532eba62b4c974',
      }),
      Object.freeze({
        label: '32-bit phones (armeabi-v7a · 51 MB)',
        version: '0.1.8',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.8/JohhnySines-Android-armv7-v0.1.8.apk',
        sha256: '89b34c7f01f05d2f99f7ccf5c886d29c05fbdb38650703a6f12e18cfe7302513',
      }),
    ]),
  }),
  ios: Object.freeze({
    version: '0.1.7',
    size: '71 MB',
    url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.7/JohhnySines-iOS-v0.1.7.ipa',
    sha256: '7a914fd8495d49b2e376334582b86236d7085fcd217b86d9af9b1d64f511e053',
  }),
});
