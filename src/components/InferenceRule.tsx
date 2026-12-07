import type { ReactNode } from "react";

type InferenceRuleProps = {
  premises: readonly string[];
  conclusion: string;
  label: string;
};

export function InferenceRule({
  premises,
  conclusion,
  label,
}: InferenceRuleProps) {
  return (
    <div className="inference-rule">
      <div className="inference-premises">
        {premises.map((premise, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static premise list; premises may repeat
          <div key={index}>{premise}</div>
        ))}
      </div>
      <div className="inference-bar" aria-hidden="true" />
      <div className="inference-conclusion">{conclusion}</div>
      <span className="inference-name">{label}</span>
    </div>
  );
}

export function InferenceRules({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: <fieldset> is for form controls; this groups display-only rules
    <div className="inference-rules" role="group" aria-label={label}>
      {children}
    </div>
  );
}
