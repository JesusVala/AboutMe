import { ReactNode } from "react";

/** Syntax-highlight tokens: use <Keyword>, <Str>… instead of className="blue", "orange"… */
const token = (className: string) => ({ children }: { children?: ReactNode }) => (
  <em className={className}>{children}</em>
);

export const Comment = token("grey");
export const Keyword = token("blue");
export const Name = token("green");
export const Str = token("orange");
export const Prop = token("yellow");
export const Accent = token("fuschia");
export const Alert = token("red");

/** Monospace code block. */
export const Code = ({ children }: { children: ReactNode }) => <pre className="code">{children}</pre>;

/** Sans-serif long-form text. */
export const Prose = ({ children }: { children: ReactNode }) => <div className="prose">{children}</div>;
