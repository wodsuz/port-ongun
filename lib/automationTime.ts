export interface ITask {
  minutesPerRun: number;
  runsPerMonth: number;
  hoursToBuild: number;
  upkeepPerMonth: number;
}

/** What automating a task saves, in hours, and after how many months it has paid back the time to build it. */
export const automationTime = ({ minutesPerRun, runsPerMonth, hoursToBuild, upkeepPerMonth }: ITask) => {
  const byHandPerYear = (minutesPerRun * runsPerMonth * 12) / 60;
  const savedPerMonth = (minutesPerRun * runsPerMonth) / 60 - upkeepPerMonth;
  return {
    byHandPerYear,
    savedInFirstYear: savedPerMonth * 12 - hoursToBuild,
    // Null when looking after the automation takes as long as the task itself: it never pays back.
    monthsToPayBack: savedPerMonth > 0 ? hoursToBuild / savedPerMonth : null,
  };
};
