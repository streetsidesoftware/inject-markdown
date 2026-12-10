# YAML values files

## Why

Projects keep data and configuration in JSON and YAML files interchangeably. Values files can only be JSON, so a value kept in a YAML file can't be used to replace a placeholder. A maintainer has to copy it into a JSON file or pass it with `--value`, and the copy goes stale.

The goal is parity: a YAML file works wherever a JSON values file works, under the same rules. More data formats are an expected future enhancement, so the design leaves room for them.

## Design

The file's extension picks the parser. `.yaml` and `.yml`, in any letter case, are read as YAML. Every other file is read as JSON, as today, so no existing document changes. For a URL, the extension comes from its path.

`values.yaml` holds:

```yaml
name: my-package
version: 1.2.3
```

`install.md` holds `npm install {@ values.name @}@{@ values.version @}`. `README.md` injects it:

```markdown
<!--- @@inject: install.md#values-file=values.yaml --->
```

The injected text reads `npm install my-package@1.2.3`. The same file works with `--values-file values.yaml` and in the API's value declarations.

- Whatever the parser returns is used as is, as long as lookup can walk it and pull values out. From there, [template variables](../template-variables/README.md) apply unchanged: prefixes, precedence, per-leaf resolution, and errors.
- The prefix is derived as today, from the file name without its final extension. `config.yaml` and `config.yml` both give `config`.
- Nothing in the syntax names a format. A future format adds an extension, not new syntax.
- Messages and docs say "values file" where they say "JSON" today.

Out of scope for now:

- Indexing into arrays. It's a separate feature.
- Other formats, such as TOML, or JSON with comments.
- Values from a Markdown file's front matter. That's a new kind of value source, not a new file format.

## Open questions

- An explicit format option, for a YAML file without a YAML extension. It can be added later without breaking anything.

## Alternatives

- Reading every values file as YAML, since YAML accepts nearly all JSON: a JSON file with a duplicate key would stop working, and a file that is an error today, such as a `.txt` holding `abc123`, would quietly become a value.
