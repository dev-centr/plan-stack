<div align="center">

<a href="https://github.com/dev-centr/plan-stack/graphs/contributors"><img src="https://img.shields.io/github/contributors/dev-centr/plan-stack.svg?style=for-the-badge" alt="Contributors"></a>
<a href="https://github.com/dev-centr/plan-stack/network/members"><img src="https://img.shields.io/github/forks/dev-centr/plan-stack.svg?style=for-the-badge" alt="Forks"></a>
<a href="https://github.com/dev-centr/plan-stack/stargazers"><img src="https://img.shields.io/github/stars/dev-centr/plan-stack.svg?style=for-the-badge" alt="Stargazers"></a>
<a href="https://github.com/dev-centr/plan-stack/issues"><img src="https://img.shields.io/github/issues/dev-centr/plan-stack.svg?style=for-the-badge" alt="Issues"></a>
<a href="https://github.com/dev-centr/plan-stack/blob/main/LICENSE"><img src="https://img.shields.io/github/license/dev-centr/plan-stack.svg?style=for-the-badge" alt="MIT License"></a>

# plan-stack

Schedule columns for [interagent-coordinator](https://github.com/dev-centr/interagent-coordinator). Each session is a column of waits, and the height of a step is the estimate.

[Architecture](docs/architecture.md) · [Changelog](CHANGELOG.adoc) · [wait-hub](https://github.com/dev-centr/wait-hub) · [harness](https://github.com/dev-centr/harness)

</div>

<details>
<summary>Table of contents</summary>

- [About](#about)
- [Getting started](#getting-started)
- [CLI](#cli)
- [UI model](#ui-model)
- [Related](#related)
- [License](#license)

</details>

## About

Most agent wall-clock time is waiting on CI or other remote work. This program draws those waits: phases stack top to start and bottom to end, and the cell height is the estimated wait. When an estimate breaks, dependents show a recalculating state, then new steps animate into the gap.

The plan itself is `interagent-coordinator` in the [interagent-coordinator](https://github.com/dev-centr/interagent-coordinator) repository. `interagent-coordinator plan` is the tree. `interagent-coordinator schedule wait` writes the wait on a step. This process keeps JSON files when that database is not running. Those files are its copy of the schedule. They are not the [routine ledger](https://github.com/dev-centr/agent-rules/blob/main/docs/modules/agent-rules/pages/design/routine-ledger.adoc). The routine ledger is recurring work in git.

This is not [wait-hub](https://github.com/dev-centr/wait-hub). wait-hub is the atomic wait/event bus. A phase may name a wait-hub id for completion. See [ADR 0001](docs/adr/0001-not-wait-hub.md).

<p align="right">(<a href="#plan-stack">back to top</a>)</p>

## Getting started

Prerequisites: Node 20+.

```powershell
git clone https://github.com/dev-centr/plan-stack.git "$env:CODE_ROOT\github.com\dev-centr\plan-stack"
cd "$env:CODE_ROOT\github.com\dev-centr\plan-stack"
node bin/plan-stackd.js --write-config --code-root $env:CODE_ROOT
node bin/plan-stackd.js --serve
```

IPC + UI: `http://127.0.0.1:17358` (wait-hub uses `17357`).

In another shell:

```powershell
node bin/plan-stack.js seed
node bin/plan-stack.js overview
```

Artifacts (machine-local, not committed):

| Path | Role |
| --- | --- |
| `$CODE_ROOT/plan-stack.config.json` | Port, paths, wait-hub URL |
| `$CODE_ROOT/plan-stack.status.json` | Summary for trays / harness |
| `$CODE_ROOT/plan-stack.events.jsonl` | Append-only events |
| `$CODE_ROOT/plan-stack/plans/*.json` | Per-session plans |

<p align="right">(<a href="#plan-stack">back to top</a>)</p>

## CLI

```powershell
node bin/plan-stack.js health
node bin/plan-stack.js upsert --harness devcentr-harness --session s1 --title "My session"
node bin/plan-stack.js complete <planId> <phaseId>
```

Harness client id example: `devcentr-harness`.

<p align="right">(<a href="#plan-stack">back to top</a>)</p>

## UI model

| Layer | Meaning |
| --- | --- |
| Window | One harness |
| Column | One agent session (h-scroll) |
| Stack cell | One phase; height ∝ `estimatedWaitMs` |

Dock the same overview inside [DevCentr harness](https://github.com/dev-centr/harness) as a cross-cutting panel (not a Linear/Grid/Tree peer). Teaching demo: [HCI-Nerdz plan-stack](https://hci-nerdz.github.io/plan-stack/).

<p align="right">(<a href="#plan-stack">back to top</a>)</p>

## Related

- [interagent-coordinator](https://github.com/dev-centr/interagent-coordinator) — `interagent-coordinator plan` and `interagent-coordinator schedule`. A column points at a plan node; this view keeps the estimate
- [wait-hub](https://github.com/dev-centr/wait-hub) — wait-for-completion bus
- [harness](https://github.com/dev-centr/harness) — desk modes + plan-queue dock
- [hive-watch](https://github.com/dev-centr/hive-watch) — hive remotes status
- [HCI-Nerdz plan-stack demo](https://hci-nerdz.github.io/plan-stack/) — interactive explainer

<p align="right">(<a href="#plan-stack">back to top</a>)</p>

## License

MIT — see [LICENSE](LICENSE).

## Contact

Dev-Centr — [github.com/dev-centr](https://github.com/dev-centr)
