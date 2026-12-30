// Set an entry only after the corresponding installer has been built and checked.
window.johhnySinesReleases = Object.freeze({
  windows: Object.freeze({
    version: '0.1.11',
    size: '157 MB',
    url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.11/JohhnySines-Windows-x64-Setup-0.1.11.exe',
    sha256: 'e413b77e7d885a2df0cdf05a5dbcc7173c726d6ebea02d9cb3f7067b5b84e442',
  }),
  'android-tv': Object.freeze({
    version: '0.1.11',
    size: '92 MB',
    url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.11/JohhnySines-Android-v0.1.11.apk',
    sha256: '30594bc4d27a98c906358c84f3f1579dfbba69c43caf57d6ba5c0810f141f0f6',
    variants: Object.freeze([
      Object.freeze({
        label: '32-bit Android TV (armeabi-v7a · 51 MB)',
        version: '0.1.11',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.11/JohhnySines-Android-armv7-v0.1.11.apk',
        sha256: '0b9d4132e0e0990575a4131f4c1ff3e19bb7b12773ea260d839bb8150d3683bb',
      }),
      Object.freeze({
        label: '64-bit Android TV (arm64-v8a · 53 MB)',
        version: '0.1.11',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.11/JohhnySines-Android-arm64-v0.1.11.apk',
        sha256: '5070064c633ec35721e10d312a60f7da4721ce0d95a5bc34536b11fc430c4a13',
      }),
    ]),
  }),
  'android-mobile': Object.freeze({
    version: '0.1.11',
    size: '92 MB',
    url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.11/JohhnySines-Android-v0.1.11.apk',
    sha256: '30594bc4d27a98c906358c84f3f1579dfbba69c43caf57d6ba5c0810f141f0f6',
    variants: Object.freeze([
      Object.freeze({
        label: '64-bit phones (arm64-v8a · 53 MB)',
        version: '0.1.11',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.11/JohhnySines-Android-arm64-v0.1.11.apk',
        sha256: '5070064c633ec35721e10d312a60f7da4721ce0d95a5bc34536b11fc430c4a13',
      }),
      Object.freeze({
        label: '32-bit phones (armeabi-v7a · 51 MB)',
        version: '0.1.11',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.11/JohhnySines-Android-armv7-v0.1.11.apk',
        sha256: '0b9d4132e0e0990575a4131f4c1ff3e19bb7b12773ea260d839bb8150d3683bb',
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
