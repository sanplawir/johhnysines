// Set an entry only after the corresponding installer has been built and checked.
window.johhnySinesReleases = Object.freeze({
  windows: Object.freeze({
    version: '0.1.0',
    size: '157 MB',
    url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.0/JohhnySines-Windows-x64-Setup-0.1.0.exe',
    sha256: '534e5e3debdd0ecc28b483614b13f90e4f319c70637c930b0b3fa46c9d5bfe0e',
  }),
  'android-tv': Object.freeze({
    version: '0.1.1',
    size: '91 MB',
    url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.1/JohhnySines-Android-v0.1.1.apk',
    sha256: '913df695c04d8404e3e99b4ee4fe39b464f0250eac59a50994f395b4c708a202',
    variants: Object.freeze([
      Object.freeze({
        label: '32-bit Android TV (armeabi-v7a · 51 MB)',
        version: '0.1.1',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.1/JohhnySines-Android-armv7-v0.1.1.apk',
        sha256: '0d46e3c12427b1a88cb58b06db6404745cbb9475c7b24da586222a89aafe04a5',
      }),
      Object.freeze({
        label: '64-bit Android TV (arm64-v8a · 53 MB)',
        version: '0.1.1',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.1/JohhnySines-Android-arm64-v0.1.1.apk',
        sha256: 'd6425a693260db4a612fb6a7646af1f76530254e344e92a46947f1601d01942e',
      }),
    ]),
  }),
  'android-mobile': Object.freeze({
    version: '0.1.1',
    size: '91 MB',
    url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.1/JohhnySines-Android-v0.1.1.apk',
    sha256: '913df695c04d8404e3e99b4ee4fe39b464f0250eac59a50994f395b4c708a202',
    variants: Object.freeze([
      Object.freeze({
        label: '64-bit phones (arm64-v8a · 53 MB)',
        version: '0.1.1',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.1/JohhnySines-Android-arm64-v0.1.1.apk',
        sha256: 'd6425a693260db4a612fb6a7646af1f76530254e344e92a46947f1601d01942e',
      }),
      Object.freeze({
        label: '32-bit phones (armeabi-v7a · 51 MB)',
        version: '0.1.1',
        url: 'https://github.com/sanplawir/johhnysines/releases/download/v0.1.1/JohhnySines-Android-armv7-v0.1.1.apk',
        sha256: '0d46e3c12427b1a88cb58b06db6404745cbb9475c7b24da586222a89aafe04a5',
      }),
    ]),
  }),
});
