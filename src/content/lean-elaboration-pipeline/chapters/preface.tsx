import type { Chapter } from "../../types";
import { GithubMonadMap } from "../components/GithubMonadMap";

export const chapter: Chapter = {
  slug: "preface",
  title: "Preface",
  quote:
    "“Begin at the beginning,” the King said gravely, “and go on till you come to the end; then stop.”",
  quoteSource: "Lewis Carroll, Alice’s Adventures in Wonderland",
  body: (
    <>
      <section>
        <h2>What we will explain</h2>
        <p>
          We will develop a conceptual account of how Lean turns source text
          into checked declarations. We will follow concrete programs closely
          enough to explain why parsing, elaboration, metavariables,
          environments, tactics, and kernel checking fit together.
        </p>
        <p>
          We assume that you can read a small definition and know the basic use
          of monads, but not that you have written metaprograms or language
          extensions.
        </p>
      </section>

      <section>
        <h2>What we will follow</h2>
        <p>
          We will keep one small declaration in view and ask what Lean is
          holding at each point. Parsing produces <code>Syntax</code>, and
          decides that it is a command. Command elaboration owns the
          declaration, asks term elaboration to produce <code>Expr</code> values
          for its type and body, and updates the environment when the
          declaration is valid.
          <code>MetaM</code> and <code>CoreM</code> provide the information and
          services needed along that route.
        </p>
      </section>

      <section>
        <h2>The map nearby</h2>
        <p>
          The monad map names the contexts where those changes happen. It helps
          us notice which information is available, which state is being
          changed, and why elaboration needs more structure than ordinary
          parsing. The main path we care about is the one where parsed source
          reaches command and term elaboration; the other nodes explain what
          services are available around that path.
        </p>
        <GithubMonadMap />
      </section>
    </>
  ),
};
