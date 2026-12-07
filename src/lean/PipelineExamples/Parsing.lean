import Lean
import PipelineExamples.LocalProbes

namespace PipelineExamples.Parsing

-- ANCHOR: custom-notation
def joinDigits (left right : Nat) : Nat :=
  left * 10 + right

infixl:65 " <+> " => joinDigits

#parseTerm "1 <+> 2 <+> 3"

#eval 1 <+> 2 <+> 3

#eval 1 <+> (2 <+> 3)
-- ANCHOR_END: custom-notation

-- ANCHOR: term-parser
#parseTerm "x * 2"
-- ANCHOR_END: term-parser

-- ANCHOR: twice-macro
syntax "twice " term : term

macro_rules
  | `(twice $x) => `($x + $x)

#check twice 3

#eval twice 3
-- ANCHOR_END: twice-macro

end PipelineExamples.Parsing
