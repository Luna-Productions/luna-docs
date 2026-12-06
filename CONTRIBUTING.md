# Contributing to Luna Docs

## The one rule

Documentation must match evidence.

Before changing a status, point at the thing that proves it: a merged pull
request, a passing workflow, a released artefact, a document in the project
repository. If the evidence is a roadmap entry, the status is "in development",
not "shipped".

## Status vocabulary

| Label | Meaning |
| --- | --- |
| **Shipped** | Released and usable by someone outside the organisation. |
| **In development** | Working code exists, interfaces may change. |
| **Experimental** | Exists, measured, explicitly not recommended. |
| **Paused** | Work stopped; the repository says why. |
| **Private** | Not public, and no public release is authorised. |
| **Planned** | Specified or scaffolded, not implemented. |

Do not introduce a new label without a reason. Six is enough.

## Editing content

1. Facts about projects live in `src/data.ts`. Change the record, not the page.
2. Keep prose short. One claim per sentence where possible.
3. Link to the source repository instead of restating its README.

## Local checks

```bash
npm ci
npm run build
```

The build type-checks first. A pull request that fails the build is not
reviewable.

## Licence

Contributions are accepted under the MIT licence in [LICENSE](LICENSE).
