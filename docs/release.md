# Release and distribution gate

## Current status

There is **no stable Y-Apex release or supported installer for a primary machine**. A push of a `v*` tag runs the full CI workflow and, only after every CI job passes for that exact tag, automatically publishes an experimental GitHub pre-release with the installer, portable package, SBOM, and SHA-256 file. This tag path does not require a pull request or manual approval.

Automatic pre-releases are unsigned and have not passed the interactive Windows-VM test below. They exist so testers can download and evaluate the build; use only a disposable VM with a restore snapshot. Do not describe them as stable or install them on a primary machine. Stable publication remains gated as follows.

## Required gates before a stable release

1. **CI:** Windows Release build and tests, guarded Windows Firewall COM lifecycle test on an isolated runner, installer install/service/pipe/CLI/uninstall smoke test, dependency vulnerability review, CodeQL, gitleaks, checksums, and SBOM must all pass for the exact release commit.
2. **Interactive Windows VM:** Create a restore snapshot; install as a standard desktop user with elevation; verify desktop SID enrollment and normal-user UI-to-service named-pipe access; test connection refresh, outbound allow, inbound/outbound block, preview details, 30-second rollback, confirm/undo, emergency removal, service restart recovery, upgrade, and interactive/silent uninstall. Confirm unrelated Windows Firewall rules remain unchanged. Record Windows build, outcome, and any limitations.
3. **Safety review:** Confirm there are no unexpected firewall rules, the uninstall policy is understood, and the privacy notice, comparison, and screenshots/documentation match the tested product.
4. **Code signing:** Sign the service, UI, CLI, and installer with a trusted Windows code-signing identity kept outside the repository. Verify Authenticode status and publish the certificate identity/fingerprints needed for user verification. Do not place private keys or passwords in Git.
5. **Release artifacts:** Produce the final x64 package, generate and verify SHA-256 checksums and SBOM, publish concise release notes, and make clear whether any artifacts are unsigned or experimental. Never reuse an artifact from a different commit.
6. **Publication:** Stable GitHub Releases require explicit release approval and all gates above. The CI workflow publishes every `v*` tag only as an experimental pre-release; use tags such as `v0.1.0-beta.1` for tester builds. Tagging a commit containing the workflow is sufficient—no PR merge is required. A Pages workflow is configured for documentation changes on `main`, but Pages configuration and a successful live deployment have not been verified; a Pages deployment is not a software release.

## CI artifact and external scanning policy

The CI artifact `Y-Apex-Windows-x64` is retained for a limited period to support review; it is not a stable download. CI does not upload binaries to VirusTotal. Any external scan requires explicit approval because it sends the executable to a third party. Checksums establish file integrity against the published digest but do not prove the publisher's identity; code signing is a separate gate.

## Uninstall behavior

The interactive installer asks whether to remove Y-Apex-owned Windows Firewall rules. Choosing **Yes** removes only those rules and then deletes shared service data. Choosing **No** stops/removes the service but leaves managed rules and service data for manual cleanup. Silent uninstall defaults to **No** and preserves rules and data. Users should use the emergency-removal flow before uninstalling when they have decided all Y-Apex rules must be removed, or use Windows Firewall management to inspect remaining rules manually.
