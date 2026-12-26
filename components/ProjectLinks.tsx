import { FunctionComponent } from "react";
import { projects } from "../data";

/** Links own projects where they show what the text is about. The ids are the ones in data.ts. */
const ProjectLinks: FunctionComponent<{ ids: number[] }> = ({ ids }) => (
  <ul className="text-list">
    {ids
      .map((id) => projects.find((project) => project.id === id))
      .filter(Boolean)
      .map(({ id, name, description, deployed_url }) => (
        <li key={id}>
          {deployed_url ? (
            <a href={deployed_url} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              {name}
            </a>
          ) : (
            <span className="font-semibold">{name}</span>
          )}
          : {description}
        </li>
      ))}
  </ul>
);

export default ProjectLinks;
