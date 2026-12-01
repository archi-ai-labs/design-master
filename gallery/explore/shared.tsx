import { Component, type ReactNode } from "react";
import { demoFor, label, systemKeys } from "../data";

export class Boundary extends Component<{ children: ReactNode }, { err?: string }> {
  state: { err?: string } = {};
  static getDerivedStateFromError(e: Error) { return { err: e.message }; }
  render() { return this.state.err ? <div style={{ padding: 12, fontSize: 12 }}>Demo lỗi: {this.state.err}</div> : this.props.children; }
}

/** Một khung demo 360×220 của catalog (bản thuần hoặc có hiệu ứng). */
export function Demo({ id, kind, run = 0 }: { id: string; kind: "Plain" | "Animated"; run?: number }) {
  const C = demoFor(id)?.[kind];
  return <div className="stage" key={`${kind}${run}`}>{C ? <Boundary><C /></Boundary> : null}</div>;
}

export const sysShort = (s: string) => label("systems", s).split(" / ")[0];
export { systemKeys };
export const FIT_GLYPH = { recommended: "●", restrained: "◐", avoid: "○" } as const;
export const FIT_WORD = { recommended: "nên dùng", restrained: "tiết chế", avoid: "tránh" } as const;
