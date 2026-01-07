function getApk() {
  const input = document.getElementById('apkInput').value.trim();
  const result = document.getElementById('result');

  if (!input) {
    result.innerHTML = '<p>Please enter a package name or Play Store URL.</p>';
    return;
  }

  result.innerHTML = `
    <p>APK download links are available via the live tool.</p>
    <p>
      Visit
      <a href="https://online-apk-downloader.com/" target="_blank">
        Online APK Downloader
      </a>
      to continue.
    </p>
  `;
}
