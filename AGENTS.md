# Coding-agent instructions

**The owner alone handles Git and publication.** Work in the current checkout.
Never create, switch, rename or delete branches or worktrees. Never stage,
commit, stash, reset, cherry-pick, merge, rebase, push, open a pull request,
trigger a deployment or publish changes. Leave edits for the owner to review.
Read-only Git inspection and local validation are allowed.

Follow [CLAUDE.md](CLAUDE.md) for this repository's product constraints, documentation policy, file map, and verification requirements. Those instructions apply to every coding agent, regardless of tool or model.

In particular, treat `docs/design/` as part of the implementation: update the relevant design document whenever a code or configuration change affects a documented decision, and record material decisions in `docs/design/decisions.md`.
