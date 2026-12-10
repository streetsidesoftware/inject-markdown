# Template variables — directive-level sources

## Inline values

<!--- @@inject-code: snippet-bare.txt#values=version:1.2.3 --->

## Values file, auto-derived prefix

<!--- @@inject-code: snippet-prefixed.txt#values-file=data.json --->

## Values file, explicit prefix

<!--- @@inject-code: snippet-pkg-prefixed.txt#values-file=pkg:data.json --->

## Values file in YAML

<!--- @@inject-code: snippet-prefixed.txt#values-file=data.yaml --->

## Values file, root merge

<!--- @@inject-code: snippet-bare.txt#values-file=:data.json --->

## The newest declaration wins: values-file after values

<!--- @@inject-code: snippet-bare.txt#values=version:9.9.9&values-file=:data.json --->

## The newest declaration wins: value after values-file

<!--- @@inject-code: snippet-bare.txt#values-file=:data.json&value=version:9.9.9 --->

## Not opted in: placeholder text passes through untouched

<!--- @@inject-code: snippet-bare.txt --->

## Opted in via bare vars, name undefined anywhere

<!--- @@inject-code: unresolved.txt#vars --->

## Non-scalar value is unresolved

<!--- @@inject-code: snippet-bare.txt#values-file=:nested.json --->

## Markdown injection substitutes inside prose, inline code, and fenced code

<!--- @@inject: markdown-snippet.md#values=version:2.0.0 --->
