fetch('https://madbit1.github.io/linguafast/release.json', {cache:'no-cache'})
  .then(response => response.ok ? response.json() : null)
  .then(release => {
    if (!release || release.draft !== false || release.prerelease !== false) return;
    const match = /^LinguaFast (\d+\.\d+\.\d+) \(build (\d+)\)$/.exec(release.name);
    if (match && release.tag_name === 'android-v' + match[2] && Number(match[2]) >= 51)
      document.getElementById('stable').textContent = 'Version ' + match[1] + ' · Signed Android APK, build ' + match[2];
  })
  .catch(() => {}); // The stable release link works without the feed.
