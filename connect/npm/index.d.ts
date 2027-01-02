// Made by connect/build.mjs from the catalogue of the core. Do not edit.

/** A number: as text, with or without separators ("10,00,000"), or as a JavaScript number. Text keeps every digit. */
export type Num = string | number | bigint;

/** The inputs in the order of the catalogue. */
export type Positional = ReadonlyArray<unknown>;

export interface Options {
  /** How large numbers are grouped in the text: 10,00,000 (the default) or 1,000,000. */
  style?: "indian" | "international";
}

export interface Result {
  /** The one number that the question asks for, as text, or null when there is no single one. */
  value: string | null;
  /** What a person reads first: a table or a working. */
  text: string;
  /** The working, when `text` is a table, and otherwise null. */
  steps: string | null;
  /** Everything, as data. Numbers in it are text. */
  answer: any;
}

/** A calculation that was refused. */
export class FinanceError extends Error {
  constructor(message: string, input?: string | null, name?: string | null);
  /** The input at fault, when one is. */
  input: string | null;
  /** The function that was asked. */
  function: string | null;
}

export interface CatalogInput {
  name: string;
  kind: "number" | "whole" | "percent" | "date" | "text" | "yesno" | "choice" | "numbers" | "dated" | "rows" | "round";
  about: string;
  required: boolean;
  default?: string;
  file?: boolean;
  choices?: { name: string; about: string }[];
  columns?: CatalogInput[];
}

export interface CatalogFunction {
  name: string;
  group: string;
  asks: string;
  gives: string;
  inputs: CatalogInput[];
  example: Record<string, string>;
  example_value: string | null;
}

