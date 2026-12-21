# AudioRouter

AudioRouter is a menu-bar app for macOS that routes audio from individual applications to local devices or HomePod without changing the system-wide default output. Send music to a HomePod while a call stays on headphones, or keep alerts and system sounds on the Mac while only a selected app is routed.

[![Download the latest release](https://img.shields.io/github/v/release/jasine/audiorouter?sort=semver)](https://github.com/jasine/audiorouter/releases/latest)
[![Documentation](https://img.shields.io/badge/docs-audiorouter.context--tech.com-blue)](https://audiorouter.context-tech.com/docs/)
[![Report an issue](https://img.shields.io/badge/issues-report-a2eeef)](https://github.com/jasine/audiorouter/issues)

## Highlights

- **Per-app routing** — Choose the app that is routed and leave the rest of the system audio untouched.
- **HomePod support** — Discover HomePod devices on the local network without setting one as the macOS output.
- **Mixed outputs** — Keep audio on local headphones or speakers while another selected app goes to HomePod.
- **Saved rules** — Routes persist and are restored when the selected app starts playing again.
- **Menu-bar controls** — Monitor status, adjust gain, mute, balance, or stop routing without opening a full control panel.
- **Media information** — Show title, artist, album, artwork, and playback progress when the source app exposes it.

## Requirements

- macOS 14.2 or later
- Apple Silicon Mac
- For HomePod/AirPlay output: a device on the local network
- System Audio Capture permission for app routing
- Accessibility permission only when using features that need menu commands from the source app, such as pause/next controls

## Download and install

1. Open the [latest release](https://github.com/jasine/audiorouter/releases/latest).
2. Download `AudioRouter-<version>.dmg`.
3. Drag `AudioRouter.app` to `Applications`.
4. Launch it and grant the requested permissions.
5. Select an app and output, then start routing.

Release notes and download checksums are published with each release. The release DMG is signed and notarized for macOS Gatekeeper.

## Documentation

- [Getting started](docs/GettingStarted.md)
- [Diagnostics and privacy](docs/Diagnostics.md)
- [HomePod ownership and reconnect policy](docs/HomePodOwnership.md)
- [Multi-output routing](docs/MultiOutputEvaluation.md)
- [AirPlay 2 status](docs/AirPlay2Status.md)
- [Known issues](docs/AirPlay2KnownIssues.md)
- [Product website](https://audiorouter.context-tech.com/)

## Support

See [SUPPORT.md](SUPPORT.md). Before reporting a problem, update to the newest build and check whether it is already listed in the [known issues](docs/AirPlay2KnownIssues.md). If it still occurs, open a report with the [bug report form](https://github.com/jasine/audiorouter/issues/new?template=bug.yml). Product ideas can be submitted with the [feature request form](https://github.com/jasine/audiorouter/issues/new?template=feature.yml).

## Repository scope

This repository hosts public release artifacts, the product website, documentation, and issue tracking. The application source code is maintained separately and is not published here.

## Security

Report security issues privately through [GitHub vulnerability reporting](https://github.com/jasine/audiorouter/security/advisories/new). Please do not use public issues for unpatched security problems.

## License

AudioRouter is proprietary. Redistribution or modification is not authorized except where explicitly permitted.
