# Nexus agent entry point

Read [CLAUDE.md](CLAUDE.md) before making changes. It is the shared contributor
and AI-agent guide for this repository, including Codex. Follow its working
protocol, approval gates, transmit-safety invariants, and verification requirements.

Read [ARCHITECTURE.md](ARCHITECTURE.md) to locate the relevant subsystem, then
read the module's own contract and the existing implementation before editing.
Use [.github/workflows/ci.yml](.github/workflows/ci.yml) for the current verification
commands and feature combinations.

For UI and layout work, also read
[the UI layout skill](.claude/skills/ui-layout/SKILL.md). For release documentation,
read [the release documentation skill](.claude/skills/release-docs/SKILL.md).

Keep the operating rules in their existing source. Do not duplicate them here or
hand-edit the generated rules inside `CLAUDE.md`. This file provides instruction
discovery; it does not change the project's rules or authorize any action.

## Longwave fork handoff

This is the custom Nexus integration, not a replacement for upstream Nexus.
Check which branch and commit you actually have before investigating a bug:
the fork's default branch, published integration, local candidate, and
installed package can all differ. The Windows workspace handoff, when
available, is `docs/NEXUS_WORKSPACE.md` one directory above the Nexus checkout.
It records local-only work, builds, checksums, and remaining hardware checks.

### Baseline (2026-12-08)

- Previous published custom source: `codex/upstream-linux-20261111` at
  `a894da9de7a9a303e8e90909026bef340cd2c1cd` (1.24.0-longwave.16).
- Current source candidate: `codex/upstream-1251-integration`, the branch
  containing this handoff. The tested 1.25.1-longwave.19 source is
  `e6e96f3a17279e943b6513cfe1b86fe47bf5c4a0`; this handoff changes no code.
  It includes the upstream digital split/VFO B fix. Windows and Linux
  packages passed inspection and isolated startup; IC-7300 hardware
  acceptance is still pending. Source publication does not change what is
  installed or publish a release.
- Keep 1.26 beta on a separate evaluation branch. The stale receive-audio
  reporting fix is worth evaluating separately. The Linux headphone/stereo
  experiment remains paused and is not in the .19 candidate.

### Where to start

| Area | Entry points | Preserve and verify |
| --- | --- | --- |
| Longwave | [Desktop connector](src-tauri/src/longwave_log.rs), [client](crates/propagation/src/longwave.rs), [sync UI](ui/src/components/LongwaveSync.tsx) | Selected logbook, history sync, and guarded uploads without duplicates. Use test fixtures before a live server. |
| LAN browser panels | [HTTP server](src-tauri/src/observer_web.rs), [engine](crates/tempo-app/src/engine/observer.rs), [UI](ui/src/observer/) | Pairing persists and can be revoked. Spot tuning can change frequency/mode and fill a draft; it cannot arm or transmit. Test through the real socket and browser. |
| IC-7300 and audio | [CI-V broker](crates/tempo-audio/src/civ/broker.rs), [radio service](crates/tempo-audio/src/service.rs), [PipeWire monitor](crates/tempo-audio/src/pipewire_monitor.rs) | Tune toggles the internal tuner; ATU starts a tuning cycle. Preserve notch/PBT, desktop mic/PTT release, monitor volume, and split/Stop TX safety. |
| Updater and SSTV | [Desktop entry](src-tauri/src/lib.rs), [SSTV view](ui/src/components/SstvView.tsx) | Custom `-longwave.` builds stay off stock updates. On .19, keep the received-picture inset and the option that suppresses the generated callsign when it is already in the image. |

Start integrations from the intended custom baseline in a separate worktree.
Use an exact upstream tag, check overlap with the above areas, and keep working
packages and real station settings intact. Derive checks with `scripts/gates`;
use simulator/fixture tests first, then verify Windows and Linux packages in
disposable profiles. Distinguish simulation and startup from live hardware
and service checks. Never publish credentials, station logs, or personal
configuration. Publishing the docs does not authorize a source push or release.
