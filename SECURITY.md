# Security policy

Mana Spaces protects the private lives of families and friends, so we take security reports
seriously and are grateful to anyone who helps.

## Status

Mana Spaces is in private alpha. Its encryption design is awaiting an independent security
review. Until that review is complete, please do not rely on Mana for information that would put
anyone at risk.

## Reporting a vulnerability

Please report security problems **privately** by email to
[karguz609@gmail.com](mailto:karguz609@gmail.com?subject=Security%20report) with the subject
"Security report". Include:

- the app or server version and platform,
- what you found and why it matters,
- steps to reproduce it, or a proof of concept,
- whether you would like to be credited.

Please do not open public issues or discussions about security problems, and do not test against
servers that you do not run or have permission to test.

We aim to acknowledge reports within 72 hours, keep you informed while we work on a fix, and
credit you in the release notes if you wish.

## What we are most interested in

Anything that would let someone other than a member's verified devices read content, forge or
replay messages, add a device to an account without the owner noticing, keep access after being
removed from a space, or turn on someone's location, camera or microphone.

## How Mana protects you, in brief

- Content is end-to-end encrypted on members' devices. Servers store and deliver data they cannot
  read.
- Each device creates its own keys and keeps them in the platform's secure storage. There are no
  passwords.
- Members verify each other with safety codes, and each account signs its own list of devices.
- When someone leaves or is removed, the space moves to a new key without them.
- Servers are invite-only by default and rate-limit sign-up and login.

## Supported versions

Only the latest release receives security fixes during the alpha.
