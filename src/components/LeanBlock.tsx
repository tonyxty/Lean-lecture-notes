import path from "node:path";
import {
  type LeanBlockProps,
  LeanBlock as UpstreamLeanBlock,
} from "@initial-algebra/lean-code";

const dataDir = path.join(process.cwd(), "build", "data");

export function LeanBlock(props: Omit<LeanBlockProps, "dataDir">) {
  return <UpstreamLeanBlock {...props} dataDir={dataDir} />;
}
