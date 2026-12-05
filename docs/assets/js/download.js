// Download page: suggests the right build for this device. Everything happens in this
// browser; nothing is sent anywhere. Without this script the full list below still works.
"use strict";

(function () {
  var VERSION = "1.0.1";
  var BASE = "https://github.com/EdgeAdaptics/mana-spaces/releases/download/v" + VERSION + "/";
  var FREE_APP = "https://karguzedge.tail25a227.ts.net/app/";
  var FILES = {
    arm64: { name: "mana-" + VERSION + "-android-arm64.apk", size: "about 21 MB" },
    armv7: { name: "mana-" + VERSION + "-android-armv7.apk", size: "about 19 MB" },
    windows: { name: "mana-" + VERSION + "-windows-x64.msi" },
    linux: { name: "mana-" + VERSION + "-linux-x64.tar.gz" }
  };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function link(text, href) {
    var a = el("a", "", text);
    a.href = href;
    return a;
  }

  function primary(text, href) {
    var a = el("a", "btn primary", text);
    a.href = href;
    return a;
  }

  // Same detection as a Mana server's own download page.
  function detect() {
    var ua = navigator.userAgent || "";
    var touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    if (/iPhone|iPad|iPod/.test(ua) || touchMac) return Promise.resolve({ os: "ios" });
    if (/Android/i.test(ua)) {
      var tv = /\bTV\b|GoogleTV|Android TV|AFT[A-Z]|BRAVIA|SmartTV|SMART-TV|AndroidTV/i.test(ua);
      var bits = "";
      if (/aarch64|arm64|armv8l/i.test(ua)) bits = "64";
      else if (/armv7|armeabi/i.test(ua)) bits = "32";
      var hint = Promise.resolve(bits);
      if (!bits && navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
        hint = navigator.userAgentData.getHighEntropyValues(["bitness"]).then(function (h) {
          return h.bitness === "32" || h.bitness === "64" ? h.bitness : "";
        }, function () { return ""; });
      }
      return hint.then(function (b) {
        // No hint: a phone is most likely 64-bit, a TV most likely 32-bit.
        var abi = b === "32" ? "armv7" : (b === "64" ? "arm64" : (tv ? "armv7" : "arm64"));
        // Phones too old to update Chrome still report their real Android version.
        var m = /Android (\d+)/.exec(ua), ver = m ? parseInt(m[1], 10) : 99;
        return { os: "android", tv: tv, abi: abi, ver: ver };
      });
    }
    if (/Windows/i.test(ua)) return Promise.resolve({ os: "windows" });
    if (/CrOS/.test(ua)) return Promise.resolve({ os: "web" });
    if (/Linux|X11/i.test(ua)) return Promise.resolve({ os: "linux" });
    return Promise.resolve({ os: "web" });
  }

  function render(d) {
    var box = document.querySelector("[data-for-you]");
    if (!box) return;
    var parts = [];
    if (d.os === "android" && d.ver < 7) {
      parts.push(el("p", "eyebrow", "For this phone"));
      parts.push(el("p", "muted small", "This phone runs Android " + d.ver + ". Mana needs Android 7 or newer, so the app will not install here (Android says it cannot parse the file). Use the web app in Chrome instead."));
      parts.push(primary("Use Mana in the browser", "#browser"));
    } else if (d.os === "android") {
      var f = FILES[d.abi];
      var other = d.abi === "arm64" ? FILES.armv7 : FILES.arm64;
      parts.push(el("p", "eyebrow", d.tv ? "For this Android TV" : "For this phone"));
      parts.push(primary("Download Mana for Android (" + f.size + ")", BASE + f.name));
      var p = el("p", "muted small");
      if (d.abi === "arm64") {
        p.append("Phone says “App not installed”? ", link("See what to do", "#not-installed"),
          ". Phones from before about 2017 need ", link("the 32-bit version", BASE + other.name), ".");
      } else {
        p.append("Doesn't install? Try ", link("the 64-bit version", BASE + other.name), ".");
      }
      parts.push(p);
      parts.push(el("p", "muted small", d.tv
        ? "Mana is made for phones: on a TV it installs, but needs a remote with a mouse " +
          "pointer or a keyboard in places."
        : "After downloading, open the file and allow installs from your browser when " +
          "Android asks. Updating an earlier Mana? This file installs over it and keeps your data."));
    } else if (d.os === "windows" || d.os === "linux") {
      var name = d.os === "windows" ? "Windows" : "Linux";
      parts.push(el("p", "eyebrow", d.os === "windows" ? "For this Windows PC" : "For this Linux computer"));
      parts.push(primary("Download Mana for " + name, BASE + FILES[d.os].name));
      var steps = el("p", "muted small");
      steps.append("Then follow the ", link("steps for " + name, "#" + d.os), ".");
      parts.push(steps);
    } else if (d.os === "ios") {
      parts.push(el("p", "eyebrow", "For this iPhone or iPad"));
      parts.push(primary("Use the web app", "#iphone"));
      parts.push(el("p", "muted small", "In Safari, open your server's address followed by " +
        "/app/ (for the Mana free server, " + FREE_APP + "), then tap Share and Add to Home " +
        "Screen. Mana then opens like an app and can send notifications. Your invite link " +
        "takes you there too."));
    } else {
      parts.push(el("p", "eyebrow", "For this device"));
      parts.push(primary("Use Mana in the browser", "#browser"));
      parts.push(el("p", "muted small", "Open your server's address followed by /app/ in " +
        "Chrome, Edge, Firefox or Safari. For the Mana free server: " + FREE_APP));
    }
    var more = el("p", "muted small");
    more.append("Another device? ", link("All downloads", "#android"), " are below.");
    parts.push(more);
    box.replaceChildren.apply(box, parts);
    box.hidden = false;
    // One clear choice: the detected download replaces the generic buttons.
    var generic = document.querySelector("[data-generic-actions]");
    if (generic) generic.hidden = true;
  }

  if (!Element.prototype.replaceChildren || !Element.prototype.append) return;
  detect().then(render, function () { /* leave the full list as it is */ });
})();
