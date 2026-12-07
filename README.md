# Lean lecture notes

These notes were first used in [2026 AI4MATH Summer School at
ZJU](http://www.iasm.zju.edu.cn/2026/0409/c69048a3149549/page.htm).

The author would like to note that Lean is neither necessary nor sufficient for
AI for math; equating the two is like equating Python with AI for coding.

At any rate, these notes focus on using Lean as a language and proof system, rather
than machine learning or automated mathematical discovery. It consists of
three books, each covering a topic about general programming in Lean:

- _Inductive Types: Fundamentals and Programming Practice_
- _The Journey of Source Text: An Overview of the Lean Elaboration Pipeline_
- _Specification-Oriented Programming in Lean: An Algebraic JSON Validator_.

## Building the notes

Install `pnpm` and run from the repository root:

```sh
pnpm install --frozen-lockfile
pnpm site
```

## Development

Useful commands:

```sh
pnpm data      # extract Lean data for embedded Lean code blocks
pnpm check     # lint, type-check, and test
pnpm dev       # run the Next.js development server
pnpm clean     # remove all build output
```

## Directory structure

- `src/app/` and `src/components/` contain the application shell;
- `src/content/<book>/` contains each book's content.
- `src/lean/` contains the accompanying Lean code.
- `scripts/build.mjs` is the build script that takes care of Lean data
  extraction and other build tasks.
