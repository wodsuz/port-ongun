import { useRouter } from "next/router";
import { textsOf } from "../lib/i18n";
import { PROJECT_NUMBERS } from "../lib/numbers";

const KEYS = Object.keys(PROJECT_NUMBERS) as (keyof typeof PROJECT_NUMBERS)[];

/** The size of the project list in four numbers. */
const ProjectNumbers = () => {
  const { numbers } = textsOf(useRouter().pathname);
  return (
    <dl className="grid grid-cols-2 gap-2 my-4 sm:gap-3 md:grid-cols-4">
      {KEYS.map((key) => (
        <div
          key={key}
          className="flex flex-col-reverse justify-end px-3 py-3 text-center bg-gray-100 rounded-xl dark:bg-dark-200"
        >
          <dt className="text-sm text-gray-600 dark:text-gray-300">{numbers[key]}</dt>
          <dd className="text-2xl font-semibold">{PROJECT_NUMBERS[key]}</dd>
        </div>
      ))}
    </dl>
  );
};

export default ProjectNumbers;
