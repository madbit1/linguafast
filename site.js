/* Public release metadata only. No analytics, cookies or user credentials. */
(() => {
  "use strict";
  const version = document.getElementById("release-version");
  const status = document.getElementById("release-state");
  const description = document.getElementById("release-copy");
  const link = document.getElementById("release-link");
  if (!version || !status || !description || !link || !window.fetch) return;
  let shownBuild = Number((version.textContent.match(/^v1\.(\d+)\.0$/)||[])[1]) || 52;
  const endpoint = "https://api.github.com/repos/madbit1/linguafast-updates/releases/latest";
  function applyRelease(release, live) {
    const found = /^android-v([1-9][0-9]*)$/.exec(String(release && release.tag_name || ""));
    if (!found || release.draft || release.prerelease || !Array.isArray(release.assets)) return;
    const n = Number(found[1]);
    if (n < shownBuild) return;
    const expected = "LinguaFast_v" + n + "_Update.apk";
    if (!release.assets.some(a => a && a.name === expected && a.size > 0)) return;
    shownBuild = n;
    version.textContent = "v1." + n + ".0";
    status.textContent = (live ? "Latest public GitHub release" : "Last synchronized public release") + " · build " + n;
    // Only the current release's section: older notes may be appended to the body.
    const body = String(release.body || "");
    const marker = "LinguaFast v1." + n + ".0 (build " + n + ")";
    const start = body.indexOf(marker);
    let notes = start >= 0 ? body.slice(start) : body;
    notes = notes.split(/\n(?=LinguaFast v\d+\.\d+\.\d+ \(build \d+\))/)[0].trim().slice(0, 12000);
    const bullets = notes.split("\n").filter(line => /^[•*-]\s/.test(line));
    description.textContent = bullets.length ? bullets[0].replace(/^[•*-]\s*/, "") :
      "See the published release notes for the changes in this Android update.";
    const panel = document.getElementById("release-notes");
    if (panel) panel.textContent = notes || "Open the official release for its full notes.";
    // Never insert release HTML or accept a release-supplied navigation URL.
    link.href = "https://github.com/madbit1/linguafast-updates/releases/tag/android-v" + n;
    const setup = document.getElementById("quick-setup-availability");
    if (setup && n >= 42) setup.textContent = "Quick Setup has been included since v42. It opens on fresh installs and remains available from Help; existing language choices, history and encrypted AI settings are retained.";
  }
  async function read(url) {
    const response = await fetch(url, {headers: {Accept: "application/json"}, cache: "no-cache"});
    if (!response.ok) throw new Error("Release metadata unavailable");
    return response.json();
  }
  // Independent fallback: a GitHub API outage must not hide the last verified release.
  read("release.json").then(release => applyRelease(release, false)).catch(() => {});
  read(endpoint).then(release => applyRelease(release, true)).catch(() => {});
})();
