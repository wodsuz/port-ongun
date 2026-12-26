import { useState } from "react";
import { automationTime, ITask } from "../lib/automationTime";

const FIELDS: { key: keyof ITask; label: string; max: number }[] = [
  { key: "minutesPerRun", label: "Minutes the task takes each time", max: 1440 },
  { key: "runsPerMonth", label: "Times you do it in a month", max: 100000 },
  { key: "hoursToBuild", label: "Hours to build the automation", max: 10000 },
  { key: "upkeepPerMonth", label: "Hours a month to look after it", max: 1000 },
];

const EXAMPLE: Record<keyof ITask, string> = {
  minutesPerRun: "10",
  runsPerMonth: "60",
  hoursToBuild: "20",
  upkeepPerMonth: "1",
};

const count = (value: number, unit: string) => {
  const rounded = Math.round(value * 10) / 10;
  return `${rounded.toLocaleString("en")} ${unit}${rounded === 1 ? "" : "s"}`;
};

const verdictOf = (months: number | null) => {
  if (months === null) return "It does not pay back: looking after it takes at least as long as the task.";
  if (months <= 12) return "It pays back within a year, so it is worth a closer look.";
  if (months <= 36) return "It pays back slowly. Try to automate only the longest step.";
  return "It takes more than three years to pay back. Doing it by hand is probably better.";
};

/** Works in the browser only. Nothing that is typed here is sent or stored. */
const AutomationCalculator = () => {
  const [values, setValues] = useState(EXAMPLE);

  const numbers = Object.fromEntries(
    FIELDS.map(({ key, max }) => {
      const number = values[key].trim() === "" ? NaN : Number(values[key]);
      return [key, number >= 0 && number <= max ? number : NaN];
    })
  ) as unknown as ITask;
  const complete = FIELDS.every(({ key }) => !Number.isNaN(numbers[key]));
  const { byHandPerYear, savedInFirstYear, monthsToPayBack } = automationTime(numbers);

  return (
    <section aria-label="Calculator" className="p-4 bg-gray-200 rounded-lg dark:bg-dark-200">
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map(({ key, label, max }) => (
          <label key={key} className="block">
            {label}
            <input
              type="number"
              inputMode="decimal"
              min={0}
              max={max}
              step="any"
              value={values[key]}
              onChange={(event) => setValues({ ...values, [key]: event.target.value })}
              className="w-full px-4 py-2 mt-1 text-black bg-white border border-gray-400 rounded-xl dark:text-white dark:bg-dark-100"
            />
          </label>
        ))}
      </div>
      <div role="status" className="mt-4">
        {complete ? (
          <>
            <p>
              By hand: <b>{count(byHandPerYear, "hour")}</b> a year
            </p>
            <p>
              First year, after the time to build and look after it:{" "}
              <b>
                {count(Math.abs(savedInFirstYear), "hour")} {savedInFirstYear < 0 ? "lost" : "saved"}
              </b>
            </p>
            {monthsToPayBack !== null ? (
              <p>
                Paid back after: <b>{count(monthsToPayBack, "month")}</b>
              </p>
            ) : null}
            <p className="mt-2 font-semibold">{verdictOf(monthsToPayBack)}</p>
          </>
        ) : (
          <p>Fill in all four fields with a number of 0 or more.</p>
        )}
      </div>
    </section>
  );
};

export default AutomationCalculator;
