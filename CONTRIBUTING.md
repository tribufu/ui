# Contributing

This document defines the default contribution and coding rules for Tribufu projects. It applies equally to human
contributors and automated contributors, and to every kind of Tribufu software project, including frontend, backend,
mobile, desktop, game, embedded, infrastructure, tooling, libraries, and services.

For source code, the official conventions of the language, framework, platform, and standard tooling are authoritative.
Project-specific documentation and local configuration may define rules where that ecosystem leaves room for choice, but
must not replace its established conventions unless this document states an explicit Tribufu exception.

## Before You Start

- Read [README.md](README.md) and the relevant files under `docs/`.
- Inspect the local `.editorconfig`, formatter configuration, build configuration, and nearby source code.
- Check the repository license status (see [License](#license)) before copying, publishing, redistributing, or reusing
  code.
- Understand the existing project structure and conventions before introducing new patterns or abstractions.

## Formatting

All committed source code must follow the language or framework's standard style and be formatted with its standard
tooling when available.

- Treat the language or framework formatter, repository formatter configuration, and `.editorconfig` as authoritative,
  in that order when their responsibilities overlap.
- Follow the ecosystem convention for indentation, including its choice of tabs or spaces and indentation width.
- Preserve the configured line endings, encoding, final newline, whitespace, and other formatting rules.
- Run or apply the project-standard formatter to every changed file before submitting a change.
- Do not leave newly written or modified code unformatted, even when formatting is not part of the requested feature.
- Avoid formatting unrelated files or creating large formatting-only diffs as part of an unrelated change.

## Files and Type Declarations

Organize declarations and source files according to the language and framework conventions. Use one type per file,
multiple declarations per module, file names matching types, or other layouts only when that is the established pattern
for the ecosystem. Keep files cohesive, and do not group unrelated declarations merely because they are short.

## Naming

Use the naming conventions officially established by the project's language or framework. This applies to identifiers,
source file names, modules, packages, and other code-level constructs. Do not impose PascalCase or another shared
Tribufu naming scheme across different ecosystems.

The Tribufu-wide rules are limited to:

- Constants use `UPPER_SNAKE_CASE`.
- Repository names use `kebab-case`.
- Keys in project-defined configuration files use `snake_case`, regardless of the file format, including JSON, TOML, and
  INI. Configuration formats defined by a language, framework, platform, or tool instead follow that ecosystem's
  convention; for example, .NET `appsettings.json` keys use PascalCase.
- Environment variable names use `UPPER_SNAKE_CASE`, regardless of the project's language or framework.
- C and C++ identifiers use a C#-inspired convention: namespaces, types, enums, functions, methods, properties, and
  public fields use PascalCase; local variables and parameters use camelCase; private fields use `_camelCase`; constants
  and static variables use `UPPER_SNAKE_CASE`.
- In PascalCase and camelCase identifiers, acronyms and initialisms are treated as ordinary words rather than written in
  all capitals; use `HttpClient` instead of `HTTPClient`.
- Public C APIs retain a project prefix such as `TBF_` or `MTK_` to avoid symbol and type collisions; the identifier
  after the prefix follows the C/C++ convention above.

The C and C++ exception applies only to identifiers in source code. It does not change repository folder names. Preserve
established nearby naming when working in legacy code unless the task explicitly includes standardizing that area.

## Repository Layout

Use the existing repository layout first. When a language, framework, platform, or tool prescribes a layout, follow it.
Otherwise, use these lower-case shared folders when applicable:

- `assets/` for source assets, schemas, and packaged content.
- `config/` for default configuration.
- `docs/` for project-specific documentation.
- `examples/` for examples and sample projects.
- `plugins/` for first-party or bundled plugins.
- `scripts/` for project automation.
- `src/` for source code.
- `vendor/` for external dependencies and submodules.

Do not edit `vendor/` dependencies to work around integration issues unless the dependency itself is the explicit target
of the change. Prefer fixes in project code, build files, adapters, presets, or wrapper configuration.

## Code Design

Tribufu favors direct, maintainable code over unnecessary abstraction.

- Keep changes small, cohesive, and scoped to the problem being solved.
- Keep functions and methods readable and focused without fragmenting straightforward logic into many tiny helpers.
- Put reusable logic in the module, component, package, or shared layer where it naturally belongs.
- Prefer clear ownership, explicit data flow, and small public APIs.
- Reuse existing project abstractions and utilities before creating new ones.
- Do not add layers, wrappers, interfaces, factories, managers, services, repositories, or other abstractions without a
  concrete architectural or testing reason.
- Avoid unrelated refactors, renames, cleanup, or style changes in the same contribution.
- Preserve backward compatibility unless the change is intentionally breaking.
- Follow platform-appropriate patterns rather than forcing conventions from one project type or language onto another.

## Dependencies

Prefer the standard library, platform APIs, existing project utilities, and already-approved dependencies before adding
something new.

When adding or upgrading a dependency:

- Confirm that it is necessary for the requested functionality.
- Prefer mature dependencies that fit the project's language and ecosystem.
- Check license compatibility with the repository.
- Avoid adding overlapping libraries that solve a problem already covered by the project stack.
- Update [CREDITS.md](CREDITS.md) when attribution or the significance of the dependency requires it.

## Generated and External Code

- Do not manually restyle or refactor generated code unless the generation workflow explicitly expects it.
- Prefer changing the generator, schema, template, or configuration when generated output needs to change.
- Keep third-party and vendored source changes isolated and intentional.
- Do not copy external code into the repository without checking its license and attribution requirements.

## Commits

- Use [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<scope>): <description>`.
- Common types: `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
- Write the description in the imperative mood ("add", not "added" or "adds").
- Keep each commit scoped to one logical change; do not mix unrelated changes in the same commit.
- Reference the related issue or task ID when one exists.

## Pull Requests

- Keep PRs scoped to a single task or change, matching the scope rules in [AGENTS.md](AGENTS.md).
- Title follows the same convention as commits (`<type>(<scope>): <description>`).
- Description should state what changed, why, and link the originating issue or task.
- Note any manual verification performed, and whether the change was deployed/checked on a staging or homologation
  environment, if the project has one.
- Do not claim something was tested or validated unless it actually was.

## Documentation

Update documentation when a contribution changes:

- Setup, build, development, formatting, or test commands.
- Project layout or repository conventions.
- Architecture or module boundaries.
- Manifests, configuration, environment variables, or schemas.
- Public APIs, integrations, protocols, or user-visible behavior.
- License, attribution, or dependency credits.

Documentation should be concise, practical, accurate, and maintainable.

## Verification

A contribution is not complete until the changed code has been reasonably verified.

- Format all changed files using the repository-standard tooling.
- Run the narrowest useful checks first.
- Run broader build, lint, static-analysis, type-check, test, packaging, or validation commands when the affected scope
  justifies them.
- Use the commands and tooling defined by the repository rather than inventing replacement workflows.
- Inspect the final diff for accidental changes, debug output, temporary code, stale comments, and unrelated formatting.

If a validation step cannot be run, state that clearly in the contribution notes rather than assuming it passes.

## License

Do not assume a Tribufu repository is open source.

- If the repository has `COPYRIGHT.txt` and no explicit open source license, treat it as proprietary.
- If `LICENSE`, `LICENSE.txt`, or `LICENSE.md` exists, read and follow it.
- If copyright, license, and repository documentation appear to conflict, do not publish, copy, redistribute, or
  relicense the affected code until the conflict is resolved.

## Review

Reviews should prioritize:

- Correctness.
- Maintainability and clarity.
- Consistency with the repository and these contribution rules.
- Appropriate test and validation coverage.
- Compatibility and migration impact.
- Security and data-handling implications when relevant.
- License and attribution impact.

Style feedback should reference repository configuration, this document, project-specific documentation, or established
local precedent.
