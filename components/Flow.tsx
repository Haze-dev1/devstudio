import { Fragment } from "react";
import type { Box } from "@/lib/site";

// Box-and-arrow diagram used by case studies and posts. arrows[i] overrides lane i's arrow.
export default function Flow({ lanes, arrows = [] }: { lanes: Box[][]; arrows?: string[] }) {
  return (
    <div className="scroll">
      <div className="flow">
        {lanes.map((lane, i) => (
          <div key={i} className="flow-row">
            {lane.map(([k, v, ink], j) => (
              <Fragment key={k + j}>
                {j > 0 && <span className="arr" aria-hidden="true">{arrows[i] ?? "→"}</span>}
                <div className={ink ? "box ink" : "box"}><span className="k">{k}</span><b>{v}</b></div>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
