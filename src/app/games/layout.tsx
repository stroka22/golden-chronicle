import type { ReactNode } from "react";
import "./games.css";

export default function GamesLayout({ children }: { children: ReactNode }) {
  return <div className="gc-games">{children}</div>;
}
