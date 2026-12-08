'use strict';

const platforms = Object.freeze({
  windows: {
    name: 'Windows',
    summary: 'For Windows PCs with a mouse and keyboard.',
    steps: ['Download the Windows package.', 'Open the package and follow its installation instructions.', 'Launch JohhnySines from Windows.'],
  },
  'android-tv': {
    name: 'Android TV',
    summary: 'For Android TV and Google TV devices with a remote.',
    steps: ['Download the Android TV APK.', 'Open the APK with your TV’s trusted installer. Your TV may ask you to allow installs from that installer.', 'Open JohhnySines from the TV apps screen.'],
  },
  'android-mobile': {
    name: 'Android phone',
    summary: 'For Android phones and tablets.',
    steps: ['Download the Android phone APK on your device.', 'Open the APK from Downloads and follow Android’s install prompt.', 'Open JohhnySines from your apps.'],
  },
  ios: {
    name: 'iOS',
    summary: 'For iPhone and iPad running iOS 15.6 or later.',
    steps: [
      'Download the JohhnySines iOS IPA (or tap Direct Install when an Enterprise signing certificate is configured).',
      'Install it using SideStore, AltStore, Sideloadly, ESign, or TrollStore.',
      'Open Settings → General → VPN & Device Management, trust the developer profile, and launch JohhnySines from your Home Screen.',
    ],
  },
});

const dialog = document.querySelector('#install-dialog');
const title = document.querySelector('#dialog-title');
const summary = document.querySelector('#dialog-summary');
const steps = document.querySelector('#dialog-steps');
const note = document.querySelector('#release-note');
const download = document.querySelector('#download-file');
const variantsBox = document.querySelector('#release-variants');
const variantLinks = document.querySelector('#variant-links');
const checksum = document.querySelector('#release-checksum');
let trigger;

function verifiedRelease(release, platformId) {
  if (!release || typeof release.url !== 'string') return null;
  if (typeof release.version !== 'string' || !/^v?\d+\.\d+\.\d+(?:[-+][\w.-]+)?$/.test(release.version)) return null;
  if (platformId === 'ios' && /^itms-services:\/\/\?action=download-manifest&url=https:\/\/sanplawir\.github\.io\/johhnysines\/[\w./-]+\.plist$/i.test(release.url)) {
    return { ...release, isOta: true };
  }
  if (!/^[\dA-F]{64}$/i.test(release.sha256)) return null;
  try {
    const url = new URL(release.url, window.location.href);
    const isInstaller = platformId === 'windows'
      ? /\.(?:exe|zip)$/i
      : platformId === 'ios'
      ? /\.ipa$/i
      : /\.apk$/i;
    if (!isInstaller.test(url.pathname)) return null;
    const localArtifact = /^\.\/downloads\/[\w.-]+\.(?:exe|zip|apk|ipa)$/i.test(release.url);
    const githubArtifact = url.protocol === 'https:' && url.hostname === 'github.com' &&
      !url.username && !url.password && !url.port && !url.search && !url.hash &&
      /^\/sanplawir\/johhnysines\/releases\/download\/[\w.+-]+\/[\w.-]+\.(?:exe|zip|apk|ipa)$/i.test(url.pathname);
    return localArtifact || githubArtifact ? { ...release, url: url.href } : null;
  } catch {
    return null;
  }
}

for (const button of document.querySelectorAll('[data-platform]')) {
  const id = button.dataset.platform;
  const platform = platforms[id];
  const release = verifiedRelease(window.johhnySinesReleases?.[id], id);
  if (release) {
    const direct = document.createElement('a');
    direct.className = 'platform-download';
    direct.textContent = release.isOta ? `Install on ${platform.name}` : `Download for ${platform.name}`;
    direct.href = release.url;
    if (!release.isOta) direct.download = '';
    button.before(direct);
    button.classList.add('install-help');
  }
  button.addEventListener('click', () => {
    trigger = button;
    title.textContent = platform.name;
    summary.textContent = platform.summary;
    steps.replaceChildren(...platform.steps.map((line) => {
      const item = document.createElement('li');
      item.textContent = line;
      return item;
    }));
    download.hidden = !release;
    checksum.hidden = !release || !release.sha256;
    checksum.open = false;
    if (release) {
      note.textContent = release.size ? `Version ${release.version} · ${release.size}` : `Version ${release.version}`;
      checksum.querySelector('code').textContent = (release.sha256 || '').toLowerCase();
      download.textContent = release.isOta ? `Install on ${platform.name}` : `Download for ${platform.name}`;
      download.href = release.url;
      if (release.isOta) {
        download.removeAttribute('download');
      } else {
        download.download = '';
      }
      const validVariants = Array.isArray(release.variants)
        ? release.variants.map((v) => verifiedRelease(v, id)).filter(Boolean)
        : [];
      if (variantsBox && variantLinks) {
        variantsBox.hidden = validVariants.length === 0;
        variantLinks.replaceChildren(...validVariants.map((variant) => {
          const link = document.createElement('a');
          link.className = 'variant-link';
          link.textContent = variant.label;
          link.href = variant.url;
          link.download = '';
          return link;
        }));
      }
    } else {
      note.textContent = 'The installer for this device is still pending.';
      checksum.querySelector('code').textContent = '';
      download.textContent = 'Download JohhnySines';
      download.removeAttribute('href');
      download.removeAttribute('download');
      if (variantsBox && variantLinks) {
        variantsBox.hidden = true;
        variantLinks.replaceChildren();
      }
    }
    dialog.showModal();
  });
}

dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => trigger?.focus());
