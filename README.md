# Classifarr release rehearsal

This repository holds a synthetic registry fixture for Classifarr release
engineering. The **Qualify isolated GHCR access** workflow runs by manual
dispatch on `main`. Before login the writer checks the dated production
package grant review against the exact workflow. The writer publishes a
small synthetic fixture to the private rehearsal package. A separate
read-only job checks the manifest SHA-256 by tag and digest, verifies that
its credential cannot start a fixture upload, and verifies anonymous pull
denial.

The fixture has its own package and workflow identity. The workflow uses
short-lived job tokens and does not run the fixture image. The package and
run tag are retained as evidence. Any future signing rehearsal requires a
separate workflow review.