export interface EmiInputs {
  /** the amount borrowed */
  loan: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** the number of monthly payments */
  months: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PaymentInputs {
  /** the amount borrowed */
  loan: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** the number of payments */
  count: Num;
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * where in its period a payment is made
   * - `end`: at the end of each period
   * - `beginning`: at the start of each period
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * a sum that is paid at the end, often called a balloon
   * Left out: `0`.
   */
  last?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PlanInputs {
  /** the amount borrowed */
  loan: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** the number of monthly payments */
  months: Num;
  /** what is paid each time, such as the EMI */
  payment: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PlanUntilPaidInputs {
  /** the amount borrowed */
  loan: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** what is paid each time, such as the EMI */
  payment: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ExplainInputs {
  /** the amount borrowed */
  loan: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** the number of monthly payments */
  months: Num;
  /** what is paid each time, such as the EMI */
  payment: Num;
  /** which payment of the plan, from 1 on */
  number: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PrepayInputs {
  /** the amount borrowed */
  loan: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** the number of monthly payments */
  months: Num;
  /** what is paid each time, such as the EMI */
  payment: Num;
  /** the money that is paid early */
  extra: Num;
  /** the number of the payment that it comes with */
  after: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AprInputs {
  /** the money that was really paid out: the loan less the fees that were kept back */
  received: Num;
  /** all monthly payments, in order */
  payments: ReadonlyArray<Num> | string;
}

export interface DueDatesInputs {
  /** the day of the first payment */
  first: string;
  /** how many dates */
  count: Num;
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * what every month means when the first date is at the end of its month
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: always the last day of the month
   * Left out: `same`.
   */
  day?: "same" | "last";
}

export interface BrokenInterestInputs {
  /** the amount borrowed */
  loan: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** the day of the payout */
  from: string;
  /** the day on which the first normal period begins */
  to: string;
  /**
   * how days are counted; the contract says it
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   */
  rule: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PlanDatesInputs {
  /** the amount borrowed */
  loan: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** what is paid each time, such as the EMI */
  payment: Num;
  /** the day on which the loan is paid out */
  paid_out: string;
  /** the day of the first payment; the same day as paid_out means payments at the start of each period */
  first_due: string;
  /**
   * how the interest of a whole period is worked out
   * - `period`: each whole period costs the same part of the yearly rate, such as 1/12
   * - `days`: each period costs its real days, by the day rule
   */
  interest: "period" | "days";
  /**
   * how days are counted; the contract says it
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   */
  rule: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /**
   * what happens to the interest for extra days before the first normal period
   * - `apart`: paid apart, when the first normal period begins
   * - `first`: paid on top of the first payment
   * - `loan`: added to the loan
   */
  extra_days: "apart" | "first" | "loan";
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * what every month means when the first date is at the end of its month
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: always the last day of the month
   * Left out: `same`.
   */
  day?: "same" | "last";
  /** the number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed */
  count?: Num;
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PlanDatesEarlyInputs {
  /** the amount borrowed */
  loan: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** what is paid each time, such as the EMI */
  payment: Num;
  /** the day on which the loan is paid out */
  paid_out: string;
  /** the day of the first payment; the same day as paid_out means payments at the start of each period */
  first_due: string;
  /**
   * how the interest of a whole period is worked out
   * - `period`: each whole period costs the same part of the yearly rate, such as 1/12
   * - `days`: each period costs its real days, by the day rule
   */
  interest: "period" | "days";
  /**
   * how days are counted; the contract says it
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   */
  rule: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /**
   * what happens to the interest for extra days before the first normal period
   * - `apart`: paid apart, when the first normal period begins
   * - `first`: paid on top of the first payment
   * - `loan`: added to the loan
   */
  extra_days: "apart" | "first" | "loan";
  /** one early payment as date=amount, such as 2026-05-15=100000 */
  early: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * what every month means when the first date is at the end of its month
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: always the last day of the month
   * Left out: `same`.
   */
  day?: "same" | "last";
  /** the number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed */
  count?: Num;
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PlanDatesExplainInputs {
  /** the amount borrowed */
  loan: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** what is paid each time, such as the EMI */
  payment: Num;
  /** the day on which the loan is paid out */
  paid_out: string;
  /** the day of the first payment; the same day as paid_out means payments at the start of each period */
  first_due: string;
  /**
   * how the interest of a whole period is worked out
   * - `period`: each whole period costs the same part of the yearly rate, such as 1/12
   * - `days`: each period costs its real days, by the day rule
   */
  interest: "period" | "days";
  /**
   * how days are counted; the contract says it
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   */
  rule: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /**
   * what happens to the interest for extra days before the first normal period
   * - `apart`: paid apart, when the first normal period begins
   * - `first`: paid on top of the first payment
   * - `loan`: added to the loan
   */
  extra_days: "apart" | "first" | "loan";
  /** which payment of the plan, from 1 on */
  number: Num;
  /** one early payment as date=amount, such as 2026-05-15=100000 */
  early?: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * what every month means when the first date is at the end of its month
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: always the last day of the month
   * Left out: `same`.
   */
  day?: "same" | "last";
  /** the number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed */
  count?: Num;
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PrepayBetweenInputs {
  /** what is owed after the last due date */
  owed: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** the last due date */
  last_due: string;
  /** the day of the early payment */
  on: string;
  /** the next due date */
  next_due: string;
  /** the money that is paid early */
  extra: Num;
  /**
   * how days are counted; the contract says it
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   */
  rule: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CloseOnInputs {
  /** what is owed after the last due date */
  owed: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** the last due date */
  last_due: string;
  /** the day on which the loan is closed */
  on: string;
  /**
   * how days are counted; the contract says it
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   */
  rule: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LateChargeInputs {
  /** the amount that was not paid on time */
  overdue: Num;
  /** the normal interest rate of the loan in percent a year */
  loan_percent: Num;
  /** the day on which it was due */
  from: string;
  /** the day on which it is paid */
  to: string;
  /** the penal charge in percent a year of the overdue amount */
  percent: Num;
  /**
   * how days are counted; the contract says it
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   */
  rule: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /** the charge is never less than this */
  least?: Num;
  /** the charge is never more than this */
  most?: Num;
  /**
   * tax on the charge in percent
   * Left out: `0`.
   */
  tax_percent?: Num;
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SimpleInterestInputs {
  /** the amount that earns interest */
  amount: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** the first day; it counts */
  from: string;
  /** the last day; it does not count */
  to: string;
  /**
   * how days are counted; the contract says it
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   */
  rule: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CompoundInterestInputs {
  /** the amount at the start */
  amount: Num;
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly */
  times_a_year: Num;
  /** for how many of these periods */
  periods: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface EffectiveInputs {
  /** the interest rate in percent a year, such as 9 */
  percent: Num;
  /** how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly */
  times_a_year: Num;
}

export interface NominalInputs {
  /** the effective yearly rate in percent */
  percent: Num;
  /** how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly */
  times_a_year: Num;
}

export interface DaysInputs {
  /** the first day; it counts */
  from: string;
  /** the last day; it does not count */
  to: string;
  /**
   * how days are counted; the contract says it
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   */
  rule: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
}

export interface YearFractionInputs {
  /** the first day; it counts */
  from: string;
  /** the last day; it does not count */
  to: string;
  /**
   * how days are counted; the contract says it
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   */
  rule: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
}

export interface NpvInputs {
  /** the discount rate in percent for one period: what money must earn */
  percent: Num;
  /** the amounts in order, one period apart; money you pay out is below 0 */
  flows: ReadonlyArray<Num> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface NpvExcelInputs {
  /** the discount rate in percent for one period: what money must earn */
  percent: Num;
  /** the amounts in order; the first one is one period from today */
  flows: ReadonlyArray<Num> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface XnpvInputs {
  /** the discount rate in percent a year */
  percent: Num;
  /** each date with its amount; money you pay out is below 0 */
  flows: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface IrrInputs {
  /** the amounts in order, one period apart; money you pay out is below 0 */
  flows: ReadonlyArray<Num> | string;
}

export interface XirrInputs {
  /** each date with its amount; money you pay out is below 0 */
  flows: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
}

export interface CagrInputs {
  /** the value at the start */
  begin: Num;
  /** the value at the end */
  end: Num;
  /** the number of whole years */
  years: Num;
}

export interface CagrDatesInputs {
  /** the value at the start */
  begin: Num;
  /** the value at the end */
  end: Num;
  /** the day of the start value */
  from: string;
  /** the day of the end value */
  to: string;
}

export interface PaybackInputs {
  /** the amounts, one a year; the first one is today and what you pay out is below 0 */
  flows: ReadonlyArray<Num> | string;
}

export interface PaybackDiscountedInputs {
  /** the discount rate in percent for one period: what money must earn */
  percent: Num;
  /** the amounts, one a year; the first one is today and what you pay out is below 0 */
  flows: ReadonlyArray<Num> | string;
}

export interface SavingsPlanInputs {
  /** what is paid in every period */
  payment: Num;
  /** the return in percent a year */
  percent: Num;
  /** the number of payments, such as 120 months */
  count: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * what is there at the start
   * Left out: `0`.
   */
  start_amount?: Num;
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * where in its period a payment is made
   * - `end`: at the end of each period
   * - `beginning`: at the start of each period, as a SIP is often shown
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RisingSavingsInputs {
  /** what is paid in every period of the first year */
  payment: Num;
  /** by how much the payment rises once a year, in percent */
  rise_percent: Num;
  /** the return in percent a year */
  percent: Num;
  /** the number of years */
  years: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * what is there at the start
   * Left out: `0`.
   */
  start_amount?: Num;
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * where in its period a payment is made
   * - `end`: at the end of each period
   * - `beginning`: at the start of each period, as a SIP is often shown
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SavingsNeededInputs {
  /** the amount that you want to have */
  goal: Num;
  /** the return in percent a year */
  percent: Num;
  /** the number of payments, such as 120 months */
  count: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * what is there at the start
   * Left out: `0`.
   */
  start_amount?: Num;
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * where in its period a payment is made
   * - `end`: at the end of each period
   * - `beginning`: at the start of each period, as a SIP is often shown
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PaymentsToGoalInputs {
  /** the amount that you want to have */
  goal: Num;
  /** what is paid in every period */
  payment: Num;
  /** the return in percent a year */
  percent: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * what is there at the start
   * Left out: `0`.
   */
  start_amount?: Num;
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * where in its period a payment is made
   * - `end`: at the end of each period
   * - `beginning`: at the start of each period, as a SIP is often shown
   * Left out: `end`.
   */
  when?: "end" | "beginning";
}

export interface WithdrawalInputs {
  /** the money at the start */
  amount: Num;
  /** the return in percent a year */
  percent: Num;
  /** how many times money is taken out */
  count: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * what should be left at the end
   * Left out: `0`.
   */
  left?: Num;
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * where in its period a payment is made
   * - `end`: at the end of each period
   * - `beginning`: at the start of each period
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface HowLongInputs {
  /** the money at the start */
  amount: Num;
  /** what is taken out each time */
  takes: Num;
  /** the return in percent a year */
  percent: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * where in its period a payment is made
   * - `end`: at the end of each period
   * - `beginning`: at the start of each period
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RealReturnInputs {
  /** the return in percent a year */
  percent: Num;
  /** how much prices rise, in percent a year */
  inflation: Num;
}

export interface FutureCostInputs {
  /** what it costs today */
  amount: Num;
  /** how much prices rise, in percent a year */
  inflation: Num;
  /** the number of years */
  years: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface TodaysMoneyInputs {
  /** the amount that comes later */
  amount: Num;
  /** how much prices rise, in percent a year */
  inflation: Num;
  /** after how many years it comes */
  years: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AccruedInterestInputs {
  /**
   * which kind of bond
   * - `indian`: a bond of the Indian government, a coupon every half-year, 30E/360
   * - `treasury`: a United States Treasury note or bond; also give part_period
   * - `own`: another bond; also give every, days and part_period
   */
  bond: "indian" | "treasury" | "own";
  /** the day on which the bond is paid back */
  maturity: string;
  /** the interest of the bond in percent a year of a face value of 100 */
  coupon: Num;
  /** the day on which the bond is paid for and changes hands */
  settle: string;
  /**
   * what every month means when the first date is at the end of its month
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: always the last day of the month
   * Left out: `same`.
   */
  day?: "same" | "last";
  /**
   * how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `none`.
   */
  accrued?: string;
  /**
   * only for treasury and own: how a part of a coupon period is discounted
   * - `compound`: interest on interest
   * - `end`: the same, but simple interest when one coupon is left, as spreadsheets do
   * - `simple`: simple interest, as the US Treasury prices new notes
   */
  part_period?: "compound" | "end" | "simple";
  /**
   * only for own: how often the coupon is paid
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * only for own: how days in a coupon period are counted
   * - `euro`: months of 30 days, 30E/360
   * - `bond`: months of 30 days, 30/360
   * - `actual`: real days over the real period
   */
  days?: "euro" | "bond" | "actual";
}

export interface BondPriceInputs {
  /**
   * which kind of bond
   * - `indian`: a bond of the Indian government, a coupon every half-year, 30E/360
   * - `treasury`: a United States Treasury note or bond; also give part_period
   * - `own`: another bond; also give every, days and part_period
   */
  bond: "indian" | "treasury" | "own";
  /** the day on which the bond is paid back */
  maturity: string;
  /** the interest of the bond in percent a year of a face value of 100 */
  coupon: Num;
  /** the day on which the bond is paid for and changes hands */
  settle: string;
  /** the yield in percent a year */
  percent: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
  /**
   * what every month means when the first date is at the end of its month
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: always the last day of the month
   * Left out: `same`.
   */
  day?: "same" | "last";
  /**
   * how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `none`.
   */
  accrued?: string;
  /**
   * only for treasury and own: how a part of a coupon period is discounted
   * - `compound`: interest on interest
   * - `end`: the same, but simple interest when one coupon is left, as spreadsheets do
   * - `simple`: simple interest, as the US Treasury prices new notes
   */
  part_period?: "compound" | "end" | "simple";
  /**
   * only for own: how often the coupon is paid
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * only for own: how days in a coupon period are counted
   * - `euro`: months of 30 days, 30E/360
   * - `bond`: months of 30 days, 30/360
   * - `actual`: real days over the real period
   */
  days?: "euro" | "bond" | "actual";
}

export interface BondYieldInputs {
  /**
   * which kind of bond
   * - `indian`: a bond of the Indian government, a coupon every half-year, 30E/360
   * - `treasury`: a United States Treasury note or bond; also give part_period
   * - `own`: another bond; also give every, days and part_period
   */
  bond: "indian" | "treasury" | "own";
  /** the day on which the bond is paid back */
  maturity: string;
  /** the interest of the bond in percent a year of a face value of 100 */
  coupon: Num;
  /** the day on which the bond is paid for and changes hands */
  settle: string;
  /** the quoted price for a face value of 100, without accrued interest */
  clean: Num;
  /**
   * what every month means when the first date is at the end of its month
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: always the last day of the month
   * Left out: `same`.
   */
  day?: "same" | "last";
  /**
   * how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `none`.
   */
  accrued?: string;
  /**
   * only for treasury and own: how a part of a coupon period is discounted
   * - `compound`: interest on interest
   * - `end`: the same, but simple interest when one coupon is left, as spreadsheets do
   * - `simple`: simple interest, as the US Treasury prices new notes
   */
  part_period?: "compound" | "end" | "simple";
  /**
   * only for own: how often the coupon is paid
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * only for own: how days in a coupon period are counted
   * - `euro`: months of 30 days, 30E/360
   * - `bond`: months of 30 days, 30/360
   * - `actual`: real days over the real period
   */
  days?: "euro" | "bond" | "actual";
}

export interface BondRiskInputs {
  /**
   * which kind of bond
   * - `indian`: a bond of the Indian government, a coupon every half-year, 30E/360
   * - `treasury`: a United States Treasury note or bond; also give part_period
   * - `own`: another bond; also give every, days and part_period
   */
  bond: "indian" | "treasury" | "own";
  /** the day on which the bond is paid back */
  maturity: string;
  /** the interest of the bond in percent a year of a face value of 100 */
  coupon: Num;
  /** the day on which the bond is paid for and changes hands */
  settle: string;
  /** the yield in percent a year */
  percent: Num;
  /**
   * what every month means when the first date is at the end of its month
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: always the last day of the month
   * Left out: `same`.
   */
  day?: "same" | "last";
  /**
   * how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `none`.
   */
  accrued?: string;
  /**
   * only for treasury and own: how a part of a coupon period is discounted
   * - `compound`: interest on interest
   * - `end`: the same, but simple interest when one coupon is left, as spreadsheets do
   * - `simple`: simple interest, as the US Treasury prices new notes
   */
  part_period?: "compound" | "end" | "simple";
  /**
   * only for own: how often the coupon is paid
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * only for own: how days in a coupon period are counted
   * - `euro`: months of 30 days, 30E/360
   * - `bond`: months of 30 days, 30/360
   * - `actual`: real days over the real period
   */
  days?: "euro" | "bond" | "actual";
}

export interface CurrentYieldInputs {
  /** the coupon in percent a year */
  coupon: Num;
  /** the quoted price for a face value of 100 */
  clean: Num;
}

export interface BillYieldInputs {
  /** the price for a face value of 100 */
  price: Num;
  /** the days until the bill is paid back */
  days_left: Num;
}

export interface BillPriceInputs {
  /** the yield in percent a year */
  percent: Num;
  /** the days until the bill is paid back */
  days_left: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface BillDiscountInputs {
  /** the price for a face value of 100 */
  price: Num;
  /** the days until the bill is paid back */
  days_left: Num;
}

export interface BillPriceFromDiscountInputs {
  /** the discount rate in percent */
  percent: Num;
  /** the days until the bill is paid back */
  days_left: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LeaseInputs {
  /** one amount for each period of the lease, from the first one to the last one */
  payments: ReadonlyArray<Num> | string;
  /** the rate of the lease in percent a year, or your own borrowing rate */
  percent: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /** over how many periods the asset is written off, most of the time the length of the lease */
  asset_periods: Num;
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * where in its period a payment is made
   * - `end`: at the end of each period
   * - `beginning`: at the start of each period
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * paid to the lessor before the lease begins
   * Left out: `0`.
   */
  paid_before?: Num;
  /**
   * received from the lessor
   * Left out: `0`.
   */
  incentives?: Num;
  /**
   * direct costs of the lessee, such as a commission
   * Left out: `0`.
   */
  costs?: Num;
  /**
   * what it will cost to bring the thing back into its old state
   * Left out: `0`.
   */
  restoring?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LeaseChangeInputs {
  /** one amount for each period of the lease, from the first one to the last one */
  payments: ReadonlyArray<Num> | string;
  /** the rate of the lease in percent a year, or your own borrowing rate */
  percent: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /** over how many periods the asset is written off, most of the time the length of the lease */
  asset_periods: Num;
  /** the change is at the end of this period */
  after: Num;
  /** all payments from then on */
  new_payments: ReadonlyArray<Num> | string;
  /**
   * what changes; it decides which rate is right
   * - `longer`: the lease gets longer; give new_percent
   * - `index`: the payments change with a price index or a rent review; the old rate stays
   * - `payment`: only the amount of the payments changes, by agreement; give new_percent
   * - `less`: less space or a shorter time, which is refused because it is not worked out yet
   */
  change: "longer" | "index" | "payment" | "less";
  /** over how many periods the asset is still written off */
  new_asset_periods: Num;
  /** the new rate in percent a year, for longer and payment */
  new_percent?: Num;
  /**
   * how often a payment is made
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `month`.
   */
  every?: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * where in its period a payment is made
   * - `end`: at the end of each period
   * - `beginning`: at the start of each period
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * paid to the lessor before the lease begins
   * Left out: `0`.
   */
  paid_before?: Num;
  /**
   * received from the lessor
   * Left out: `0`.
   */
  incentives?: Num;
  /**
   * direct costs of the lessee, such as a commission
   * Left out: `0`.
   */
  costs?: Num;
  /**
   * what it will cost to bring the thing back into its old state
   * Left out: `0`.
   */
  restoring?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StraightLineInputs {
  /** what the asset cost */
  cost: Num;
  /** what it is still worth at the end of its life */
  residual: Num;
  /** its life in years */
  life: Num;
  /** in a short first year, the days for which the asset was there */
  days?: Num;
  /**
   * the days of that year
   * Left out: `365`.
   */
  year_days?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface WrittenDownInputs {
  /** what the asset cost */
  cost: Num;
  /** what it is still worth at the end of its life */
  residual: Num;
  /** the percentage of the value that is left, taken off each year; rate_from_life gives it */
  percent: Num;
  /** its life in years */
  life: Num;
  /** in a short first year, the days for which the asset was there */
  days?: Num;
  /**
   * the days of that year
   * Left out: `365`.
   */
  year_days?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RateFromLifeInputs {
  /** what the asset cost */
  cost: Num;
  /** what it is still worth at the end of its life */
  residual: Num;
  /** its life in years */
  life: Num;
}

export interface ReadCompanyInputs {
  /** sales: two numbers, the year before and this year */
  revenue: ReadonlyArray<Num> | string;
  /** profit before interest and tax: two numbers, the year before and this year */
  operating_profit: ReadonlyArray<Num> | string;
  /** profit after everything: two numbers, the year before and this year */
  profit: ReadonlyArray<Num> | string;
  /** everything that the company has: two numbers, the year before and this year */
  assets: ReadonlyArray<Num> | string;
  /** what belongs to the owners: two numbers, the year before and this year */
  equity: ReadonlyArray<Num> | string;
  /** the length of the year that you count with, such as 365 */
  days: Num;
  /**
   * the name of the company
   * Left out: `The company`.
   */
  name?: string;
  /**
   * cost of the goods sold: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  cost_of_sales?: ReadonlyArray<Num> | string;
  /**
   * depreciation: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  depreciation?: ReadonlyArray<Num> | string;
  /**
   * interest paid: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  interest?: ReadonlyArray<Num> | string;
  /**
   * what becomes money within a year: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  current_assets?: ReadonlyArray<Num> | string;
  /**
   * goods in store: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  inventory?: ReadonlyArray<Num> | string;
  /**
   * what customers owe: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  receivables?: ReadonlyArray<Num> | string;
  /**
   * cash: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  cash?: ReadonlyArray<Num> | string;
  /**
   * what is due within a year: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  current_liabilities?: ReadonlyArray<Num> | string;
  /**
   * what is owed to suppliers: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  payables?: ReadonlyArray<Num> | string;
  /**
   * borrowed money: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  debt?: ReadonlyArray<Num> | string;
}

export interface ExplainCompanyInputs {
  /** sales: two numbers, the year before and this year */
  revenue: ReadonlyArray<Num> | string;
  /** profit before interest and tax: two numbers, the year before and this year */
  operating_profit: ReadonlyArray<Num> | string;
  /** profit after everything: two numbers, the year before and this year */
  profit: ReadonlyArray<Num> | string;
  /** everything that the company has: two numbers, the year before and this year */
  assets: ReadonlyArray<Num> | string;
  /** what belongs to the owners: two numbers, the year before and this year */
  equity: ReadonlyArray<Num> | string;
  /** the length of the year that you count with, such as 365 */
  days: Num;
  /** the name of the ratio as read_company shows it, such as net margin */
  ratio: string;
  /**
   * the name of the company
   * Left out: `The company`.
   */
  name?: string;
  /**
   * cost of the goods sold: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  cost_of_sales?: ReadonlyArray<Num> | string;
  /**
   * depreciation: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  depreciation?: ReadonlyArray<Num> | string;
  /**
   * interest paid: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  interest?: ReadonlyArray<Num> | string;
  /**
   * what becomes money within a year: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  current_assets?: ReadonlyArray<Num> | string;
  /**
   * goods in store: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  inventory?: ReadonlyArray<Num> | string;
  /**
   * what customers owe: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  receivables?: ReadonlyArray<Num> | string;
  /**
   * cash: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  cash?: ReadonlyArray<Num> | string;
  /**
   * what is due within a year: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  current_liabilities?: ReadonlyArray<Num> | string;
  /**
   * what is owed to suppliers: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  payables?: ReadonlyArray<Num> | string;
  /**
   * borrowed money: two numbers, the year before and this year
   * Left out: `0 0`.
   */
  debt?: ReadonlyArray<Num> | string;
}

export interface GrossMarginInputs {
  /** the sales of the year */
  revenue: Num;
  /** what the goods that were sold cost */
  cost_of_sales: Num;
}

export interface EbitdaMarginInputs {
  /** the sales of the year */
  revenue: Num;
  /** the profit of the business before interest and tax */
  operating_profit: Num;
  /** the depreciation of the year */
  depreciation: Num;
}

export interface OperatingMarginInputs {
  /** the sales of the year */
  revenue: Num;
  /** the profit of the business before interest and tax */
  operating_profit: Num;
}

export interface NetMarginInputs {
  /** the sales of the year */
  revenue: Num;
  /** the profit after everything */
  profit: Num;
}

export interface ReturnOnEquityInputs {
  /** the profit after everything */
  profit: Num;
  /** what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  equity: ReadonlyArray<Num> | string;
}

export interface ReturnOnAssetsInputs {
  /** the profit after everything */
  profit: Num;
  /** everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  assets: ReadonlyArray<Num> | string;
}

export interface ReturnOnCapitalInputs {
  /** the profit of the business before interest and tax */
  operating_profit: Num;
  /** the capital at work: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  capital: ReadonlyArray<Num> | string;
}

export interface ReturnOnInvestedCapitalInputs {
  /** the profit of the business before interest and tax */
  operating_profit: Num;
  /** the tax rate on profit in percent */
  tax_percent: Num;
  /** the capital that was put into the business: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  invested: ReadonlyArray<Num> | string;
}

export interface DebtToEquityInputs {
  /** all borrowed money that costs interest */
  debt: Num;
  /** what belongs to the owners */
  equity: Num;
}

export interface DebtToAssetsInputs {
  /** all borrowed money that costs interest */
  debt: Num;
  /** everything that the company has */
  assets: Num;
}

export interface NetDebtInputs {
  /** all borrowed money that costs interest */
  debt: Num;
  /** cash and what is as good as cash */
  cash: Num;
}

export interface NetDebtToEbitdaInputs {
  /** all borrowed money that costs interest */
  debt: Num;
  /** cash and what is as good as cash */
  cash: Num;
  /** operating profit before depreciation */
  ebitda: Num;
}

export interface InterestCoverInputs {
  /** the profit of the business before interest and tax */
  operating_profit: Num;
  /** the interest of the year */
  interest: Num;
}

export interface DebtServiceCoverInputs {
  /** the money that is there to pay with in the year */
  available: Num;
  /** the interest of the year */
  interest: Num;
  /** the repayments of the year */
  principal: Num;
}

export interface CurrentRatioInputs {
  /** what becomes money within a year */
  current_assets: Num;
  /** what is due within a year */
  current_liabilities: Num;
}

export interface QuickRatioInputs {
  /** what becomes money within a year */
  current_assets: Num;
  /** the goods in store */
  inventory: Num;
  /** what is due within a year */
  current_liabilities: Num;
}

export interface CashRatioInputs {
  /** cash and what is as good as cash */
  cash: Num;
  /** what is due within a year */
  current_liabilities: Num;
}

export interface WorkingCapitalInputs {
  /** what becomes money within a year */
  current_assets: Num;
  /** what is due within a year */
  current_liabilities: Num;
}

export interface TurnoverInputs {
  /** the sales of the year */
  revenue: Num;
  /** what is held, such as all assets: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  held: ReadonlyArray<Num> | string;
}

export interface InventoryDaysInputs {
  /** the goods in store: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  inventory: ReadonlyArray<Num> | string;
  /** what the goods that were sold cost */
  cost_of_sales: Num;
  /** the length of the year that you count with, such as 365 or 360 */
  days: Num;
}

export interface ReceivableDaysInputs {
  /** what customers owe: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  receivables: ReadonlyArray<Num> | string;
  /** the sales of the year */
  revenue: Num;
  /** the length of the year that you count with, such as 365 or 360 */
  days: Num;
}

export interface PayableDaysInputs {
  /** what is owed to suppliers: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  payables: ReadonlyArray<Num> | string;
  /** what was bought from them in the year */
  purchases: Num;
  /** the length of the year that you count with, such as 365 or 360 */
  days: Num;
}

export interface CashCycleInputs {
  /** the days that goods lie in store */
  inventory_days: Num;
  /** the days that customers take */
  receivable_days: Num;
  /** the days that you take to pay */
  payable_days: Num;
}

export interface GrowthInputs {
  /** the number before */
  before: Num;
  /** the number now */
  now: Num;
}

export interface EarningsPerShareInputs {
  /** the profit after everything */
  profit: Num;
  /** the number of shares */
  shares: Num;
  /**
   * the dividend of preferred shares, which comes first
   * Left out: `0`.
   */
  preferred_dividend?: Num;
}

export interface DilutedEarningsPerShareInputs {
  /** the profit after everything */
  profit: Num;
  /** the number of shares */
  shares: Num;
  /** the shares that could come on top */
  added_shares: Num;
  /**
   * what the company would save then, such as interest after tax
   * Left out: `0`.
   */
  added_profit?: Num;
  /**
   * the dividend of preferred shares
   * Left out: `0`.
   */
  preferred_dividend?: Num;
}

export interface WeightedSharesInputs {
  /** the shares on the first day of the year */
  at_start: Num;
  /** the first day of the year */
  from: string;
  /** the last day of the year */
  to: string;
  /** shares issued (above 0) or bought back (below 0) with their days */
  changes?: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
}

export interface BookValuePerShareInputs {
  /** what belongs to the owners */
  equity: Num;
  /** the number of shares */
  shares: Num;
  /**
   * the part of the equity that belongs to preferred shares
   * Left out: `0`.
   */
  preferred?: Num;
}

export interface PayoutInputs {
  /** the dividends of the year */
  dividends: Num;
  /** the profit after everything */
  profit: Num;
}

export interface PriceToEarningsInputs {
  /** the price of one share */
  price: Num;
  /** the profit for one share */
  earnings_per_share: Num;
}

export interface PriceToBookInputs {
  /** the price of one share */
  price: Num;
  /** the equity for one share */
  book_value_per_share: Num;
}

export interface PriceToSalesInputs {
  /** the price of all shares together */
  market_value: Num;
  /** the sales of the year */
  revenue: Num;
}

export interface DividendYieldInputs {
  /** the dividend of a year for one share */
  dividend: Num;
  /** the price of one share */
  price: Num;
}

export interface PegInputs {
  /** the price to earnings ratio */
  price_to_earnings: Num;
  /** the yearly growth of the earnings in percent */
  growth_percent: Num;
}

export interface EnterpriseValueInputs {
  /** the price of all shares together */
  market_value: Num;
  /** all borrowed money that costs interest */
  debt: Num;
  /** cash and what is as good as cash */
  cash: Num;
  /**
   * what belongs to minority owners of subsidiaries
   * Left out: `0`.
   */
  minority?: Num;
  /**
   * preferred shares
   * Left out: `0`.
   */
  preferred?: Num;
}

export interface EvToEbitdaInputs {
  /** what the whole business costs, see enterprise_value */
  enterprise_value: Num;
  /** operating profit before depreciation */
  ebitda: Num;
}

export interface EvToSalesInputs {
  /** what the whole business costs, see enterprise_value */
  enterprise_value: Num;
  /** the sales of the year */
  revenue: Num;
}

export interface DupontInputs {
  /** the profit after everything */
  profit: Num;
  /** the sales of the year */
  revenue: Num;
  /** everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  assets: ReadonlyArray<Num> | string;
  /** what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  equity: ReadonlyArray<Num> | string;
}

export interface DupontFiveInputs {
  /** the profit after everything */
  profit: Num;
  /** the profit before tax */
  before_tax: Num;
  /** the profit of the business before interest and tax */
  operating_profit: Num;
  /** the sales of the year */
  revenue: Num;
  /** everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  assets: ReadonlyArray<Num> | string;
  /** what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both */
  equity: ReadonlyArray<Num> | string;
}

export interface CostOfEquityInputs {
  /** the return without risk in percent a year */
  risk_free: Num;
  /** how much the share moves with the market; 1 is like the market */
  beta: Num;
  /** what the market pays for its risk, in percent a year */
  premium: Num;
  /**
   * anything extra, such as for a small company
   * Left out: `0`.
   */
  extra?: Num;
}

export interface UnleveredBetaInputs {
  /** how much the share moves with the market; 1 is like the market */
  beta: Num;
  /** the debt */
  debt: Num;
  /** the value of the shares, or the equity */
  equity: Num;
  /** the tax rate on profit in percent */
  tax_percent: Num;
}

export interface ReleveredBetaInputs {
  /** the beta without debt */
  unlevered: Num;
  /** the debt */
  debt: Num;
  /** the value of the shares, or the equity */
  equity: Num;
  /** the tax rate on profit in percent */
  tax_percent: Num;
}

export interface CostOfCapitalInputs {
  /** the value of the shares, or the equity */
  equity: Num;
  /** what owners expect, in percent a year */
  cost_of_equity: Num;
  /** the debt */
  debt: Num;
  /** what lenders ask, in percent a year */
  cost_of_debt: Num;
  /** the tax rate on profit in percent */
  tax_percent: Num;
}

export interface FreeCashFlowInputs {
  /** the profit before interest and tax */
  operating_profit: Num;
  /** the tax rate on profit in percent */
  tax_percent: Num;
  /** the depreciation of the year */
  depreciation: Num;
  /** what was spent on new things that last */
  capital_spending: Num;
  /**
   * what more is tied up in working capital; below 0 when less
   * Left out: `0`.
   */
  more_working_capital?: Num;
}

export interface DcfInputs {
  /** the free cash flows of the coming years, one a year */
  flows: ReadonlyArray<Num> | string;
  /** the discount rate a year in percent, such as the cost of capital */
  percent: Num;
  /**
   * what comes after the last year
   * - `growth`: the last cash flow grows for ever; give growth
   * - `multiple`: the company is sold; give times and of
   * - `nothing`: nothing comes
   */
  ending: "growth" | "multiple" | "nothing";
  /** the number of shares */
  shares: Num;
  /**
   * debt that comes before the shareholders
   * Left out: `0`.
   */
  debt?: Num;
  /**
   * cash that comes with the company
   * Left out: `0`.
   */
  cash?: Num;
  /**
   * other claims before the shareholders, such as minority owners
   * Left out: `0`.
   */
  others?: Num;
  /** for ending=growth: the growth a year in percent, for ever */
  growth?: Num;
  /** for ending=multiple: how many times the amount */
  times?: Num;
  /** for ending=multiple: the amount, such as the EBITDA of the last year */
  of?: Num;
  /**
   * when the cash of a year comes in
   * - `year_end`: at the end of each year
   * - `mid_year`: in the middle of each year
   * Left out: `year_end`.
   */
  timing?: "year_end" | "mid_year";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ImpliedGrowthInputs {
  /** the free cash flows of the coming years, one a year */
  flows: ReadonlyArray<Num> | string;
  /** the discount rate a year in percent, such as the cost of capital */
  percent: Num;
  /** the enterprise value that is asked */
  enterprise: Num;
  /**
   * when the cash of a year comes in
   * - `year_end`: at the end of each year
   * - `mid_year`: in the middle of each year
   * Left out: `year_end`.
   */
  timing?: "year_end" | "mid_year";
}

export interface DividendValueInputs {
  /** the dividend that comes a year from now */
  next_dividend: Num;
  /** the return that an owner expects, in percent a year */
  cost_percent: Num;
  /** the growth of the dividend in percent a year, for ever */
  growth_percent: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface DividendStagesInputs {
  /** the dividends of the coming years, one a year */
  dividends: ReadonlyArray<Num> | string;
  /** the return that an owner expects, in percent a year */
  cost_percent: Num;
  /** the growth of the dividend in percent a year, for ever */
  growth_percent: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ReturnInPriceInputs {
  /** the price of one share */
  price: Num;
  /** the dividend that comes a year from now */
  next_dividend: Num;
  /** the growth of the dividend in percent a year, for ever */
  growth_percent: Num;
}

export interface SensitivityInputs {
  /** the free cash flows of the coming years, one a year */
  flows: ReadonlyArray<Num> | string;
  /** the discount rates to try, in percent */
  rates: ReadonlyArray<Num> | string;
  /** the endings to try: growth percentages, or times for a sale */
  endings: ReadonlyArray<Num> | string;
  /**
   * what comes after the last year
   * - `growth`: the last cash flow grows for ever
   * - `multiple`: the company is sold; give of
   * - `nothing`: nothing comes
   */
  ending: "growth" | "multiple" | "nothing";
  /** the number of shares */
  shares: Num;
  /**
   * debt that comes before the shareholders
   * Left out: `0`.
   */
  debt?: Num;
  /**
   * cash that comes with the company
   * Left out: `0`.
   */
  cash?: Num;
  /**
   * other claims before the shareholders, such as minority owners
   * Left out: `0`.
   */
  others?: Num;
  /** for ending=multiple: the amount, such as the EBITDA of the last year */
  of?: Num;
  /**
   * when the cash of a year comes in
   * - `year_end`: at the end of each year
   * - `mid_year`: in the middle of each year
   * Left out: `year_end`.
   */
  timing?: "year_end" | "mid_year";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PeersInputs {
  /** the number that is compared, such as EBITDA */
  what: string;
  /**
   * the other companies
   * - column `name`: the company
   * - column `worth`: what it is worth: market value or enterprise value
   * - column `metric`: its profit, EBITDA or other number, in the same unit
   */
  peers: ReadonlyArray<{ name: string; worth: Num; metric: Num } | ReadonlyArray<Num | boolean>> | string;
  /** that number of your own company */
  metric: Num;
}

export interface BreakEvenInputs {
  /** the costs that stay the same however much is sold */
  fixed: Num;
  /** what one unit brings */
  price: Num;
  /** what one unit costs */
  variable: Num;
  /**
   * a profit to earn on top
   * Left out: `0`.
   */
  profit?: Num;
}

export interface SafetyMarginInputs {
  /** the sales */
  sales: Num;
  /** the sales that cover all costs */
  break_even_sales: Num;
}

export interface OperatingLeverageInputs {
  /** the units that are sold */
  units: Num;
  /** what one unit brings */
  price: Num;
  /** what one unit costs */
  variable: Num;
  /** the fixed costs */
  fixed: Num;
}

export interface ReturnsOfInputs {
  /** the prices in the order of time */
  prices: ReadonlyArray<Num> | string;
}

export interface AverageReturnInputs {
  /** the returns in percent, one for each period, in order */
  returns: ReadonlyArray<Num> | string;
}

export interface YearlyReturnInputs {
  /** the returns in percent, one for each period, in order */
  returns: ReadonlyArray<Num> | string;
  /** how many of the periods are in a year, such as 12 for months or 252 for trading days */
  a_year: Num;
}

export interface VolatilityInputs {
  /** the returns in percent, one for each period, in order */
  returns: ReadonlyArray<Num> | string;
  /** how many of the periods are in a year, such as 12 for months or 252 for trading days */
  a_year: Num;
  /**
   * are the returns a part of more returns, or all there are?
   * - `sample`: a part of more returns, divided by n - 1
   * - `population`: all there are, divided by n
   */
  spread: "sample" | "population";
}

export interface TrackingErrorInputs {
  /** the returns in percent, one for each period, in order */
  returns: ReadonlyArray<Num> | string;
  /** the returns of the benchmark for the same periods */
  benchmark: ReadonlyArray<Num> | string;
  /** how many of the periods are in a year, such as 12 for months or 252 for trading days */
  a_year: Num;
  /**
   * are the returns a part of more returns, or all there are?
   * - `sample`: a part of more returns, divided by n - 1
   * - `population`: all there are, divided by n
   */
  spread: "sample" | "population";
}

export interface DownsideRiskInputs {
  /** the returns in percent, one for each period, in order */
  returns: ReadonlyArray<Num> | string;
  /** how many of the periods are in a year, such as 12 for months or 252 for trading days */
  a_year: Num;
  /**
   * returns below this count, in percent a period
   * Left out: `0`.
   */
  target?: Num;
}

export interface SharpeInputs {
  /** the returns in percent, one for each period, in order */
  returns: ReadonlyArray<Num> | string;
  /** the return without risk in percent a year */
  risk_free: Num;
  /** how many of the periods are in a year, such as 12 for months or 252 for trading days */
  a_year: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * are the returns a part of more returns, or all there are?
   * - `sample`: a part of more returns, divided by n - 1
   * - `population`: all there are, divided by n
   */
  spread: "sample" | "population";
}

export interface SortinoInputs {
  /** the returns in percent, one for each period, in order */
  returns: ReadonlyArray<Num> | string;
  /** the return without risk in percent a year */
  risk_free: Num;
  /** how many of the periods are in a year, such as 12 for months or 252 for trading days */
  a_year: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
}

export interface CorrelationInputs {
  /** the first returns */
  a: ReadonlyArray<Num> | string;
  /** the second returns, for the same periods */
  b: ReadonlyArray<Num> | string;
}

export interface MarketRiskInputs {
  /** the returns in percent, one for each period, in order */
  returns: ReadonlyArray<Num> | string;
  /** the returns of the market in percent, for the same periods */
  market: ReadonlyArray<Num> | string;
  /** the return without risk in percent a year */
  risk_free: Num;
  /** how many of the periods are in a year, such as 12 for months or 252 for trading days */
  a_year: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
}

export interface TimeWeightedInputs {
  /**
   * the stretches between two payments in or out
   * - column `start`: the value at the start, after any money came in or went out
   * - column `end`: the value right before the next time
   */
  stretches: ReadonlyArray<{ start: Num; end: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface DrawdownInputs {
  /** the values in the order of time */
  values: ReadonlyArray<Num> | string;
}

export interface PortfolioInputs {
  /**
   * what is held
   * - column `name`: the holding
   * - column `amount`: what it is worth
   * - column `percent`: its expected return in percent a year
   * - column `volatility`: its volatility in percent a year
   */
  holdings: ReadonlyArray<{ name: string; amount: Num; percent: Num; volatility: Num } | ReadonlyArray<Num | boolean>> | string;
  /** how each holding moves with each other one: a row for each holding with blanks between the numbers, and ; between the rows, such as 1 0.2;0.2 1 */
  correlations: string;
}

export interface LeastRiskInputs {
  /** the volatility of the first in percent */
  volatility_a: Num;
  /** the volatility of the second in percent */
  volatility_b: Num;
  /** how they move together, from -1 to 1 */
  correlation: Num;
}

export interface ConcentrationInputs {
  /** what each holding is worth */
  amounts: ReadonlyArray<Num> | string;
}

export interface RebalanceInputs {
  /**
   * what is held
   * - column `name`: the holding
   * - column `amount`: what it is worth now
   * - column `target`: its share in your plan, in percent
   */
  holdings: ReadonlyArray<{ name: string; amount: Num; target: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * money paid in, or below 0 taken out
   * Left out: `0`.
   */
  new_money?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CapTableInputs {
  /**
   * each owner with their shares
   * - column `name`: the owner
   * - column `shares`: the number of shares
   */
  holders: ReadonlyArray<{ name: string; shares: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface FundingRoundInputs {
  /**
   * the owners before the round, with their shares
   * - column `name`: the owner
   * - column `shares`: the number of shares
   */
  holders: ReadonlyArray<{ name: string; shares: Num } | ReadonlyArray<Num | boolean>> | string;
  /** what the company is worth before the new money */
  pre_money: Num;
  /** the new money of the round */
  investment: Num;
  /**
   * SAFEs and convertible notes that turn into shares now
   * - column `name`: who gave the money
   * - column `amount`: the money, for a note with its interest in it
   * - column `cap`: the highest company value at which it turns into shares
   * - column `discount`: percent off the price of the round
   * - column `basis`: what the cap means
   */
  convertibles?: ReadonlyArray<{ name: string; amount: Num; cap?: Num; discount?: Num; basis?: "post" | "pre" } | ReadonlyArray<Num | boolean>> | string;
  /** the option pool as a percentage of all shares after the round */
  pool?: Num;
  /**
   * the name of the pool as it stands among the owners
   * Left out: `Pool`.
   */
  pool_name?: string;
  /**
   * the name of the new investor
   * Left out: `New investor`.
   */
  investor?: string;
  /**
   * how a number of shares is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `0 down`.
   */
  round_shares?: string;
}

export interface DilutedShareInputs {
  /** your share now in percent */
  percent: Num;
  /** the percentage of the company that each later round sells */
  sold: ReadonlyArray<Num> | string;
}

export interface ExitPayoutInputs {
  /** what the company is sold for */
  amount: Num;
  /**
   * the owners of common shares
   * - column `name`: the owner
   * - column `shares`: the number of shares
   */
  common: ReadonlyArray<{ name: string; shares: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the classes of preferred shares
   * - column `name`: the class
   * - column `shares`: the number of shares
   * - column `invested`: the money that was invested
   * - column `times`: how many times the money comes back first
   * - column `kind`: what it may do besides
   * - column `cap`: for capped: how many times the money invested at most
   */
  preferred: ReadonlyArray<{ name: string; shares: Num; invested: Num; times?: Num; kind?: "plain" | "participating" | "capped"; cap?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RunwayInputs {
  /** the cash now */
  cash: Num;
  /** the money that comes in each month */
  income: Num;
  /** the money that goes out each month */
  costs: Num;
  /**
   * by how much income changes every month, in percent
   * Left out: `0`.
   */
  income_growth?: Num;
  /**
   * by how much costs change every month, in percent
   * Left out: `0`.
   */
  cost_growth?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface BurnMultipleInputs {
  /** what went out and did not come back */
  burned: Num;
  /** the new revenue a year */
  new_yearly_revenue: Num;
}

export interface AcquisitionCostInputs {
  /** what was spent on winning customers */
  spent: Num;
  /** the customers that were won */
  customers: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LifetimeValueInputs {
  /** what a customer pays in one period */
  revenue: Num;
  /** the part of it that is left after serving them, in percent */
  margin_percent: Num;
  /** the part of the customers that leaves in one period, in percent */
  churn_percent: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ValueToCostInputs {
  /** see lifetime_value */
  lifetime_value: Num;
  /** see acquisition_cost */
  acquisition_cost: Num;
}

export interface CostBackInputs {
  /** what it costs to win a customer */
  acquisition_cost: Num;
  /** what a customer pays in a month */
  revenue: Num;
  /** the part of it that is left, in percent */
  margin_percent: Num;
}

export interface RevenueKeptInputs {
  /** the revenue of these customers at the start */
  start_revenue: Num;
  /** what they added */
  more: Num;
  /** what they cut */
  less: Num;
  /** what left with customers who went */
  lost: Num;
}

export interface MonthlyGrowthInputs {
  /** the number before */
  before: Num;
  /** the number now */
  now: Num;
  /** the months between them */
  months: Num;
}

export interface RuleOf40Inputs {
  /** the yearly growth in percent */
  growth_percent: Num;
  /** the profit margin in percent */
  margin_percent: Num;
}

export interface OptionPriceInputs {
  /**
   * what the option is
   * - `call`: the right to buy at the strike
   * - `put`: the right to sell at the strike
   */
  kind: "call" | "put";
  /** the price of the share today */
  spot: Num;
  /** the price at which the option lets you buy or sell */
  strike: Num;
  /** the years until the last day, such as 0.5 */
  years: Num;
  /** the interest rate in percent a year */
  percent: Num;
  /** the volatility of the share in percent a year */
  volatility: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
  /**
   * the dividend yield of the share in percent a year
   * Left out: `0`.
   */
  dividend?: Num;
}

export interface OptionRisksInputs {
  /**
   * what the option is
   * - `call`: the right to buy at the strike
   * - `put`: the right to sell at the strike
   */
  kind: "call" | "put";
  /** the price of the share today */
  spot: Num;
  /** the price at which the option lets you buy or sell */
  strike: Num;
  /** the years until the last day, such as 0.5 */
  years: Num;
  /** the interest rate in percent a year */
  percent: Num;
  /** the volatility of the share in percent a year */
  volatility: Num;
  /**
   * the dividend yield of the share in percent a year
   * Left out: `0`.
   */
  dividend?: Num;
}

export interface OptionTreeInputs {
  /**
   * what the option is
   * - `call`: the right to buy at the strike
   * - `put`: the right to sell at the strike
   */
  kind: "call" | "put";
  /** the price of the share today */
  spot: Num;
  /** the price at which the option lets you buy or sell */
  strike: Num;
  /** the years until the last day, such as 0.5 */
  years: Num;
  /** the interest rate in percent a year */
  percent: Num;
  /** the volatility of the share in percent a year */
  volatility: Num;
  /** can it be used on any day before the last one (often called American)? */
  early: boolean | "yes" | "no";
  /** the number of steps of the tree */
  count: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
  /**
   * the dividend yield of the share in percent a year
   * Left out: `0`.
   */
  dividend?: Num;
}

export interface ImpliedVolatilityInputs {
  /**
   * what the option is
   * - `call`: the right to buy at the strike
   * - `put`: the right to sell at the strike
   */
  kind: "call" | "put";
  /** the price of the share today */
  spot: Num;
  /** the price at which the option lets you buy or sell */
  strike: Num;
  /** the years until the last day, such as 0.5 */
  years: Num;
  /** the price of the option */
  price: Num;
  /** the interest rate in percent a year */
  percent: Num;
  /**
   * the dividend yield of the share in percent a year
   * Left out: `0`.
   */
  dividend?: Num;
}

export interface ParityInputs {
  /** the price of the call */
  call: Num;
  /** the price of the put with the same strike and last day */
  put_price: Num;
  /** the price of the share today */
  spot: Num;
  /** the price at which the option lets you buy or sell */
  strike: Num;
  /** the years until the last day, such as 0.5 */
  years: Num;
  /** the interest rate in percent a year */
  percent: Num;
  /**
   * the dividend yield of the share in percent a year
   * Left out: `0`.
   */
  dividend?: Num;
}

export interface AtTheEndInputs {
  /**
   * what the option is
   * - `call`: the right to buy at the strike
   * - `put`: the right to sell at the strike
   */
  kind: "call" | "put";
  /** the price at which the option lets you buy or sell */
  strike: Num;
  /** what the option cost */
  paid: Num;
  /** the price of the share at the end */
  later: Num;
}

export interface ContinuousRateInputs {
  /** the yearly rate in percent */
  percent: Num;
}

export interface GstInputs {
  /** the amount without tax */
  value: Num;
  /** the GST rate */
  percent: Num;
  /**
   * where the buyer is, as the law counts it
   * - `same`: in the state of the seller, so CGST and SGST
   * - `other`: in another state, so IGST
   */
  place: "same" | "other";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface GstInsideInputs {
  /** the price with the tax in it */
  total: Num;
  /** the GST rate */
  percent: Num;
  /**
   * where the buyer is, as the law counts it
   * - `same`: in the state of the seller, so CGST and SGST
   * - `other`: in another state, so IGST
   */
  place: "same" | "other";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface GstBillInputs {
  /**
   * the lines of the bill, without tax
   * - column `name`: what is sold
   * - column `value`: the price without tax
   * - column `percent`: the GST rate
   */
  lines: ReadonlyArray<{ name: string; value: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * where the buyer is, as the law counts it
   * - `same`: in the state of the seller, so CGST and SGST
   * - `other`: in another state, so IGST
   */
  place: "same" | "other";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
  /**
   * how the grand total is rounded, usually to whole rupees: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `0`.
   */
  last?: string;
}

export interface IncomeTaxInputs {
  /** the tax year by its first year: 2026 means 2026-27 */
  year: Num;
  /** salary, rent, interest, business and all else at normal rates, without dividends, after all deductions */
  normal: Num;
  /**
   * the way of taxing
   * - `new`: the normal way (section 202(1))
   * - `old`: the way that the taxpayer can choose
   */
  regime: "new" | "old";
  /**
   * the age on any day of the tax year
   * - `under60`: below 60
   * - `from60`: 60 or more, and below 80
   * - `from80`: 80 or more
   * Left out: `under60`.
   */
  age?: "under60" | "from60" | "from80";
  /**
   * does the person live in India as the tax law counts it?
   * Left out: `yes`.
   */
  resident?: boolean | "yes" | "no";
  /**
   * dividends
   * Left out: `0`.
   */
  dividends?: Num;
  /**
   * gains from shares and equity funds held 12 months or less
   * Left out: `0`.
   */
  short_gains?: Num;
  /**
   * gains from shares and equity funds held more than 12 months
   * Left out: `0`.
   */
  long_gains?: Num;
  /**
   * all other long-term gains, such as on land or gold
   * Left out: `0`.
   */
  other_gains?: Num;
}

export interface BothRegimesInputs {
  /** the tax year by its first year: 2026 means 2026-27 */
  year: Num;
  /** in the new regime: salary, rent, interest, business and all else at normal rates, without dividends, after all deductions */
  normal: Num;
  /** in the old regime: salary, rent, interest, business and all else at normal rates, without dividends, after all deductions */
  old_normal: Num;
  /**
   * the age on any day of the tax year
   * - `under60`: below 60
   * - `from60`: 60 or more, and below 80
   * - `from80`: 80 or more
   * Left out: `under60`.
   */
  age?: "under60" | "from60" | "from80";
  /**
   * does the person live in India as the tax law counts it?
   * Left out: `yes`.
   */
  resident?: boolean | "yes" | "no";
  /**
   * dividends, in the new regime
   * Left out: `0`.
   */
  dividends?: Num;
  /**
   * gains from shares and equity funds held 12 months or less, in the new regime
   * Left out: `0`.
   */
  short_gains?: Num;
  /**
   * gains from shares and equity funds held more than 12 months, in the new regime
   * Left out: `0`.
   */
  long_gains?: Num;
  /**
   * all other long-term gains, such as on land or gold, in the new regime
   * Left out: `0`.
   */
  other_gains?: Num;
  /**
   * dividends, in the old regime
   * Left out: `0`.
   */
  old_dividends?: Num;
  /**
   * gains from shares and equity funds held 12 months or less, in the old regime
   * Left out: `0`.
   */
  old_short_gains?: Num;
  /**
   * gains from shares and equity funds held more than 12 months, in the old regime
   * Left out: `0`.
   */
  old_long_gains?: Num;
  /**
   * all other long-term gains, such as on land or gold, in the old regime
   * Left out: `0`.
   */
  old_other_gains?: Num;
}

export interface SalaryAfterStandardInputs {
  /** the tax year by its first year: 2026 means 2026-27 */
  year: Num;
  /** the salary or pension of the year */
  salary: Num;
  /**
   * the way of taxing
   * - `new`: the normal way (section 202(1))
   * - `old`: the way that the taxpayer can choose
   */
  regime: "new" | "old";
}

export interface SlabTaxInputs {
  /** the income */
  income: Num;
  /**
   * the slabs from the lowest up; the first one starts at 0
   * - column `above`: the rate counts on the part above this
   * - column `percent`: the rate in percent
   */
  slabs: ReadonlyArray<{ above: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface LandTaxInputs {
  /** what it was sold for */
  sold_for: Num;
  /** what the sale cost */
  cost_of_sale: Num;
  /** what it was bought for */
  bought_for: Num;
  /** the cost inflation index of the year of purchase */
  index_then: Num;
  /** the cost inflation index of the year of sale */
  index_now: Num;
  /**
   * what was spent on improvements
   * Left out: `0`.
   */
  improvements?: Num;
}

export interface ShareCost2018Inputs {
  /** what was paid */
  bought_for: Num;
  /** the highest price of 31 January 2018 */
  price_2018: Num;
  /** what it was sold for */
  sold_for: Num;
}

export interface EpfLimitInputs {
  /** the day */
  on: string;
}

export interface EpfMonthInputs {
  /** the wage of the month that counts for the fund */
  wage: Num;
  /** the wage limit of that month, see epf_limit */
  limit: Num;
  /**
   * on which wage both pay when it is above the limit
   * - `up_to_limit`: on the wage up to the limit
   * - `full_wage`: on all of it
   */
  paid_on: "up_to_limit" | "full_wage";
  /** is the person a member of the pension scheme? */
  pension_member: boolean | "yes" | "no";
}

export interface EpfYearInputs {
  /** the balance at the start of the year, 1 April */
  opening: Num;
  /** the 12 amounts that go into the account, April to March */
  paid: ReadonlyArray<Num> | string;
  /** the interest rate of the fund in percent a year */
  percent: Num;
}

export interface PpfYearInputs {
  /** the balance at the start of the year, 1 April */
  opening: Num;
  /** the year of the 1 April on which the year begins */
  first_year: Num;
  /** the interest rate of the fund in percent a year */
  percent: Num;
  /** the deposits with their days */
  deposits?: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
}

export interface PpfPlanInputs {
  /** the deposit on 1 April of every year */
  yearly: Num;
  /** the number of years */
  years: Num;
  /** the interest rate of the fund in percent a year */
  percent: Num;
}

export interface AddsUpInputs {
  /** the numbers that are added; one that is taken away is below 0 */
  parts: ReadonlyArray<Num> | string;
  /** the total as it is stated */
  total: Num;
  /**
   * what all of them are rounded to: 1000 for thousands, 1 for whole numbers, 0 when exact
   * Left out: `0`.
   */
  unit?: Num;
}

export interface AddsUpNamedInputs {
  /**
   * the parts of the sum; a part that is taken away is below 0
   * - column `name`: what the number is
   * - column `value`: the number
   * - column `unit`: what it is rounded to: 1000 for thousands, 1 for whole numbers, 0 when exact
   */
  parts: ReadonlyArray<{ name: string; value: Num; unit?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the total as it is stated */
  total: Num;
  /**
   * what the total is rounded to, and 0 when it is exact
   * Left out: `0`.
   */
  total_unit?: Num;
  /**
   * what the total is called
   * Left out: `total`.
   */
  total_name?: string;
}

export interface CheckReportInputs {
  /** the report: the text of its XML file */
  report: string;
  /** its calculation links: the text of that XML file */
  links: string;
}

export interface CheckReportOwnInputs {
  /** the report: the text of its XML file */
  report: string;
  /** the sums, one a line, such as Assets = Liabilities + Equity - Other; lines that begin with # are left out */
  sums: string;
}

export interface ReportSumInputs {
  /** the report: the text of its XML file */
  report: string;
  /** its calculation links: the text of that XML file */
  links: string;
  /** which sum of the report, numbered from 1 as check_report lists them */
  number: Num;
}

export interface NumberInputs {
  /** a number such as 10,00,000 or 1,000,000 or -12.5; wrong groups are refused */
  text: string;
}

export interface AmountInputs {
  /** the amount; it may not have more decimals than the currency */
  x: Num;
  /** the three letters of the currency, such as INR, USD, JPY or KWD */
  code: string;
}

export interface RoundedAmountInputs {
  /** the amount */
  x: Num;
  /** the three letters of the currency, such as INR, USD, JPY or KWD */
  code: string;
}

export interface ExpInputs {
  /** the power */
  x: Num;
}

export interface LnInputs {
  /** a number above 0 */
  x: Num;
}

export interface NormalInputs {
  /** the number of standard deviations from the average */
  x: Num;
}

export interface Finance {
  /**
   * What do I pay every month?
   * Loans. Gives the payment each month.
   * Example: `finance.emi({ loan: "1000000", percent: "9", months: "12" })` gives the value "87451.48".
   */
  emi(inputs: EmiInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What do I pay every week, quarter or half-year, also with a sum left for the end?
   * Loans. Gives the payment each time.
   * Example: `finance.payment({ loan: "1000000", percent: "9", count: "20", every: "quarter", when: "end", last: "100000" })` gives the value "58627.86".
   */
  payment(inputs: PaymentInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much of each payment is interest, month by month?
   * Loans. Gives all interest of the loan together.
   * Example: `finance.plan({ loan: "1000000", percent: "9", months: "12", payment: "87451.48" })` gives the value "49417.73".
   */
  plan(inputs: PlanInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How long does it take when I keep paying this much, and what is the plan?
   * Loans. Gives all interest of the loan together.
   * Example: `finance.plan_until_paid({ loan: "500000", percent: "10", payment: "25000" })` gives the value "49243.61".
   */
  plan_until_paid(inputs: PlanUntilPaidInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How is one payment of a monthly plan worked out?
   * Loans. Gives what is still owed after that payment.
   * Example: `finance.explain({ loan: "12000", percent: "12", months: "3", payment: "4080.27", number: "2" })` gives the value "4039.86".
   */
  explain(inputs: ExplainInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What do I save when I pay something early: fewer months, or a smaller payment?
   * Loans. Gives no single value; the text has both ways.
   */
  prepay(inputs: PrepayInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does a loan really cost a year, with all its fees?
   * Loans. Gives the yearly cost in percent (APR), as the Reserve Bank of India works it out.
   * Example: `finance.apr({ received: "980000", payments: "87451.48 87451.48 87451.48 87451.48 87451.48 87451.48 874..." })` gives the value "12.827156961876648".
   */
  apr(inputs: AprInputs | Positional, options?: Options): Promise<Result>;

  /**
   * On which days are the payments due?
   * Loans with real dates. Gives no single value; the dates.
   */
  due_dates(inputs: DueDatesInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the interest for the days before the first normal period?
   * Loans with real dates. Gives the interest for those days.
   * Example: `finance.broken_interest({ loan: "1000000", percent: "9", from: "2026-01-12", to: "2026-01-31", rule: "act365" })` gives the value "4684.93".
   */
  broken_interest(inputs: BrokenInterestInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the payment plan with real due dates?
   * Loans with real dates. Gives all interest of the loan together.
   * Example: `finance.plan_dates({ loan: "1000000", percent: "9", payment: "87451.48", paid_out: "2026-01-12", first_due: "2026-02-28", interest: "period", rule: "act365", extra_days: "apart", day: "last", count: "12" })` gives the value "54102.66".
   */
  plan_dates(inputs: PlanDatesInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the dated plan when I pay something early between two due dates?
   * Loans with real dates. Gives all interest of the loan together.
   * Example: `finance.plan_dates_early({ loan: "1000000", percent: "9", payment: "87451.48", paid_out: "2026-01-12", first_due: "2026-02-28", interest: "days", rule: "act365", extra_days: "apart", early: "2026-05-15=100000", day: "last", count: "12" })` gives the value "47255.91".
   */
  plan_dates_early(inputs: PlanDatesEarlyInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How is one payment of a plan with due dates worked out?
   * Loans with real dates. Gives what is still owed after that payment.
   * Example: `finance.plan_dates_explain({ loan: "1000000", percent: "9", payment: "87451.48", paid_out: "2026-01-12", first_due: "2026-02-28", interest: "period", rule: "act365", extra_days: "apart", number: "3", day: "last", count: "12" })` gives the value "758342.15".
   */
  plan_dates_explain(inputs: PlanDatesExplainInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the interest at the next due date when I pay something between two due dates?
   * Loans with real dates. Gives the interest at the next due date.
   * Example: `finance.prepay_between({ owed: "500000", percent: "9", last_due: "2026-03-05", on: "2026-03-20", next_due: "2026-04-05", extra: "100000", rule: "act365" })` gives the value "3427.40".
   */
  prepay_between(inputs: PrepayBetweenInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What do I pay to close the loan on this day?
   * Loans with real dates. Gives everything that is owed, with the interest since the last due date.
   * Example: `finance.close_on({ owed: "500000", percent: "9", last_due: "2026-03-05", on: "2026-03-20", rule: "act365" })` gives the value "501849.32".
   */
  close_on(inputs: CloseOnInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does a late payment cost?
   * Loans with real dates. Gives interest, penal charge and tax together.
   * Example: `finance.late_charge({ overdue: "87451.48", loan_percent: "9", from: "2026-06-05", to: "2026-06-25", percent: "24", rule: "act365" })` gives the value "1581.32".
   */
  late_charge(inputs: LateChargeInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much simple interest is there between two dates?
   * Interest and days. Gives the interest.
   * Example: `finance.simple_interest({ amount: "100000", percent: "8", from: "2026-01-01", to: "2026-07-01", rule: "act365" })` gives the value "3967.12".
   */
  simple_interest(inputs: SimpleInterestInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does an amount grow to with interest on interest?
   * Interest and days. Gives the amount at the end.
   * Example: `finance.compound_interest({ amount: "100000", percent: "8", times_a_year: "4", periods: "20" })` gives the value "148594.74".
   */
  compound_interest(inputs: CompoundInterestInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the real yearly rate behind a stated rate?
   * Interest and days. Gives the effective yearly rate in percent.
   * Example: `finance.effective({ percent: "12", times_a_year: "12" })` gives the value "12.682503013196972".
   */
  effective(inputs: EffectiveInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Which stated yearly rate gives this real yearly rate?
   * Interest and days. Gives the nominal yearly rate in percent.
   * Example: `finance.nominal({ percent: "12.682503", times_a_year: "12" })` gives the value "11.99999998817124".
   */
  nominal(inputs: NominalInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many days lie between two dates, by a day rule?
   * Interest and days. Gives the number of days.
   * Example: `finance.days({ from: "2026-01-31", to: "2026-03-31", rule: "euro" })` gives the value "60".
   */
  days(inputs: DaysInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Which part of a year lies between two dates?
   * Interest and days. Gives the part of a year, such as 0.5.
   * Example: `finance.year_fraction({ from: "2026-01-01", to: "2026-07-01", rule: "act365" })` gives the value "0.4958904109589041095890410959".
   */
  year_fraction(inputs: YearFractionInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What are future amounts worth today, when the first amount is today?
   * Returns. Gives the net present value.
   * Example: `finance.npv({ percent: "10", flows: "-1000 400 400 400" })` gives the value "-5.26".
   */
  npv(inputs: NpvInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does NPV in a spreadsheet give, where the first amount is one period away?
   * Returns. Gives the present value as a spreadsheet works it out.
   * Example: `finance.npv_excel({ percent: "10", flows: "-1000 400 400 400" })` gives the value "-4.78".
   */
  npv_excel(inputs: NpvExcelInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What are amounts on dates worth on the day of the first one?
   * Returns. Gives the present value.
   * Example: `finance.xnpv({ percent: "10", flows: "2026-01-01=-1000 2026-07-01=400 2027-01-01=800" })` gives the value "108.81".
   */
  xnpv(inputs: XnpvInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the rate of return of these amounts, one period apart?
   * Returns. Gives the rate in percent for one period; no value when there are several rates or none.
   * Example: `finance.irr({ flows: "-1000 400 400 400" })` gives the value "9.701025740327293".
   */
  irr(inputs: IrrInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the yearly rate of return of amounts on dates?
   * Returns. Gives the rate in percent a year; no value when there are several rates or none.
   * Example: `finance.xirr({ flows: "2026-04-10=-50000 2027-04-10=60000" })` gives the value "20".
   */
  xirr(inputs: XirrInputs | Positional, options?: Options): Promise<Result>;

  /**
   * By how much did it grow a year, over whole years (CAGR)?
   * Returns. Gives the growth in percent a year.
   * Example: `finance.cagr({ begin: "100000", end: "161051", years: "5" })` gives the value "10".
   */
  cagr(inputs: CagrInputs | Positional, options?: Options): Promise<Result>;

  /**
   * By how much did it grow a year, between two dates?
   * Returns. Gives the growth in percent a year.
   * Example: `finance.cagr_dates({ begin: "100000", end: "150000", from: "2023-04-01", to: "2026-10-01" })` gives the value "12.267172034217691".
   */
  cagr_dates(inputs: CagrDatesInputs | Positional, options?: Options): Promise<Result>;

  /**
   * When do I have my money back?
   * Returns. Gives the years until it is paid back, with money coming in evenly; no value when never.
   * Example: `finance.payback({ flows: "-1000 400 400 400" })` gives the value "2.5".
   */
  payback(inputs: PaybackInputs | Positional, options?: Options): Promise<Result>;

  /**
   * When do I have my money back, if later money counts for less?
   * Returns. Gives the years until it is paid back; no value when never.
   * Example: `finance.payback_discounted({ percent: "10", flows: "-1000 400 400 400 400" })` gives the value "3.01925".
   */
  payback_discounted(inputs: PaybackDiscountedInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What do my regular savings (such as a SIP) grow to?
   * Saving and inflation. Gives the value at the end.
   * Example: `finance.savings_plan({ payment: "5000", percent: "12", count: "120", split: "divided", when: "beginning" })` gives the value "1161695.38".
   */
  savings_plan(inputs: SavingsPlanInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What do my savings grow to when the payment rises every year?
   * Saving and inflation. Gives the value at the end.
   * Example: `finance.rising_savings({ payment: "5000", rise_percent: "10", percent: "12", years: "10", split: "divided", when: "beginning" })` gives the value "1687163.26".
   */
  rising_savings(inputs: RisingSavingsInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much must I save each time to reach a goal?
   * Saving and inflation. Gives the payment in every period.
   * Example: `finance.savings_needed({ goal: "5000000", percent: "12", count: "120", split: "divided" })` gives the value "21735.47".
   */
  savings_needed(inputs: SavingsNeededInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How long does it take to reach a goal?
   * Saving and inflation. Gives the number of payments.
   * Example: `finance.payments_to_goal({ goal: "1000000", payment: "10000", percent: "10", split: "divided" })` gives the value "74".
   */
  payments_to_goal(inputs: PaymentsToGoalInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much can I take out each time so that the money lasts?
   * Saving and inflation. Gives the amount of each withdrawal.
   * Example: `finance.withdrawal({ amount: "5000000", percent: "8", count: "240", split: "divided" })` gives the value "41822.00".
   */
  withdrawal(inputs: WithdrawalInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How long does my money last?
   * Saving and inflation. Gives how many full withdrawals there are; 0 when it lasts for ever.
   * Example: `finance.how_long({ amount: "1000000", takes: "10000", percent: "7", split: "divided" })` gives the value "150".
   */
  how_long(inputs: HowLongInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is left of a return after inflation?
   * Saving and inflation. Gives the return after inflation in percent.
   * Example: `finance.real_return({ percent: "12", inflation: "6" })` gives the value "5.660377358490566".
   */
  real_return(inputs: RealReturnInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What will something cost after some years of inflation?
   * Saving and inflation. Gives the price after those years.
   * Example: `finance.future_cost({ amount: "100000", inflation: "6", years: "10" })` gives the value "179084.77".
   */
  future_cost(inputs: FutureCostInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What can money that comes later buy, in the money of today?
   * Saving and inflation. Gives the value in money of today.
   * Example: `finance.todays_money({ amount: "1000000", inflation: "6", years: "10" })` gives the value "558394.78".
   */
  todays_money(inputs: TodaysMoneyInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much interest has built up since the last coupon?
   * Bonds and bills. Gives the accrued interest for a face value of 100.
   * Example: `finance.accrued_interest({ bond: "indian", maturity: "2034-10-07", coupon: "6.79", settle: "2025-07-24" })` gives the value "2.018138888888889".
   */
  accrued_interest(inputs: AccruedInterestInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is a bond worth at this yield?
   * Bonds and bills. Gives the quoted price for a face value of 100, without accrued interest.
   * Example: `finance.bond_price({ bond: "indian", maturity: "2034-10-07", coupon: "6.79", settle: "2025-07-24", percent: "6.4" })` gives the value "102.67".
   */
  bond_price(inputs: BondPriceInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does a bond yield at this price?
   * Bonds and bills. Gives the yield in percent a year, compounded as often as the coupon is paid.
   * Example: `finance.bond_yield({ bond: "indian", maturity: "2034-10-07", coupon: "6.79", settle: "2025-07-24", clean: "102.5" })` gives the value "6.424072073234995".
   */
  bond_yield(inputs: BondYieldInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much does a bond price move when the yield moves (duration)?
   * Bonds and bills. Gives the modified duration.
   * Example: `finance.bond_risk({ bond: "indian", maturity: "2034-10-07", coupon: "6.79", settle: "2025-07-24", percent: "6.4" })` gives the value "6.67802349427476784484".
   */
  bond_risk(inputs: BondRiskInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the coupon as a part of the price?
   * Bonds and bills. Gives the current yield in percent.
   * Example: `finance.current_yield({ coupon: "6.79", clean: "102.5" })` gives the value "6.624390243902439".
   */
  current_yield(inputs: CurrentYieldInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does an Indian treasury bill yield at this price?
   * Bonds and bills. Gives the yield in percent a year.
   * Example: `finance.bill_yield({ price: "98.65", days_left: "91" })` gives the value "5.488935798109645".
   */
  bill_yield(inputs: BillYieldInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the price of an Indian treasury bill at this yield?
   * Bonds and bills. Gives the price for a face value of 100.
   * Example: `finance.bill_price({ percent: "5.5", days_left: "91" })` gives the value "98.65".
   */
  bill_price(inputs: BillPriceInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the discount rate of a United States treasury bill at this price?
   * Bonds and bills. Gives the discount rate in percent.
   * Example: `finance.bill_discount({ price: "98.65", days_left: "91" })` gives the value "5.340659340659341".
   */
  bill_discount(inputs: BillDiscountInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the price of a United States treasury bill at this discount rate?
   * Bonds and bills. Gives the price for a face value of 100.
   * Example: `finance.bill_price_from_discount({ percent: "5.25", days_left: "91" })` gives the value "98.67".
   */
  bill_price_from_discount(inputs: BillPriceFromDiscountInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How does a lease stand in the books (IFRS 16)?
   * Leases and depreciation. Gives the lease liability on the first day.
   * Example: `finance.lease({ payments: "120000 120000 120000 120000 120000", percent: "9", split: "divided", asset_periods: "5", every: "year", when: "beginning" })` gives the value "388766.39".
   */
  lease(inputs: LeaseInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What happens to a lease when its length or its payments change?
   * Leases and depreciation. Gives the lease liability after the change.
   * Example: `finance.lease_change({ payments: "120000 120000 120000", percent: "9", split: "divided", asset_periods: "3", after: "2", new_payments: "130000 130000 130000", change: "longer", new_asset_periods: "3", new_percent: "10", every: "year" })` gives the value "323290.76".
   */
  lease_change(inputs: LeaseChangeInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much value does an asset lose each year, in equal parts?
   * Leases and depreciation. Gives no single value; the table of the years.
   */
  straight_line(inputs: StraightLineInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much value does an asset lose each year, as a percentage of what is left?
   * Leases and depreciation. Gives no single value; the table of the years.
   */
  written_down(inputs: WrittenDownInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Which yearly percentage writes an asset down to its residual value?
   * Leases and depreciation. Gives the percentage for written_down.
   * Example: `finance.rate_from_life({ cost: "100000", residual: "10000", life: "5" })` gives the value "36.904265551980675".
   */
  rate_from_life(inputs: RateFromLifeInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How is a company doing? All its ratios for two years.
   * Company numbers. Gives no single value; the table of ratios.
   */
  read_company(inputs: ReadCompanyInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How is one ratio of read_company worked out for this year?
   * Company numbers. Gives that ratio.
   * Example: `finance.explain_company({ revenue: "1000 1200", operating_profit: "150 200", profit: "90 130", assets: "800 900", equity: "400 500", days: "365", ratio: "net margin" })` gives the value "10.833333333333333".
   */
  explain_company(inputs: ExplainCompanyInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is left of sales after the cost of the goods?
   * Ratios. Gives the gross margin in percent.
   * Example: `finance.gross_margin({ revenue: "1200", cost_of_sales: "700" })` gives the value "41.666666666666667".
   */
  gross_margin(inputs: GrossMarginInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the EBITDA margin?
   * Ratios. Gives operating profit before depreciation, in percent of sales.
   * Example: `finance.ebitda_margin({ revenue: "1200", operating_profit: "200", depreciation: "50" })` gives the value "20.833333333333333".
   */
  ebitda_margin(inputs: EbitdaMarginInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the operating margin?
   * Ratios. Gives operating profit in percent of sales.
   * Example: `finance.operating_margin({ revenue: "1200", operating_profit: "200" })` gives the value "16.666666666666667".
   */
  operating_margin(inputs: OperatingMarginInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much of each sale is profit?
   * Ratios. Gives profit in percent of sales.
   * Example: `finance.net_margin({ revenue: "1200", profit: "130" })` gives the value "10.833333333333333".
   */
  net_margin(inputs: NetMarginInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does the company earn on the owners' money (ROE)?
   * Ratios. Gives the return on equity in percent.
   * Example: `finance.return_on_equity({ profit: "130", equity: "400 500" })` gives the value "28.888888888888889".
   */
  return_on_equity(inputs: ReturnOnEquityInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does the company earn on everything it has (ROA)?
   * Ratios. Gives the return on assets in percent.
   * Example: `finance.return_on_assets({ profit: "130", assets: "900" })` gives the value "14.444444444444444".
   */
  return_on_assets(inputs: ReturnOnAssetsInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does the business earn on the capital at work (ROCE)?
   * Ratios. Gives the return on capital employed in percent, before tax.
   * Example: `finance.return_on_capital({ operating_profit: "200", capital: "700" })` gives the value "28.571428571428571".
   */
  return_on_capital(inputs: ReturnOnCapitalInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does the business earn on the money put into it, after tax (ROIC)?
   * Ratios. Gives the return on invested capital in percent.
   * Example: `finance.return_on_invested_capital({ operating_profit: "200", tax_percent: "25", invested: "700" })` gives the value "21.428571428571429".
   */
  return_on_invested_capital(inputs: ReturnOnInvestedCapitalInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How large is the debt next to the owners' money?
   * Ratios. Gives debt divided by equity.
   * Example: `finance.debt_to_equity({ debt: "300", equity: "500" })` gives the value "0.6".
   */
  debt_to_equity(inputs: DebtToEquityInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Which part of the assets is paid for with debt?
   * Ratios. Gives debt in percent of the assets.
   * Example: `finance.debt_to_assets({ debt: "300", assets: "900" })` gives the value "33.333333333333333".
   */
  debt_to_assets(inputs: DebtToAssetsInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What debt is left after paying with all the cash?
   * Ratios. Gives the net debt.
   * Example: `finance.net_debt({ debt: "300", cash: "80" })` gives the value "220".
   */
  net_debt(inputs: NetDebtInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many years of EBITDA would pay the net debt?
   * Ratios. Gives the number of years.
   * Example: `finance.net_debt_to_ebitda({ debt: "300", cash: "80", ebitda: "250" })` gives the value "0.88".
   */
  net_debt_to_ebitda(inputs: NetDebtToEbitdaInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many times does the profit pay the interest?
   * Ratios. Gives the interest cover, in times.
   * Example: `finance.interest_cover({ operating_profit: "200", interest: "30" })` gives the value "6.666666666666667".
   */
  interest_cover(inputs: InterestCoverInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many times is a year of interest and repayments covered (DSCR)?
   * Ratios. Gives the debt service cover, in times.
   * Example: `finance.debt_service_cover({ available: "250", interest: "30", principal: "70" })` gives the value "2.5".
   */
  debt_service_cover(inputs: DebtServiceCoverInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Can the company pay what is due within a year?
   * Ratios. Gives the current ratio, in times.
   * Example: `finance.current_ratio({ current_assets: "500", current_liabilities: "250" })` gives the value "2".
   */
  current_ratio(inputs: CurrentRatioInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Can it pay without selling its goods first?
   * Ratios. Gives the quick ratio, in times.
   * Example: `finance.quick_ratio({ current_assets: "500", inventory: "200", current_liabilities: "250" })` gives the value "1.2".
   */
  quick_ratio(inputs: QuickRatioInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Can it pay with its cash alone?
   * Ratios. Gives the cash ratio, in times.
   * Example: `finance.cash_ratio({ cash: "80", current_liabilities: "250" })` gives the value "0.32".
   */
  cash_ratio(inputs: CashRatioInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the working capital?
   * Ratios. Gives current assets less current liabilities.
   * Example: `finance.working_capital({ current_assets: "500", current_liabilities: "250" })` gives the value "250".
   */
  working_capital(inputs: WorkingCapitalInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many times a year do the sales turn over what is held, such as the assets?
   * Ratios. Gives the turnover, in times.
   * Example: `finance.turnover({ revenue: "1200", held: "800 900" })` gives the value "1.411764705882353".
   */
  turnover(inputs: TurnoverInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many days do the goods lie in store?
   * Ratios. Gives the days.
   * Example: `finance.inventory_days({ inventory: "200", cost_of_sales: "700", days: "365" })` gives the value "104.285714285714286".
   */
  inventory_days(inputs: InventoryDaysInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many days do customers take to pay?
   * Ratios. Gives the days.
   * Example: `finance.receivable_days({ receivables: "150", revenue: "1200", days: "365" })` gives the value "45.625".
   */
  receivable_days(inputs: ReceivableDaysInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many days does the company take to pay its suppliers?
   * Ratios. Gives the days.
   * Example: `finance.payable_days({ payables: "100", purchases: "720", days: "365" })` gives the value "50.694444444444444".
   */
  payable_days(inputs: PayableDaysInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many days pass from paying a supplier to being paid by a customer?
   * Ratios. Gives the days of the cash cycle.
   * Example: `finance.cash_cycle({ inventory_days: "104", receivable_days: "46", payable_days: "51" })` gives the value "99".
   */
  cash_cycle(inputs: CashCycleInputs | Positional, options?: Options): Promise<Result>;

  /**
   * By how many percent did a number grow?
   * Ratios. Gives the growth in percent.
   * Example: `finance.growth({ before: "1000", now: "1200" })` gives the value "20".
   */
  growth(inputs: GrowthInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What profit belongs to one share (EPS)?
   * Ratios. Gives the earnings per share.
   * Example: `finance.earnings_per_share({ profit: "1300000", shares: "100000" })` gives the value "13".
   */
  earnings_per_share(inputs: EarningsPerShareInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the profit for one share if more shares existed already?
   * Ratios. Gives the diluted earnings per share.
   * Example: `finance.diluted_earnings_per_share({ profit: "1300000", shares: "100000", added_shares: "20000" })` gives the value "10.833333333333333".
   */
  diluted_earnings_per_share(inputs: DilutedEarningsPerShareInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many shares earned the profit, when shares were issued or bought back in the year?
   * Ratios. Gives the weighted number of shares.
   * Example: `finance.weighted_shares({ at_start: "100000", from: "2025-04-01", to: "2026-03-31", changes: "2025-10-01=20000" })` gives the value "109972.602739726027397".
   */
  weighted_shares(inputs: WeightedSharesInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What equity belongs to one share?
   * Ratios. Gives the book value of one share.
   * Example: `finance.book_value_per_share({ equity: "5000000", shares: "100000" })` gives the value "50".
   */
  book_value_per_share(inputs: BookValuePerShareInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Which part of the profit was paid out as dividends?
   * Ratios. Gives the payout in percent.
   * Example: `finance.payout({ dividends: "40", profit: "130" })` gives the value "30.769230769230769".
   */
  payout(inputs: PayoutInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many years of earnings does a share cost (P/E)?
   * Ratios. Gives the price to earnings ratio.
   * Example: `finance.price_to_earnings({ price: "260", earnings_per_share: "13" })` gives the value "20".
   */
  price_to_earnings(inputs: PriceToEarningsInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many times the book value does a share cost?
   * Ratios. Gives the price to book ratio.
   * Example: `finance.price_to_book({ price: "260", book_value_per_share: "50" })` gives the value "5.2".
   */
  price_to_book(inputs: PriceToBookInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many years of sales do all shares cost?
   * Ratios. Gives the price to sales ratio.
   * Example: `finance.price_to_sales({ market_value: "2600", revenue: "1200" })` gives the value "2.166666666666667".
   */
  price_to_sales(inputs: PriceToSalesInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does the dividend bring on the price?
   * Ratios. Gives the dividend yield in percent.
   * Example: `finance.dividend_yield({ dividend: "4", price: "260" })` gives the value "1.538461538461538".
   */
  dividend_yield(inputs: DividendYieldInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Is the price high for the growth (PEG)?
   * Ratios. Gives the P/E divided by the growth.
   * Example: `finance.peg({ price_to_earnings: "20", growth_percent: "16" })` gives the value "1.25".
   */
  peg(inputs: PegInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does the whole business cost?
   * Ratios. Gives the enterprise value.
   * Example: `finance.enterprise_value({ market_value: "2600", debt: "300", cash: "80" })` gives the value "2820".
   */
  enterprise_value(inputs: EnterpriseValueInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many years of EBITDA does the whole business cost?
   * Ratios. Gives EV / EBITDA.
   * Example: `finance.ev_to_ebitda({ enterprise_value: "2820", ebitda: "250" })` gives the value "11.28".
   */
  ev_to_ebitda(inputs: EvToEbitdaInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How many years of sales does the whole business cost?
   * Ratios. Gives EV / sales.
   * Example: `finance.ev_to_sales({ enterprise_value: "2820", revenue: "1200" })` gives the value "2.35".
   */
  ev_to_sales(inputs: EvToSalesInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Where does the return on equity come from (DuPont)?
   * Ratios. Gives the return on equity in percent.
   * Example: `finance.dupont({ profit: "130", revenue: "1200", assets: "900", equity: "500" })` gives the value "26".
   */
  dupont(inputs: DupontInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Where does the return on equity come from, in five parts?
   * Ratios. Gives the return on equity in percent.
   * Example: `finance.dupont_five({ profit: "130", before_tax: "170", operating_profit: "200", revenue: "1200", assets: "900", equity: "500" })` gives the value "26".
   */
  dupont_five(inputs: DupontFiveInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What return do owners expect (CAPM)?
   * Worth of a company. Gives the cost of equity in percent a year.
   * Example: `finance.cost_of_equity({ risk_free: "7", beta: "1.2", premium: "6" })` gives the value "14.2".
   */
  cost_of_equity(inputs: CostOfEquityInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What would the beta be without debt?
   * Worth of a company. Gives the beta without debt.
   * Example: `finance.unlevered_beta({ beta: "1.2", debt: "300", equity: "700", tax_percent: "25" })` gives the value "0.908108108108108".
   */
  unlevered_beta(inputs: UnleveredBetaInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the beta with this much debt?
   * Worth of a company. Gives the beta with the debt.
   * Example: `finance.relevered_beta({ unlevered: "0.9", debt: "300", equity: "700", tax_percent: "25" })` gives the value "1.189285714285714".
   */
  relevered_beta(inputs: ReleveredBetaInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does the money of a company cost (WACC)?
   * Worth of a company. Gives the weighted average cost of capital in percent a year.
   * Example: `finance.cost_of_capital({ equity: "700", cost_of_equity: "14.2", debt: "300", cost_of_debt: "10", tax_percent: "25" })` gives the value "12.19".
   */
  cost_of_capital(inputs: CostOfCapitalInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What cash does a year of business leave for owners and lenders?
   * Worth of a company. Gives the free cash flow.
   * Example: `finance.free_cash_flow({ operating_profit: "200", tax_percent: "25", depreciation: "50", capital_spending: "80", more_working_capital: "20" })` gives the value "100".
   */
  free_cash_flow(inputs: FreeCashFlowInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is a company and one share worth (discounted cash flow)?
   * Worth of a company. Gives the worth of one share.
   * Example: `finance.dcf({ flows: "100 112 125 138 150", percent: "11", ending: "growth", shares: "100", debt: "200", cash: "50", growth: "3" })` gives the value "14.48".
   */
  dcf(inputs: DcfInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What growth does a price expect?
   * Worth of a company. Gives the growth after the last year in percent, for ever.
   * Example: `finance.implied_growth({ flows: "100 112 125 138 150", percent: "11.22", enterprise: "2400" })` gives the value "6.411064902900413".
   */
  implied_growth(inputs: ImpliedGrowthInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is a share worth from its growing dividend (Gordon)?
   * Worth of a company. Gives the worth of one share.
   * Example: `finance.dividend_value({ next_dividend: "5", cost_percent: "12", growth_percent: "7" })` gives the value "100.00".
   */
  dividend_value(inputs: DividendValueInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is a share worth from the dividends of coming years and a steady growth after?
   * Worth of a company. Gives the worth of one share.
   * Example: `finance.dividend_stages({ dividends: "5 6 7", cost_percent: "12", growth_percent: "7" })` gives the value "120.85".
   */
  dividend_stages(inputs: DividendStagesInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What yearly return can a buyer expect at this share price?
   * Worth of a company. Gives the return in percent a year.
   * Example: `finance.return_in_price({ price: "100", next_dividend: "5", growth_percent: "7" })` gives the value "12".
   */
  return_in_price(inputs: ReturnInPriceInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How does the worth of a share move with the rate and the ending?
   * Worth of a company. Gives no single value; a table.
   */
  sensitivity(inputs: SensitivityInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is a company worth next to others like it?
   * Worth of a company. Gives the worth at the median multiple.
   * Example: `finance.peers({ what: "EBITDA", peers: "A=900=100;B=1500=150;C=800=100", metric: "120" })` gives the value "1080".
   */
  peers(inputs: PeersInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much must I sell to lose nothing?
   * Worth of a company. Gives the number of whole units.
   * Example: `finance.break_even({ fixed: "500000", price: "250", variable: "150" })` gives the value "5000".
   */
  break_even(inputs: BreakEvenInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How far can sales fall before there is a loss?
   * Worth of a company. Gives the fall in percent.
   * Example: `finance.safety_margin({ sales: "2000000", break_even_sales: "1250000" })` gives the value "37.5".
   */
  safety_margin(inputs: SafetyMarginInputs | Positional, options?: Options): Promise<Result>;

  /**
   * By how much does profit move when sales move by 1%?
   * Worth of a company. Gives the operating leverage.
   * Example: `finance.operating_leverage({ units: "8000", price: "250", variable: "150", fixed: "500000" })` gives the value "2.666666666666667".
   */
  operating_leverage(inputs: OperatingLeverageInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What are the returns behind a list of prices?
   * Risk and portfolios. Gives no single value; the returns in percent.
   */
  returns_of(inputs: ReturnsOfInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the plain average of the returns?
   * Risk and portfolios. Gives the average in percent.
   * Example: `finance.average_return({ returns: "12 -5 8 10" })` gives the value "6.25".
   */
  average_return(inputs: AverageReturnInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Which return a year gives the same growth as all periods together?
   * Risk and portfolios. Gives the return in percent a year.
   * Example: `finance.yearly_return({ returns: "2 -1 3 1", a_year: "12" })` gives the value "15.926278581289462".
   */
  yearly_return(inputs: YearlyReturnInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much do the returns jump around?
   * Risk and portfolios. Gives the volatility in percent a year.
   * Example: `finance.volatility({ returns: "2 -1 3 1 -2", a_year: "12", spread: "sample" })` gives the value "7.183313998427188".
   */
  volatility(inputs: VolatilityInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How far do the returns move away from a benchmark?
   * Risk and portfolios. Gives the tracking error in percent a year.
   * Example: `finance.tracking_error({ returns: "2 -1 3 1 -2", benchmark: "1 -1 2 2 -1", a_year: "12", spread: "sample" })` gives the value "3.464101615137755".
   */
  tracking_error(inputs: TrackingErrorInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How large is the risk of falling below a target?
   * Risk and portfolios. Gives the downside risk in percent a year.
   * Example: `finance.downside_risk({ returns: "2 -1 3 1 -2", a_year: "12" })` gives the value "3.464101615137755".
   */
  downside_risk(inputs: DownsideRiskInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Was the return worth the risk (Sharpe ratio)?
   * Risk and portfolios. Gives the Sharpe ratio.
   * Example: `finance.sharpe({ returns: "2 -1 3 1 -2 4", risk_free: "6", a_year: "12", split: "divided", spread: "sample" })` gives the value "0.996889572558454".
   */
  sharpe(inputs: SharpeInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Was the return worth the risk of losses (Sortino ratio)?
   * Risk and portfolios. Gives the Sortino ratio.
   * Example: `finance.sortino({ returns: "2 -1 3 1 -2 4", risk_free: "6", a_year: "12", split: "divided" })` gives the value "1.940285000290664".
   */
  sortino(inputs: SortinoInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Do two lists of returns move together?
   * Risk and portfolios. Gives the correlation, from -1 to 1.
   * Example: `finance.correlation({ a: "2 -1 3 1 -2", b: "1 -1 2 2 -1" })` gives the value "0.890348201048451".
   */
  correlation(inputs: CorrelationInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How did the returns move with the market (beta and alpha)?
   * Risk and portfolios. Gives the beta.
   * Example: `finance.market_risk({ returns: "2 -1 3 1 -2", market: "1 -1 2 2 -1", risk_free: "6", a_year: "12", split: "divided" })` gives the value "1.217391304347826".
   */
  market_risk(inputs: MarketRiskInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What did the money grow by, whatever was paid in or taken out?
   * Risk and portfolios. Gives the time-weighted return in percent.
   * Example: `finance.time_weighted({ stretches: "100000=110000;160000=152000" })` gives the value "4.5".
   */
  time_weighted(inputs: TimeWeightedInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How deep did it fall from a high to a later low?
   * Risk and portfolios. Gives the deepest fall in percent.
   * Example: `finance.drawdown({ values: "100 120 90 105 130 125" })` gives the value "25".
   */
  drawdown(inputs: DrawdownInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What do my holdings bring together, and how much do they move?
   * Risk and portfolios. Gives the volatility of the whole in percent a year.
   * Example: `finance.portfolio({ holdings: "Shares=600000=12=18;Bonds=400000=7=5", correlations: "1 0.2;0.2 1" })` gives the value "11.370136322841516".
   */
  portfolio(inputs: PortfolioInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Which mix of two holdings moves least?
   * Risk and portfolios. Gives the share of the first holding in percent.
   * Example: `finance.least_risk({ volatility_a: "18", volatility_b: "5", correlation: "0.2" })` gives the value "2.236421725239617".
   */
  least_risk(inputs: LeastRiskInputs | Positional, options?: Options): Promise<Result>;

  /**
   * To how many holdings of equal size does my portfolio compare?
   * Risk and portfolios. Gives that number of holdings.
   * Example: `finance.concentration({ amounts: "500000 200000 200000 100000" })` gives the value "2.941176470588235".
   */
  concentration(inputs: ConcentrationInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What must I buy or sell to get back to my plan?
   * Risk and portfolios. Gives no single value; the trades.
   */
  rebalance(inputs: RebalanceInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Who owns how much of the company?
   * Startups. Gives all shares together.
   * Example: `finance.cap_table({ holders: "Asha=6000000;Ravi=4000000" })` gives the value "10000000".
   */
  cap_table(inputs: CapTableInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does each owner have after a funding round, with SAFEs, notes and an option pool?
   * Startups. Gives the price of one new share.
   * Example: `finance.funding_round({ holders: "Asha=6000000;Ravi=4000000", pre_money: "40000000", investment: "10000000", convertibles: "Seed=2000000=20000000", pool: "10" })` gives the value "3.15".
   */
  funding_round(inputs: FundingRoundInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is left of my share after more funding rounds?
   * Startups. Gives the share in percent.
   * Example: `finance.diluted_share({ percent: "60", sold: "20 15 10" })` gives the value "36.72".
   */
  diluted_share(inputs: DilutedShareInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Who gets what when the company is sold?
   * Startups. Gives what one common share gets.
   * Example: `finance.exit_payout({ amount: "100000000", common: "Asha=6000000;Ravi=4000000", preferred: "Series A=2500000=20000000=1=plain" })` gives the value "8".
   */
  exit_payout(inputs: ExitPayoutInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How long does the cash last?
   * Startups. Gives the full months before the cash is gone; no value when it never runs out.
   * Example: `finance.runway({ cash: "5000000", income: "200000", costs: "800000", income_growth: "10", cost_growth: "2" })` gives the value "8".
   */
  runway(inputs: RunwayInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much money is burned for each 1 of new yearly revenue?
   * Startups. Gives the burn multiple.
   * Example: `finance.burn_multiple({ burned: "6000000", new_yearly_revenue: "4000000" })` gives the value "1.5".
   */
  burn_multiple(inputs: BurnMultipleInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does it cost to win one customer (CAC)?
   * Startups. Gives the cost for one customer.
   * Example: `finance.acquisition_cost({ spent: "1000000", customers: "400" })` gives the value "2500.00".
   */
  acquisition_cost(inputs: AcquisitionCostInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does one customer bring while they stay (LTV)?
   * Startups. Gives the lifetime value.
   * Example: `finance.lifetime_value({ revenue: "1000", margin_percent: "70", churn_percent: "5" })` gives the value "14000.00".
   */
  lifetime_value(inputs: LifetimeValueInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does a customer bring for each 1 that it costs to win them?
   * Startups. Gives lifetime value divided by acquisition cost.
   * Example: `finance.value_to_cost({ lifetime_value: "14000", acquisition_cost: "2500" })` gives the value "5.6".
   */
  value_to_cost(inputs: ValueToCostInputs | Positional, options?: Options): Promise<Result>;

  /**
   * After how many months has a customer earned back what they cost?
   * Startups. Gives the months.
   * Example: `finance.cost_back({ acquisition_cost: "2500", revenue: "1000", margin_percent: "70" })` gives the value "3.571428571428571".
   */
  cost_back(inputs: CostBackInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much of the revenue from the same customers is still there (net revenue retention)?
   * Startups. Gives the revenue kept in percent.
   * Example: `finance.revenue_kept({ start_revenue: "1000000", more: "150000", less: "30000", lost: "70000" })` gives the value "105".
   */
  revenue_kept(inputs: RevenueKeptInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What growth a month leads from one number to another?
   * Startups. Gives the growth a month in percent.
   * Example: `finance.monthly_growth({ before: "100000", now: "200000", months: "12" })` gives the value "5.946309435929526".
   */
  monthly_growth(inputs: MonthlyGrowthInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What do growth and margin add up to (rule of 40)?
   * Startups. Gives growth plus margin, in percent.
   * Example: `finance.rule_of_40({ growth_percent: "30", margin_percent: "15" })` gives the value "45".
   */
  rule_of_40(inputs: RuleOf40Inputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is an option worth (Black-Scholes-Merton)?
   * Options. Gives the price of an option that can be used on the last day only.
   * Example: `finance.option_price({ kind: "call", spot: "100", strike: "95", years: "0.5", percent: "5", volatility: "20" })` gives the value "9.87".
   */
  option_price(inputs: OptionPriceInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How does an option price move (delta, gamma, vega, theta, rho)?
   * Options. Gives the delta; the text has all five.
   * Example: `finance.option_risks({ kind: "call", spot: "100", strike: "95", years: "0.5", percent: "5", volatility: "20" })` gives the value "0.729130611328804".
   */
  option_risks(inputs: OptionRisksInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is an option worth by a tree, also when it can be used early?
   * Options. Gives the price of the option.
   * Example: `finance.option_tree({ kind: "put", spot: "100", strike: "105", years: "1", percent: "5", volatility: "20", early: "yes", count: "50" })` gives the value "8.74".
   */
  option_tree(inputs: OptionTreeInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Which volatility does an option price stand for?
   * Options. Gives the volatility in percent a year.
   * Example: `finance.implied_volatility({ kind: "call", spot: "100", strike: "95", years: "0.5", price: "9.87", percent: "5" })` gives the value "19.988288247365884".
   */
  implied_volatility(inputs: ImpliedVolatilityInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Do a call price and a put price fit each other (put-call parity)?
   * Options. Gives the gap; above 0 the call is too dear next to the put.
   * Example: `finance.parity({ call: "9.87", put_price: "2.52", spot: "100", strike: "95", years: "0.5", percent: "5" })` gives the value "0.004441642691604".
   */
  parity(inputs: ParityInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the profit of a bought option when the share ends at this price?
   * Options. Gives the profit for one share.
   * Example: `finance.at_the_end({ kind: "call", strike: "95", paid: "9.87", later: "120" })` gives the value "15.13".
   */
  at_the_end(inputs: AtTheEndInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Which continuous rate gives the same growth as a yearly rate?
   * Options. Gives the continuous rate in percent a year.
   * Example: `finance.continuous_rate({ percent: "5" })` gives the value "4.8790164169432".
   */
  continuous_rate(inputs: ContinuousRateInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the GST on an amount without tax?
   * GST. Gives the total with tax.
   * Example: `finance.gst({ value: "10000", percent: "18", place: "same" })` gives the value "11800.00".
   */
  gst(inputs: GstInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much GST is inside a price that already has it?
   * GST. Gives the tax that is inside.
   * Example: `finance.gst_inside({ total: "11800", percent: "18", place: "same" })` gives the value "1800.00".
   */
  gst_inside(inputs: GstInsideInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does a bill come to with GST?
   * GST. Gives the grand total of the bill.
   * Example: `finance.gst_bill({ lines: "Chairs=10000=18;Books=500=0", place: "same" })` gives the value "12300".
   */
  gst_bill(inputs: GstBillInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How much income tax do I pay in India?
   * Income tax of India. Gives the tax to pay.
   * Example: `finance.income_tax({ year: "2026", normal: "1500000", regime: "new" })` gives the value "109200".
   */
  income_tax(inputs: IncomeTaxInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Which is cheaper for me, the new or the old tax regime?
   * Income tax of India. Gives what is saved with the cheaper one.
   * Example: `finance.both_regimes({ year: "2026", normal: "1500000", old_normal: "1200000" })` gives the value "70200".
   */
  both_regimes(inputs: BothRegimesInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is left of a salary after the standard deduction?
   * Income tax of India. Gives the salary after the deduction.
   * Example: `finance.salary_after_standard({ year: "2026", salary: "1500000", regime: "new" })` gives the value "1425000".
   */
  salary_after_standard(inputs: SalaryAfterStandardInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the tax by slabs, for slabs that I give?
   * Income tax of India. Gives the tax.
   * Example: `finance.slab_tax({ income: "1500000", slabs: "0=0;400000=5;800000=10;1200000=15" })` gives the value "105000".
   */
  slab_tax(inputs: SlabTaxInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the tax on selling land or a house bought before 23 July 2024?
   * Income tax of India. Gives the smaller tax of the two ways, without surcharge and cess.
   * Example: `finance.land_tax({ sold_for: "10000000", cost_of_sale: "100000", bought_for: "3000000", index_then: "200", index_now: "376" })` gives the value "852000".
   */
  land_tax(inputs: LandTaxInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the cost of a share bought before 1 February 2018, for the tax on its sale?
   * Income tax of India. Gives the cost that counts.
   * Example: `finance.share_cost_2018({ bought_for: "100", price_2018: "250", sold_for: "400" })` gives the value "250".
   */
  share_cost_2018(inputs: ShareCost2018Inputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the wage limit of the provident fund (EPF) on a day?
   * Provident funds of India. Gives the monthly wage limit.
   * Example: `finance.epf_limit({ on: "2026-10-01" })` gives the value "25000".
   */
  epf_limit(inputs: EpfLimitInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What goes into my provident fund (EPF) in one month?
   * Provident funds of India. Gives what goes into the member's own account.
   * Example: `finance.epf_month({ wage: "40000", limit: "25000", paid_on: "up_to_limit", pension_member: "yes" })` gives the value "3917".
   */
  epf_month(inputs: EpfMonthInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is in my provident fund (EPF) after a year?
   * Provident funds of India. Gives the balance at the end of the year.
   * Example: `finance.epf_year({ opening: "500000", paid: "5000 5000 5000 5000 5000 5000 5000 5000 5000 5000 5000 5000", percent: "8.25" })` gives the value "603519".
   */
  epf_year(inputs: EpfYearInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is in my public provident fund (PPF) after a financial year?
   * Provident funds of India. Gives the balance at the end of the year.
   * Example: `finance.ppf_year({ opening: "100000", first_year: "2026", percent: "7.1", deposits: "2026-04-04=50000 2026-10-10=20000" })` gives the value "181242".
   */
  ppf_year(inputs: PpfYearInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What does the same PPF deposit every year grow to?
   * Provident funds of India. Gives the balance at the end.
   * Example: `finance.ppf_plan({ yearly: "150000", years: "15", percent: "7.1" })` gives the value "4068208".
   */
  ppf_plan(inputs: PpfPlanInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Do these numbers give this total, or is it more than rounding?
   * Sums and reports. Gives the total less the sum of the parts.
   * Example: `finance.adds_up({ parts: "1250 3400 980", total: "4650", unit: "0" })` gives the value "-980".
   */
  adds_up(inputs: AddsUpInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Do these named parts give this total, or is it more than rounding?
   * Sums and reports. Gives the total less the sum of the parts.
   * Example: `finance.adds_up_named({ parts: "Cash=120=1;Stock=80=1", total: "201", total_unit: "1" })` gives the value "1".
   */
  adds_up_named(inputs: AddsUpNamedInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Do the sums of a company report in XBRL add up?
   * Sums and reports. Gives no single value.
   */
  check_report(inputs: CheckReportInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Do the sums that I write myself hold in a company report in XBRL?
   * Sums and reports. Gives no single value.
   */
  check_report_own(inputs: CheckReportOwnInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How is one sum of a report worked out?
   * Sums and reports. Gives no single value; the working of that sum.
   */
  report_sum(inputs: ReportSumInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What number is this text, as people write it?
   * Numbers and currencies. Gives the number without separators.
   * Example: `finance.number({ text: "10,00,000" })` gives the value "1000000".
   */
  number(inputs: NumberInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How is an amount of money written in its currency?
   * Numbers and currencies. Gives the amount as text.
   * Example: `finance.amount({ x: "1234567.89", code: "INR" })` gives the value "₹12,34,567.89".
   */
  amount(inputs: AmountInputs | Positional, options?: Options): Promise<Result>;

  /**
   * How is an amount written after rounding it to the decimals of its currency?
   * Numbers and currencies. Gives the amount as text.
   * Example: `finance.rounded_amount({ x: "1234.5675", code: "KWD" })` gives the value "KWD 1,234.568".
   */
  rounded_amount(inputs: RoundedAmountInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is e to this power?
   * Numbers and currencies. Gives e to the power of x.
   * Example: `finance.exp({ x: "1" })` gives the value "2.718281828459045235360287471".
   */
  exp(inputs: ExpInputs | Positional, options?: Options): Promise<Result>;

  /**
   * What is the natural logarithm?
   * Numbers and currencies. Gives the natural logarithm of x.
   * Example: `finance.ln({ x: "10" })` gives the value "2.3025850929940456840179914545".
   */
  ln(inputs: LnInputs | Positional, options?: Options): Promise<Result>;

  /**
   * Which part of the normal distribution lies below this number?
   * Numbers and currencies. Gives a part from 0 to 1.
   * Example: `finance.normal({ x: "1.96" })` gives the value "0.9750021048517795658634157309".
   */
  normal(inputs: NormalInputs | Positional, options?: Options): Promise<Result>;
}

export type FunctionName = keyof Finance;

/** Every function of the catalogue as a method. */
export const finance: Readonly<Finance>;

/** Works out one function by its name. Throws FinanceError when the calculation is refused. */
export function calculate(name: FunctionName | (string & {}), inputs?: object | Positional, options?: Options): Promise<Result>;

/** What each function asks, takes and gives, with an example. */
export function catalog(): Promise<CatalogFunction[]>;

/** One request of the protocol as JSON text, and the reply as JSON text. For your own transport, such as MCP. */
export function request(text: string): Promise<string>;

/** Gives the core yourself: the bytes of finance.wasm, a WebAssembly.Module, a Response or a URL. */
export function load(source?: BufferSource | WebAssembly.Module | Response | URL | string | PromiseLike<Response>): Promise<void>;

export const version: string;
