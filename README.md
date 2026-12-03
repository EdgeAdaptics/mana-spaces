<p align="center">
  <img src="docs/assets/img/icon-512.png" width="96" height="96" alt="Mana logo">
</p>

<h1 align="center">Mana Spaces</h1>

<p align="center">
  <strong>Your people. Your space. Nobody else.</strong><br>
  A private, end-to-end encrypted space for couples, families and close friends.
</p>

<p align="center">
  <a href="https://edgeadaptics.github.io/mana-spaces/">Website</a> ·
  <a href="https://github.com/EdgeAdaptics/mana-spaces/releases/latest">Download</a> ·
  <a href="https://edgeadaptics.github.io/mana-spaces/guide.html">User guide</a> ·
  <a href="https://edgeadaptics.github.io/mana-spaces/host.html">Host a server</a> ·
  <a href="https://edgeadaptics.github.io/mana-spaces/faq.html">FAQ</a>
</p>

<p align="center">
  <img src="docs/assets/img/og.png" width="820" alt="Mana Spaces: your people, your space, nobody else.">
</p>

Mana (మన) means *ours* in Telugu. It brings the everyday things a family or a close group shares
into one calm, private space: chat, photos and voice notes, status, location that ends on its
own, walk-with-me journeys and safety timers, polls and kind challenges, shared money and plans.
Everything is encrypted on your device before it leaves, and it runs on a server you choose,
often a small computer at home.

> **Private alpha.** Mana is free to use and in active development. Its encryption design is
> awaiting an independent security review, so please do not rely on it yet for information that
> would put anyone at risk.

## Screenshots

<table>
  <tr>
    <td align="center" width="25%"><img src="docs/assets/screens/chats-home-now-row-360.webp" alt="Chats with the Now row"><br><sub><b>Chat-first.</b> See who is free or on the way at a glance.</sub></td>
    <td align="center" width="25%"><img src="docs/assets/screens/conversation-photo-voice-poll-360.webp" alt="A conversation with a photo, voice note and poll"><br><sub><b>One thread.</b> Photos, voice notes and polls, for the two of you only.</sub></td>
    <td align="center" width="25%"><img src="docs/assets/screens/journey-live-location-360.webp" alt="A journey with live location"><br><sub><b>Walk with me.</b> Share your journey until you are home.</sub></td>
    <td align="center" width="25%"><img src="docs/assets/screens/money-split-goa-trip-360.webp" alt="Shared trip expenses"><br><sub><b>Money together.</b> Settle up in the fewest transfers.</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/assets/screens/welcome-360.webp" alt="The welcome screen"><br><sub><b>Start in a minute.</b> No phone number, no password.</sub></td>
    <td align="center"><img src="docs/assets/screens/play-polls-360.webp" alt="Polls"><br><sub><b>Decide together.</b> Settle dinner with a poll.</sub></td>
    <td align="center"><img src="docs/assets/screens/play-challenges-360.webp" alt="Challenges"><br><sub><b>Kind challenges.</b> No points, no streaks.</sub></td>
    <td align="center"><img src="docs/assets/screens/privacy-safety-code-360.webp" alt="Safety code"><br><sub><b>Verified devices.</b> Compare a safety code once.</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/assets/screens/web-desktop-goa-trip-1440.webp" width="820" alt="Mana in a desktop browser">
  <br><sub>The same spaces on your computer, in the desktop apps or the browser.</sub>
</p>

## Features

| | |
| --- | --- |
| **Chat and share** | Messages, links, photos and voice notes. Reply, react, mention, and edit with history. |
| **Status and Now** | Free, busy, travelling or resting, for a while, to the people you pick. |
| **Location that ends** | Share where you are for a set time, or only that you reached Home. |
| **Walk with me** | A journey with an expected arrival. If you do not check in, an alert is posted to your space. |
| **Safety timers and SOS** | Timers keep running on the server, so the alert is posted even if your phone is off. People see it when they open Mana; push notifications are coming next. |
| **Play together** | Polls, this-or-that, guess-my-answer, question cards and small challenges. |
| **Money together** | Shared expenses with exact splits, receipts, budgets, goals and settle-up. |
| **Plans and collections** | Turn a message into a plan; keep lists of places, films and gift ideas. |
| **Your spaces, your way** | Us two, Family, Friends, Trip, Care circle, or a custom space. |
| **Many servers** | Use more than one server in the same app, each kept completely separate. |
| **English and Telugu** | Follows your phone's language. More languages are planned. |

