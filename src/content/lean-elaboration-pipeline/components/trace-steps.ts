export const traceSteps = [
  {
    stage: "1. Source text",
    artifact: "String / file contents",
    point:
      "Lean has characters. double, Nat, x, *, and 2 are not resolved names or constants yet.",
  },
  {
    stage: "2. Parsed command",
    artifact: "Syntax",
    point:
      "The parser recognizes a definition command and a term subtree. Syntax records shape and source positions.",
  },
  {
    stage: "3. Command elaboration",
    artifact: "Environment action",
    point:
      "The command layer owns the declaration boundary and decides that the right-hand side must be term-elaborated.",
  },
  {
    stage: "4. Term elaboration",
    artifact: "Expr candidate",
    point:
      "The term layer elaborates the body x * 2 using expected types and a local context containing x : Nat.",
  },
  {
    stage: "5. Meta services",
    artifact: "Solved constraints",
    point:
      "MetaM infers types, solves metavariables, checks definitional equality, and performs reductions.",
  },
  {
    stage: "6. Declaration value",
    artifact: "Lean.Expr",
    point:
      "The final declaration value is stored as an Expr built from constructors such as lam, app, const, bvar, and lit.",
  },
];
