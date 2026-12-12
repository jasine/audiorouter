# Closed-source GitHub distribution

AudioRouter uses two repositories so downloads and feedback can be public without
publishing proprietary source code.

## Repository layout

1. **Private source repository**: this repository. It contains the application,
   build scripts, signing workflow, and release secrets.
2. **Public distribution repository**: contains only GitHub Releases, the static
   website, `appcast.xml`, checksums, and public Issues. Initialize it with a
   `main` branch and enable Issues. Do not copy the source tree into it.

The private repository's release workflow synchronizes only `Website/`,
`Distribution/.github/`, `Distribution/README.md`, `appcast.xml`, and
`latest-version.txt` into the public repository.

## Bootstrap the repositories

Choose repository names and create the public distribution repository first.
The public repository needs an initial `main` branch so the private release
workflow can clone and update it:

```bash
export GITHUB_OWNER=owner
export PRIVATE_REPOSITORY="$GITHUB_OWNER/audio-router"
export PUBLIC_REPOSITORY="$GITHUB_OWNER/audiorouter-downloads"

gh repo create "$PUBLIC_REPOSITORY" \
  --public \
  --add-readme \
  --description "AudioRouter downloads, website, and support"
gh api --method PATCH "repos/$PUBLIC_REPOSITORY" -F has_issues=true
```

After reviewing and committing the private working tree, create its remote and
push the current branch. This command publishes Git commits only; uncommitted
files are not uploaded:

```bash
gh repo create "$PRIVATE_REPOSITORY" \
  --private \
  --source=. \
  --remote=origin \
  --push
```

If the private repository already exists, add it instead:

```bash
git remote add origin "https://github.com/$PRIVATE_REPOSITORY.git"
git push -u origin HEAD
```

## Sparkle keys

Resolve the Swift package once, then locate Sparkle's `generate_keys` tool:

```bash
swift package resolve
find .build/artifacts -type f -name generate_keys -print
```

Run `generate_keys` on a trusted Mac. Store the exported private key as the
private repository secret `SPARKLE_PRIVATE_KEY`. Store the printed public key as
the repository variable `SPARKLE_PUBLIC_KEY`. Never add the private key to Git.

The app embeds only the public key. Every update ZIP is signed by
`generate_appcast`, and Sparkle verifies that signature before replacing and
relaunching the application.

## Private repository configuration

Create these Actions variables:

| Variable | Example |
| --- | --- |
| `PUBLIC_DISTRIBUTION_REPOSITORY` | `owner/audiorouter-downloads` |
| `UPDATE_FEED_URL` | `https://owner.github.io/audiorouter-downloads/appcast.xml` |
| `SPARKLE_PUBLIC_KEY` | Public EdDSA key printed by Sparkle |
| `DEVELOPER_ID_APPLICATION_IDENTITY` | Full `Developer ID Application: … (TEAMID)` identity |

Create these Actions secrets:

| Secret | Purpose |
| --- | --- |
| `PUBLIC_DISTRIBUTION_TOKEN` | Fine-grained token with Contents and Issues access to the public repository |
| `DEVELOPER_ID_APPLICATION_CERTIFICATE_BASE64` | Base64-encoded Developer ID Application `.p12` |
| `DEVELOPER_ID_APPLICATION_CERTIFICATE_PASSWORD` | Password used when exporting the `.p12` |
| `BUILD_KEYCHAIN_PASSWORD` | Ephemeral CI keychain password |
| `APPLE_ID` | Apple ID used by `notarytool` |
| `APPLE_TEAM_ID` | Apple Developer team ID |
| `APP_SPECIFIC_PASSWORD` | App-specific password for notarization |
| `SPARKLE_PRIVATE_KEY` | Sparkle private EdDSA key file contents |

The distribution token must be able to create Releases and push to `main` in
the public repository. It also needs Issues write access so the release workflow
can create the labels referenced by the public issue forms. If branch protection
is enabled, allow the token's owner or use a dedicated GitHub App.

The release workflow runs the Swift tests and portable-packaging regressions
before importing the signing certificate or building release artifacts. The
public distribution token is scoped to configuration validation and publishing
steps; it is not passed to dependency builds or tests. A missing signing,
notarization, Sparkle, or keychain setting stops the release rather than silently
falling back to an ad-hoc package.

The non-secret settings can be installed from the command line after the
private repository exists:

```bash
gh variable set PUBLIC_DISTRIBUTION_REPOSITORY \
  --repo "$PRIVATE_REPOSITORY" --body "$PUBLIC_REPOSITORY"
gh variable set UPDATE_FEED_URL \
  --repo "$PRIVATE_REPOSITORY" \
  --body "https://$GITHUB_OWNER.github.io/${PUBLIC_REPOSITORY#*/}/appcast.xml"
gh variable set SPARKLE_PUBLIC_KEY \
  --repo "$PRIVATE_REPOSITORY" --body "$SPARKLE_PUBLIC_KEY"
gh variable set DEVELOPER_ID_APPLICATION_IDENTITY \
  --repo "$PRIVATE_REPOSITORY" --body "$DEVELOPER_ID_APPLICATION_IDENTITY"
```

Use `gh secret set NAME --repo "$PRIVATE_REPOSITORY"` for each secret in the
table. Prefer redirecting a file or stdin instead of placing secret values in
the shell command line. Confirm names without exposing values using:

```bash
gh variable list --repo "$PRIVATE_REPOSITORY"
gh secret list --repo "$PRIVATE_REPOSITORY"
```

## Public repository configuration

1. Enable **Issues**.
2. In **Settings > Pages**, choose **GitHub Actions** as the source.
3. Keep the repository public so the website, appcast, and release files are
   accessible without authentication.
4. After the first release, verify that the Pages deployment completed and that
   `UPDATE_FEED_URL` returns the generated XML.

`UPDATE_FEED_URL` is also used to derive the product-page link placed in the
Sparkle feed, so it may point at a GitHub Project Pages URL or a custom domain.
Keep the feed filename as `appcast.xml`.

The synchronized public repository includes a Pages workflow and structured bug
and feature request forms. The website derives its download and feedback links
from the public repository name during deployment.

## Release procedure

1. Update release notes and commit all intended changes in the private source
   repository.
2. Tag the commit with a semantic version, for example `v0.2.0`.
3. Push the tag. `.github/workflows/release.yml` builds the bundled sender and
   app, signs it with Developer ID, submits it for notarization, staples the app,
   creates and signs the DMG, notarizes and staples that disk image, generates
   checksums and a signed Sparkle appcast, and publishes them to the public
   repository.
4. Install the public release on a second Mac and use **Check for Updates…** to
   verify the next staged release downloads, replaces the app, and relaunches it.

Do not publish an update until the installed-to-updated test succeeds. A valid
signature and appcast prove authenticity, but only the end-to-end test proves
that packaging, download URLs, installation, and relaunch all work together.

## Local release packaging

For a configured local build:

```bash
export AUDIO_ROUTER_VERSION=0.2.0
export AUDIO_ROUTER_BUILD_NUMBER=20
export AUDIO_ROUTER_UPDATE_FEED_URL=https://owner.github.io/audiorouter-downloads/appcast.xml
export AUDIO_ROUTER_SPARKLE_PUBLIC_KEY=PUBLIC_KEY
export AUDIO_ROUTER_SIGNING_IDENTITY='Developer ID Application: Company (TEAMID)'
make release-package
```

Without the feed URL and public key, a local app remains usable but the update
controls are disabled and identified as a development build.
