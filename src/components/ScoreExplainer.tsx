import { useState } from "react";
import type { ScoringBreakdownItem, ScoringSchema } from "../types";

interface ScoreExplainerProps {
  scoring: ScoringSchema;
}

export function ScoreExplainer({ scoring }: ScoreExplainerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`score-explainer ${isOpen ? "score-explainer--open" : ""}`}>
      <button
        type="button"
        className="score-explainer__toggle"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? "Hide score formula" : "How are scores calculated?"}
      </button>
      {isOpen ? (
        <div className="score-explainer__content">
          <ScoreList title="Productivity score" items={scoring.productivity} />
          <ScoreList title="Quality score" items={scoring.quality} />
        </div>
      ) : null}
    </div>
  );
}

function ScoreList({
  title,
  items,
}: {
  title: string;
  items: ScoringBreakdownItem[];
}) {
  return (
    <div className="score-explainer__column">
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item.label}>
            <span>
              {item.label}{" "}
              <em>
                ({item.weight > 0 ? "+" : ""}
                {item.weight}%)
              </em>
            </span>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
