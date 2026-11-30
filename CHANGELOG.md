# Changelog

All notable user-facing changes will be recorded here. There is no stable release; every `v*` tag is published as an experimental pre-release only after CI passes.

## Unreleased

- Built a bilingual documentation site with product-status, privacy, security, installation, troubleshooting, and competitor-comparison sections.
- Clarified firewall direction behavior: block creates inbound and outbound block rules; allow creates an outbound allow rule only.
- Improved firewall previews to show the exact current and planned directions/actions.
- Preserved compatibility with legacy Y-Apex inbound allow rules so they can be read, restored, or removed without creating new ones.
- Added guarded Windows Firewall COM lifecycle coverage for an isolated temporary executable and bounded the process-identity cache.
- Added or expanded CI and site validation, including the installer lifecycle smoke test.
- Added tag-driven experimental GitHub pre-releases for `v*` tags after all CI jobs pass; releases include the installer, portable x64 package, SBOM, and checksums, and clearly warn that the binaries are unsigned and not interactively VM-tested.
