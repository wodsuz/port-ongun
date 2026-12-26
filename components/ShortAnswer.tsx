import { FunctionComponent } from "react";
import { ANSWERS } from "../lib/answers";

/** The answer to the main question of a page, before any details. */
const ShortAnswer: FunctionComponent<{ path: string }> = ({ path }) => (
  <p className="pl-4 my-3 font-medium leading-relaxed border-l-4 border-primary">{ANSWERS[path]}</p>
);

export default ShortAnswer;
