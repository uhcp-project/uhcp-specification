# Universal Human Communication Protocol

*Digitalizing the full spectrum of human communication.*

UHCP defines a shared, LLM-compatible digital format for representing and exchanging as many dimensions of human communication as possible. Draft 0.3 defines Communication JSON. It uses the spoken or written core text as the primary reference for annotations and also supports signals that stand on their own.

## Specification and schema

- [English specification](UHCP.en.md)
- [Deutsche Spezifikation](UHCP.de.md)
- [Communication JSON Schema for Draft 0.3](schema/communication.schema.json)

Use a JSON Schema Draft 2020-12 validator to check an individual message against the schema. Section 9 of the specification defines additional validity rules, including checks that compare annotation positions with the actual core text.

For an example architecture with a text-based LLM, specialized models, and adapters, see [UHCP in Practice](https://github.com/uhcp-project/uhcp-practice).

## Licensing

| Material | License |
|---|---|
| Specification text in English and German, including this README | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) |
| Machine-readable schema and JSON blocks identified in the specification, including the embedded schema and example messages | [MPL 2.0](LICENSES/MPL-2.0.txt) |
| [GitHub Actions workflow](.github/workflows/pages.yml), HTML generation scripts (`pages/build.mjs` and `pages/document.mjs`) and stylesheet (`pages/styles.css`) | [GNU General Public License v3.0 only](pages/LICENSES/GPL-3.0-only.txt) (`GPL-3.0-only`) |
| UHCP logo (`pages/assets/uhcp-logo.png`) and embedded copies | [Separate logo usage terms](pages/LOGO-USAGE.md) |

Use **Universal Human Cognition Project (UHCP)** for attribution. The [schema license notice](schema/communication.schema.json.license) accompanies the standalone JSON file.
