# Agents Guidelines

These instructions apply to every AI coding agent working in a Tribufu repository. Shared contribution, coding, naming,
layout, dependency, documentation, and license rules live in [CONTRIBUTING.md](CONTRIBUTING.md) and are not repeated
here.

## Required Reading

Before making changes:

1. Read [README.md](README.md) to understand the project purpose, setup, and repository-specific guidance.
2. Read [CONTRIBUTING.md](CONTRIBUTING.md) in full and follow it as the source of truth for all contribution, coding,
   formatting, naming, design, dependency, commit, pull request, documentation, and license rules.
3. Read relevant project documentation under `docs/`, when present.
4. Inspect the local `.editorconfig`, formatter configuration, build files, and nearby code when necessary to implement
   the requested change correctly.
5. Check the repository's license status as described in [CONTRIBUTING.md](CONTRIBUTING.md#license) before copying,
   publishing, redistributing, or reusing code.

For code style and naming, follow the language, framework, platform, and tooling conventions and the explicit exceptions
in [CONTRIBUTING.md](CONTRIBUTING.md).

## Task Scope

The user's request defines the scope. Make only the smallest changes needed to complete it correctly, and do not add
adjacent improvements, refactors, cleanup, tests, tooling, or documentation unless required. Leave unrelated issues
unchanged; mention one only when materially relevant.

Inspection and research needed to understand the task are allowed, but do not modify or operate on unrelated code,
systems, services, or infrastructure. When multiple solutions are valid, choose the smallest one consistent with the
project and [CONTRIBUTING.md](CONTRIBUTING.md).

## Execution Restrictions

Unless explicitly requested, do not create or run infrastructure, services, containers, databases, temporary projects,
helper programs, custom validation, test fixtures, or debugging instrumentation. Do not install or download tools,
dependencies, SDKs, binaries, source code, or test data solely for validation, and do not change the environment merely
to make a check pass.

Do not access or modify external services, cloud resources, databases, DNS, CI, deployment environments, or production
systems unless the task requires it. Do not create artifacts whose only purpose is proving the implementation works or
turn a scoped task into a repository audit.

## Working Rules

- Preserve existing behavior unless the task explicitly requires changing it.
- Preserve the existing architecture unless the task explicitly requires changing it.
- Do not change public APIs, database schemas, serialized formats, configuration contracts, network protocols, or
  persistent data unless required by the task.
- Keep temporary files, local caches, build output, environment-specific files, generated diagnostics, and other local
  artifacts out of commits unless the repository explicitly tracks them.
- Do not modify files merely to eliminate warnings or diagnostics unrelated to the requested task.

Code design, abstraction, dependency, vendor, and generated-file rules are defined in [CONTRIBUTING.md](CONTRIBUTING.md)
and apply here without repetition.

## Validation

Validation must be proportional. After making changes, run at most one obvious, existing project build or equivalent
check, using a command documented by the repository or already defined in its project files. Do not invent validation,
run exploratory suites, repeat commands merely for confidence, or perform external requests solely to verify behavior.

If no suitable check exists or it requires additional setup, skip it and report that fact. If it fails for an unrelated
reason, report the failure and stop unless resolving it is necessary for the requested task.

## Tests

Add or modify tests only when the user explicitly requests them, the task targets tests, or an intentional contract
change requires the minimum corresponding update to existing tests. Do not expand coverage or add fixtures, mocks, test
utilities, or integration environments otherwise.

## Final Review

Before finishing:

- Review only the files changed as part of the task.
- Ensure the requested behavior was implemented.
- Ensure no accidental unrelated changes remain.
- Remove temporary code or debugging output introduced during implementation.
- Ensure changed files follow [CONTRIBUTING.md](CONTRIBUTING.md), including formatting.
- Optionally run the single basic validation described above.

Do not turn final review into a new investigation or continue changing the project after the task is complete merely to
increase confidence.

In the final response, briefly state:

- what was changed;
- the basic validation command that was run, if any;
- any validation that could not be run, when relevant.

Do not claim that something was tested, validated, compiled, or verified unless that action was actually performed.

<!-- CODEGRAPH_START -->

## CodeGraph

In repositories indexed by CodeGraph (a `.codegraph/` directory exists at the repo root), reach for it BEFORE grep/find
or reading files when you need to understand or locate code:

- **MCP tool** (when available): `codegraph_explore` answers most code questions in one call — the relevant symbols'
  verbatim source plus the call paths between them, including dynamic-dispatch hops grep can't follow. Name a file or
  symbol in the query to read its current line-numbered source. If it's listed but deferred, load it by name via tool
  search.
- **Shell** (always works): `codegraph explore "<symbol names or question>"` prints the same output.

If there is no `.codegraph/` directory, skip CodeGraph entirely — indexing is the user's decision.

<!-- CODEGRAPH_END -->
