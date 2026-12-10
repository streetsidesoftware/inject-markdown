# Changelog

## [6.4.0](https://github.com/streetsidesoftware/inject-markdown/compare/v6.3.0...v6.4.0) (2026-12-10)


### Features

* read values files written in YAML ([#953](https://github.com/streetsidesoftware/inject-markdown/issues/953)) ([95f84b2](https://github.com/streetsidesoftware/inject-markdown/commit/95f84b2cbe33dc49236c8e26e63f7e494e3e0665))
* update markdown-toolkit to 2.0.0 ([#931](https://github.com/streetsidesoftware/inject-markdown/issues/931)) ([4937a94](https://github.com/streetsidesoftware/inject-markdown/commit/4937a94d5c7af3b59ea29f251f5603e54ad24d6a))


### Bug Fixes

* add substitutePlaceholders(), blockText() and blockPlaceholder() to the Markdown builders ([#924](https://github.com/streetsidesoftware/inject-markdown/issues/924)) ([c68fe20](https://github.com/streetsidesoftware/inject-markdown/commit/c68fe20fb25f688f9112b3184a87274badf0e280))
* add the missing parse() to the Markdown builders ([#921](https://github.com/streetsidesoftware/inject-markdown/issues/921)) ([d1faa74](https://github.com/streetsidesoftware/inject-markdown/commit/d1faa7416411bf1f86ea2ad07585860cec056787))
* fail a remote injection on an HTTP error response ([#948](https://github.com/streetsidesoftware/inject-markdown/issues/948)) ([467173f](https://github.com/streetsidesoftware/inject-markdown/commit/467173f50f3cf6332f71a5ddce79720e3dbe2aba))
* fail the run when a Markdown file can't be read ([#949](https://github.com/streetsidesoftware/inject-markdown/issues/949)) ([bfdd9b6](https://github.com/streetsidesoftware/inject-markdown/commit/bfdd9b68362645e7b3b6b70d0d4309cc7a5079f1))
* keep a placeholder on its own line, and add horizontalRule(), in the Markdown builders ([#925](https://github.com/streetsidesoftware/inject-markdown/issues/925)) ([1072b93](https://github.com/streetsidesoftware/inject-markdown/commit/1072b93478d4c23ba4d83c6ea65e0b7d258442d7))
* shorten and reorder the CLI help ([#957](https://github.com/streetsidesoftware/inject-markdown/issues/957)) ([ba40ae0](https://github.com/streetsidesoftware/inject-markdown/commit/ba40ae073cf19dcddd7f28322c68b11e2d860ec6))

## [6.3.0](https://github.com/streetsidesoftware/inject-markdown/compare/v6.2.1...v6.3.0) (2026-10-25)


### Features

* add --no-directives for files written to --output-dir ([#915](https://github.com/streetsidesoftware/inject-markdown/issues/915)) ([db2256a](https://github.com/streetsidesoftware/inject-markdown/commit/db2256a0cebb422511e173cffcde13718252a9c7))
* experimental Markdown builders in inject-markdown/markdown ([#911](https://github.com/streetsidesoftware/inject-markdown/issues/911)) ([482dee7](https://github.com/streetsidesoftware/inject-markdown/commit/482dee7910e3b49238ea0343335be70b4550e19e))

## [6.2.1](https://github.com/streetsidesoftware/inject-markdown/compare/v6.2.0...v6.2.1) (2026-10-20)


### Bug Fixes

* correct and fill in the template variables guide ([#888](https://github.com/streetsidesoftware/inject-markdown/issues/888)) ([d4fe8c7](https://github.com/streetsidesoftware/inject-markdown/commit/d4fe8c719d96d73260afd8a35ebf6b12f78500a8))
* **deps:** replace globby with tinyglobby to drop vulnerable braces ([#900](https://github.com/streetsidesoftware/inject-markdown/issues/900)) ([fd75f72](https://github.com/streetsidesoftware/inject-markdown/commit/fd75f72974dcca32f011e797e844b57541248c60))

## [6.2.0](https://github.com/streetsidesoftware/inject-markdown/compare/v6.1.0...v6.2.0) (2026-10-08)


### Features

* add a typed API to inject files without the CLI ([#869](https://github.com/streetsidesoftware/inject-markdown/issues/869)) ([bbb2c70](https://github.com/streetsidesoftware/inject-markdown/commit/bbb2c709c6d0ad8ed2cd88c6352db94aefaaa368))


### Bug Fixes

* Wrap help in narrow terminals and respect COLUMNS ([#876](https://github.com/streetsidesoftware/inject-markdown/issues/876)) ([1a0105e](https://github.com/streetsidesoftware/inject-markdown/commit/1a0105e0c23fb02a9e38f71c25dee42265400541))

## [6.1.0](https://github.com/streetsidesoftware/inject-markdown/compare/v6.0.0...v6.1.0) (2026-09-23)


### Features

* `#html-table` emits an HTML table with Markdown cells ([#834](https://github.com/streetsidesoftware/inject-markdown/issues/834)) ([18bdf71](https://github.com/streetsidesoftware/inject-markdown/commit/18bdf715503bc790fc0fe992982ea4571da08eb3))
* `#markdown` renders inline Markdown in table cells ([#833](https://github.com/streetsidesoftware/inject-markdown/issues/833)) ([249df26](https://github.com/streetsidesoftware/inject-markdown/commit/249df268bad6871c5e4a041f889eaadcce026fe5))
* `header-rows` and the `start-row`/`end-row`/`num-rows` row window for tables ([#838](https://github.com/streetsidesoftware/inject-markdown/issues/838)) ([a393b74](https://github.com/streetsidesoftware/inject-markdown/commit/a393b7430186677180236e8c19e40e0f3e4ad8ce))
* `inject-table` directive accepts a JSON array of objects ([#839](https://github.com/streetsidesoftware/inject-markdown/issues/839)) ([f1b23bd](https://github.com/streetsidesoftware/inject-markdown/commit/f1b23bdea3925b41ee06faf161e659b614838090))
* declaration-order value precedence and `value=` ([#845](https://github.com/streetsidesoftware/inject-markdown/issues/845)) ([126881a](https://github.com/streetsidesoftware/inject-markdown/commit/126881a9731db6f67f370d37eef09eadf3b11872))
* rebase relative links in injected Markdown ([#841](https://github.com/streetsidesoftware/inject-markdown/issues/841)) ([bf9664f](https://github.com/streetsidesoftware/inject-markdown/commit/bf9664fd94f7e3c1863bc2898fb6a8f03a6049fa))

## [6.0.0](https://github.com/streetsidesoftware/inject-markdown/compare/v5.0.3...v6.0.0) (2026-09-23)


### ⚠ BREAKING CHANGES

* enforce injection root boundary for local @@inject file reads ([#814](https://github.com/streetsidesoftware/inject-markdown/issues/814))
* add --inject-only to rewrite only the injected spans ([#806](https://github.com/streetsidesoftware/inject-markdown/issues/806))

### Features

* add --inject-only to rewrite only the injected spans ([#806](https://github.com/streetsidesoftware/inject-markdown/issues/806)) ([a720cfe](https://github.com/streetsidesoftware/inject-markdown/commit/a720cfece85cf629386535c06c3bc297b67f52fe))
* Add table generation ([#800](https://github.com/streetsidesoftware/inject-markdown/issues/800)) ([3fafdff](https://github.com/streetsidesoftware/inject-markdown/commit/3fafdffdecac1633ee20175da0ce08ae953de35f))
* detect and preserve the source file's Markdown style ([#803](https://github.com/streetsidesoftware/inject-markdown/issues/803)) ([eab6723](https://github.com/streetsidesoftware/inject-markdown/commit/eab6723c18c12feb3b3d81635e6aeb1811dce4cc))
* enforce injection root boundary for local `@@inject` file reads ([#814](https://github.com/streetsidesoftware/inject-markdown/issues/814)) ([355a451](https://github.com/streetsidesoftware/inject-markdown/commit/355a451a2381161fcb84ecc439e42732da680e2f))
* prefix grammar, Windows drive letters, value-alias, and repeated hash keys (ADR-0009/0010/0011) ([#823](https://github.com/streetsidesoftware/inject-markdown/issues/823)) ([05a55b4](https://github.com/streetsidesoftware/inject-markdown/commit/05a55b41440c6b0f86b2d306ad875bd77b0572a2))
* template variable substitution ({@ name @} placeholders) ([#816](https://github.com/streetsidesoftware/inject-markdown/issues/816)) ([ae39663](https://github.com/streetsidesoftware/inject-markdown/commit/ae3966308b450340aa62d27bbb02a645d92fd1a6))


### Bug Fixes

* harden the injection-root boundary (TOCTOU, silent rejection, existence oracle) ([#818](https://github.com/streetsidesoftware/inject-markdown/issues/818)) ([89ca39c](https://github.com/streetsidesoftware/inject-markdown/commit/89ca39c64f78a2d22f5525a32653e62a31f3bacf))
* preserve `---` thematic breaks instead of rewriting to `***` ([#802](https://github.com/streetsidesoftware/inject-markdown/issues/802)) ([e48d38e](https://github.com/streetsidesoftware/inject-markdown/commit/e48d38edf64ff3b4ab99ca0b2a24188d9614eb7b))

## [5.0.3](https://github.com/streetsidesoftware/inject-markdown/compare/v5.0.2...v5.0.3) (2026-08-25)


### Bug Fixes

* Fix issue with frontmatter getting changed ([#779](https://github.com/streetsidesoftware/inject-markdown/issues/779)) ([810ff00](https://github.com/streetsidesoftware/inject-markdown/commit/810ff00bc71144bcd55943d9891e603cd149127f))

## [5.0.2](https://github.com/streetsidesoftware/inject-markdown/compare/v5.0.1...v5.0.2) (2026-08-22)


### Bug Fixes

* Try publishing again ([#773](https://github.com/streetsidesoftware/inject-markdown/issues/773)) ([895c118](https://github.com/streetsidesoftware/inject-markdown/commit/895c1187a67d8323bdb6907d1879b10547abbabc))

## [5.0.1](https://github.com/streetsidesoftware/inject-markdown/compare/v5.0.0...v5.0.1) (2026-08-22)

* Work on NPM signing.


### Miscellaneous Chores

* release 5.0.1 ([#771](https://github.com/streetsidesoftware/inject-markdown/issues/771)) ([4710bfb](https://github.com/streetsidesoftware/inject-markdown/commit/4710bfb1f17a69e28f2df5dd1cb16a5cfd85e8e0))

## [5.0.0](https://github.com/streetsidesoftware/inject-markdown/compare/v4.0.0...v5.0.0) (2026-08-22)


### ⚠ BREAKING CHANGES

* Require Node 22 or newer ([#766](https://github.com/streetsidesoftware/inject-markdown/issues/766))

### Features

* Require Node 22 or newer ([#766](https://github.com/streetsidesoftware/inject-markdown/issues/766)) ([972af18](https://github.com/streetsidesoftware/inject-markdown/commit/972af18fb3a0de0813c892e0249f640bf3b691c8))

## [4.0.0](https://github.com/streetsidesoftware/inject-markdown/compare/v3.1.4...v4.0.0) (2025-06-30)


### ⚠ BREAKING CHANGES

* Require node 20 and above ([#619](https://github.com/streetsidesoftware/inject-markdown/issues/619))

### Features

* Require node 20 and above ([#619](https://github.com/streetsidesoftware/inject-markdown/issues/619)) ([b3f7f5e](https://github.com/streetsidesoftware/inject-markdown/commit/b3f7f5e14eb4fe78a170600c149eda8eb6717808))

## [3.1.4](https://github.com/streetsidesoftware/inject-markdown/compare/v3.1.3...v3.1.4) (2024-11-09)


### Bug Fixes

* Update repo url ([9c4d004](https://github.com/streetsidesoftware/inject-markdown/commit/9c4d004d7701224bff8115afbea9f9fb47ad412c))

## [3.1.3](https://github.com/streetsidesoftware/inject-markdown/compare/v3.1.2...v3.1.3) (2024-11-09)


### Bug Fixes

* fix package signing ([a40afe3](https://github.com/streetsidesoftware/inject-markdown/commit/a40afe38bac1ba9b7e174f3aab2e633e99860083))

## [3.1.2](https://github.com/streetsidesoftware/inject-markdown/compare/v3.1.1...v3.1.2) (2024-11-09)


### Bug Fixes

* Sign releases ([42ae9a3](https://github.com/streetsidesoftware/inject-markdown/commit/42ae9a39a304deeea7ffa1c99658037568a2ff1e))

## [3.1.1](https://github.com/streetsidesoftware/inject-markdown/compare/v3.1.0...v3.1.1) (2024-11-09)


### Bug Fixes

* Add exports ([#426](https://github.com/streetsidesoftware/inject-markdown/issues/426)) ([b420621](https://github.com/streetsidesoftware/inject-markdown/commit/b4206218a0ba2fc3d03bf1372b78b5002435fb99))
* Update test.yml ([#412](https://github.com/streetsidesoftware/inject-markdown/issues/412)) ([1f0eaf4](https://github.com/streetsidesoftware/inject-markdown/commit/1f0eaf40b8dfb38f89098202dada53469fc0a235))

## [3.1.0](https://github.com/streetsidesoftware/inject-markdown/compare/v3.0.0...v3.1.0) (2024-07-04)


### Features

* Make the end file name optional ([#312](https://github.com/streetsidesoftware/inject-markdown/issues/312)) ([8456bf2](https://github.com/streetsidesoftware/inject-markdown/commit/8456bf28a8b8b2694a52a956cb2da70f4671e2b1))

## [3.0.0](https://github.com/streetsidesoftware/inject-markdown/compare/v2.1.0...v3.0.0) (2024-01-21)


### ⚠ BREAKING CHANGES

* Require Node 18 ([#164](https://github.com/streetsidesoftware/inject-markdown/issues/164))

### Features

* Require Node 18 ([#164](https://github.com/streetsidesoftware/inject-markdown/issues/164)) ([7386e87](https://github.com/streetsidesoftware/inject-markdown/commit/7386e87a303ca48dab7159f853c3bcd08df8b865))

## [2.1.0](https://github.com/streetsidesoftware/inject-markdown/compare/v2.0.0...v2.1.0) (2023-10-16)


### Features

* Update `remark` to 15 ([#82](https://github.com/streetsidesoftware/inject-markdown/issues/82)) ([b623925](https://github.com/streetsidesoftware/inject-markdown/commit/b623925f0662f123476bb845c6568a48e43dbfa8))

## [2.0.0](https://github.com/streetsidesoftware/inject-markdown/compare/v1.5.0...v2.0.0) (2023-07-20)


### ⚠ BREAKING CHANGES

* Update to Node 16

### Features

* Update to Node 16 ([2cdf96d](https://github.com/streetsidesoftware/inject-markdown/commit/2cdf96dc12850064a60a55769829bcef5a71300f))

## [1.5.0](https://github.com/streetsidesoftware/inject-markdown/compare/v1.4.0...v1.5.0) (2023-01-29)


### Features

* Support injecting as a Block Quote ([#28](https://github.com/streetsidesoftware/inject-markdown/issues/28)) ([3717d3f](https://github.com/streetsidesoftware/inject-markdown/commit/3717d3f58dcc97a4656d5c5815350ea8b3286523))

## [1.4.0](https://github.com/streetsidesoftware/inject-markdown/compare/v1.3.0...v1.4.0) (2023-01-29)


### Features

* Support GitHub Flavored Markdown ([#24](https://github.com/streetsidesoftware/inject-markdown/issues/24)) ([71b9042](https://github.com/streetsidesoftware/inject-markdown/commit/71b9042148383fd8f690ff98ff56d09860d45c64))

## [1.3.0](https://github.com/streetsidesoftware/inject-markdown/compare/v1.2.0...v1.3.0) (2023-01-03)


### Features

* `--dry-run` ([1effd32](https://github.com/streetsidesoftware/inject-markdown/commit/1effd32370bcd07e65e66b5dbdce27a3bcae16e2))
* `--dry-run` ([#20](https://github.com/streetsidesoftware/inject-markdown/issues/20)) ([15ad5f4](https://github.com/streetsidesoftware/inject-markdown/commit/15ad5f4a4a4538c2c14d467dc65393fb493e3ba2))


### Bug Fixes

* Output a summary ([#16](https://github.com/streetsidesoftware/inject-markdown/issues/16)) ([3bdae41](https://github.com/streetsidesoftware/inject-markdown/commit/3bdae41968ce04796e4b3be25dd876430202fcd1))

## [1.2.0](https://github.com/streetsidesoftware/inject-markdown/compare/v1.1.1...v1.2.0) (2023-01-02)


### Features

* inject https urls and content from GitHub blobs. ([#14](https://github.com/streetsidesoftware/inject-markdown/issues/14)) ([7bfa896](https://github.com/streetsidesoftware/inject-markdown/commit/7bfa8966520813aa4673c41ce2beab4512c8d8b0))


### Bug Fixes

* improve handling of injections and add README.md examples ([#12](https://github.com/streetsidesoftware/inject-markdown/issues/12)) ([d7de2f5](https://github.com/streetsidesoftware/inject-markdown/commit/d7de2f5fe5f894df712c71d05eb3450ead944e73))

## [1.1.1](https://github.com/streetsidesoftware/inject-markdown/compare/v1.1.0...v1.1.1) (2022-12-31)


### Bug Fixes

* Fix publish step ([ffff211](https://github.com/streetsidesoftware/inject-markdown/commit/ffff2119b48badd43306d873178e30544579970d))

## [1.1.0](https://github.com/streetsidesoftware/inject-markdown/compare/v1.0.0...v1.1.0) (2022-12-31)


### Features

* Support injecting code blocks ([#8](https://github.com/streetsidesoftware/inject-markdown/issues/8)) ([95b49ab](https://github.com/streetsidesoftware/inject-markdown/commit/95b49ab69bc735288e71e3d4bc312f631e510b46))

## 1.0.0 (2022-12-31)


### ⚠ BREAKING CHANGES

* Initial Release ([#7](https://github.com/streetsidesoftware/inject-markdown/issues/7))

### Features

* Initial Release ([#7](https://github.com/streetsidesoftware/inject-markdown/issues/7)) ([05fe129](https://github.com/streetsidesoftware/inject-markdown/commit/05fe129314f98a0db02d926d0e80c017767901fb))


### Bug Fixes

* Add a README and format output. ([#5](https://github.com/streetsidesoftware/inject-markdown/issues/5)) ([c87e31a](https://github.com/streetsidesoftware/inject-markdown/commit/c87e31a1e187947fe5461456656a967737d66078))
* add support for verbose, silent, and color ([#4](https://github.com/streetsidesoftware/inject-markdown/issues/4)) ([e72f4db](https://github.com/streetsidesoftware/inject-markdown/commit/e72f4db22c39d49c3f814b6a3536776b6d75c294))