## Our privacy promise

- **Encrypted on your device.** Messages, photos, money, plans, status and location are locked
  before they leave your phone. The server stores data it cannot read.
- **No password to leak.** Your device makes its own keys. You verify the people you share with
  by comparing a short safety code once.
- **You choose who sees it.** Share with a whole space or only the people you pick. Location and
  status are off until you turn them on, and end on their own.
- **No ads, no tracking, no data sales.** The apps contain no analytics and talk only to the
  servers you add.

Read [how privacy works](https://edgeadaptics.github.io/mana-spaces/privacy.html) and our
[privacy policy](PRIVACY.md).

## Download

All builds are on the [Releases](https://github.com/EdgeAdaptics/mana-spaces/releases/latest)
page, each with a `SHA256SUMS` file.

| Platform | File | Notes |
| --- | --- | --- |
| Android 7+ | `…-android.apk` | Install from the file; not on Google Play yet. |
| iPhone and iPad | your server's address + `/app/` | The web app from Safari today. An unsigned `…-ios-unsigned.ipa` to sideload arrives with the next release. |
| Windows 10 and 11 | `…-windows-x64.zip` | Unzip and run `mana.exe`. |
| Linux | `…-linux-x64.tar.gz` | Ubuntu 22.04, Debian 12 or newer. |
| Browser | `…-web.tar.gz` | For server hosts: served by your server at `/app/`. |

Step-by-step instructions for each platform are on the
[download page](https://edgeadaptics.github.io/mana-spaces/download.html).

## Hosting a server

Each family or group uses its own server. A Raspberry Pi 4 or 5, an old laptop or a small edge box
is plenty, and with Tailscale Funnel or a Cloudflare Tunnel it needs no router changes. During
the alpha the server package is shared with invited hosts: write to
[karguz609@gmail.com](mailto:karguz609@gmail.com?subject=Mana%20server%20access). See the
[host guide](https://edgeadaptics.github.io/mana-spaces/host.html).

## FAQ

**Is Mana free?** Yes. The official apps and server are free to use, with no ads.

**Can the server owner read our messages?** No. Content is encrypted on your devices with keys the
server never gets. [What the server can and cannot see](https://edgeadaptics.github.io/mana-spaces/privacy.html#sees).

**Does it work on iPhone?** Yes, as a web app from Safari. The app to sideload arrives with the
next release, and an App Store release is on the roadmap.

**A QR invite did not work for a friend.** Invites work once, for 24 hours unless you pick 1 hour or
7 days. Create a fresh one. The QR code opens a normal https link that any phone camera can read; if
Mana warns that a link only works on your home network, the server needs a public address first.

**Will I get notifications?** Not yet; they are coming next. Safety timers and journeys still go
off on time on the server, and people see the alert when they open Mana.

More in the [FAQ](https://edgeadaptics.github.io/mana-spaces/faq.html).

## Support

- Questions, feedback and partnerships: [karguz609@gmail.com](mailto:karguz609@gmail.com)
- Bugs and ideas: [open an issue](https://github.com/EdgeAdaptics/mana-spaces/issues/new/choose)
- Security problems: please report privately, as described in [SECURITY.md](SECURITY.md)

## Licence

© 2026 Karguz (EdgeAdaptics). All rights reserved. Official builds are free to install and use
under the terms in [LICENSE](LICENSE). The source code is not public.

Made with care by **Karguz** at [EdgeAdaptics](https://edgeadaptics.github.io/).
