# Changelog

All notable user-facing changes will be recorded here. No tagged pre-release has been published yet; CI artifacts are temporary until a version tag is pushed.

## Unreleased

- Built a bilingual documentation site with product-status, privacy, security, installation, troubleshooting, and competitor-comparison sections.
- Clarified firewall direction behavior: block creates inbound and outbound block rules; allow creates an outbound allow rule only.
- Improved firewall previews to show the exact current and planned directions/actions.
- Preserved compatibility with legacy Y-Apex inbound allow rules so they can be read, restored, or removed without creating new ones.
- Added guarded Windows Firewall COM lifecycle coverage for an isolated temporary executable and bounded the process-identity cache.
- Added or expanded CI and site validation; no tagged release has been published yet.
- Added tag-driven experimental GitHub pre-releases for `v*` tags after all CI jobs pass; releases include the installer, portable x64 package, SBOM, and checksums, and clearly warn that the binaries are unsigned and not interactively VM-tested.
