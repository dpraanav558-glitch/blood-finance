// Made by connect/build.mjs from the catalogue of the core. Do not edit.

/** A number: as text, with or without separators ("10,00,000"), or as a JavaScript number. Text keeps every digit. */
export type Num = string | number | bigint;

/** The inputs in the order of the catalogue. */
export type Positional = ReadonlyArray<unknown>;

/** How much comes back: the number, the working as text, or every step as data. */
export type Show = "answer" | "steps" | "full";

export interface Options<S extends Show = Show> {
  /** How much comes back. Left out: "answer". */
  show?: S;
  /** The link to the working on the website, with "steps" and "full". false: none. An address: your own page. */
  link?: boolean | string;
  /** How numbers look in the text: 10,00,000.50 (the default), 1,000,000.50, 1.000.000,50, 1 000 000,50, 1'000'000.50 or 1000000.50. */
  style?: "indian" | "international" | "european" | "spaced" | "swiss" | "plain";
}

export interface Working {
  /** The one number that the question asks for, as text, or null when there is no single one. */
  value: string | null;
  /** What a person reads first: a table or a working. */
  text: string;
  /** The working, when `text` is a table, and otherwise null. */
  steps: string | null;
  /** Opens this working on the website, or null. */
  link: string | null;
}

export interface Result extends Working {
  /** Everything, as data. Numbers in it are text. */
  answer: any;
}

/** What a call gives: the number as text, or data when there is no single number; a working; or everything. */
export type Shown<S extends Show, A = any> = S extends "answer" ? A : S extends "steps" ? Working : Result;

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

export interface FutureValueOfFlowsInputs {
  /** the rate in percent for one period, above -100 */
  percent: Num;
  /** the amounts in order, one period apart; money you pay out is below 0 */
  flows: ReadonlyArray<Num> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface FutureValueOnDatesInputs {
  /** the rate in percent a year, above -100 */
  percent: Num;
  /** each date with its amount, in any order; money you pay out is below 0 */
  flows: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface HoldingReturnInputs {
  /** what was paid for it, above 0 */
  begin: Num;
  /** what it is worth or was sold for, not below 0 */
  end: Num;
  /**
   * what it paid out in the time, such as dividends, interest or rent
   * Left out: `0`.
   */
  income?: Num;
}

export interface ReturnOnInvestmentInputs {
  /** all that was spent on it, above 0 */
  cost: Num;
  /** all that came back from it, with what it is still worth */
  returned: Num;
}

export interface YearlyFromShortInputs {
  /** the return of the whole time, in percent, above -100 */
  percent: Num;
  /** how many days the time has, 36600 at most; or months, with year_days=12 */
  count: Num;
  /**
   * how the short time is repeated
   * - `compound`: with interest on interest
   * - `simple`: without interest on interest
   */
  by: "compound" | "simple";
  /**
   * how many of these days a year has: 365, 360, or 252 trading days; 366 at most
   * Left out: `365`.
   */
  year_days?: Num;
}

export interface LogReturnsInputs {
  /** the prices in the order of time, each one above 0; from 2 to 5000 of them */
  prices: ReadonlyArray<Num> | string;
}

export interface DietzReturnInputs {
  /** the value at the end of the first day, not below 0 */
  begin: Num;
  /** the value at the end of the last day, with all deposits */
  end: Num;
  /** the day of the first valuation */
  from: string;
  /** the day of the last valuation */
  to: string;
  /**
   * how deposits are weighted
   * - `modified`: by the days that each one was there; it counts from the end of its day
   * - `simple`: as if all came in the middle of the time
   */
  way: "modified" | "simple";
  /** what was put in on each date; what was taken out is below 0. The dates are from the first day to the last day */
  deposits?: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
}

export interface ReturnAfterFeesInputs {
  /** the return before fees in percent a year, above -100 */
  percent: Num;
  /** the fee of each year in percent, taken at the end of the year from the value that is there then; from 0 to below 100 */
  fee_percent: Num;
  /** for how many years the money stays; from 1 to 200 */
  years: Num;
  /**
   * taken off once at the start, in percent of what is paid in; from 0 to below 100
   * Left out: `0`.
   */
  entry_percent?: Num;
  /**
   * taken off once at the end, in percent of the value; from 0 to below 100
   * Left out: `0`.
   */
  exit_percent?: Num;
}

export interface ReturnAfterTaxInputs {
  /** the return before tax in percent a year, above -100 */
  percent: Num;
  /** the tax on the gain in percent, from 0 to 100 */
  tax_percent: Num;
  /** for how many years the money stays; from 1 to 200. It changes nothing when the tax is paid every year */
  years: Num;
  /**
   * when the gain is taxed
   * - `yearly`: every year, out of the money that is invested
   * - `end`: once, when everything is sold after the last year
   */
  taxed: "yearly" | "end";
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

export interface TimeValueInputs {
  /** the same amount in every period; 0 when there is none */
  payment?: Num;
  /** the amount on the first day; 0 when there is none */
  value_now?: Num;
  /** the amount at the end of the last period; 0 when there is none */
  value_later?: Num;
  /** the rate in percent for one period and not for a year: 1 for a loan at 12% a year that is paid every month */
  percent_period?: Num;
  /** the number of periods, a whole number, 5200 at most */
  count?: Num;
  /**
   * where in its period a payment is made; the first day is the start of the first period
   * - `end`: at the end of each period, so the first payment comes one period after the first day
   * - `beginning`: at the start of each period, so the first payment is made on the first day
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RateOfPaymentsInputs {
  /** for a loan: what is paid out on the first day. For saving: what is put in on the first day, or 0 */
  amount: Num;
  /** what is paid in every period. An amount below 0 goes the other way: for saving it is taken out */
  payment: Num;
  /** the number of payments, 5200 at most */
  count: Num;
  /**
   * which way the money goes
   * - `loan`: you get the amount, and then you pay the payments and the last sum
   * - `saving`: you pay the amount and the payments, and at the end you get the last sum
   */
  what: "loan" | "saving";
  /**
   * for a loan: a sum that is still to be paid at the end of the last period. For saving: what is there at the end of the last period
   * Left out: `0`.
   */
  last?: Num;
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
   * where in its period a payment is made; the first day is the start of the first period
   * - `end`: at the end of each period, so the first payment comes one period after the first day
   * - `beginning`: at the start of each period, so the first payment is made on the first day
   * Left out: `end`.
   */
  when?: "end" | "beginning";
}

export interface TimeToReachInputs {
  /** the amount today, above 0 */
  amount: Num;
  /** the amount that it should become, above 0; below the amount when the rate is below 0 */
  goal: Num;
  /** the growth in percent a year, with interest on interest once a year. Give the rate of another period, and the answer counts those periods */
  percent: Num;
}

export interface GrowthByRatesInputs {
  /** the amount at the start */
  amount: Num;
  /** the rate of each year in percent, in order, each one above -100; 5200 at most */
  rates: ReadonlyArray<Num> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface DiscountRateOfInputs {
  /** the rate that is known, in percent, for the whole time of the loan */
  percent: Num;
  /**
   * what this rate is
   * - `interest`: interest at the end, and the discount rate is asked for; above -100
   * - `discount`: taken off in advance, and the interest rate is asked for; below 100
   */
  known: "interest" | "discount";
}

export interface InterestByRatesInputs {
  /** the amount that earns interest */
  amount: Num;
  /** each rate in percent a year with the day from which it holds, such as 2026-01-01=8 2026-07-01=8.5; the first one must hold on the first day or before it. The day of a change has the new rate */
  rates: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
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

export interface AnnuityInputs {
  /** what is paid in every period, above 0 */
  payment: Num;
  /** the rate in percent a year */
  percent: Num;
  /** the number of payments, 5200 at most */
  count: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * how many whole periods pass before the first period of the payments begins; 0 for none
   * Left out: `0`.
   */
  wait?: Num;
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
   * where in its period a payment is made; the first day is the start of the first period
   * - `end`: at the end of each period, so the first payment comes one period after the first day
   * - `beginning`: at the start of each period, so the first payment is made on the first day
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PerpetuityInputs {
  /** the first payment, above 0 */
  payment: Num;
  /** the rate in percent a year */
  percent: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * by how much each payment is larger than the one before it, in percent for one period; 0 when all are equal
   * Left out: `0`.
   */
  rise_percent?: Num;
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
   * where in its period a payment is made; the first day is the start of the first period
   * - `end`: at the end of each period, so the first payment comes one period after the first day
   * - `beginning`: at the start of each period, so the first payment is made on the first day
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface GrowingAnnuityInputs {
  /** the first payment, above 0 */
  payment: Num;
  /** the rate in percent a year */
  percent: Num;
  /** by how much each payment is larger than the one before it, in percent; below 0 when they get smaller */
  rise_percent: Num;
  /** the number of payments, 5200 at most */
  count: Num;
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
   * where in its period a payment is made; the first day is the start of the first period
   * - `end`: at the end of each period, so the first payment comes one period after the first day
   * - `beginning`: at the start of each period, so the first payment is made on the first day
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SteppedAnnuityInputs {
  /** the first payment, not below 0 */
  payment: Num;
  /** the rate in percent a year */
  percent: Num;
  /** what each payment has more than the one before it; below 0 when they get smaller */
  step: Num;
  /** the number of payments, 5200 at most */
  count: Num;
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
   * where in its period a payment is made; the first day is the start of the first period
   * - `end`: at the end of each period, so the first payment comes one period after the first day
   * - `beginning`: at the start of each period, so the first payment is made on the first day
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ContinuousAnnuityInputs {
  /** how much comes in during a whole year, above 0 */
  payment: Num;
  /** the rate in percent a year */
  percent: Num;
  /** the number of years, also with a part such as 2.5; 200 at most */
  years: Num;
  /**
   * what the rate is; the two give different results
   * - `yearly`: money grows by this much in a year, so c = ln(1 + percent / 100)
   * - `continuous`: it is the continuous rate itself, so c = percent / 100
   */
  rate: "yearly" | "continuous";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AnnuityOftenInputs {
  /** what is paid in every period, above 0 */
  payment: Num;
  /** the stated rate in percent a year; divided by the number of times that interest is added in a year it is the rate j of one interest period */
  percent: Num;
  /** the number of payments, 5200 at most */
  count: Num;
  /**
   * how often interest is added
   * - `week`: 52 times a year
   * - `fortnight`: 26 times a year
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   */
  added: "week" | "fortnight" | "month" | "quarter" | "half-year" | "year";
  /**
   * what a payment earns until interest is added the next time
   * - `compound`: a payment period that is the part t of an interest period has the growth (1 + j)^t; payments can also come less often than interest
   * - `simple`: simple interest, so a payment that waits for the part t of an interest period has grown to 1 + j x t when interest is added; every interest period must hold a whole number of payments, and the payments must fill whole interest periods
   */
  between: "compound" | "simple";
  /**
   * on which day the payments are valued
   * - `start`: on the first day, so what they are worth today
   * - `end`: at the end of the last payment period, so what they have grown to
   */
  at: "start" | "end";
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
   * where in its period a payment is made; the first day is the start of the first period
   * - `end`: at the end of each period, so the first payment comes one period after the first day
   * - `beginning`: at the start of each period, so the first payment is made on the first day
   * Left out: `end`.
   */
  when?: "end" | "beginning";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface EquationOfValueInputs {
  /**
   * what is owed, each amount with its time
   * - column `period`: after how many whole periods, 0 for today, 5200 at most
   * - column `amount`: the amount, not below 0
   */
  owed: ReadonlyArray<{ period: Num; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the rate in percent for one period */
  percent_period: Num;
  /** after how many whole periods the missing payment is made; 0 for today, 5200 at most */
  settle_at: Num;
  /**
   * other payments that are agreed already, each with its time
   * - column `period`: after how many whole periods, 0 for today, 5200 at most
   * - column `amount`: the amount, not below 0
   */
  paid?: ReadonlyArray<{ period: Num; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ValueAtInputs {
  /** the rate in percent a year, above -100 */
  percent: Num;
  /** each date with its amount; money that goes the other way is below 0 */
  flows: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
  /** the day on which everything is valued */
  on: string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PriceIndexInputs {
  /**
   * the prices in the order of time
   * - column `period`: the name of the period, such as 2024; each name once
   * - column `amount`: the price, above 0
   */
  prices: ReadonlyArray<{ period: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the period that gets the base value, written as in the list */
  base: string;
  /**
   * the index number of the base period, above 0
   * Left out: `100`.
   */
  base_value?: Num;
  /**
   * how the index numbers are rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `none`.
   */
  round?: string;
}

export interface RebaseIndexInputs {
  /**
   * the index numbers on the old base, in the order of time
   * - column `period`: the name of the period, such as 2024; each name once
   * - column `amount`: the index number, above 0
   */
  numbers: ReadonlyArray<{ period: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the new base period, written as in the list */
  base: string;
  /**
   * the index number of the base period, above 0
   * Left out: `100`.
   */
  base_value?: Num;
  /**
   * how the index numbers are rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `none`.
   */
  round?: string;
}

export interface BasketIndexInputs {
  /**
   * the goods in the basket; 200 at most
   * - column `name`: what it is
   * - column `price_before`: its price in the base period, above 0
   * - column `price_now`: its price now, above 0
   * - column `quantity_before`: how much of it was bought in the base period; for laspeyres and fisher
   * - column `quantity_now`: how much of it is bought now; for paasche and fisher
   */
  goods: ReadonlyArray<{ name: string; price_before: Num; price_now: Num; quantity_before?: Num; quantity_now?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * whose quantities count
   * - `laspeyres`: those of the base period, as in most consumer price indexes
   * - `paasche`: those of today
   * - `fisher`: both
   */
  by: "laspeyres" | "paasche" | "fisher";
}

export interface InflationRateInputs {
  /** the price index, or the price of the same thing, in the first month; above 0 */
  begin: Num;
  /** the same index in the last month; above 0 */
  end: Num;
  /** any day in the first month */
  from: string;
  /** any day in the last month, which must be a later one */
  to: string;
}

export interface PriceFromFractionInputs {
  /** the price with its fraction behind the point */
  price: Num;
  /** how many parts a whole has, such as 8, 16, 32 or 64; from 2 to 1000000 */
  parts: Num;
}

export interface PriceToFractionInputs {
  /** the price as a decimal number */
  price: Num;
  /** how many parts a whole has, such as 8, 16, 32 or 64; from 2 to 1000000 */
  parts: Num;
}

export interface WorkingDaysInputs {
  /** the first day; it counts */
  from: string;
  /** the last day, not before the first one */
  to: string;
  /** the days of the week on which nobody works, such as saturday sunday, or friday saturday, or none */
  weekend: string;
  /** the holidays, with blanks between the dates, such as 2026-01-26 2026-08-15. One on a weekend, or one that stands there twice, takes nothing away a second time */
  holidays?: string;
  /**
   * does the last day count? Spreadsheets say yes
   * Left out: `yes`.
   */
  last_counts?: boolean | "yes" | "no";
}

export interface AddWorkingDaysInputs {
  /** the day from which the count starts */
  from: string;
  /** how many working days later, a whole number; below 0 for earlier; 100000 at most */
  count: Num;
  /** the days of the week on which nobody works, such as saturday sunday, or friday saturday, or none */
  weekend: string;
  /** the holidays, with blanks between the dates, such as 2026-01-26 2026-08-15. One on a weekend, or one that stands there twice, takes nothing away a second time */
  holidays?: string;
}

export interface BusinessDayInputs {
  /** the date in the contract */
  on: string;
  /**
   * where a date goes that is no working day
   * - `following`: to the next working day
   * - `modified-following`: to the next one, but back to the one before when the next one is in another month
   * - `preceding`: to the working day before it
   * - `modified-preceding`: to the one before, but on to the next one when the one before is in another month
   */
  roll: "following" | "modified-following" | "preceding" | "modified-preceding";
  /** the days of the week on which nobody works, such as saturday sunday, or friday saturday, or none */
  weekend: string;
  /** the holidays, with blanks between the dates, such as 2026-01-26 2026-08-15. One on a weekend, or one that stands there twice, takes nothing away a second time */
  holidays?: string;
}

export interface DateAfterInputs {
  /** the day from which the count starts */
  from: string;
  /** how many, a whole number; below 0 for earlier; 1000000 at most */
  count: Num;
  /**
   * what is counted
   * - `day`: days of the calendar
   * - `week`: 7 days
   * - `month`: to the same day of a later month
   * - `year`: 12 months
   * Left out: `day`.
   */
  unit?: "day" | "week" | "month" | "year";
  /**
   * for months and years: where in its month the new date is
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: the last day of the month, whatever the first day is
   * Left out: `same`.
   */
  day?: "same" | "last";
}

export interface DayOfWeekInputs {
  /** the date */
  on: string;
}

export interface FinancialYearInputs {
  /** the day */
  on: string;
  /** the month in which a financial year begins, from 1 to 12 */
  start_month: Num;
  /**
   * the day of that month on which it begins, from 1 to 28
   * Left out: `1`.
   */
  start_day?: Num;
}

export interface PeriodsOfYearInputs {
  /** the first day of the financial year; its day of the month is 28 at most */
  first: string;
  /**
   * which periods
   * - `month`: 12 of them
   * - `quarter`: 4
   * - `half-year`: 2
   * - `year`: the whole year
   */
  every: "month" | "quarter" | "half-year" | "year";
}

export interface CouponDatesInputs {
  /** the day on which the bond is bought; it must be before the maturity */
  settle: string;
  /** the day on which the bond is paid back; all coupon dates are counted back from it. It is 100 years after settle at most */
  maturity: string;
  /**
   * how often a coupon is paid
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   */
  every: "month" | "quarter" | "half-year" | "year";
  /**
   * what every month means when the maturity is at the end of its month
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: always the last day of the month, as spreadsheets do it; when the maturity is no last day of a month, it changes nothing
   * Left out: `same`.
   */
  day?: "same" | "last";
  /**
   * which date is the value
   * - `next`: the first coupon after the day
   * - `last`: the last coupon on that day or before it
   * Left out: `next`.
   */
  which?: "next" | "last";
}

export interface CouponDaysInputs {
  /** the day on which the bond is bought; it must be before the maturity */
  settle: string;
  /** the day on which the bond is paid back; all coupon dates are counted back from it. It is 100 years after settle at most */
  maturity: string;
  /**
   * how often a coupon is paid
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   */
  every: "month" | "quarter" | "half-year" | "year";
  /**
   * how days are counted; the number in brackets is the basis of a spreadsheet
   * - `actual`: real days, and the whole period has its real days (1)
   * - `act360`: real days, and a whole period has 360 / coupons a year (2)
   * - `act365`: real days, and a whole period has 365 / coupons a year, which can be a half such as 182.5 (3)
   * - `us`: months of 30 days as in the United States; left is whole less gone (0)
   * - `euro`: months of 30 days, 30E/360; left is whole less gone (4)
   * - `bond`: months of 30 days, 30/360 bond basis; left is whole less gone
   */
  count_by: "actual" | "act360" | "act365" | "us" | "euro" | "bond";
  /**
   * which number is the value
   * - `gone`: days since the last coupon
   * - `whole`: days of the whole period
   * - `left`: days until the next coupon
   * Left out: `gone`.
   */
  which?: "gone" | "whole" | "left";
  /**
   * what every month means when the maturity is at the end of its month
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: always the last day of the month, as spreadsheets do it; when the maturity is no last day of a month, it changes nothing
   * Left out: `same`.
   */
  day?: "same" | "last";
}

export interface CouponCountInputs {
  /** the day on which the bond is bought; it must be before the maturity */
  settle: string;
  /** the day on which the bond is paid back; all coupon dates are counted back from it. It is 100 years after settle at most */
  maturity: string;
  /**
   * how often a coupon is paid
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   */
  every: "month" | "quarter" | "half-year" | "year";
  /**
   * what every month means when the maturity is at the end of its month
   * - `same`: the same day, or the last day of a month that is too short
   * - `last`: always the last day of the month, as spreadsheets do it; when the maturity is no last day of a month, it changes nothing
   * Left out: `same`.
   */
  day?: "same" | "last";
}

export interface MarginalReliefInputs {
  /** the whole income of the year, not below 0 */
  income: Num;
  /** the tax on this income without the relief, with any surcharge that the limit brings */
  tax: Num;
  /** the limit above which the tax jumps */
  limit: Num;
  /** the tax on an income of exactly the limit */
  tax_at_limit: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SurchargeInputs {
  /** the tax before the surcharge */
  tax: Num;
  /** the whole income of the year, not below 0 */
  income: Num;
  /**
   * the surcharge by income, from the lowest limit up; below the first limit there is none
   * - column `above`: the percentage holds for incomes above this
   * - column `percent`: the surcharge in percent of the tax, from 0 to 100
   */
  limits: ReadonlyArray<{ above: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * one more tax, in percent of tax and surcharge together
   * Left out: `0`.
   */
  cess_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface TaxCreditInputs {
  /** the tax before the credits, not below 0 */
  tax: Num;
  /**
   * the credits in the order in which they are used; 50 at most
   * - column `name`: what the credit is
   * - column `amount`: how much of it there is, not below 0
   * - column `rest`: what happens to what is left of it
   */
  credits: ReadonlyArray<{ name: string; amount: Num; rest: "carried" | "lost" | "back" } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LossesCarriedInputs {
  /** the income of this year before these losses, not below 0 */
  income: Num;
  /** this year, such as 2026 */
  year: Num;
  /**
   * the losses of earlier years; 50 at most
   * - column `year`: the year of the loss, before this year; each year once
   * - column `amount`: what is still left of the loss, above 0
   * - column `last`: the last year in which it can be used; left out, there is no end
   */
  losses: ReadonlyArray<{ year: Num; amount: Num; last?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how much of the income the losses may take away, in percent, from 0 to 100
   * Left out: `100`.
   */
  most_percent?: Num;
  /**
   * which loss is used first
   * - `oldest`: that of the earliest year
   * - `given`: in the order of the list
   * Left out: `oldest`.
   */
  order?: "oldest" | "given";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SteppedFeeInputs {
  /** the amount on which the fee depends, not below 0 */
  amount: Num;
  /**
   * the steps from the lowest up; the first one starts at 0; 50 at most
   * - column `above`: the step holds for amounts above this
   * - column `fixed`: the fixed amount of this step, not below 0
   * - column `percent`: the percentage of this step, not below 0
   */
  steps: ReadonlyArray<{ above: Num; fixed: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * on what the percentage counts
   * - `part`: on the part of the amount above the start of the step
   * - `whole`: on the whole amount
   * Left out: `part`.
   */
  on?: "part" | "whole";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface InterestByMonthsInputs {
  /** the amount that is paid late, not below 0 */
  amount: Num;
  /** the interest in percent for one month */
  percent_month: Num;
  /** the day from which interest runs */
  from: string;
  /** the day on which it is paid, not before the first one */
  to: string;
  /**
   * what a month is
   * - `dates`: from a day to the same day of the next month
   * - `calendar`: each month of the calendar that the time touches
   */
  month: "dates" | "calendar";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LateFeeInputs {
  /** the fee for each day, not below 0 */
  a_day: Num;
  /** the last day in time */
  due: string;
  /** the day on which it is done */
  done: string;
  /** the fee is never more than this */
  most?: Num;
  /**
   * how many days late cost nothing
   * Left out: `0`.
   */
  free_days?: Num;
}

export interface MinimumTaxInputs {
  /** the normal tax, not below 0 */
  tax: Num;
  /** the profit on which the smallest tax is worked out; below 0 it brings no smallest tax */
  profit: Num;
  /** the smallest tax in percent of that profit, from 0 to 100 */
  percent: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AdvanceTaxPlanInputs {
  /** the tax of the whole year that is to be paid in parts, not below 0 */
  tax: Num;
  /** each date with the percentage of the tax that must be paid in all by then, such as 2026-06-15=15 2026-09-15=45; each date is later than the one before it, and the percentages do not fall and are 100 at most */
  parts: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface TaxWithheldInputs {
  /** the payment before tax, above 0 */
  amount: Num;
  /** the rate in percent, from 0 to 100 */
  percent: Num;
  /**
   * up to this amount nothing is held back
   * Left out: `0`.
   */
  limit?: Num;
  /**
   * what is compared with the limit
   * - `payment`: each payment alone
   * - `year`: all payments of the year so far, with this one
   * Left out: `payment`.
   */
  by?: "payment" | "year";
  /**
   * what the percentage is taken of once the sum is above the limit
   * - `all`: the whole sum
   * - `this`: this payment only
   * - `above`: the part of the sum above the limit
   * Left out: `all`.
   */
  on?: "all" | "this" | "above";
  /**
   * only for by=year: what was paid in this year before this payment
   * Left out: `0`.
   */
  paid_before?: Num;
  /**
   * only for by=year: the tax that was held back in this year before
   * Left out: `0`.
   */
  held_before?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ForeignTaxCreditInputs {
  /** the income from abroad, not below 0 and not above the whole income */
  foreign_income: Num;
  /** the tax that was paid abroad on it, not below 0 */
  foreign_tax: Num;
  /** the whole income, with that from abroad; above 0 */
  income: Num;
  /** the tax at home on the whole income, before the credit; not below 0 */
  tax: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface TaxRatesOfInputs {
  /** the income, not below 0 */
  income: Num;
  /**
   * the slabs from the lowest up; the first one starts at 0
   * - column `above`: the rate counts on the part above this
   * - column `percent`: the rate in percent
   */
  slabs: ReadonlyArray<{ above: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface DepreciationByTableInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** the percentage of the cost for each year, in order; none below 0, and not more than 100 together; 100 at most */
  percents: ReadonlyArray<Num> | string;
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

export interface InterestAtMaturityInputs {
  /** the face value, above 0 */
  amount: Num;
  /** the interest in percent a year, 0 or more */
  percent: Num;
  /** the day of issue */
  from: string;
  /** the day on which the interest is counted up to, after from */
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

export interface PriceAtMaturityInputs {
  /** the interest of the bond in percent a year of the face value, 0 or more */
  coupon: Num;
  /** the yield in percent a year, with simple interest */
  percent: Num;
  /** the day of issue, from which interest is counted */
  issued: string;
  /** the day on which it is paid for, on or after issued */
  settle: string;
  /** the day on which everything is paid back, after settle */
  maturity: string;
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

export interface YieldAtMaturityInputs {
  /** the interest of the bond in percent a year of the face value, 0 or more */
  coupon: Num;
  /** the quoted price for a face value of 100, without accrued interest */
  clean: Num;
  /** the day of issue, from which interest is counted */
  issued: string;
  /** the day on which it is paid for, on or after issued */
  settle: string;
  /** the day on which everything is paid back, after settle */
  maturity: string;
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

export interface OddFirstPriceInputs {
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
  /** the day of issue, from which interest is counted; on or before settle */
  issued: string;
  /** the day of the first coupon, after settle and before the maturity; it must be a day on which a coupon is paid, counted back from the maturity */
  first_coupon: string;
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

export interface OddFirstYieldInputs {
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
  /** the day of issue, from which interest is counted; on or before settle */
  issued: string;
  /** the day of the first coupon, after settle and before the maturity; it must be a day on which a coupon is paid, counted back from the maturity */
  first_coupon: string;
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

export interface OddLastPriceInputs {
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
  /** the day of the last normal coupon, on or before settle */
  last_coupon: string;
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

export interface OddLastYieldInputs {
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
  /** the day of the last normal coupon, on or before settle */
  last_coupon: string;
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

export interface BillBondYieldInputs {
  /** the discount rate of the bill in percent, over 360 days of the face value */
  percent: Num;
  /** the days until the bill is paid back, from 1 to year_days */
  days_left: Num;
  /**
   * the days of the year that begins now: 365, or 366 when it has a 29 February
   * Left out: `365`.
   */
  year_days?: Num;
}

export interface ReceivedAtMaturityInputs {
  /** what is paid for it, above 0 */
  amount: Num;
  /** the discount rate in percent a year, 0 or more */
  percent: Num;
  /** the day on which it is paid for */
  from: string;
  /** the day on which it is paid back, after from */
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

export interface InvestedRateInputs {
  /** what was paid for it, above 0 */
  amount: Num;
  /** what was paid back, above 0 */
  received: Num;
  /** the day on which it was paid for */
  from: string;
  /** the day on which it was paid back, after from */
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

export interface BondPriceChangeInputs {
  /** the modified duration, as bond_risk gives it */
  duration: Num;
  /** the convexity in years x years, as bond_risk gives it; 0 leaves it out */
  convexity: Num;
  /** by how many percentage points the yield moves: 0.5 is from 7% to 7.5%; below 0 it falls */
  points: Num;
  /**
   * the price now, with accrued interest, above 0
   * Left out: `100`.
   */
  price?: Num;
}

export interface DurationOfFlowsInputs {
  /**
   * the payments; 1200 at most
   * - column `years`: after how many years it comes, such as 0.5; 0 is today, and 100 is the most
   * - column `amount`: how much it is
   */
  flows: ReadonlyArray<{ years: Num; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the yield in percent a year */
  percent: Num;
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
}

export interface BasisPointValueInputs {
  /** what the bond or the whole holding is worth now, with accrued interest; above 0 */
  amount: Num;
  /** its modified duration */
  duration: Num;
  /**
   * the move in percentage points; one basis point is 0.01
   * Left out: `0.01`.
   */
  points?: Num;
  /**
   * how the result is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `none`.
   */
  round?: string;
}

export interface PortfolioDurationInputs {
  /**
   * the bonds; 1000 at most
   * - column `name`: what it is; each name once
   * - column `amount`: what it is worth now, with accrued interest, 0 or more; not all 0
   * - column `duration`: its duration; all modified, or all Macaulay's
   * - column `convexity`: its convexity
   */
  bonds: ReadonlyArray<{ name: string; amount: Num; duration: Num; convexity?: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface YieldToCallInputs {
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
  /** the day on which it is paid back: a day on which a coupon is paid, counted back from the maturity, after settle; it can be the maturity */
  called: string;
  /** what is paid back then for a face value of 100, without the coupon, above 0 */
  call_price: Num;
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

export interface YieldToWorstInputs {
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
   * the days on which the company may pay back early; from 1 to 200
   * - column `date`: a coupon day after settle and before the maturity; each one once
   * - column `price`: what is paid back then for a face value of 100, without the coupon of that day, above 0
   */
  calls: ReadonlyArray<{ date: string; price: Num } | ReadonlyArray<Num | boolean>> | string;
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

export interface CallablePriceInputs {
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
  /** the lowest yield that is wanted, in percent a year, compounded as often as the coupon is paid */
  percent: Num;
  /**
   * the days on which the company may pay back early; from 1 to 200
   * - column `date`: a coupon day after settle and before the maturity; each one once
   * - column `price`: what is paid back then for a face value of 100, without the coupon of that day, above 0
   */
  calls: ReadonlyArray<{ date: string; price: Num } | ReadonlyArray<Num | boolean>> | string;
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

export interface ZeroCouponInputs {
  /** the face value, which is paid back at the end; above 0 */
  amount: Num;
  /** the yield in percent a year */
  percent: Num;
  /** the years until it is paid back, such as 7.5; above 0 and 100 at most */
  years: Num;
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `half-year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AmortisingBondInputs {
  /** the part of the face value that is paid back with each coupon, in order, 0 or more, such as 0 0 50 50; from 1 to 600 of them, and the last one above 0 */
  parts: ReadonlyArray<Num> | string;
  /** the interest of the bond in percent a year of the face value, 0 or more */
  coupon: Num;
  /** the yield in percent a year, compounded as often as the coupon is paid */
  percent: Num;
  /**
   * how often the coupon is paid; the yield is compounded as often
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `half-year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface FloatingNoteInputs {
  /** the reference rate now in percent a year, such as a three-month rate */
  reference: Num;
  /** what the note pays on top of it, in percentage points */
  margin: Num;
  /** what the market wants on top of it for such a borrower, in percentage points */
  wanted_margin: Num;
  /** how many coupons are still to come, from 1 to 1200; today is a coupon day, and its coupon is paid already */
  count: Num;
  /**
   * how often the coupon is paid; the yield is compounded as often
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `half-year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /** the rate of the next coupon in percent a year, when it was fixed already */
  next_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface InflationBondInputs {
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
  /** the real yield in percent a year, before inflation */
  percent: Num;
  /** the price index of the bond at its start, above 0 */
  index_begin: Num;
  /** the same index on the day settle, above 0 */
  index_now: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
  /**
   * how the index ratio is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none; the US Treasury rounds to 5
   * Left out: `none`.
   */
  ratio_round?: string;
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

export interface PerpetualBondInputs {
  /** the face value, which is paid back at the end; above 0 */
  amount: Num;
  /** the interest of the bond in percent a year of the face value, 0 or more */
  coupon: Num;
  /** the yield in percent a year, compounded as often as the coupon is paid; above 0 */
  percent: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PreferenceShareInputs {
  /** the face value of one share, above 0 */
  amount: Num;
  /** the dividend in percent a year of the face value, 0 or more */
  dividend_percent: Num;
  /** the return that is wanted, in percent a year; above 0 */
  percent: Num;
  /** after how many years it is paid back, from 1 to 200; leave it out when it never is */
  years?: Num;
  /** what is paid back then; without it the face value. Only with years */
  paid_back?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface BondBookValueInputs {
  /** the face value, which is paid back at the end; above 0 */
  amount: Num;
  /** the interest of the bond in percent a year of the face value, 0 or more */
  coupon: Num;
  /** the yield at which it was sold or bought, in percent a year, compounded as often as the coupon is paid */
  percent: Num;
  /** how many coupons it pays, from 1 to 600 */
  count: Num;
  /** after how many coupons the value is asked for; 0 is the start */
  after: Num;
  /**
   * how the difference to the face value is spread
   * - `effective`: by the effective interest method, as IFRS 9 and US GAAP want it
   * - `straight`: the same sum in each period
   * Left out: `effective`.
   */
  way?: "effective" | "straight";
  /**
   * how often the coupon is paid; the yield is compounded as often
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `half-year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface BondReturnSourcesInputs {
  /** what was paid for a face value of 100, above 0 */
  price: Num;
  /** the interest of the bond in percent a year of the face value, 0 or more */
  coupon: Num;
  /** the rate at which the coupons are put away, in percent a year, with interest added as often as the coupon is paid */
  reinvest_percent: Num;
  /** the price at the end, or 100 when it is held until it is paid back */
  sold: Num;
  /** how many coupons are received, from 1 to 1200; the last one on the day of the sale */
  count: Num;
  /**
   * how often the coupon is paid; the yield is compounded as often
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `half-year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface BondHoldingReturnInputs {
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
  /** the day on which it was sold, after settle and not after the maturity */
  sold_on: string;
  /** the quoted price then, without accrued interest */
  sold_clean: Num;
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

export interface BondTotalReturnInputs {
  /** what was paid for a face value of 100, above 0 */
  price: Num;
  /** the interest of the bond in percent a year of the face value, 0 or more */
  coupon: Num;
  /** the rate at which the coupons are put away, in percent a year, with interest added as often as the coupon is paid */
  reinvest_percent: Num;
  /** the price at the end, or 100 when it is held until it is paid back; 0 or more */
  sold: Num;
  /** how many coupons are received, from 1 to 1200; the last one on the day of the sale */
  count: Num;
  /**
   * how often the coupon is paid; the yield is compounded as often
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `half-year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
}

export interface ConvertibleBondInputs {
  /** the face value, which is paid back at the end; above 0 */
  amount: Num;
  /** the interest of the bond in percent a year of the face value, 0 or more */
  coupon: Num;
  /** the yield of a bond of the same kind that cannot be changed into shares, in percent a year, compounded as often as the coupon is paid */
  percent: Num;
  /** how many coupons are still to come, from 1 to 1200; today is a coupon day, and its coupon is paid already */
  count: Num;
  /** how many shares one bond becomes, above 0 */
  shares: Num;
  /** the price of one share now, above 0 */
  share_price: Num;
  /** the price of the convertible bond now, for its face value amount, above 0 */
  price: Num;
  /** the dividend of one share in a year, 0 or more */
  dividend?: Num;
  /**
   * how often the coupon is paid; the yield is compounded as often
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `half-year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RefundingInputs {
  /** the face value of the old bond, and of the new one; above 0 */
  amount: Num;
  /** the coupon of the old bond in percent a year */
  old_percent: Num;
  /** the coupon of the new bond in percent a year, above 0 */
  new_percent: Num;
  /** the years that are left, from 1 to 100 */
  years: Num;
  /**
   * what is paid on top when the old bond is called, in percent of amount
   * Left out: `0`.
   */
  premium_percent?: Num;
  /**
   * what the new bond costs to sell, 0 or more; the tax takes it off in equal parts over the years
   * Left out: `0`.
   */
  new_costs?: Num;
  /**
   * the costs of the old bond that the tax has not taken off yet, 0 or more
   * Left out: `0`.
   */
  old_costs?: Num;
  /**
   * the income tax of the company in percent, from 0 to below 100
   * Left out: `0`.
   */
  tax_percent?: Num;
  /**
   * for how many months both bonds run, 0 or more
   * Left out: `0`.
   */
  overlap_months?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface EffectiveDurationInputs {
  /** the price now, with accrued interest, above 0 */
  price: Num;
  /** the price when all rates are lower by points, above 0 */
  price_down: Num;
  /** the price when all rates are higher by points, above 0 */
  price_up: Num;
  /** the move in percentage points, above 0, such as 0.5 */
  points: Num;
}

export interface KeyRateDurationInputs {
  /**
   * the payments; 1200 at most
   * - column `years`: after how many years it comes, such as 0.5; 0 is today, and 100 is the most
   * - column `amount`: how much it is
   */
  flows: ReadonlyArray<{ years: Num; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
   * - column `years`: the years of this point, above 0 and 100 at most; each one once
   * - column `percent`: the spot rate in percent a year, with interest added as compounding says
   */
  curve: ReadonlyArray<{ years: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the move in percentage points, above 0
   * Left out: `0.01`.
   */
  points?: Num;
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * how the curve goes between two points
   * - `rates`: a straight line between the two rates
   * - `factors`: a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them
   * Left out: `rates`.
   */
  between?: "rates" | "factors";
}

export interface RateCurveInputs {
  /**
   * the market, from 1 to 100 quotes, each with other years
   * - column `kind`: what it is
   * - column `years`: the years until the end, above 0 and 50 at most; for a bond a whole number of coupons
   * - column `percent`: the rate of the deposit, the coupon of the bond, or the spot rate, in percent a year
   * - column `price`: for a deposit or a bond: its price for 100, above 0. A bond at 100 is a par bond
   */
  quotes: ReadonlyArray<{ kind: "deposit" | "bond" | "spot"; years: Num; percent: Num; price?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how often interest is paid
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `half-year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * how the curve goes between two points
   * - `rates`: a straight line between the two rates
   * - `factors`: a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them
   * Left out: `rates`.
   */
  between?: "rates" | "factors";
}

export interface ForwardRateInputs {
  /**
   * the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
   * - column `years`: the years of this point, above 0 and 100 at most; each one once
   * - column `percent`: the spot rate in percent a year, with interest added as compounding says
   */
  curve: ReadonlyArray<{ years: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /** when the later loan starts, 0 or more */
  years_from: Num;
  /** when it ends, after years_from and 100 at most */
  years_to: Num;
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * how the curve goes between two points
   * - `rates`: a straight line between the two rates
   * - `factors`: a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them
   * Left out: `rates`.
   */
  between?: "rates" | "factors";
}

export interface ParRateInputs {
  /**
   * the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
   * - column `years`: the years of this point, above 0 and 100 at most; each one once
   * - column `percent`: the spot rate in percent a year, with interest added as compounding says
   */
  curve: ReadonlyArray<{ years: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the years of the bond; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years */
  years: Num;
  /**
   * how often interest is paid
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `half-year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * how the curve goes between two points
   * - `rates`: a straight line between the two rates
   * - `factors`: a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them
   * Left out: `rates`.
   */
  between?: "rates" | "factors";
}

export interface PriceOnCurveInputs {
  /**
   * the payments; 1200 at most
   * - column `years`: after how many years it comes, such as 0.5; 0 is today, and 100 is the most
   * - column `amount`: how much it is
   */
  flows: ReadonlyArray<{ years: Num; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
   * - column `years`: the years of this point, above 0 and 100 at most; each one once
   * - column `percent`: the spot rate in percent a year, with interest added as compounding says
   */
  curve: ReadonlyArray<{ years: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * percentage points on top of every rate, for the risk of the borrower
   * Left out: `0`.
   */
  spread?: Num;
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * how the curve goes between two points
   * - `rates`: a straight line between the two rates
   * - `factors`: a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them
   * Left out: `rates`.
   */
  between?: "rates" | "factors";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CurveRateInputs {
  /**
   * the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
   * - column `years`: the years of this point, above 0 and 100 at most; each one once
   * - column `percent`: the spot rate in percent a year, with interest added as compounding says
   */
  curve: ReadonlyArray<{ years: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the time that is asked for, above 0 and 100 at most */
  years: Num;
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * how the curve goes between two points
   * - `rates`: a straight line between the two rates
   * - `factors`: a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them
   * Left out: `rates`.
   */
  between?: "rates" | "factors";
}

export interface CurveSpreadInputs {
  /**
   * the payments, none below 0, and one after today; 1200 at most
   * - column `years`: after how many years it comes, such as 0.5; 0 is today, and 100 is the most
   * - column `amount`: how much it is
   */
  flows: ReadonlyArray<{ years: Num; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** what the payments cost today, with accrued interest; above 0 */
  price: Num;
  /**
   * the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
   * - column `years`: the years of this point, above 0 and 100 at most; each one once
   * - column `percent`: the spot rate in percent a year, with interest added as compounding says
   */
  curve: ReadonlyArray<{ years: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * how the curve goes between two points
   * - `rates`: a straight line between the two rates
   * - `factors`: a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them
   * Left out: `rates`.
   */
  between?: "rates" | "factors";
}

export interface InterestSwapInputs {
  /** the loan that the swap is for; it is never paid itself, above 0 */
  amount: Num;
  /** the fixed rate in percent a year */
  percent: Num;
  /**
   * what the one who asks does
   * - `pays_fixed`: pays the fixed rate and gets the floating one, as a company with a floating loan that wants a fixed one
   * - `gets_fixed`: gets the fixed rate and pays the floating one
   */
  side: "pays_fixed" | "gets_fixed";
  /** the years that are left; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years */
  years: Num;
  /**
   * the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
   * - column `years`: the years of this point, above 0 and 100 at most; each one once
   * - column `percent`: the spot rate in percent a year, with interest added as compounding says
   */
  curve: ReadonlyArray<{ years: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how often interest is paid
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `half-year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /** the floating rate of the next payment in percent a year, when it was fixed already */
  float_percent?: Num;
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * how the curve goes between two points
   * - `rates`: a straight line between the two rates
   * - `factors`: a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them
   * Left out: `rates`.
   */
  between?: "rates" | "factors";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ForwardRateAgreementInputs {
  /** the loan that it is for, above 0 */
  amount: Num;
  /** the agreed rate in percent a year */
  percent: Num;
  /** the reference rate on the day on which it is fixed, in percent a year */
  market_percent: Num;
  /** the days of the loan, from 1 to 3660 */
  days: Num;
  /**
   * what the one who asks is
   * - `buyer`: wants to borrow, and gets money when the rate has risen
   * - `seller`: wants to lend, and gets money when the rate has fallen
   */
  side: "buyer" | "seller";
  /**
   * the days of a year: 360 or 365
   * Left out: `360`.
   */
  year_days?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RateCapInputs {
  /** the loan, above 0 */
  amount: Num;
  /** the agreed rate in percent a year, above 0 */
  strike: Num;
  /** how strongly the forward rates move, in percent a year, above 0; the same one for all periods */
  volatility: Num;
  /** how long it lasts; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years */
  years: Num;
  /**
   * the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
   * - column `years`: the years of this point, above 0 and 100 at most; each one once
   * - column `percent`: the spot rate in percent a year, with interest added as compounding says
   */
  curve: ReadonlyArray<{ years: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how often interest is paid
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `half-year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * how the curve goes between two points
   * - `rates`: a straight line between the two rates
   * - `factors`: a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them
   * Left out: `rates`.
   */
  between?: "rates" | "factors";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RateFloorInputs {
  /** the loan, above 0 */
  amount: Num;
  /** the agreed rate in percent a year, above 0 */
  strike: Num;
  /** how strongly the forward rates move, in percent a year, above 0; the same one for all periods */
  volatility: Num;
  /** how long it lasts; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years */
  years: Num;
  /**
   * the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
   * - column `years`: the years of this point, above 0 and 100 at most; each one once
   * - column `percent`: the spot rate in percent a year, with interest added as compounding says
   */
  curve: ReadonlyArray<{ years: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how often interest is paid
   * - `month`: 12 times a year
   * - `quarter`: 4 times a year
   * - `half-year`: twice a year
   * - `year`: once a year
   * Left out: `half-year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * how the curve goes between two points
   * - `rates`: a straight line between the two rates
   * - `factors`: a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them
   * Left out: `rates`.
   */
  between?: "rates" | "factors";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RateFuturesHedgeInputs {
  /** the loan, or the money to be lent, above 0 */
  amount: Num;
  /** for how many months, above 0 */
  months: Num;
  /**
   * what the one who asks does
   * - `borrow`: will borrow, and fears higher rates
   * - `lend`: will lend, and fears lower rates
   */
  side: "borrow" | "lend";
  /**
   * the amount of one contract, above 0
   * Left out: `1000000`.
   */
  contract_amount?: Num;
  /**
   * the months of one contract, above 0
   * Left out: `3`.
   */
  contract_months?: Num;
  /** the price of the futures now, such as 93.5; needed with price_then */
  price_now?: Num;
  /** their price when the loan starts and the futures are closed */
  price_then?: Num;
  /** the rate in percent a year at which the loan is really made then */
  percent_then?: Num;
  /**
   * how the number of contracts is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `0`.
   */
  round?: string;
}

export interface CashMatchingInputs {
  /** what must be paid at the end of each period, in order, 0 or more; from 1 to 200, and the last one above 0 */
  debts: ReadonlyArray<Num> | string;
  /**
   * the bonds that can be bought; not two that end in the same period
   * - column `name`: what it is; each name once
   * - column `price`: its price now for a face value of 100, above 0
   * - column `coupon`: its interest in percent a year, 0 or more
   * - column `ends`: after how many periods it is paid back, from 1 on
   */
  bonds: ReadonlyArray<{ name: string; price: Num; coupon: Num; ends: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how long a period is; the coupons are paid at the end of each
   * - `month`: 12 a year
   * - `quarter`: 4 a year
   * - `half-year`: 2 a year
   * - `year`: one a year
   * Left out: `year`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ImmuniseInputs {
  /**
   * the money that comes in; 1200 at most
   * - column `years`: after how many years it comes, 0 or more and 100 at most
   * - column `amount`: how much it is, above 0; leave it out for both of two assets, and it is worked out
   */
  assets: ReadonlyArray<{ years: Num; amount?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what must be paid; 1200 at most
   * - column `years`: after how many years, 0 or more and 100 at most
   * - column `amount`: how much it is, above 0
   */
  debts: ReadonlyArray<{ years: Num; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the rate in percent a year, the same for all years */
  percent: Num;
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
}

export interface MaturityGapInputs {
  /**
   * the stretches of time in order, from 1 to 200
   * - column `name`: the stretch, such as up to 3 months; each name once
   * - column `assets`: the assets that come due or get a new rate in it, 0 or more
   * - column `debts`: the debts that come due or get a new rate in it, 0 or more
   */
  times: ReadonlyArray<{ name: string; assets: Num; debts: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface RateShockInputs {
  /**
   * the assets and debts, from 1 to 1000
   * - column `name`: what it is
   * - column `kind`: what it is
   * - column `amount`: what it is worth now, 0 or more
   * - column `duration`: its modified duration, 0 or more
   * - column `reset_months`: after how many months it gets a new rate, 0 or more; leave it out for a rate that stays
   * - column `convexity`: its convexity
   */
  lines: ReadonlyArray<{ name: string; kind: "asset" | "debt"; amount: Num; duration: Num; reset_months?: Num; convexity?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the move of all rates in percentage points, such as 2 or -2 */
  points: Num;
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
   * - `less`: less space or a shorter time, which is refused here; lease_reduction works it out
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

export interface AccountListInputs {
  /**
   * the accounts, 900 of a kind at most
   * - column `account`: the name of the account; each name once
   * - column `kind`: what the account is
   */
  accounts: ReadonlyArray<{ account: string; kind: "asset" | "liability" | "equity" | "income" | "expense" } | ReadonlyArray<Num | boolean>> | string;
}

export interface JournalEntryInputs {
  /**
   * the rows of one entry or of several ones; 5000 at most
   * - column `date`: the day of the entry
   * - column `account`: the name of the account
   * - column `debit`: the amount, when it is a debit; not below 0
   * - column `credit`: the amount, when it is a credit; not below 0
   * - column `text`: what it was for
   * - column `entry`: the number of the entry. Rows with the same number belong together; rows without a number belong together when they have the same date
   */
  entries: ReadonlyArray<{ date: string; account: string; debit?: Num; credit?: Num; text?: string; entry?: string } | ReadonlyArray<Num | boolean>> | string;
}

export interface LedgerInputs {
  /**
   * the accounts with their opening balances; 500 at most
   * - column `account`: the name of the account; each name once
   * - column `kind`: what the account is
   * - column `debit`: its balance when it is a debit, not below 0
   * - column `credit`: its balance when it is a credit, not below 0
   */
  accounts: ReadonlyArray<{ account: string; kind: "asset" | "liability" | "equity" | "income" | "expense"; debit?: Num; credit?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the entries, in any order; 5000 rows at most. Each account must be in the list of accounts
   * - column `date`: the day of the entry
   * - column `account`: the name of the account
   * - column `debit`: the amount, when it is a debit; not below 0
   * - column `credit`: the amount, when it is a credit; not below 0
   * - column `text`: what it was for
   * - column `entry`: the number of the entry. Rows with the same number belong together; rows without a number belong together when they have the same date
   */
  entries: ReadonlyArray<{ date: string; account: string; debit?: Num; credit?: Num; text?: string; entry?: string } | ReadonlyArray<Num | boolean>> | string;
}

export interface TrialBalanceInputs {
  /**
   * the accounts with their balances; 500 at most
   * - column `account`: the name of the account; each name once
   * - column `kind`: what the account is
   * - column `debit`: its balance when it is a debit, not below 0
   * - column `credit`: its balance when it is a credit, not below 0
   */
  accounts: ReadonlyArray<{ account: string; kind: "asset" | "liability" | "equity" | "income" | "expense"; debit?: Num; credit?: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface DayBookInputs {
  /**
   * the documents, in any order; 5000 at most
   * - column `date`: its day
   * - column `kind`: what it is
   * - column `party`: the customer or the supplier
   * - column `amount`: the amount without tax, above 0
   * - column `tax`: the tax on top of it, not below 0; only for bills and returns
   */
  documents: ReadonlyArray<{ date: string; kind: "sale" | "purchase" | "sale_return" | "purchase_return" | "receipt" | "payment"; party: string; amount: Num; tax?: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface RunningBalanceInputs {
  /** the balance at the start; below 0 when it is on the other side */
  opening: Num;
  /**
   * the entries of this account, in any order; 5000 at most
   * - column `date`: the day
   * - column `debit`: the amount, when it is a debit; not below 0
   * - column `credit`: the amount, when it is a credit; not below 0
   * - column `text`: what it was for
   */
  lines: ReadonlyArray<{ date: string; debit?: Num; credit?: Num; text?: string } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what makes the balance larger
   * - `debit`: debits add and credits take away, as on an account of an asset, such as the own cash book
   * - `credit`: credits add and debits take away, as on the statement that a bank sends
   * Left out: `debit`.
   */
  side?: "debit" | "credit";
}

export interface AverageBalanceInputs {
  /** the balance before the first day */
  opening: Num;
  /** what came in, and what went out with a minus, with the date; in any order, each date from the first to the last day; 5000 at most */
  changes: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
  /** the first day */
  from: string;
  /** the last day; it counts */
  to: string;
  /**
   * which balances are averaged
   * - `days`: those of every day, as banks do it
   * - `month_ends`: those at the end of each month
   * - `ends`: those at the start and at the end
   * Left out: `days`.
   */
  by?: "days" | "month_ends" | "ends";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface OpeningBalanceInputs {
  /**
   * the assets, liabilities and equity on the first day, in one or more parts; 5000 rows at most. Income and expenses start at 0 and are refused
   * - column `account`: the name of the account; it can be there several times
   * - column `kind`: what the account is
   * - column `debit`: the amount when it is a debit, not below 0
   * - column `credit`: the amount when it is a credit, not below 0
   */
  accounts: ReadonlyArray<{ account: string; kind: "asset" | "liability" | "equity" | "income" | "expense"; debit?: Num; credit?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the account that takes the difference; refused when it is in the list of accounts
   * Left out: `Capital`.
   */
  into?: string;
}

export interface PettyCashInputs {
  /** the fixed amount with which the petty cash starts, above 0 */
  float: Num;
  /**
   * what was paid out of it; 2000 at most
   * - column `date`: the day
   * - column `head`: the kind of cost, such as Tea or Post
   * - column `amount`: the amount, above 0
   * - column `text`: what it was for
   */
  payments: ReadonlyArray<{ date: string; head: string; amount: Num; text?: string } | ReadonlyArray<Num | boolean>> | string;
  /** the money that was counted in the box, not below 0 */
  counted?: Num;
}

export interface AdjustingEntriesInputs {
  /**
   * the trial balance before the adjustments; 500 accounts at most
   * - column `account`: the name of the account; each name once
   * - column `kind`: what the account is
   * - column `debit`: its balance when it is a debit, not below 0
   * - column `credit`: its balance when it is a credit, not below 0
   */
  accounts: ReadonlyArray<{ account: string; kind: "asset" | "liability" | "equity" | "income" | "expense"; debit?: Num; credit?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what is still missing; 200 at most
   * - column `kind`: what it is
   * - column `account`: the account in the list that it is about: the expense, the income, the asset, the customers, or for the two kinds of goods the purchases
   * - column `amount`: the amount, above 0
   */
  adjustments: ReadonlyArray<{ kind: "accrued_expense" | "prepaid_expense" | "accrued_income" | "income_in_advance" | "depreciation" | "bad_debt" | "stock_left" | "goods_taken"; account: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface ClosingEntriesInputs {
  /**
   * the trial balance at the end of the year; it must balance; 500 accounts at most
   * - column `account`: the name of the account; each name once
   * - column `kind`: what the account is
   * - column `debit`: its balance when it is a debit, not below 0
   * - column `credit`: its balance when it is a credit, not below 0
   */
  accounts: ReadonlyArray<{ account: string; kind: "asset" | "liability" | "equity" | "income" | "expense"; debit?: Num; credit?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the equity account that gets the profit */
  capital: string;
  /** the equity account with what the owner took out, when there is one; it is closed too */
  drawings?: string;
}

export interface CorrectErrorsInputs {
  /**
   * for each error the rows as they were booked and the rows as they are right; 1000 at most. Rows that are missing in the books have only the word right
   * - column `error`: a name or a number; rows with the same one belong to one error
   * - column `which`: which entry the row belongs to
   * - column `account`: the name of the account
   * - column `debit`: the amount, when it is a debit; not below 0
   * - column `credit`: the amount, when it is a credit; not below 0
   * - column `kind`: what the account is, for the effect on the profit
   */
  rows: ReadonlyArray<{ error: string; which: "booked" | "right"; account: string; debit?: Num; credit?: Num; kind?: "asset" | "liability" | "equity" | "income" | "expense" } | ReadonlyArray<Num | boolean>> | string;
}

export interface BankReconciliationInputs {
  /** the balance of the bank account in the own books; below 0 for an overdraft */
  book_balance: Num;
  /** the balance on the bank's statement; below 0 for an overdraft */
  bank_balance: Num;
  /**
   * what is in one of the two and not in the other; 1000 at most
   * - column `text`: what it is
   * - column `kind`: why it is a difference
   * - column `amount`: the amount; above 0, but for the two kinds of errors
   */
  items: ReadonlyArray<{ text: string; kind: "cheque_not_paid" | "deposit_not_seen" | "bank_added" | "bank_took" | "book_error" | "bank_error"; amount: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface IncompleteRecordsInputs {
  /**
   * what the business had and owed on both days; 500 at most
   * - column `name`: what it is
   * - column `kind`: what it is
   * - column `start`: the amount at the start, not below 0
   * - column `end`: the amount at the end, not below 0
   */
  items: ReadonlyArray<{ name: string; kind: "asset" | "liability"; start?: Num; end?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what the owner took out in between, in money and in goods, not below 0
   * Left out: `0`.
   */
  drawings?: Num;
  /**
   * new capital that the owner paid in, not below 0
   * Left out: `0`.
   */
  added?: Num;
}

export interface NonProfitAccountsInputs {
  /**
   * everything for the year, already without what belongs to other years (see income_from_receipts); 1000 at most
   * - column `name`: what it is; for the three kinds of a fund, the name of the fund
   * - column `kind`: what it is
   * - column `amount`: the amount, not below 0
   */
  items: ReadonlyArray<{ name: string; kind: "income" | "expense" | "asset" | "liability" | "general_fund" | "to_general_fund" | "fund" | "fund_income" | "fund_expense"; amount: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface IncomeFromReceiptsInputs {
  /**
   * each kind of income and of cost; 500 at most
   * - column `name`: what it is, such as Subscriptions
   * - column `kind`: what it is
   * - column `cash`: the money received or paid in the year, for whatever year, not below 0
   * - column `due_start`: of this, or still, due at the start: income not yet received, or a cost not yet paid
   * - column `due_end`: the same at the end
   * - column `advance_start`: received or paid before the start for this year
   * - column `advance_end`: received or paid by the end for the next year
   */
  heads: ReadonlyArray<{ name: string; kind: "income" | "expense"; cash: Num; due_start?: Num; due_end?: Num; advance_start?: Num; advance_end?: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface AccrualFromCashInputs {
  /** money from customers and other income, not below 0 */
  received: Num;
  /** money paid for goods and costs, not below 0; without loans, drawings and the buying of machines */
  paid: Num;
  /**
   * what was open at the start and at the end; 500 at most
   * - column `name`: what it is
   * - column `kind`: what it is
   * - column `start`: the amount at the start, not below 0
   * - column `end`: the amount at the end, not below 0
   */
  balances: ReadonlyArray<{ name: string; kind: "asset" | "liability"; start?: Num; end?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the wear of the machines and other assets in this time, not below 0
   * Left out: `0`.
   */
  depreciation?: Num;
}

export interface RollForwardInputs {
  /**
   * what changed the balance, in order; 1000 at most
   * - column `text`: what it is
   * - column `amount`: the amount, with a minus when it lowers the balance; leave it out for the one that is not known
   */
  movements: ReadonlyArray<{ text: string; amount?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the balance at the start */
  opening?: Num;
  /** the balance at the end */
  closing?: Num;
}

export interface DoubtfulDebtsInputs {
  /** what customers owe according to the books, before write_off; not below 0 */
  debtors: Num;
  /** the part of the good debts that will probably not be paid, from 0 to 100 */
  doubtful_percent: Num;
  /**
   * debts that are written off now and are still in debtors
   * Left out: `0`.
   */
  write_off?: Num;
  /**
   * the discount that customers will take, from 0 to 100
   * Left out: `0`.
   */
  discount_percent?: Num;
  /**
   * bad debts that were written off in the year already and are no more in debtors
   * Left out: `0`.
   */
  written_off?: Num;
  /**
   * the provision for doubtful debts from last year
   * Left out: `0`.
   */
  old_doubtful?: Num;
  /**
   * the provision for discounts from last year
   * Left out: `0`.
   */
  old_discount?: Num;
  /**
   * money that came in for debts written off in earlier years
   * Left out: `0`.
   */
  recovered?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SpreadOverMonthsInputs {
  /** the amount for the whole time; below 0 is allowed */
  amount: Num;
  /** the first day for which it is paid */
  from: string;
  /** the last day for which it is paid; it counts; 1200 months at most */
  to: string;
  /** the day until whose end is asked, such as the last day of the year. Before the first day nothing belongs to it, and after the last day all does */
  on: string;
  /**
   * what each month counts
   * - `days`: every day the same, so a longer month gets more
   * - `months`: every whole month the same, and a part of a month its days / the days of that month
   * Left out: `days`.
   */
  by?: "days" | "months";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RecurringBillInputs {
  /** the amount for one whole period, not below 0 */
  amount: Num;
  /** the first day; it counts */
  from: string;
  /** the last day; it counts */
  to: string;
  /**
   * how long a period is
   * - `month`: a month
   * - `quarter`: 3 months
   * - `half-year`: 6 months
   * - `year`: 12 months
   * Left out: `month`.
   */
  every?: "month" | "quarter" | "half-year" | "year";
  /**
   * where the periods begin
   * - `calendar`: with the calendar, on the 1st of a month; quarters in January, April, July and October, half-years in January and July, years in January
   * - `first_day`: on the day of the month of the first day, or the last day of a month that is too short
   * Left out: `calendar`.
   */
  periods?: "calendar" | "first_day";
  /**
   * what a period costs that is not whole
   * - `days`: its days / the days of the whole period
   * - `full`: the full amount
   * - `free`: nothing
   * Left out: `days`.
   */
  part?: "days" | "full" | "free";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CurrencyGainInputs {
  /**
   * the bills in the other currency; 1000 at most
   * - column `name`: the bill or the party
   * - column `kind`: who pays
   * - column `amount`: the amount in the other currency, above 0
   * - column `rate`: the rate on the day of the bill: how much of the own currency one unit costs, above 0
   * - column `settled`: how much of the amount is paid already, from 0 to the amount
   * - column `settled_rate`: the rate on the day of the payment; needed when something is settled
   */
  bills: ReadonlyArray<{ name: string; kind: "receivable" | "payable"; amount: Num; rate: Num; settled?: Num; settled_rate?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the rate on the closing day, above 0 */
  closing_rate: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PartyBalancesInputs {
  /**
   * the entries with each party; an opening balance is a row as well; 5000 at most
   * - column `date`: the day
   * - column `party`: the customer or the supplier
   * - column `debit`: what the party owes more: a bill to a customer, or a payment to a supplier; not below 0
   * - column `credit`: what the party owes less: a payment of a customer, or a bill of a supplier; not below 0
   * - column `text`: what it was for
   */
  entries: ReadonlyArray<{ date: string; party: string; debit?: Num; credit?: Num; text?: string } | ReadonlyArray<Num | boolean>> | string;
}

export interface MatchPaymentsInputs {
  /**
   * the bills; 1000 at most
   * - column `bill`: the name or the number of the bill; each one once
   * - column `date`: the day of the bill, or the day on which it is due: the oldest bill is the one with the first date
   * - column `amount`: what is to be paid, above 0
   */
  bills: ReadonlyArray<{ bill: string; date: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the payments; 1000 at most
   * - column `payment`: its name or number; each one once
   * - column `date`: its day
   * - column `amount`: the amount, above 0
   * - column `bill`: the bill that it was made for, when somebody chose one
   */
  payments: ReadonlyArray<{ payment: string; date: string; amount: Num; bill?: string } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what happens with the rest of a payment for a named bill, when it is more than what is open on the bill
   * - `oldest`: it goes to the oldest open bill
   * - `keep`: it stays an advance
   * Left out: `oldest`.
   */
  rest?: "oldest" | "keep";
}

export interface DaysToPayInputs {
  /**
   * the bills; 5000 at most, and one of them must be paid
   * - column `bill`: the name or the number of the bill
   * - column `date`: the day of the bill
   * - column `amount`: its amount, above 0
   * - column `paid`: the day on which it was paid, not before the bill; leave it out when it is open
   * - column `due`: the day on which it was due
   */
  bills: ReadonlyArray<{ bill: string; date: string; amount: Num; paid?: string; due?: string } | ReadonlyArray<Num | boolean>> | string;
  /** the day on which the age of the open bills is counted */
  on?: string;
}

export interface ApplyAdvanceInputs {
  /** the money that was paid in advance, above 0 */
  advance: Num;
  /**
   * the bills in the order in which they come; 1000 at most
   * - column `bill`: the name or the number of the bill
   * - column `amount`: its amount, above 0
   */
  bills: ReadonlyArray<{ bill: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the part of each bill that is taken from the advance, above 0 and up to 100. Contracts for buildings often have a rate such as 10
   * Left out: `100`.
   */
  percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface BillOfExchangeInputs {
  /** the amount of the bill, above 0 */
  amount: Num;
  /** the day from which the time runs */
  drawn: string;
  /** after how many months or days it is due; 1200 at most */
  count: Num;
  /**
   * what count counts
   * - `month`: months
   * - `day`: days
   * Left out: `month`.
   */
  unit?: "month" | "day";
  /**
   * days of grace; 3 in the law of India, and 0 in most other countries; 30 at most
   * Left out: `0`.
   */
  grace?: Num;
  /** the bank's rate in percent a year, when the bill is sold to a bank; not below 0 */
  discount_percent?: Num;
  /** the day on which it is sold; when it is left out, the day drawn */
  discount_on?: string;
  /**
   * how the time of the discount is counted
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   * Left out: `act365`.
   */
  rule?: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
  /**
   * the one who accepted it does not pay on the due date: yes or no
   * Left out: `no`.
   */
  dishonoured?: boolean | "yes" | "no";
  /**
   * what it costs to have this noted; only with dishonoured=yes
   * Left out: `0`.
   */
  noting?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AverageDueDateInputs {
  /** the amounts with the days on which they are due; 1000 at most */
  amounts: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
  /** the day from which the days are counted; when it is left out, the first of the due dates */
  base?: string;
}

export interface AccountCurrentInputs {
  /**
   * the rows, with an opening balance as a row on its day; 1000 at most
   * - column `date`: the day
   * - column `debit`: the amount, when it is a debit; not below 0
   * - column `credit`: the amount, when it is a credit; not below 0
   * - column `text`: what it was for
   */
  lines: ReadonlyArray<{ date: string; debit?: Num; credit?: Num; text?: string } | ReadonlyArray<Num | boolean>> | string;
  /** the day to which the account is made up */
  to: string;
  /** the rate in percent a year for both sides, not below 0 */
  percent: Num;
  /**
   * how the time is counted
   * - `act365`: real days over 365
   * - `act360`: real days over 360
   * - `actact`: real days, split at 1 January, over 366 or 365 (ISDA actual/actual)
   * - `bond`: months of 30 days, bond basis 30/360
   * - `us`: months of 30 days, as in the United States
   * - `euro`: months of 30 days, 30E/360
   * - `isda`: months of 30 days, 30E/360 ISDA; also give matures
   * Left out: `act365`.
   */
  rule?: "act365" | "act360" | "actact" | "bond" | "us" | "euro" | "isda";
  /** only for the rule isda: the day on which the contract ends */
  matures?: string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PartnershipInputs {
  /**
   * what happens
   * - `share`: the profit of a year is shared
   * - `join`: somebody new comes in
   * - `leave`: somebody goes, with a new_share of 0
   * - `change`: only the ratio changes
   * - `close`: the firm is closed
   */
  event: "share" | "join" | "leave" | "change" | "close";
  /**
   * the partners; 50 at most
   * - column `partner`: the name; each one once
   * - column `capital`: the balance of the capital account before; below 0 when the partner owes the firm money
   * - column `share`: the share of the profit as a number of the ratio, such as 3 and 2 in 3:2; not below 0
   * - column `new_share`: the number in the new ratio; for join, leave and change. Left out, it is the same number as share; then those who stay keep their ratio among themselves. Somebody new has a share of 0 or none
   * - column `drawings`: what was taken out in the year; for share
   * - column `salary`: the salary or commission that was agreed; for share
   * - column `brings`: the money that is paid in, for capital and for goodwill together; for join, leave and change
   * - column `can_pay`: only for close and for a partner who is insolvent: what can still be paid in, not below 0
   */
  partners: ReadonlyArray<{ partner: string; capital?: Num; share?: Num; new_share?: Num; drawings?: Num; salary?: Num; brings?: Num; can_pay?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * for share: the profit of the year before all this; below 0 for a loss
   * Left out: `0`.
   */
  profit?: Num;
  /**
   * for share: interest on capital, in percent a year
   * Left out: `0`.
   */
  capital_percent?: Num;
  /**
   * for share: interest on drawings, in percent a year
   * Left out: `0`.
   */
  drawings_percent?: Num;
  /**
   * for share: how many months the drawings were out on average, from 0 to 12. With the same sum each month it is 6.5 at the start, 6 in the middle and 5.5 at the end of a month
   * Left out: `6`.
   */
  drawings_months?: Num;
  /**
   * for share: what happens when the profit does not reach for interest on capital and salaries
   * - `reduce`: each of them is cut in the same proportion, and with a loss there are none
   * - `full`: they are paid in full, and the loss that comes out is shared
   * Left out: `reduce`.
   */
  short?: "reduce" | "full";
  /**
   * for join, leave and change: what the goodwill of the whole firm is worth
   * Left out: `0`.
   */
  goodwill?: Num;
  /**
   * for join, leave and change: the gain on assets and liabilities at their new values, below 0 for a loss
   * Left out: `0`.
   */
  revaluation?: Num;
  /**
   * reserves and old profits that are shared now; below 0 for old losses
   * Left out: `0`.
   */
  reserves?: Num;
  /**
   * for close: the cash in the books
   * Left out: `0`.
   */
  cash?: Num;
  /**
   * for close: what all other assets are worth in the books
   * Left out: `0`.
   */
  assets?: Num;
  /**
   * for close: what they brought
   * Left out: `0`.
   */
  realised?: Num;
  /**
   * for close: what is owed to others than the partners
   * Left out: `0`.
   */
  liabilities?: Num;
  /**
   * for close: what the closing cost
   * Left out: `0`.
   */
  expenses?: Num;
  /**
   * for close: how the others bear what an insolvent partner can't pay
   * - `ratio`: by their shares of the profit
   * - `garner_murray`: by their capitals before the closing, with the reserves (Garner v Murray); those with no capital bear nothing
   * Left out: `ratio`.
   */
  shortfall?: "ratio" | "garner_murray";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PartnerDeathInputs {
  /**
   * all partners, with the one who died; 50 at most
   * - column `partner`: the name; each one once
   * - column `capital`: the balance of the capital account before; below 0 when the partner owes the firm money
   * - column `share`: the share of the profit as a number of the ratio, such as 3 and 2 in 3:2; not below 0
   * - column `new_share`: the number in the ratio after the death; left out, it is the same as share
   * - column `drawings`: what the partner who died took out since the last balance sheet
   */
  partners: ReadonlyArray<{ partner: string; capital?: Num; share?: Num; new_share?: Num; drawings?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the partner who died, written as in the list */
  who: string;
  /** the months since the last balance sheet, from 0 to 12, such as 3 or 2.5 */
  months: Num;
  /**
   * the profit of a whole year on which the estimate stands: that of the last year, or an average; below 0 for a loss
   * Left out: `0`.
   */
  profit_year?: Num;
  /** the sales of that year, to estimate by sales and not by time */
  sales_year?: Num;
  /** the sales from the last balance sheet to the death; with sales_year */
  sales_until?: Num;
  /**
   * interest on the capital in percent a year
   * Left out: `0`.
   */
  capital_percent?: Num;
  /**
   * what the goodwill of the whole firm is worth, not below 0
   * Left out: `0`.
   */
  goodwill?: Num;
  /**
   * the gain on assets at their new values, below 0 for a loss
   * Left out: `0`.
   */
  revaluation?: Num;
  /**
   * reserves and old profits
   * Left out: `0`.
   */
  reserves?: Num;
  /**
   * what the insurance pays on the joint life policy, not below 0
   * Left out: `0`.
   */
  policy?: Num;
  /**
   * what the policy is worth in the books, not below 0
   * Left out: `0`.
   */
  policy_in_books?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PiecemealPaymentsInputs {
  /**
   * the partners; 50 at most
   * - column `partner`: the name; each one once
   * - column `capital`: the capital with its part of all reserves, not below 0
   * - column `share`: the share of the profit as a number of the ratio, above 0
   */
  partners: ReadonlyArray<{ partner: string; capital: Num; share: Num } | ReadonlyArray<Num | boolean>> | string;
  /** what is owed to others, with the costs of the closing; not below 0 */
  liabilities: Num;
  /** the money that comes in, in order, with the cash at the start as the first one; none below 0; 200 at most. All together must not be more than the liabilities and the capitals */
  receipts: ReadonlyArray<Num> | string;
  /**
   * how the partners are paid
   * - `surplus`: the highest capital for its share first
   * - `maximum_loss`: as if each payment were the last one
   * Left out: `surplus`.
   */
  by?: "surplus" | "maximum_loss";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface FirmToCompanyInputs {
  /**
   * all assets and liabilities in the books of the firm; 200 at most. Everything goes to the company, cash too when it is in the list
   * - column `name`: what it is
   * - column `kind`: what it is
   * - column `book`: its value in the books, not below 0
   * - column `agreed`: its value that was agreed; left out, it is the value in the books
   */
  items: ReadonlyArray<{ name: string; kind: "asset" | "liability"; book: Num; agreed?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the partners; their capitals together must be the assets less the liabilities in the books; 50 at most
   * - column `partner`: the name; each one once
   * - column `capital`: the capital with its part of all reserves
   * - column `share`: the share of the profit as a number of the ratio, not below 0
   */
  partners: ReadonlyArray<{ partner: string; capital: Num; share: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the price, when it was agreed as one sum */
  price?: Num;
  /** how much of the price is paid in shares of the company, from 0 to the price; the rest is cash. Left out, all of it */
  in_shares?: Num;
  /**
   * what the firm paid for the sale, out of the cash from the company or of the partners; not below 0
   * Left out: `0`.
   */
  expenses?: Num;
  /**
   * how the shares go to the partners
   * - `ratio`: by their shares of the profit
   * - `capital`: by their capitals after the gain
   * Left out: `ratio`.
   */
  shares_by?: "ratio" | "capital";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface BranchAccountsInputs {
  /**
   * the lines of the branch; 500 at most
   * - column `name`: what it is
   * - column `kind`: what it is
   * - column `amount`: the amount, not below 0; goods and stocks at the price at which they are sent to the branch
   */
  items: ReadonlyArray<{ name: string; kind: "stock_start" | "asset_start" | "liability_start" | "goods_sent" | "money_sent" | "goods_back" | "received" | "stock_end" | "asset_end" | "liability_end"; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how much the price for the branch is above cost, in percent of cost; 0 for goods at cost. A third of cost is 33.3333333333
   * Left out: `0`.
   */
  markup_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface DepartmentAccountsInputs {
  /**
   * the departments; 50 at most
   * - column `department`: its name; each one once
   * - column `sales`: what it sold
   * - column `stock_start`: its goods at the start
   * - column `purchases`: what it bought
   * - column `stock_end`: its goods at the end
   * - column `expenses`: costs that are only its own
   */
  departments: ReadonlyArray<{ department: string; sales?: Num; stock_start?: Num; purchases?: Num; stock_end?: Num; expenses?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * costs that the departments share; 100 at most
   * - column `cost`: what it is
   * - column `amount`: the amount, not below 0
   * - column `by`: how it is split
   * - column `ratio`: only with by=ratio: one number for each department in their order, with : between them, such as 3:2:1
   */
  shared?: ReadonlyArray<{ cost: string; amount: Num; by: "sales" | "purchases" | "equal" | "ratio"; ratio?: string } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ForeignBranchInputs {
  /**
   * the trial balance of the branch in its own currency; it must balance; 500 accounts at most
   * - column `account`: the name of the account; each name once
   * - column `kind`: what the account is
   * - column `debit`: its balance when it is a debit, not below 0
   * - column `credit`: its balance when it is a credit, not below 0
   * - column `rate`: its own rate, when it is not the usual one; above 0
   * - column `home`: its amount in the own currency, not below 0, when it is known; it stays on the same side
   */
  accounts: ReadonlyArray<{ account: string; kind: "asset" | "liability" | "equity" | "income" | "expense"; debit?: Num; credit?: Num; rate?: Num; home?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** what one unit of the branch's currency costs in the own currency on the last day, above 0 */
  closing_rate: Num;
  /** the same as an average of the year, above 0 */
  average_rate: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ConsignmentInputs {
  /** how many pieces were sent, above 0 */
  quantity: Num;
  /** what one piece cost me, not below 0 */
  cost: Num;
  /** how many pieces were sold, not below 0 */
  sold: Num;
  /** what they were sold for, all together */
  sales: Num;
  /**
   * my costs of sending them, such as freight
   * Left out: `0`.
   */
  sent_costs?: Num;
  /**
   * costs of the agent until the goods are in the store, such as duty and carriage; they are a part of the cost of the goods
   * Left out: `0`.
   */
  agent_costs?: Num;
  /**
   * costs of the agent after that, such as storage and advertising
   * Left out: `0`.
   */
  selling_costs?: Num;
  /**
   * the commission of the agent, in percent of the sales
   * Left out: `0`.
   */
  commission_percent?: Num;
  /**
   * the extra commission for which the agent bears bad debts
   * Left out: `0`.
   */
  del_credere_percent?: Num;
  /**
   * pieces that were lost by accident on the way
   * Left out: `0`.
   */
  lost?: Num;
  /**
   * pieces that are always lost, such as by drying
   * Left out: `0`.
   */
  normal_loss?: Num;
  /**
   * what the insurance pays for the lost pieces
   * Left out: `0`.
   */
  insurance?: Num;
  /**
   * what customers of the agent did not pay
   * Left out: `0`.
   */
  bad_debts?: Num;
  /**
   * what the agent has paid already
   * Left out: `0`.
   */
  advance?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface VentureAccountInputs {
  /**
   * those who do the deal together; 50 at most
   * - column `name`: the name; each one once
   * - column `share`: the share of the profit as a number of the ratio, not below 0
   * - column `paid`: what this one paid for goods and costs
   * - column `received`: what this one got from sales
   * - column `taken`: goods that this one kept, at the value that was agreed
   * - column `earned`: a commission or a salary that was agreed for this one
   */
  people: ReadonlyArray<{ name: string; share: Num; paid?: Num; received?: Num; taken?: Num; earned?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface GoodsOnApprovalInputs {
  /**
   * the goods that were sent; 1000 at most
   * - column `customer`: who has them
   * - column `price`: the price for the customer, above 0
   * - column `state`: what the customer said
   */
  items: ReadonlyArray<{ customer: string; price: Num; state: "kept" | "returned" | "open" } | ReadonlyArray<Num | boolean>> | string;
  /** the profit in percent of the cost that is in the prices, not below 0 */
  markup_percent: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface HirePurchaseInputs {
  /** what is paid on the first day, not below 0 */
  down: Num;
  /** the instalments in order, the first one after one period; each one above 0; 600 at most */
  instalments: ReadonlyArray<Num> | string;
  /** the price for somebody who pays at once; this or percent, or both */
  cash_price?: Num;
  /** the interest rate in percent a year, not below 0; this or cash_price, or both */
  percent?: Num;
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
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SplitCostCentresInputs {
  /** the cost, not below 0, with no more decimals than places */
  amount: Num;
  /**
   * the cost centres; 1000 at most
   * - column `centre`: its name; each one once
   * - column `share`: what its part of the rest is counted by: percents, square metres, or people; not below 0
   * - column `fixed`: what it pays in any case, not below 0
   */
  centres: ReadonlyArray<{ centre: string; share?: Num; fixed?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how many decimals a part has, 10 at most
   * Left out: `2`.
   */
  places?: Num;
}

export interface FixedDecliningInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** what it is still worth at the end of its life, from 0 to the cost */
  residual: Num;
  /** its life in years, from 1 to 200 */
  life: Num;
  /** for which period; 1 is the first one */
  period: Num;
  /**
   * how many months of the first year the asset was there, from 1 to 12
   * Left out: `12`.
   */
  months?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface DoubleDecliningInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** what it is still worth at the end of its life, from 0 to the cost */
  residual: Num;
  /** its life in periods, most of the time years; from 1 to 10000 */
  life: Num;
  /** for which period; 1 is the first one */
  period: Num;
  /**
   * how fast it goes, above 0: 2 is double declining, 1.5 is 150% declining
   * Left out: `2`.
   */
  factor?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface VariableDecliningInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** what it is still worth at the end of its life, from 0 to the cost */
  residual: Num;
  /** its life in periods, most of the time years; from 1 to 10000 */
  life: Num;
  /** from when, in periods after the purchase: 0 is the purchase, 1 the end of the first period; parts such as 0.5 are fine */
  start: Num;
  /** until when, in periods after the purchase; from start to life */
  end: Num;
  /**
   * how fast it goes, above 0: 2 is double declining
   * Left out: `2`.
   */
  factor?: Num;
  /**
   * change to equal parts when they are more; Excel asks the other way round, with no_switch
   * Left out: `yes`.
   */
  switch?: boolean | "yes" | "no";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SumOfYearsInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** what it is still worth at the end of its life, from 0 to the cost */
  residual: Num;
  /** its life in periods, most of the time years; from 1 to 10000 */
  life: Num;
  /** for which period; 1 is the first one */
  period: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface UnitsOfProductionInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** what it is still worth at the end of its life, from 0 to the cost */
  residual: Num;
  /** how many units, hours or kilometres it can make in its whole life, above 0 */
  total_units: Num;
  /** what it made in each period, in order; none below 0; 1000 periods at most */
  units: ReadonlyArray<Num> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface FrenchLinearInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** what it is still worth at the end of its life, from 0 to the cost */
  residual: Num;
  /** the depreciation in percent of the cost a year, above 0 and at most 100 */
  percent: Num;
  /** the day on which it was bought */
  bought: string;
  /** the last day of the first accounting period, on or after bought and at most a year after it */
  first_end: string;
  /** for which period: 0 is the one in which it was bought, 1 the next one */
  period: Num;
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

export interface FrenchDecliningInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** what it is still worth at the end of its life, from 0 to the cost */
  residual: Num;
  /** the straight depreciation in percent of the cost a year, such as 15; it gives the life */
  percent: Num;
  /** the day on which it was bought */
  bought: string;
  /** the last day of the first accounting period, on or after bought and at most a year after it */
  first_end: string;
  /** for which period: 0 is the one in which it was bought, 1 the next one; 1000 at most */
  period: Num;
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

export interface PartYearDepreciationInputs {
  /** the depreciation for a whole year, not below 0 */
  yearly: Num;
  /** the first day in this year on which the asset was there */
  from: string;
  /** the last day in this year on which it was there; this day counts too. At most a year after from */
  to: string;
  /**
   * how a part of a year is counted
   * - `days`: the days from from to to, both counted, over year_days, and never more than 1
   * - `months`: every month of the calendar in which it was there at all counts as a whole one, over 12
   * - `nearest`: whole months over 12. The month of from counts as 1 when from is on day 1 to 15, and as 0 from day 16 on; the month of to counts as 1 when to is on day 16 or later, and as 0 up to day 15; every month between them counts as 1. When both lie in the same month of the same year, it counts as 1 only if both conditions hold
   * - `half-year`: always half a year's charge
   * - `whole-year`: always the whole charge
   */
  by: "days" | "months" | "nearest" | "half-year" | "whole-year";
  /**
   * for by=days: the days of a year, from 360 to 366
   * Left out: `365`.
   */
  year_days?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AssetComponentsInputs {
  /**
   * the parts of the asset; 200 at most
   * - column `name`: what it is
   * - column `cost`: its cost, above 0
   * - column `residual`: what it is still worth at the end, from 0 to its cost
   * - column `life`: its life in years, from 1 to 200
   */
  parts: ReadonlyArray<{ name: string; cost: Num; residual: Num; life: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * for which year; 1 is the first one
   * Left out: `1`.
   */
  year?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CapitalisedInterestInputs {
  /** what was paid for the building, with dates; each above 0; 1000 at most. They are taken in the order of their dates */
  spending: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
  /** the average rate of the general loans in percent a year, not below 0 */
  percent: Num;
  /** the day on which it is ready, or the last day of the year */
  to: string;
  /**
   * the amount of a loan taken only for this
   * Left out: `0`.
   */
  special_loan?: Num;
  /**
   * the interest of that loan for the time, less what was earned on the part not spent yet
   * Left out: `0`.
   */
  special_interest?: Num;
  /** the interest really paid on the general loans in this time */
  most?: Num;
  /**
   * the days of a year, from 360 to 366
   * Left out: `365`.
   */
  year_days?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ChangedEstimateInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** what it is still worth at the end of its life, from 0 to the cost */
  residual: Num;
  /** the life in years that was used until now, from 1 to 200 */
  life: Num;
  /** how many whole years have passed; less than life */
  after: Num;
  /** how many years are left from now, by the new estimate; from 1 to 200 */
  years_left: Num;
  /** the new residual value; left out, it stays as it was */
  new_residual?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AssetImprovementInputs {
  /** what the asset stands for in the books before it, not below 0 */
  book_value: Num;
  /** the money spent, above 0 */
  spent: Num;
  /** yes: it is a new part, or it brings more use than before (IAS 16). no: it only keeps the asset running */
  adds: boolean | "yes" | "no";
  /** how many years it will still be used after this, from 1 to 200 */
  years_left: Num;
  /**
   * only with adds=yes: the book value of the old part that was taken out, at most book_value
   * Left out: `0`.
   */
  replaced?: Num;
  /**
   * what it is still worth at the end
   * Left out: `0`.
   */
  residual?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AssetSaleInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** all depreciation and impairment until the day of the sale, from 0 to the cost */
  depreciation: Num;
  /** what the buyer pays, not below 0; 0 when it is thrown away */
  price: Num;
  /**
   * the costs of selling
   * Left out: `0`.
   */
  costs?: Num;
  /**
   * the revaluation surplus of this asset in equity
   * Left out: `0`.
   */
  surplus?: Num;
}

export interface GovernmentGrantInputs {
  /** the grant, above 0 and at most cost - residual */
  grant: Num;
  /** what the asset cost, above 0 */
  cost: Num;
  /** what it is still worth at the end of its life, from 0 to the cost */
  residual: Num;
  /** its life in years, from 1 to 200 */
  life: Num;
  /**
   * where the grant stands
   * - `income`: as income of later years
   * - `cost`: taken off the cost of the asset
   */
  way: "income" | "cost";
  /**
   * for which year, from 1 to life
   * Left out: `1`.
   */
  year?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface TwoBooksInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** what it is still worth at the end of its life, in the company's books */
  residual: Num;
  /** its life in years in the company's books, from 1 to 200 */
  life: Num;
  /** the depreciation for tax in percent a year, above 0 and at most 100 */
  tax_percent: Num;
  /**
   * of what the tax percentage is taken
   * - `left`: of the value that is left, a declining method
   * - `cost`: of the cost, in equal parts
   */
  tax_by: "left" | "cost";
  /** the tax rate in percent, from 0 to 100 */
  tax_rate: Num;
  /** how many years are shown, from 1 to 200 */
  years: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RevaluationInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** all depreciation until now, from 0 to below the cost */
  depreciation: Num;
  /** the new value, not below 0 */
  new_value: Num;
  /**
   * the surplus of this asset in equity before
   * Left out: `0`.
   */
  surplus_before?: Num;
  /**
   * earlier losses of value of this asset that went into the profit and were not made good yet
   * Left out: `0`.
   */
  loss_before?: Num;
  /**
   * how cost and depreciation are written after it
   * - `net`: the depreciation is taken off, and the cost becomes the new value
   * - `gross`: both grow in the same ratio as the book value
   * Left out: `net`.
   */
  way?: "net" | "gross";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ImpairmentInputs {
  /** what the asset stands for in the books, not below 0 */
  book_value: Num;
  /** what a sale would bring, less the costs of selling */
  fair_value?: Num;
  /** what its use will bring, discounted to today; npv works it out */
  value_in_use?: Num;
  /**
   * the revaluation surplus of this asset in equity
   * Left out: `0`.
   */
  surplus?: Num;
  /** only after an earlier loss: what it would stand for today if that loss had never been booked */
  without_loss?: Num;
}

export interface ImpairmentOfUnitInputs {
  /** the goodwill of the unit, not below 0 */
  goodwill: Num;
  /**
   * the other assets of the unit; 200 at most
   * - column `name`: what it is
   * - column `book_value`: its book value, not below 0
   * - column `least`: the highest of its own fair value less costs of selling, its own value in use, and 0; left out, it is 0
   */
  assets: ReadonlyArray<{ name: string; book_value: Num; least?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** what the whole unit can bring: the higher one of a sale less its costs and its use; not below 0 */
  recoverable: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface InvestmentPropertyInputs {
  /**
   * how the property stands in the books
   * - `fair`: at its fair value, without depreciation; changes go into the profit
   * - `cost`: at cost less depreciation
   */
  model: "fair" | "cost";
  /** its value in the books at the start of the year, not below 0 */
  opening: Num;
  /** the rent of the year */
  rent: Num;
  /**
   * the running costs of the year
   * Left out: `0`.
   */
  costs?: Num;
  /**
   * what was spent on it in the year and added to it
   * Left out: `0`.
   */
  added?: Num;
  /** only for model=fair: the fair value at the end of the year */
  closing?: Num;
  /** only for model=cost: the years left at the start of the year, this one included; from 1 to 200 */
  years_left?: Num;
  /**
   * only for model=cost: what it is still worth at the end, with the land
   * Left out: `0`.
   */
  residual?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface HeldForSaleInputs {
  /** what it stands for in the books now, not below 0 */
  book_value: Num;
  /** the price that can be got for it, not below 0 */
  fair_value: Num;
  /**
   * the costs of selling, at most fair_value
   * Left out: `0`.
   */
  selling_costs?: Num;
  /**
   * losses of value booked before that may come back; on the day when it is first held for sale, 0
   * Left out: `0`.
   */
  earlier_loss?: Num;
}

export interface LivingAssetsInputs {
  /**
   * the animals or plants in groups of the same age or kind; 200 at most
   * - column `name`: what it is
   * - column `count_before`: how many there were at the start, or how many were bought; 0 for those born in the year
   * - column `price_before`: the price of one at that time
   * - column `price_same`: the price now of one that is as it was then, so of the same age and weight
   * - column `count_now`: how many there are at the end
   * - column `price_now`: the price now of one as it is now
   */
  groups: ReadonlyArray<{ name: string; count_before: Num; price_before: Num; price_same: Num; count_now: Num; price_now: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the value of what was sold, milked or harvested in the year, on the day it was taken
   * Left out: `0`.
   */
  taken?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AssetPoolInputs {
  /** the value of the pool at the start of the year, not below 0 */
  opening: Num;
  /** the rate of the pool in percent a year, from 0 to 100 */
  percent: Num;
  /**
   * the cost of assets added in the year that get the whole rate
   * Left out: `0`.
   */
  added?: Num;
  /**
   * the cost of assets added so late that they get only a part of the rate
   * Left out: `0`.
   */
  added_part?: Num;
  /**
   * which part of the rate those get, in percent
   * Left out: `50`.
   */
  part_percent?: Num;
  /**
   * what the sale of assets of the pool brought in the year
   * Left out: `0`.
   */
  sold?: Num;
  /**
   * is no asset left in the pool at the end of the year?
   * Left out: `no`.
   */
  empty?: boolean | "yes" | "no";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface FirstAdoptionInputs {
  /**
   * every item whose value changes; 200 at most
   * - column `name`: what it is
   * - column `kind`: what it is
   * - column `old`: its value by the old rules; 0 when it was not in the books
   * - column `new`: its value by the new standards; 0 when it leaves the books
   */
  items: ReadonlyArray<{ name: string; kind: "asset" | "debt"; old: Num; new: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the tax rate for the deferred tax on the changes, from 0 to 100
   * Left out: `0`.
   */
  tax_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AssetRegisterInputs {
  /**
   * the assets; 1000 at most. An asset that was sold before the year is left out, one bought after the year is refused
   * - column `name`: what it is; each name once
   * - column `group`: its group, such as Machines
   * - column `cost`: what it cost, above 0
   * - column `bought`: the day from which it is used
   * - column `method`: how it is written off
   * - column `life`: for line: its life in years, from 1 to 200
   * - column `percent`: for declining: the percentage a year, above 0 and below 100
   * - column `residual`: what it is still worth at the end; left out, it is 0
   * - column `sold`: the day on which it was sold or thrown away; left out, it is still there
   * - column `price`: what the sale brought, less its costs; left out, it is 0
   */
  assets: ReadonlyArray<{ name: string; group: string; cost: Num; bought: string; method: "line" | "declining" | "none"; life?: Num; percent?: Num; residual?: Num; sold?: string; price?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the first day of the year of accounts; the year has 12 months, and all earlier years began on the same day */
  from: string;
  /**
   * how the time is counted
   * - `days`: real days, for line out of all days of the life, for declining out of all days of that year
   * - `months`: months; a month in which the asset was bought counts as a whole one, and the month of a sale does not count
   * Left out: `days`.
   */
  by?: "days" | "months";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AmortisationInputs {
  /** what the asset cost, above 0 */
  cost: Num;
  /** how many years it will be used, from 1 to 200; leave it out when no end can be seen, or when only legal_life counts */
  life?: Num;
  /** how many years the contract or the law protects it */
  legal_life?: Num;
  /**
   * what it is still worth at the end, 0 most of the time
   * Left out: `0`.
   */
  residual?: Num;
  /**
   * the months of the first year in which it was there, from 1 to 12
   * Left out: `12`.
   */
  months?: Num;
  /**
   * for which year; 1 is the first one, and after the last one it is 0
   * Left out: `1`.
   */
  year?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface DevelopmentCostsInputs {
  /**
   * what was spent; 1000 at most
   * - column `name`: what it was for
   * - column `date`: when
   * - column `amount`: how much, not below 0
   * - column `kind`: what it was
   */
  costs: ReadonlyArray<{ name: string; date: string; amount: Num; kind: "research" | "development" | "other" } | ReadonlyArray<Num | boolean>> | string;
  /** the first day on which all six conditions held: it can be finished, you mean to finish it, you can use or sell it, it will bring money, you have the means to finish it, and its costs can be measured */
  ready?: string;
}

export interface GoodwillImpairmentInputs {
  /** the goodwill in the books, not below 0 */
  goodwill: Num;
  /** the book value of all other assets of the unit, less its debts when recoverable is less them too */
  net_assets: Num;
  /** what the whole unit can bring: the higher one of a sale less its costs and its use; not below 0 */
  recoverable: Num;
  /**
   * below 100 when the books hold only the goodwill of the part that you own: then it is first made up to the whole; above 0
   * Left out: `100`.
   */
  owned_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ExplorationCostInputs {
  /**
   * what was spent, by place; 1000 at most
   * - column `name`: the place or the work
   * - column `cost`: what was spent, not below 0
   * - column `result`: what came out
   */
  places: ReadonlyArray<{ name: string; cost: Num; result: "found" | "dry" | "open" | "survey" } | ReadonlyArray<Num | boolean>> | string;
  /**
   * which costs count; the law or the company's own rule says it
   * - `successful`: only those that led to something (successful efforts)
   * - `full`: all costs of the search (full cost)
   */
  method: "successful" | "full";
  /** how much was in the ground at the start of the year, above 0 */
  reserves?: Num;
  /** how much was taken out in the year, from 0 to reserves */
  produced?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SoftwareCostInputs {
  /**
   * what was spent; 1000 at most
   * - column `name`: what it was for
   * - column `amount`: how much, not below 0
   * - column `kind`: what it was
   */
  costs: ReadonlyArray<{ name: string; amount: Num; kind: "planning" | "building" | "setup" | "tailoring" | "training" | "running" } | ReadonlyArray<Num | boolean>> | string;
  /** do you own the software, or can you take it and run it yourself? */
  control: boolean | "yes" | "no";
  /** over how many years it is written off, or the time of the contract; from 1 to 200 */
  years: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ContractRevenueInputs {
  /**
   * what the customer gets; 50 at most
   * - column `name`: what it is; each name once
   * - column `own_price`: what it would cost alone, above 0
   * - column `from`: the first period in which it is delivered; 1 is the first one
   * - column `until`: the last period; left out, it is the same one
   */
  promises: ReadonlyArray<{ name: string; own_price: Num; from: Num; until?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the price of the whole contract as it is expected at the start, with the part of a bonus or a penalty that counts; not below 0; variable_price works it out */
  price: Num;
  /** what is billed in each period, in order; periods left out have 0 */
  billed?: ReadonlyArray<Num> | string;
  /**
   * later changes of the expected price; 100 at most
   * - column `period`: the period in which it changes
   * - column `amount`: by how much; below 0 when it gets lower
   */
  changes?: ReadonlyArray<{ period: Num; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AllocatePriceInputs {
  /** the price of everything together, not below 0 */
  price: Num;
  /**
   * what is sold; 200 at most
   * - column `name`: what it is
   * - column `own_price`: what it would cost alone, above 0; left out for at most one of them
   */
  promises: ReadonlyArray<{ name: string; own_price?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface VariablePriceInputs {
  /** the part of the price that is certain, not below 0 */
  fixed: Num;
  /**
   * the possible amounts of the variable part; 100 at most
   * - column `amount`: the amount: above 0 for a bonus, below 0 for a penalty or a discount
   * - column `chance`: its chance in percent; all together must give exactly 100
   */
  cases: ReadonlyArray<{ amount: Num; chance: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how the variable part is estimated
   * - `expected`: every amount with its chance; for many contracts of one kind
   * - `likely`: the one most likely amount; for a yes or no
   */
  way: "expected" | "likely";
  /** how certain it must be that the amount is not taken back later, above 0 and at most 100; the standard says highly probable and gives no number */
  sure_percent?: Num;
  /**
   * how much of the price will be paid back for returned goods, in percent
   * Left out: `0`.
   */
  returned_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RevenueOverTimeInputs {
  /** the whole price, not below 0 */
  price: Num;
  /** what was done until now, from the start: costs, hours or units; 30 for 30% */
  done: Num;
  /** all that will be done in the end, in the same unit; 100 for a percentage; above 0 */
  total: Num;
  /**
   * the revenue of all earlier periods
   * Left out: `0`.
   */
  before?: Num;
  /**
   * costs in done and total for something big that was only bought and delivered, such as lifts; they bring revenue without any profit
   * Left out: `0`.
   */
  at_cost?: Num;
  /**
   * can you say how far the work is?
   * Left out: `yes`.
   */
  measurable?: boolean | "yes" | "no";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ConstructionContractInputs {
  /** the price of the contract, above 0 */
  price: Num;
  /**
   * the years in order; 100 at most
   * - column `name`: the year
   * - column `cost`: the costs of this year, not below 0
   * - column `to_come`: the costs still to come after this year, as they are estimated at its end; 0 when it is finished
   * - column `billed`: what was billed in this year; left out, it is 0
   * - column `price`: a new price of the whole contract from this year on; left out, it stays
   */
  years: ReadonlyArray<{ name: string; cost: Num; to_come: Num; billed?: Num; price?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface FinancingInPriceInputs {
  /** what the customer really pays, above 0 */
  amount: Num;
  /** the rate the two would agree on for a loan, in percent a year, from 0 to 1000 */
  percent: Num;
  /** how many whole years lie between the payment and the delivery, from 1 to 100 */
  years: Num;
  /**
   * when the customer pays
   * - `later`: after the delivery
   * - `earlier`: before the delivery
   */
  paid: "later" | "earlier";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LoyaltyPointsInputs {
  /** what the customers paid; also taken as the price of the goods alone; above 0 */
  sales: Num;
  /** what one point is worth to a customer, above 0 */
  point_value: Num;
  /** how many of the points will be used in the end, as it was thought when they were given; above 0 */
  expected: Num;
  /**
   * how many of them were used until now, from 0 to expected_now
   * Left out: `0`.
   */
  used?: Num;
  /** how many will be used in the end, as it is thought now; left out, it is expected */
  expected_now?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface WarrantyProvisionInputs {
  /** how many pieces are still under warranty; 1 when the costs are for all of them together; not below 0 */
  sold: Num;
  /**
   * what can be wrong; 100 at most. Pieces without a fault need no row
   * - column `name`: the fault
   * - column `percent`: how many of the pieces have it, in percent; all together at most 100
   * - column `cost`: what the repair of one piece costs, not below 0
   */
  faults: ReadonlyArray<{ name: string; percent: Num; cost: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the provision at the start of the year
   * Left out: `0`.
   */
  opening?: Num;
  /**
   * what the repairs of the year cost
   * Left out: `0`.
   */
  spent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ContractCostInputs {
  /** the cost, above 0 */
  amount: Num;
  /** over how many periods the contract brings something, with renewals that are expected; from 1 to 10000 */
  periods: Num;
  /** how many of them have passed, from 0 to periods */
  done: Num;
  /**
   * would this cost not be there if the contract had not been won?
   * Left out: `yes`.
   */
  only_if_won?: boolean | "yes" | "no";
  /** what the customer will still pay, less the costs still to come for it; not below 0 */
  still_expected?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PrincipalOrAgentInputs {
  /** what the customer pays, not below 0 */
  price: Num;
  /** what the other company gets of it, not below 0 */
  supplier: Num;
  /** do you control the goods or the service before the customer gets them? */
  controls: boolean | "yes" | "no";
  /** are you the one who must make it good when something is wrong? */
  responsible: boolean | "yes" | "no";
  /** do you carry the loss when the goods are not sold or come back? */
  stock_risk: boolean | "yes" | "no";
  /** can you set the price yourself? */
  sets_price: boolean | "yes" | "no";
}

export interface RegulatoryBalanceInputs {
  /**
   * the years in order; 200 at most
   * - column `name`: the year
   * - column `allowed`: the revenue that the state allows for the year
   * - column `billed`: what was really billed
   */
  years: ReadonlyArray<{ name: string; allowed: Num; billed: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the balance before the first year; below 0 for a debt
   * Left out: `0`.
   */
  opening?: Num;
  /**
   * the interest that the state allows on the balance, in percent a year, not below 0
   * Left out: `0`.
   */
  percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CurrentTaxInputs {
  /** the profit before tax in the books; below 0 for a loss */
  profit: Num;
  /** the tax rate in percent, from 0 to 100 */
  percent: Num;
  /**
   * what makes the taxable income different; 200 at most
   * - column `name`: what it is
   * - column `amount`: above 0 when it makes the income higher, such as a cost that the law does not accept; below 0 when it makes it lower
   */
  changes?: ReadonlyArray<{ name: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * losses of earlier years that may be used now, not below 0
   * Left out: `0`.
   */
  losses?: Num;
  /**
   * what is taken off the tax itself, not below 0
   * Left out: `0`.
   */
  credits?: Num;
  /**
   * tax of earlier years that was booked too low; below 0 when it was too high
   * Left out: `0`.
   */
  earlier?: Num;
  /**
   * what was paid for this year already
   * Left out: `0`.
   */
  paid?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface DeferredTaxInputs {
  /**
   * everything with two different values; 500 at most
   * - column `name`: what it is
   * - column `kind`: what it is
   * - column `book`: its value in the books, not below 0
   * - column `tax`: its value for the tax law, not below 0. For something owed: its book value less what the law will accept as a cost later
   * - column `percent`: its own tax rate; left out, it is the rate below
   * - column `into`: where the change goes; left out, it is the profit
   * - column `before`: the deferred tax of this item a year ago, a debt above 0, an asset below 0; left out, it is 0
   */
  items: ReadonlyArray<{ name: string; kind: "asset" | "debt"; book: Num; tax: Num; percent?: Num; into?: "profit" | "equity"; before?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the tax rate that will hold when the difference ends, from 0 to 100 */
  percent: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LossTaxAssetInputs {
  /**
   * the losses that are left; 50 at most
   * - column `year`: the year of the loss
   * - column `amount`: what is left of it, above 0
   * - column `last`: the last year in which it can be used; left out, there is no end
   */
  losses: ReadonlyArray<{ year: Num; amount: Num; last?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the taxable income expected in the coming years, with differences that turn round; 50 at most
   * - column `year`: the year; each year once
   * - column `amount`: the income; 0 or less takes no loss
   */
  incomes: ReadonlyArray<{ year: Num; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the tax rate in percent, from 0 to 100 */
  percent: Num;
  /**
   * how much of an income the losses may take away, in percent, from 0 to 100
   * Left out: `100`.
   */
  most_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface TaxReconciliationInputs {
  /** the profit before tax; not 0, and below 0 for a loss */
  profit: Num;
  /** the tax rate of the law in percent, from 0 to 100 */
  percent: Num;
  /** the whole tax in the books, current and deferred; below 0 when it is an income */
  tax: Num;
  /**
   * what makes the difference; 200 at most
   * - column `name`: the reason
   * - column `amount`: above 0 when it makes the tax higher, below 0 when it makes it lower
   * - column `kind`: what the amount is
   */
  reasons: ReadonlyArray<{ name: string; amount: Num; kind: "income" | "tax" } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface EffectiveTaxRateInputs {
  /** the profit before tax; not 0 */
  profit: Num;
  /** the whole tax in the books, current and deferred; below 0 when it is an income */
  tax: Num;
  /** the tax really paid in the year, from the cash flow statement; below 0 when more came back */
  paid?: Num;
}

export interface BestEstimateInputs {
  /**
   * what can happen; 100 at most
   * - column `amount`: what must be paid, not below 0; 0 when nothing must be paid
   * - column `chance`: its chance in percent; all together must give exactly 100
   */
  cases: ReadonlyArray<{ amount: Num; chance: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what kind of thing it is
   * - `expected`: many cases, such as all goods sold with a warranty
   * - `likely`: one case, such as one lawsuit
   */
  way: "expected" | "likely";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface DiscountedProvisionInputs {
  /** what must be paid, above 0: at the prices of that day, or at today's prices when you give price_rise */
  amount: Num;
  /** the rate before tax in percent a year, from 0 to 1000 */
  percent: Num;
  /** in how many whole years it is paid, from 1 to 200 */
  years: Num;
  /**
   * by how many percent a year the cost will rise, from 0 to 1000; only when amount is at today's prices
   * Left out: `0`.
   */
  price_rise?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface OnerousContractInputs {
  /** what the contract will still bring, not below 0 */
  income: Num;
  /** what it will still cost to carry it out, with the costs that belong straight to it; not below 0 */
  cost: Num;
  /** what it costs to get out of it; left out, there is no way out */
  exit?: Num;
}

export interface SiteRestorationInputs {
  /** what the clearing will cost when it is done, above 0 */
  amount: Num;
  /** the rate before tax in percent a year, from 0 to 1000 */
  percent: Num;
  /** in how many whole years it is done; also the life of the asset; from 1 to 200 */
  years: Num;
  /**
   * what the asset itself cost, without the clearing
   * Left out: `0`.
   */
  asset?: Num;
  /** only for a change: at the end of which year it comes, from 1 to years - 1 */
  after?: Num;
  /** only for a change: what the clearing will cost, as it is thought now; not below 0. Left out, it stays */
  new_amount?: Num;
  /** only for a change: the new rate. Left out, it stays */
  new_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface EventsAfterInputs {
  /** the profit before these events; below 0 for a loss */
  profit: Num;
  /** the last day of the year */
  year_end: string;
  /** the day on which the accounts are approved, after year_end */
  approved: string;
  /**
   * what happened; 200 at most
   * - column `name`: what happened
   * - column `date`: when it happened or was learned
   * - column `amount`: what it changes in the profit: below 0 for a loss
   * - column `existed`: was it there at the end of the year already?
   */
  events: ReadonlyArray<{ name: string; date: string; amount: Num; existed: boolean | "yes" | "no" } | ReadonlyArray<Num | boolean>> | string;
}

export interface RestatedEarningsPerShareInputs {
  /**
   * the earlier years; 50 at most
   * - column `name`: the year
   * - column `profit`: the profit for the shareholders, after preferred dividends; below 0 for a loss
   * - column `shares`: the average number of shares as it was counted then, above 0
   */
  years: ReadonlyArray<{ name: string; profit: Num; shares: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what happened
   * - `bonus`: new shares for nothing for the held ones
   * - `split`: new shares in place of the held ones
   * - `rights`: new shares for the held ones at a price below the market
   */
  event: "bonus" | "split" | "rights";
  /** the new shares in the ratio, above 0: for a split the number that takes the place of held */
  new: Num;
  /** the held shares in the ratio, above 0 */
  held: Num;
  /** only for rights: the price of a new share, not below 0 */
  price?: Num;
  /** only for rights: the market price just before the rights were given, above price */
  market?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ShareIssueInputs {
  /** how many shares are issued, above 0 */
  shares: Num;
  /** the face value of one share, above 0 */
  face: Num;
  /** the issue price of one share, at least the face value */
  price: Num;
  /**
   * how the price is paid; 20 at most. All steps together must not be more than the price, and the capital in them not more than the face value
   * - column `name`: the step, such as Application, Allotment or First call
   * - column `amount`: what is asked for one share, above 0
   * - column `premium`: how much of it is premium; left out, it is 0
   * - column `unpaid`: how many shares did not pay this step; left out, it is 0
   */
  steps?: ReadonlyArray<{ name: string; amount: Num; premium?: Num; unpaid?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the costs of the issue, not below 0
   * Left out: `0`.
   */
  costs?: Num;
}

export interface ShareBuybackBooksInputs {
  /** how many shares are bought back, above 0 */
  shares: Num;
  /** what is paid for one share, above 0 */
  price: Num;
  /** the face value of one share, above 0 */
  face: Num;
  /**
   * what happens to the shares
   * - `cancelled`: they are gone
   * - `kept`: the company keeps them as treasury shares
   */
  way: "cancelled" | "kept";
  /**
   * the costs and taxes of the buyback
   * Left out: `0`.
   */
  costs?: Num;
  /**
   * the share premium the company has
   * Left out: `0`.
   */
  premium?: Num;
  /**
   * the other reserves that may be used for it
   * Left out: `0`.
   */
  reserves?: Num;
  /**
   * for way=cancelled: does the law ask for a redemption reserve?
   * Left out: `no`.
   */
  reserve?: boolean | "yes" | "no";
}

export interface BonusIssueInputs {
  /** how many shares there are, above 0 */
  shares: Num;
  /** how many new shares are given for the held ones, above 0 */
  new: Num;
  /** for how many held shares, above 0 */
  held: Num;
  /** the face value of one share, above 0 */
  face: Num;
  /**
   * the reserves that may be used, in the order in which they are used; 20 at most
   * - column `name`: the reserve
   * - column `amount`: how much is in it, not below 0
   */
  reserves: ReadonlyArray<{ name: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the market price of a share before it */
  market?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RightsIssueInputs {
  /** the held shares in the ratio: for 1 new share for 5 held ones, 5; above 0 */
  held: Num;
  /** the new shares in the ratio, above 0 */
  new: Num;
  /** the price of a new share, not below 0 */
  price: Num;
  /** the market price of a share with its right, above 0 */
  market: Num;
  /** how many shares a holder has */
  shares?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PreferenceRedemptionInputs {
  /** the face value of the shares that are paid back, above 0 */
  amount: Num;
  /** the profits that may be used, not below 0 */
  profits: Num;
  /** does the law ask for a redemption reserve? */
  reserve: boolean | "yes" | "no";
  /**
   * what is paid on top of the face value, for all of them
   * Left out: `0`.
   */
  premium?: Num;
  /**
   * the face value of new shares issued to pay for it
   * Left out: `0`.
   */
  new_shares?: Num;
  /**
   * the share premium that may be used
   * Left out: `0`.
   */
  share_premium?: Num;
}

export interface DebentureRedemptionInputs {
  /** the face value of the debentures, above 0 */
  face: Num;
  /** what is paid for them, with any premium and costs; not below 0 */
  paid: Num;
  /** what they stand for in the books on that day; left out, it is the face value */
  book_value?: Num;
  /**
   * how much of the face value the law wants in a reserve before they are paid back, in percent, from 0 to 100
   * Left out: `0`.
   */
  reserve_percent?: Num;
  /**
   * what is in that reserve already
   * Left out: `0`.
   */
  reserve_there?: Num;
  /**
   * the profits that may be moved into it
   * Left out: `0`.
   */
  profits?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ShareForfeitureInputs {
  /** how many shares are taken back, above 0 */
  shares: Num;
  /** how much of the face value was asked for until then, for one share; above 0 */
  called: Num;
  /** how much of that the holder had paid, for one share; from 0 to below called */
  paid: Num;
  /**
   * how many of them are sold again, from 0 to shares
   * Left out: `0`.
   */
  reissued?: Num;
  /**
   * the price of one of them when sold again
   * Left out: `0`.
   */
  reissue_price?: Num;
  /** how much counts as paid on one of them after that, such as the whole face value; left out, it is called */
  credited?: Num;
}

export interface UnderwritingInputs {
  /** how many shares are offered, above 0 */
  shares: Num;
  /**
   * the underwriters; 50 at most. Together they must underwrite exactly all shares; what nobody underwrites is a row for the company itself
   * - column `name`: who it is
   * - column `shares`: the shares underwritten, above 0
   * - column `marked`: applications that carry this one's mark, without firm ones; left out, it is 0
   * - column `firm`: shares this one takes in any case; left out, it is 0
   */
  underwriters: ReadonlyArray<{ name: string; shares: Num; marked?: Num; firm?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** all applications of the public, with the marked ones and without the firm ones */
  applied: Num;
  /**
   * how the firm shares count
   * - `marked`: for the one who takes them
   * - `unmarked`: for all
   * Left out: `marked`.
   */
  firm?: "marked" | "unmarked";
  /**
   * the issue price of one share, for the commission
   * Left out: `0`.
   */
  price?: Num;
  /**
   * the commission in percent, from 0 to 100
   * Left out: `0`.
   */
  commission_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SweatEquityInputs {
  /** how many shares are given, above 0 */
  shares: Num;
  /** what one share is worth on the day they are promised, above 0 */
  value: Num;
  /** the face value of one share, above 0 */
  face: Num;
  /**
   * what the person pays for one share, from 0 to value
   * Left out: `0`.
   */
  price?: Num;
  /**
   * for how many years the person must stay; 0 when the work is done already; 50 at most
   * Left out: `0`.
   */
  years?: Num;
  /**
   * how many of the shares are expected to be lost because people leave, in percent, from 0 to below 100
   * Left out: `0`.
   */
  leave_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PurchasePriceInputs {
  /** the money that is paid at once, not below 0 */
  cash: Num;
  /**
   * how many own shares are given, not below 0
   * Left out: `0`.
   */
  shares?: Num;
  /**
   * what one of them is worth on the day control begins, not below 0
   * Left out: `0`.
   */
  share_price?: Num;
  /**
   * money that is paid later for certain, not below 0
   * Left out: `0`.
   */
  later?: Num;
  /**
   * the yearly rate that brings it to today's value, from 0 to 1000
   * Left out: `0`.
   */
  later_percent?: Num;
  /**
   * in how many years it is paid, at most 200
   * Left out: `0`.
   */
  later_years?: Num;
  /**
   * what may have to be paid when goals are met, at its fair value today and not at its most; not below 0
   * Left out: `0`.
   */
  earn_out?: Num;
  /**
   * the fair value of anything else that is given; not below 0
   * Left out: `0`.
   */
  other?: Num;
  /**
   * fees of lawyers, banks and auditors; not below 0
   * Left out: `0`.
   */
  costs?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface FairValueAllocationInputs {
  /** what was paid, not below 0 */
  price: Num;
  /**
   * what the company has and owes; also what was not in its own books, such as a brand, with a book value of 0. 200 at most
   * - column `name`: what it is; each name once
   * - column `book`: its value in the books of the company; a debt is below 0
   * - column `fair`: its fair value; a debt is below 0
   */
  items: ReadonlyArray<{ name: string; book: Num; fair: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the share of outside owners in the company, as it is put into the books; 0 when all of it is bought
   * Left out: `0`.
   */
  others_value?: Num;
  /**
   * the tax rate for deferred tax, from 0 to 100
   * Left out: `0`.
   */
  tax_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface GoodwillInputs {
  /** what was paid for the shares bought now, not below 0 */
  price: Num;
  /** the fair value of what the company owns less what it owes on that day, without goodwill, all of it and not only the part that is bought; it can be below 0 */
  net_assets: Num;
  /**
   * how much of the company the buyer owns after the purchase, with old shares, above 0 and at most 100
   * Left out: `100`.
   */
  owned_percent?: Num;
  /** what the share of the outside owners is worth on that day, not below 0 (full goodwill). Left out, they get their part of net_assets (partial goodwill) */
  others_value?: Num;
  /**
   * the fair value of shares that the buyer had before, not below 0
   * Left out: `0`.
   */
  old_share?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface BargainPurchaseInputs {
  /** what was paid, not below 0 */
  price: Num;
  /** the fair value of what the company owns less what it owes on that day, without goodwill, all of it and not only the part that is bought; it can be below 0 */
  net_assets: Num;
  /**
   * the share of outside owners, as it is put into the books; not below 0
   * Left out: `0`.
   */
  others?: Num;
  /**
   * the fair value of shares that the buyer had before, not below 0
   * Left out: `0`.
   */
  old_share?: Num;
  /**
   * what the second look changed; 100 at most
   * - column `name`: what was corrected
   * - column `amount`: what it adds to the net assets, below 0 when it makes them smaller
   */
  corrections?: ReadonlyArray<{ name: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface MinorityInterestInputs {
  /** how much of the company the group owns, from 0 to 100 */
  owned_percent: Num;
  /** the share of the outside owners at the start of the year, or on the day of the purchase */
  opening: Num;
  /** the profit of the company for the year, below 0 for a loss */
  profit: Num;
  /**
   * what the group changes in that profit: below 0 for extra depreciation on fair values and for profit in goods that this company sold inside the group and that are still in stock
   * Left out: `0`.
   */
  corrections?: Num;
  /**
   * its other comprehensive income
   * Left out: `0`.
   */
  other_income?: Num;
  /**
   * all dividends that the company paid, not below 0
   * Left out: `0`.
   */
  dividends?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface IntragroupRemovalInputs {
  /**
   * the companies of the group; 50 at most
   * - column `name`: the company; each name once
   * - column `sales`: its sales, not below 0
   * - column `costs`: the cost of its sales, not below 0
   * - column `receivables`: what customers owe it, not below 0
   * - column `payables`: what it owes suppliers, not below 0
   */
  companies: ReadonlyArray<{ name: string; sales: Num; costs: Num; receivables?: Num; payables?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the deals inside the group; 200 at most
   * - column `from`: the company that sold
   * - column `to`: the company that bought
   * - column `sales`: what was sold in the year, not below 0
   * - column `unpaid`: what is not paid yet at the end, not below 0
   * - column `in_stock`: the profit of the seller in goods that the buyer still has at the end; unrealised_profit gives it
   * - column `in_opening`: the same at the start of the year
   */
  inside: ReadonlyArray<{ from: string; to: string; sales: Num; unpaid?: Num; in_stock?: Num; in_opening?: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface UnrealisedProfitInputs {
  /** the goods still there at the end, at the price inside the group; not below 0 */
  in_stock: Num;
  /** the profit of the seller, from 0; at most 100 with of=price and at most 1000 with of=cost */
  percent: Num;
  /**
   * what the percentage is taken of
   * - `price`: of the selling price (margin)
   * - `cost`: of the cost (markup)
   */
  of: "price" | "cost";
  /**
   * who sold
   * - `parent`: the parent company
   * - `subsidiary`: the company that is owned
   * Left out: `parent`.
   */
  seller?: "parent" | "subsidiary";
  /**
   * how much of the subsidiary the group owns, from 0 to 100
   * Left out: `100`.
   */
  owned_percent?: Num;
  /**
   * the goods that were there at the start, at the price inside the group; not below 0
   * Left out: `0`.
   */
  opening_stock?: Num;
  /**
   * the tax rate of the buyer, for deferred tax; from 0 to 100
   * Left out: `0`.
   */
  tax_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StepAcquisitionInputs {
  /** how much the buyer had before, above 0 */
  old_percent: Num;
  /** what these shares stand for in the books, not below 0 */
  old_book: Num;
  /** their fair value on the day control begins, not below 0 */
  old_fair: Num;
  /** how much is bought now, above 0; together at most 100 */
  new_percent: Num;
  /** what is paid for it, not below 0 */
  price: Num;
  /** the fair value of what the company owns less what it owes on that day, without goodwill, all of it and not only the part that is bought; it can be below 0 */
  net_assets: Num;
  /** what the share of the outside owners is worth on that day, not below 0 (full goodwill). Left out, they get their part of net_assets (partial goodwill) */
  others_value?: Num;
  /**
   * earlier gains in equity (other comprehensive income) that now go to the profit, below 0 for losses; for shares kept at fair value through equity it is 0, because they never go there
   * Left out: `0`.
   */
  recycled?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface PartDisposalInputs {
  /** what is received for the part sold, less the costs of the sale; not below 0 */
  price: Num;
  /** all net assets of the company in the accounts of the group on that day, without goodwill, 100% of them; can be below 0 */
  net_assets: Num;
  /**
   * the goodwill of the company that is still in the accounts of the group, not below 0
   * Left out: `0`.
   */
  goodwill?: Num;
  /**
   * the share of the outside owners on that day; it goes away; can be below 0
   * Left out: `0`.
   */
  others?: Num;
  /**
   * the fair value of the shares that are kept; 0 when everything is sold
   * Left out: `0`.
   */
  kept_value?: Num;
  /**
   * gains in equity (other comprehensive income) of this company that now go to the profit, such as the currency translation reserve; below 0 for losses
   * Left out: `0`.
   */
  recycled?: Num;
}

export interface OwnershipChangeInputs {
  /** how much the parent owned before, above 0 and at most 100 */
  before_percent: Num;
  /** how much it owns afterwards, above 0 and at most 100; not the same as before */
  after_percent: Num;
  /** what is paid or received, not below 0 */
  price: Num;
  /**
   * the share of the outside owners before, as it stands in the accounts; 0 when before_percent is 100
   * Left out: `0`.
   */
  others?: Num;
  /** needed when a part is sold: all net assets of the company in the accounts of the group, with the goodwill when the outside owners get a part of it */
  net_assets?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ReverseAcquisitionInputs {
  /** the shares of the legal parent before the deal, above 0 */
  parent_shares: Num;
  /** the shares that it gives to the owners of the other company, above 0 */
  new_shares: Num;
  /** the shares of the other company, the real buyer, above 0 */
  target_shares: Num;
  /** what one share of the other company is worth, above 0 */
  target_price: Num;
  /** the fair value of what the legal parent owns less what it owes, without goodwill; can be below 0 */
  net_assets: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface EquityMethodInputs {
  /** what the shares cost, not below 0 */
  cost: Num;
  /** how much of the associate is owned, above 0 and at most 100; most of the time from 20 to 50 */
  percent: Num;
  /** the fair value of all net assets of the associate on the day of the purchase; can be below 0 */
  net_assets: Num;
  /**
   * the years in order; 100 at most
   * - column `name`: the year
   * - column `profit`: the whole profit of the associate, below 0 for a loss; already less extra depreciation on fair values and profit in goods not sold on yet
   * - column `other_income`: its other comprehensive income
   * - column `dividends`: all dividends that it paid, not below 0
   * - column `impairment`: a write-down of the shares in your own books at the end of the year, not below 0
   */
  years: ReadonlyArray<{ name: string; profit: Num; other_income?: Num; dividends?: Num; impairment?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface JointVentureInputs {
  /** the share in the joint venture, above 0 and below 100 */
  percent: Num;
  /** the money that was paid in, not below 0 */
  cash: Num;
  /** the whole profit of the joint venture in the year, below 0 for a loss */
  profit: Num;
  /**
   * all dividends that it paid, not below 0
   * Left out: `0`.
   */
  dividends?: Num;
  /**
   * what the asset that was brought in stood for in your books, not below 0
   * Left out: `0`.
   */
  asset_book?: Num;
  /**
   * its fair value, not below 0
   * Left out: `0`.
   */
  asset_fair?: Num;
  /**
   * over how many years the joint venture uses the asset, at most 200; 0 when nothing counts this year, as for land
   * Left out: `0`.
   */
  life?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface JointOperationInputs {
  /** the share in the joint operation, from 0 to 100 */
  percent: Num;
  /**
   * the lines; 500 at most
   * - column `name`: the line; each name once
   * - column `kind`: what it is
   * - column `own`: the amount in the own books, without the joint operation; not turned around: an expense is above 0
   * - column `joint`: the whole amount in the books of the joint operation
   * - column `percent`: the share in this line, from 0 to 100, when it is another one
   */
  lines: ReadonlyArray<{ name: string; kind: "asset" | "liability" | "equity" | "income" | "expense"; own?: Num; joint?: Num; percent?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CommonControlMergerInputs {
  /**
   * both balance sheets; 500 lines at most
   * - column `name`: the line; each name once
   * - column `kind`: what it is
   * - column `buyer`: the amount of the company that goes on
   * - column `merged`: the amount of the company that is merged into it
   */
  lines: ReadonlyArray<{ name: string; kind: "asset" | "liability" | "capital" | "reserve"; buyer?: Num; merged?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the face value of the new shares given to the owners of the merged company, not below 0
   * Left out: `0`.
   */
  new_capital?: Num;
  /**
   * money given to them, not below 0
   * Left out: `0`.
   */
  cash?: Num;
  /** the asset line that it is paid from; needed with cash */
  cash_line?: string;
  /**
   * what one of the two owes the other, not below 0
   * Left out: `0`.
   */
  between?: Num;
  /** the asset line in which that stands; needed with between */
  receivable_line?: string;
  /** the liability line in which it stands; needed with between */
  payable_line?: string;
}

export interface AmalgamationInputs {
  /**
   * the companies that are merged; 50 at most
   * - column `name`: the company; each name once
   * - column `value`: the value that was agreed for it, above 0
   * - column `net_assets`: what it has less what it owes, at the values that the new company takes over
   * - column `shares`: its old shares, above 0
   * - column `cash`: the part of the value that is paid in money, from 0 to value
   */
  companies: ReadonlyArray<{ name: string; value: Num; net_assets: Num; shares: Num; cash?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** what one new share is worth, above 0 */
  share_price: Num;
  /** the face value of a new share, above 0 and not above share_price */
  face: Num;
}

export interface CapitalReductionInputs {
  /**
   * the classes of shares; 20 at most
   * - column `name`: the class; each name once
   * - column `shares`: how many shares, above 0
   * - column `face`: the amount paid up for one share before, above 0
   * - column `new_face`: the same afterwards, from 0 to face
   */
  classes: ReadonlyArray<{ name: string; shares: Num; face: Num; new_face: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what is written off: old losses, goodwill, assets that are worth less, costs; 100 at most
   * - column `name`: what it is
   * - column `amount`: how much, not below 0
   */
  writeoffs: ReadonlyArray<{ name: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what else helps: creditors who give up a part, reserves, assets that are worth more; 100 at most
   * - column `name`: what it is
   * - column `amount`: how much, not below 0
   */
  sources?: ReadonlyArray<{ name: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface ChainHoldingInputs {
  /**
   * the chain from the top down; 20 at most
   * - column `name`: the company; each name once
   * - column `percent`: how much of it the company before it owns, from 0 to 100
   * - column `direct`: how much of it the parent also owns directly; together at most 100; 0 in the first row
   * - column `profit`: its own profit, without dividends from the others; below 0 for a loss
   */
  companies: ReadonlyArray<{ name: string; percent: Num; direct?: Num; profit?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CrossHoldingInputs {
  /**
   * the companies; from 2 to 10
   * - column `name`: the company; each name once
   * - column `profit`: its own profit, without any income from the others; below 0 for a loss
   */
  companies: ReadonlyArray<{ name: string; profit: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * who owns what; 90 at most, each pair once
   * - column `owner`: the company that owns
   * - column `owned`: the company that is owned, another one
   * - column `percent`: how much of it, above 0 and at most 100; all parts of a company that are owned by others in the list together at most 100
   */
  holdings: ReadonlyArray<{ owner: string; owned: string; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface GroupAccountsInputs {
  /** the name of the parent company */
  parent: string;
  /**
   * the closing accounts of all companies before the profit is moved into equity; 1000 at most. For each company: assets = liabilities + equity + income - expenses
   * - column `company`: the company
   * - column `line`: the name of the line; once for each company
   * - column `kind`: what it is
   * - column `amount`: the amount; only what stands on the wrong side is below 0
   */
  lines: ReadonlyArray<{ company: string; line: string; kind: "asset" | "liability" | "equity" | "income" | "expense"; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the companies that the parent owns; 20 at most
   * - column `name`: the company, as in lines
   * - column `percent`: how much the parent owns, above 0 and at most 100
   * - column `cost`: what the parent paid, as it stands in its investment_line; not below 0
   * - column `equity_then`: the equity of the company in its own books on the day of the purchase
   * - column `difference`: how much more its net assets were worth on that day than in its books
   * - column `others_value`: what the share of the outside owners was worth on that day, for full goodwill
   * - column `written_before`: how much of difference was written off before this year, from 0
   * - column `written_now`: how much of it is written off this year
   * - column `impaired_before`: how much of the goodwill was written off before this year, not below 0
   * - column `impaired_now`: how much of it is written off this year, not below 0
   * - column `dividends`: all dividends that it paid this year, not below 0
   */
  subsidiaries: ReadonlyArray<{ name: string; percent: Num; cost: Num; equity_then: Num; difference?: Num; others_value?: Num; written_before?: Num; written_now?: Num; impaired_before?: Num; impaired_now?: Num; dividends?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * deals inside the group; 200 at most
   * - column `from`: the company that sold
   * - column `to`: the company that bought
   * - column `sales`: what was sold in the year, not below 0
   * - column `unpaid`: what is not paid yet at the end, not below 0
   * - column `in_stock`: the profit of the seller in goods that the buyer still has at the end
   * - column `in_opening`: the same at the start of the year
   */
  inside?: ReadonlyArray<{ from: string; to: string; sales: Num; unpaid?: Num; in_stock?: Num; in_opening?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the asset line of the parent with the shares in the subsidiaries
   * Left out: `Investments`.
   */
  investment_line?: string;
  /**
   * the income line with sales inside the group
   * Left out: `Sales`.
   */
  sales_line?: string;
  /**
   * the expense line with the cost of goods
   * Left out: `Cost of sales`.
   */
  cost_line?: string;
  /**
   * the asset line with debts inside the group
   * Left out: `Receivables`.
   */
  receivable_line?: string;
  /**
   * the liability line with them
   * Left out: `Payables`.
   */
  payable_line?: string;
  /**
   * the asset line with the goods
   * Left out: `Stock`.
   */
  stock_line?: string;
  /**
   * the income line of the parent with dividends from subsidiaries
   * Left out: `Dividends`.
   */
  dividend_line?: string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ForeignDealInputs {
  /** the amount in the other currency, above 0 */
  amount: Num;
  /** what one unit of the other currency costs: on the day of the deal, at each end of a year in between, and on the day of payment; from 2 to 100 numbers above 0 */
  rates: ReadonlyArray<Num> | string;
  /**
   * who pays
   * - `receive`: you get the money
   * - `pay`: you owe the money
   */
  side: "receive" | "pay";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RestateBalancesInputs {
  /**
   * the balances; 500 at most
   * - column `name`: what it is
   * - column `kind`: how it is treated
   * - column `amount`: the amount in the other currency; a debt is below 0
   * - column `book`: what it stands for in the own books now; a debt is below 0
   * - column `rate`: what one unit of that currency costs at the end of the year, above 0; for the kind cost it may be left out
   */
  items: ReadonlyArray<{ name: string; kind: "money" | "cost" | "fair"; amount: Num; book: Num; rate?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface TranslateStatementsInputs {
  /**
   * the accounts of the foreign company; 500 lines at most; assets = liabilities + equity + income - expenses
   * - column `name`: the line; each name once
   * - column `kind`: what it is
   * - column `amount`: the amount in the currency of the company
   * - column `rate`: its own rate, above 0: for equity the rate of the day it arose, for income and expenses only when it is not the average; not for assets and liabilities
   * - column `home`: only for equity: the amount in the currency of the group, in place of a rate
   */
  lines: ReadonlyArray<{ name: string; kind: "asset" | "liability" | "equity" | "income" | "expense"; amount: Num; rate?: Num; home?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** what one unit of the company's currency costs in the currency of the group on the last day, above 0 */
  closing_rate: Num;
  /** the same as an average of the year, above 0 */
  average_rate: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface TranslateTemporalInputs {
  /**
   * the accounts of the foreign company; 500 lines at most; assets = liabilities + equity + income - expenses
   * - column `name`: the line; each name once
   * - column `kind`: what it is
   * - column `amount`: the amount in the currency of the company
   * - column `rate`: its own rate, above 0; needed for other-asset, other-debt and equity, and not for money items
   * - column `home`: only for equity: the amount in the currency of the parent, in place of a rate
   */
  lines: ReadonlyArray<{ name: string; kind: "money-asset" | "money-debt" | "other-asset" | "other-debt" | "equity" | "income" | "expense"; amount: Num; rate?: Num; home?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** what one unit of the company's currency costs in the currency of the parent on the last day, above 0 */
  closing_rate: Num;
  /** the same as an average of the year, above 0 */
  average_rate: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface HyperinflationInputs {
  /**
   * the accounts at their old values; 500 lines at most; assets = liabilities + equity + income - expenses
   * - column `name`: the line; each name once
   * - column `kind`: what it is
   * - column `amount`: the amount in the books
   * - column `index`: the price index of its day, above 0; needed for other-asset, other-debt and equity, and not for money items
   * - column `home`: only for equity: the amount in money of the last day, in place of an index
   */
  lines: ReadonlyArray<{ name: string; kind: "money-asset" | "money-debt" | "other-asset" | "other-debt" | "equity" | "income" | "expense"; amount: Num; index?: Num; home?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the price index on the last day, above 0 */
  closing_index: Num;
  /** the price index as an average of the year, above 0 */
  average_index: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LeaseReductionInputs {
  /** the lease liability just before the change, above 0 */
  liability: Num;
  /** the right-of-use asset just before the change, not below 0 */
  asset: Num;
  /**
   * what gets less
   * - `space`: a part of the space or of the things goes back
   * - `time`: the lease ends earlier
   */
  less: "space" | "time";
  /** how much is kept, above 0 and below 100: of the space, or of the time that was left */
  kept_percent: Num;
  /** all payments after the change, one for each period; 2000 at most, none below 0 */
  new_payments: ReadonlyArray<Num> | string;
  /** the rate on the day of the change, in percent a year, from 0 to 1000 */
  percent: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /** for less=time: the payments for the time that is kept, as they were agreed before the change */
  old_payments?: ReadonlyArray<Num> | string;
  /** for less=time: the rate of the lease before the change, in percent a year */
  old_percent?: Num;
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

export interface LessorFinanceLeaseInputs {
  /** one payment for each period; 2000 at most, none below 0 */
  payments: ReadonlyArray<Num> | string;
  /** the rate of the lease for the owner, in percent a year, from 0 to 1000 */
  percent: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * what the thing is still worth at the end of the lease, guaranteed or not; not below 0
   * Left out: `0`.
   */
  residual?: Num;
  /** what the thing stands for in the books of the owner, with the costs of the deal; not below 0 */
  cost?: Num;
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

export interface LessorLeaseInputs {
  /** what is received in each period; from 1 to 2000, none below 0 */
  payments: ReadonlyArray<Num> | string;
  /**
   * received on the first day on top, not below 0
   * Left out: `0`.
   */
  received_first?: Num;
  /**
   * given to the tenant to sign, not below 0
   * Left out: `0`.
   */
  incentives?: Num;
  /**
   * what the thing cost, not below 0
   * Left out: `0`.
   */
  cost?: Num;
  /**
   * what it is still worth at the end of its life, from 0 to cost
   * Left out: `0`.
   */
  residual?: Num;
  /** its life in periods of the lease, at most 10000; not less than the lease; needed with cost */
  life?: Num;
  /**
   * direct costs of getting the lease, not below 0
   * Left out: `0`.
   */
  deal_costs?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SaleLeasebackInputs {
  /** what the buyer pays, above 0 */
  price: Num;
  /** the fair value of the thing on that day, above 0 */
  fair: Num;
  /** what it stood for in the books, not below 0 */
  book: Num;
  /** the payments of the lease, one for each period; 2000 at most, none below 0 */
  payments: ReadonlyArray<Num> | string;
  /** the rate of the lease, in percent a year, from 0 to 1000 */
  percent: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * is it a sale: does the buyer get control of the thing (IFRS 15)?
   * Left out: `yes`.
   */
  sale?: boolean | "yes" | "no";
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

export interface IndexedLeaseInputs {
  /** the rent for one period at the start, above 0 */
  payment: Num;
  /** how many periods the lease has, from 1 to 1200 */
  count: Num;
  /** the price index on the first day, and then at the start of each later period as far as it is known; from 1 to count numbers above 0. Repeat the old one where the contract does not look at the index */
  indexes: ReadonlyArray<Num> | string;
  /** the rate of the lease, in percent a year, from 0 to 1000 */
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

export interface ShortLeaseInputs {
  /** what is paid in each period; from 1 to 2000, none below 0 */
  payments: ReadonlyArray<Num> | string;
  /** how long the lease is, in months, with options to go on that will likely be used; above 0 */
  months: Num;
  /**
   * may the tenant buy the thing?
   * Left out: `no`.
   */
  buy_option?: boolean | "yes" | "no";
  /** what the thing is worth when new, not below 0 */
  worth_new?: Num;
  /** up to which worth your books call it small; the makers of the standard thought of about 5000 US dollars; needed with worth_new */
  limit?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LeaseKindInputs {
  /** how long the lease is, above 0; in any unit */
  months: Num;
  /** how long the thing can be used from now on, in the same unit, above 0 */
  life: Num;
  /** all payments at today's value, with a residual value that is guaranteed; not below 0 */
  payments_today: Num;
  /** the fair value of the thing today, above 0 */
  fair: Num;
  /**
   * does the thing belong to the tenant at the end?
   * Left out: `no`.
   */
  transfers?: boolean | "yes" | "no";
  /**
   * will an option to buy it surely be used, because it is so cheap?
   * Left out: `no`.
   */
  sure_option?: boolean | "yes" | "no";
  /**
   * is the thing so special that only this tenant can use it?
   * Left out: `no`.
   */
  special?: boolean | "yes" | "no";
  /**
   * how much of the life is the major part, above 0
   * Left out: `75`.
   */
  major_percent?: Num;
  /**
   * how much of the fair value is nearly all of it, above 0
   * Left out: `90`.
   */
  nearly_percent?: Num;
}

export interface EffectiveInterestInputs {
  /** what was paid out or received on the first day, after all fees and with any premium; above 0 */
  amount: Num;
  /** what is paid in each period, interest and repayment together, from the first one to the last one; from 1 to 1200, none below 0, the last one above 0 */
  payments: ReadonlyArray<Num> | string;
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
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SpreadFeesInputs {
  /** the amount that is paid back at the end, above 0 */
  face: Num;
  /** the interest that is paid, in percent a year, from 0 to 1000; divided by the periods of a year */
  percent: Num;
  /** how many periods, from 1 to 1200 */
  count: Num;
  /**
   * what was paid above the face value; below 0 for a discount
   * Left out: `0`.
   */
  premium?: Num;
  /**
   * fees and costs of your side that belong to the loan; below 0 when you received them
   * Left out: `0`.
   */
  fees?: Num;
  /**
   * who you are
   * - `lend`: you gave the money
   * - `borrow`: you got the money
   * Left out: `lend`.
   */
  side?: "lend" | "borrow";
  /**
   * how it is spread
   * - `effective`: at the real rate, as IFRS 9 wants it
   * - `equal`: in equal parts
   * Left out: `effective`.
   */
  way?: "effective" | "equal";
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
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface FairValueChangesInputs {
  /** what was paid on the first day without costs, and then the fair value on each later date, the last one being the price when it is sold; from 2 to 500, none below 0 */
  values: ReadonlyArray<Num> | string;
  /**
   * how the investment is treated
   * - `profit`: through the profit
   * - `shares`: shares for which equity was chosen
   * - `debt`: debt that is held for its interest and for sale
   */
  kind: "profit" | "shares" | "debt";
  /**
   * the costs of buying, not below 0
   * Left out: `0`.
   */
  costs?: Num;
  /** for kind=debt: the amortised cost on the same dates, as effective_interest gives it; left out, it stays at the first amount */
  amortised?: ReadonlyArray<Num> | string;
  /**
   * is the last value the price of a sale?
   * Left out: `no`.
   */
  sold?: boolean | "yes" | "no";
}

export interface CreditLossTableInputs {
  /**
   * the ages of the bills; 50 at most
   * - column `name`: the age, such as 1 to 30 days late
   * - column `amount`: what customers owe, not below 0
   * - column `percent`: how much of it will be lost, from 0 to 100, from the past and with what is expected now
   */
  ages: ReadonlyArray<{ name: string; amount: Num; percent: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the allowance at the start of the year, not below 0
   * Left out: `0`.
   */
  opening?: Num;
  /**
   * bills written off in the year against the allowance, less what came back later
   * Left out: `0`.
   */
  written_off?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CreditLossStagesInputs {
  /**
   * the loans or groups of loans; 500 at most
   * - column `name`: the loan
   * - column `stage`: the stage
   * - column `exposure`: what is owed when it fails, not below 0
   * - column `default_percent`: the chance that it fails within a year, from 0 to 100; not needed for stage 3
   * - column `loss_percent`: how much of the exposure is lost then, from 0 to 100
   * - column `rate`: the real interest rate of the loan in percent a year, from 0 to 1000
   * - column `years`: for stage 2: in how many whole years it ends, from 1 to 100
   */
  loans: ReadonlyArray<{ name: string; stage: "1" | "2" | "3"; exposure: Num; default_percent?: Num; loss_percent: Num; rate?: Num; years?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SplitConvertibleInputs {
  /** what the company received, before costs; above 0 */
  amount: Num;
  /** what is paid in each period when nobody converts, with the repayment in the last one; from 1 to 1200, none below 0, the last one above 0 */
  payments: ReadonlyArray<Num> | string;
  /** the rate of the same bond without the right to convert, in percent a year, from 0 to 1000 */
  percent: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split: "divided" | "root";
  /**
   * the costs of the issue, not below 0
   * Left out: `0`.
   */
  costs?: Num;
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
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface HedgeEffectInputs {
  /** the change of value of what is protected, in each period; from 1 to 1000 */
  item: ReadonlyArray<Num> | string;
  /** the change of value of the hedge in the same periods; as many numbers */
  hedge: ReadonlyArray<Num> | string;
  /**
   * the lowest offset that is called effective
   * Left out: `80`.
   */
  low_percent?: Num;
  /**
   * the highest one
   * Left out: `125`.
   */
  high_percent?: Num;
}

export interface HedgeEntriesInputs {
  /**
   * what is hedged
   * - `fair`: the value of something that is there
   * - `cash`: payments that come later
   */
  kind: "fair" | "cash";
  /** the change of value of what is protected, in each period; for cash the change of today's value of the later payments; from 1 to 1000 */
  item: ReadonlyArray<Num> | string;
  /** the change of value of the hedge in the same periods; as many numbers */
  hedge: ReadonlyArray<Num> | string;
}

export interface LoanModificationInputs {
  /** what the loan stands for in the books on that day, above 0; for a part that is paid back, this part of it */
  book: Num;
  /** all payments after the change, one for each period; the first one comes one period later; from 1 to 1200, none below 0. Leave it out when the loan is paid back */
  new_payments?: ReadonlyArray<Num> | string;
  /** with new_payments: the real rate of the loan from its first day, in percent a year, from 0 to 1000 */
  percent?: Num;
  /**
   * how a yearly rate becomes a rate for one period; the two ways give different results
   * - `divided`: the yearly rate divided by the number of periods, so 12% a year is 1% a month
   * - `root`: the rate that gives exactly the yearly rate after a year of interest on interest
   */
  split?: "divided" | "root";
  /** the rate that a new loan would have today; needed when the test says that the old loan is gone */
  market_percent?: Num;
  /** without new_payments: what is paid to end the loan, not below 0 */
  paid?: Num;
  /**
   * fees and costs of the change, not below 0
   * Left out: `0`.
   */
  fees?: Num;
  /**
   * the limit of the test, from 0 to 100; IFRS 9 says 10
   * Left out: `10`.
   */
  test_percent?: Num;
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
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface FinancialGuaranteeInputs {
  /** the fair value of the guarantee on the first day, which is most of the time the fee; not below 0 */
  fee: Num;
  /** for how many periods it runs, from 1 to 1200 */
  periods: Num;
  /** how many of them are over, from 0 to periods */
  done: Num;
  /**
   * what will have to be paid, as credit_loss_stages gives it; not below 0
   * Left out: `0`.
   */
  expected_loss?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface InvestmentAccountsInputs {
  /**
   * what happened, in order; 1000 at most
   * - column `what`: what happened
   * - column `quantity`: how many pieces, above 0; for bonds the face value may be used; only for buy, bonus and sell
   * - column `amount`: the money, costs of buying added and costs of selling taken off, without interest that had run up; not below 0; not for bonus
   * - column `interest`: for bonds: interest that had run up and was paid on top when buying, or received when selling; not below 0
   */
  moves: ReadonlyArray<{ what: "buy" | "bonus" | "sell" | "income" | "back"; quantity?: Num; amount?: Num; interest?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * which pieces are sold first
   * - `average`: all at their average cost
   * - `fifo`: the oldest ones
   */
  by: "average" | "fifo";
  /** the market value of what is left, to compare; not below 0 */
  worth?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface FairValueLevelInputs {
  /**
   * the prices that are known; 100 at most
   * - column `name`: the market or the way the price was found
   * - column `level`: how good the source is
   * - column `price`: the price of one piece, not below 0
   * - column `transport`: what it costs to bring one piece to that market, not below 0
   * - column `costs`: what it costs to sell one piece there, not below 0
   * - column `volume`: how much is traded there, not below 0
   */
  sources: ReadonlyArray<{ name: string; level: "1" | "2" | "3"; price: Num; transport?: Num; costs?: Num; volume?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how many pieces, above 0
   * Left out: `1`.
   */
  quantity?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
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

export interface IncomeStatementInputs {
  /**
   * the lines in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `amount`: the amount above 0, for an income and for an expense; below 0 only when it goes the other way, such as tax that comes back. For associate, discontinued and other-comprehensive a profit is above 0 and a loss below 0
   * - column `group`: where the line belongs
   */
  lines: ReadonlyArray<{ name: string; amount: Num; group: "revenue" | "cost" | "income" | "expense" | "finance-income" | "finance-cost" | "associate" | "tax" | "discontinued" | "other-comprehensive" } | ReadonlyArray<Num | boolean>> | string;
}

export interface BalanceSheetInputs {
  /**
   * the lines in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `amount`: the amount above 0, for assets and for liabilities; below 0 for what is taken away in its group, such as depreciation so far, or a loss carried forward in equity
   * - column `group`: where the line belongs
   */
  lines: ReadonlyArray<{ name: string; amount: Num; group: "long-asset" | "current-asset" | "equity" | "long-liability" | "current-liability" } | ReadonlyArray<Num | boolean>> | string;
}

export interface CashFlowIndirectInputs {
  /** the profit that the statement starts from, after tax or before it; when it is before tax, the tax paid is a line of operating */
  profit: Num;
  /**
   * what makes cash differ from profit, and the other cash flows, in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `amount`: the amount; its sign is said at each group
   * - column `group`: where the line belongs
   */
  lines: ReadonlyArray<{ name: string; amount: Num; group: "non-cash" | "asset-rise" | "liability-rise" | "operating" | "investing" | "financing" | "exchange" } | ReadonlyArray<Num | boolean>> | string;
  /**
   * cash at the start
   * Left out: `0`.
   */
  opening?: Num;
  /** cash at the end as the books have it, to compare with */
  closing?: Num;
}

export interface CashFlowDirectInputs {
  /**
   * cash received and paid, in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `amount`: cash received above 0, cash paid below 0
   * - column `group`: where the line belongs
   */
  lines: ReadonlyArray<{ name: string; amount: Num; group: "operating" | "investing" | "financing" | "exchange" } | ReadonlyArray<Num | boolean>> | string;
  /**
   * cash at the start
   * Left out: `0`.
   */
  opening?: Num;
  /** cash at the end as the books have it, to compare with */
  closing?: Num;
}

export interface CashFlowConvertInputs {
  /**
   * the lines of the profit and loss, each with its own changes; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is, such as customers or suppliers
   * - column `amount`: the line in the profit and loss: income above 0, expense below 0
   * - column `non_cash`: the part of the amount that is no cash, with the sign of the amount: depreciation of 50 inside an expense is -50
   * - column `asset_rise`: how much the current assets of this line rose, such as customers' debts for sales, or stock for purchases; a fall is below 0
   * - column `liability_rise`: how much its current liabilities rose, such as suppliers for purchases; a fall is below 0
   */
  lines: ReadonlyArray<{ name: string; amount: Num; non_cash?: Num; asset_rise?: Num; liability_rise?: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface EquityChangesInputs {
  /**
   * the parts of equity at the start of the year, such as capital and retained earnings; 20 at most, each name once
   * - column `part`: its name
   * - column `amount`: the amount at the start; 0 for a part that is new
   */
  opening: ReadonlyArray<{ part: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what changed; 1000 at most
   * - column `part`: the part that changes, written as in opening
   * - column `why`: the reason
   * - column `amount`: as it changes the part: dividends, losses and shares bought back are below 0
   */
  changes: ReadonlyArray<{ part: string; why: "correction" | "profit" | "other-comprehensive" | "shares" | "dividend" | "transfer" | "other"; amount: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface StatementsInputs {
  /**
   * the two trial balances, one row for each account. Debit is above 0 and credit below 0, and each of the two columns must add up to 0; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `account`: its name, each one once
   * - column `group`: the kind of the account
   * - column `now`: the balance at the end of this year, before the books are closed
   * - column `before`: the balance at the end of the year before, also before the books were closed
   */
  trial: ReadonlyArray<{ account: string; group: "revenue" | "cost" | "income" | "expense" | "depreciation" | "sale-gain" | "finance-income" | "finance-cost" | "tax" | "cash" | "current-asset" | "fixed-asset" | "investment" | "current-liability" | "short-loan" | "long-loan" | "capital" | "retained" | "dividend"; now: Num; before?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what fixed assets that were sold in the year brought in cash; then they stand in a line of their own
   * Left out: `0`.
   */
  sold?: Num;
}

export interface CommonSizeInputs {
  /**
   * the lines of a profit and loss or of a balance sheet; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is, each name once
   * - column `amount`: the amount, with its sign
   */
  lines: ReadonlyArray<{ name: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the line that is 100, such as sales or total assets, written as in lines (blanks around it do not count); its amount must be above 0 */
  base: string;
}

export interface TrendTableInputs {
  /**
   * one row for every line and period; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `line`: the line, such as sales
   * - column `period`: the period, such as 2024; the periods in the order of time. A line has one amount in a period
   * - column `amount`: the amount, with its sign
   */
  amounts: ReadonlyArray<{ line: string; period: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface RestateEarlierInputs {
  /**
   * the periods in the order of time, as they were reported, the last one being the newest; 100 at most
   * - column `period`: its name, each one once
   * - column `profit`: the profit after tax as reported
   * - column `equity`: the equity, or the retained earnings, at its end as reported
   * - column `correction`: what the correction adds to the profit of this period before tax; below 0 when it makes the profit smaller
   */
  periods: ReadonlyArray<{ period: string; profit: Num; equity: Num; correction?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what the correction adds before tax to the time before the first period
   * Left out: `0`.
   */
  before?: Num;
  /**
   * the income tax on the correction, in percent from 0 to 100
   * Left out: `0`.
   */
  percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface SegmentReportInputs {
  /**
   * the segments; 200 at most, each name once
   * - column `name`: its name
   * - column `outside`: sales to customers outside, 0 or more
   * - column `inside`: sales to other segments, 0 or more
   * - column `profit`: its profit, or its loss below 0
   * - column `assets`: its assets, 0 or more
   */
  segments: ReadonlyArray<{ name: string; outside: Num; inside: Num; profit: Num; assets: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface InterimReportInputs {
  /**
   * the lines without income tax; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `group`: what it is
   * - column `to_date`: the amount above 0 from the start of the year until now; below 0 only when it goes the other way, such as more goods sent back than sold
   * - column `earlier`: the amount from the start of the year until the last report; 0 in the first part of the year
   */
  lines: ReadonlyArray<{ name: string; group: "income" | "expense"; to_date: Num; earlier?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the tax expected for the whole year / the profit before tax expected for the whole year x 100; from 0 to 100 */
  percent: Num;
  /** the tax in the reports of this year before this one. Without it, the earlier profit x percent / 100, rounded */
  earlier_tax?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface DiscontinuedPartInputs {
  /**
   * the lines of the whole company; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `group`: what it is
   * - column `total`: the amount above 0 of the whole company, without the gain of the sale; below 0 only when it goes the other way, such as tax that comes back
   * - column `stopped`: the part of it that belongs to the stopped business, with the same signs
   */
  lines: ReadonlyArray<{ name: string; group: "income" | "expense" | "tax"; total: Num; stopped?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the gain of selling the stopped business, or the loss below 0; also the write-down of its assets to what they will bring less the costs of the sale. Before tax
   * Left out: `0`.
   */
  gain?: Num;
  /**
   * the income tax on that gain; below 0 when a loss saves tax
   * Left out: `0`.
   */
  gain_tax?: Num;
}

export interface FundFlowInputs {
  /** the profit of the year */
  profit: Num;
  /**
   * what belongs to the profit and what does not, and the long-term flows; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `amount`: the amount, 0 or more; below 0 it is refused, and belongs into the opposite group
   * - column `group`: where the line belongs
   */
  lines: ReadonlyArray<{ name: string; amount: Num; group: "add-back" | "take-off" | "source" | "use" } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the current assets and current liabilities; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: the account
   * - column `group`: what it is
   * - column `before`: at the start, 0 or more; a bank account that is overdrawn is a liability
   * - column `now`: at the end, 0 or more
   */
  balances: ReadonlyArray<{ name: string; group: "asset" | "liability"; before: Num; now: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface ValueAddedStatementInputs {
  /**
   * the lines in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `amount`: the amount, 0 or more; only kept can be below 0
   * - column `group`: where the line belongs
   */
  lines: ReadonlyArray<{ name: string; amount: Num; group: "sales" | "income" | "bought" | "depreciation" | "employees" | "government" | "lenders" | "owners" | "kept" } | ReadonlyArray<Num | boolean>> | string;
  /**
   * is depreciation taken off first?
   * - `gross`: no, it is a part of what is shared out
   * - `net`: yes
   */
  by: "gross" | "net";
}

export interface TraderAccountsInputs {
  /**
   * the trial balance. All debits (opening-stock, purchases, sales-returns, direct, expense, drawings, fixed-asset and current-asset) must be equal to all credits (the rest); 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `amount`: the balance above 0 on the usual side of its group; below 0 on the other side, such as depreciation so far under fixed-asset
   * - column `group`: where the line belongs
   */
  trial: ReadonlyArray<{ name: string; amount: Num; group: "opening-stock" | "purchases" | "purchase-returns" | "direct" | "sales" | "sales-returns" | "income" | "expense" | "drawings" | "fixed-asset" | "current-asset" | "capital" | "loan" | "liability" } | ReadonlyArray<Num | boolean>> | string;
  /** the goods at the end of the year, 0 or more; they are not in the trial balance */
  closing_stock: Num;
  /**
   * what is still to be put right at the end of the year; each one changes the profit and the balance sheet; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `amount`: the amount, 0 or more
   * - column `group`: where the line belongs
   */
  adjustments?: ReadonlyArray<{ name: string; amount: Num; group: "unpaid" | "prepaid" | "income-due" | "income-early" | "depreciation" | "doubtful" } | ReadonlyArray<Num | boolean>> | string;
}

export interface ProfitByPartInputs {
  /**
   * the branches, projects, customers or products; 1000 at most, and amounts have 10 decimals at most and are not above 1000000000000000
   * - column `name`: its name
   * - column `sales`: its sales
   * - column `costs`: the costs that belong to this part alone, above 0; below 0 only when more came back than was paid
   * - column `key`: only when shared costs go by key: how much this part is counted, such as its area or its staff, 0 or more
   */
  parts: ReadonlyArray<{ name: string; sales: Num; costs: Num; key?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * costs that belong to all parts together, such as the head office; 0 or more, with no more decimals than places
   * Left out: `0`.
   */
  shared?: Num;
  /**
   * how the shared costs are shared out
   * - `sales`: in the ratio of the sales, which must not be below 0 then
   * - `key`: in the ratio of the column key
   * - `equal`: the same for each part
   * Left out: `sales`.
   */
  by?: "sales" | "key" | "equal";
  /**
   * the decimals of a share, from 0 to 10
   * Left out: `2`.
   */
  places?: Num;
}

export interface ComparePeriodsInputs {
  /** the amounts with their dates, in any order; 10000 at most */
  amounts: ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string;
  /** any day in the last month that counts */
  on: string;
  /**
   * the month in which the year starts: 1 for January, 4 for April
   * Left out: `1`.
   */
  first_month?: Num;
}

export interface IncomeStatementGroupsInputs {
  /**
   * the lines in any order. A bank, an insurer or an investment company has in operating much that others have in investing or financing; the standard says what, and the caller chooses the group; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `amount`: income above 0 and expense below 0, in every group
   * - column `group`: where the line belongs
   */
  lines: ReadonlyArray<{ name: string; amount: Num; group: "operating" | "investing" | "financing" | "tax" | "discontinued" } | ReadonlyArray<Num | boolean>> | string;
}

export interface GovernmentFundsInputs {
  /**
   * the funds with what was in them at the start; 50 at most, each name once
   * - column `fund`: its name, such as general or roads
   * - column `amount`: the amount at the start
   */
  opening: ReadonlyArray<{ fund: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what came in and went out; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
   * - column `name`: what it is
   * - column `fund`: its fund, written as in opening
   * - column `group`: what it does
   * - column `amount`: the amount
   */
  lines: ReadonlyArray<{ name: string; fund: string; group: "revenue" | "spending" | "transfer" | "borrowing"; amount: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface StockFifoInputs {
  /**
   * what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `date`: the day; never before the day of the row above it
   * - column `kind`: what happens
   * - column `quantity`: how many, above 0
   * - column `price`: for in: what one of them cost, 0 or more. For out it is not needed and not used
   */
  moves: ReadonlyArray<{ date: string; kind: "in" | "out"; quantity: Num; price?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StockAverageInputs {
  /**
   * what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `date`: the day; never before the day of the row above it
   * - column `kind`: what happens
   * - column `quantity`: how many, above 0
   * - column `price`: for in: what one of them cost, 0 or more. For out it is not needed and not used
   */
  moves: ReadonlyArray<{ date: string; kind: "in" | "out"; quantity: Num; price?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how often the cost is worked out
   * - `moving`: at every move (perpetual)
   * - `period`: once for the whole time, as if everything that came in had been there before anything went out (periodic)
   */
  when: "moving" | "period";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StockLifoInputs {
  /**
   * what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `date`: the day; never before the day of the row above it
   * - column `kind`: what happens
   * - column `quantity`: how many, above 0
   * - column `price`: for in: what one of them cost, 0 or more. For out it is not needed and not used
   */
  moves: ReadonlyArray<{ date: string; kind: "in" | "out"; quantity: Num; price?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how often the cost is worked out
   * - `moving`: at every move (perpetual)
   * - `period`: once for the whole time, as if everything that came in had been there before anything went out (periodic)
   */
  when: "moving" | "period";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LifoReserveInputs {
  /** the stock at the end by LIFO, 0 or more; all amounts have 10 decimals at most and are not above 1000000000000000 */
  lifo: Num;
  /** the same stock by FIFO, or at today's cost, 0 or more */
  fifo: Num;
  /**
   * the LIFO reserve at the start of the year
   * Left out: `0`.
   */
  before?: Num;
  /**
   * the cost of sales of the year by LIFO
   * Left out: `0`.
   */
  cost?: Num;
  /**
   * the income tax in percent, from 0 to 100
   * Left out: `0`.
   */
  percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StockByItemInputs {
  /**
   * the things; 1000 at most, and amounts have 10 decimals at most and are not above 1000000000000000
   * - column `name`: what it is, such as the number of a car; each name once
   * - column `cost`: what it cost, 0 or more
   * - column `sold_for`: what it was sold for, 0 or more; leave it out when it is not sold
   */
  items: ReadonlyArray<{ name: string; cost: Num; sold_for?: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface StockRetailInputs {
  /** what the goods bought cost, with freight and without returns, 0 or more */
  cost: Num;
  /** the same goods at their first sale prices, 0 or more */
  retail: Num;
  /** the sales, without returns, and with goods stolen or broken at sale prices; 0 or more */
  sales: Num;
  /**
   * which share of cost counts
   * - `average`: all goods, after markdowns
   * - `conventional`: all goods, before markdowns
   * - `fifo`: only the goods bought this year
   */
  by: "average" | "conventional" | "fifo";
  /**
   * the stock at the start, at cost
   * Left out: `0`.
   */
  opening_cost?: Num;
  /**
   * the stock at the start, at sale prices
   * Left out: `0`.
   */
  opening_retail?: Num;
  /**
   * by how much sale prices were raised later, less raises that were taken back; 0 or more
   * Left out: `0`.
   */
  markups?: Num;
  /**
   * by how much sale prices were lowered, less what was taken back; 0 or more
   * Left out: `0`.
   */
  markdowns?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StockLowerValueInputs {
  /**
   * the goods; 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `name`: what it is
   * - column `quantity`: how many, 0 or more
   * - column `cost`: what one piece cost, 0 or more
   * - column `price`: the usual sale price of one piece, 0 or more
   * - column `selling`: what it costs to finish and to sell one piece, 0 or more
   * - column `group`: the group of goods, needed with by=group; groups come in the order in which they first appear
   */
  items: ReadonlyArray<{ name: string; quantity: Num; cost: Num; price: Num; selling?: Num; group?: string } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what is compared
   * - `item`: every item by itself, the rule of IAS 2
   * - `group`: groups of goods of the same kind, which IAS 2 allows when items cannot be looked at one by one
   * - `all`: everything together, which IAS 2 does not allow
   * Left out: `item`.
   */
  by?: "item" | "group" | "all";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StockMethodEffectInputs {
  /**
   * what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `date`: the day; never before the day of the row above it
   * - column `kind`: what happens
   * - column `quantity`: how many, above 0
   * - column `price`: for in: what one of them cost, 0 or more. For out it is not needed and not used
   */
  moves: ReadonlyArray<{ date: string; kind: "in" | "out"; quantity: Num; price?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** what all goods that went out were sold for, 0 or more */
  sales: Num;
  /**
   * how often the cost is worked out
   * - `moving`: at every move (perpetual)
   * - `period`: once for the whole time, as if everything that came in had been there before anything went out (periodic)
   */
  when: "moving" | "period";
  /**
   * all other expenses
   * Left out: `0`.
   */
  expenses?: Num;
  /**
   * the income tax in percent, from 0 to 100
   * Left out: `0`.
   */
  percent?: Num;
  /** current assets without the stock, for the current ratio */
  other_assets?: Num;
  /** current liabilities above 0, for the current ratio */
  liabilities?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StockCountInputs {
  /**
   * the goods; 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `name`: what it is
   * - column `books`: the quantity in the books, 0 or more
   * - column `counted`: the quantity counted, 0 or more
   * - column `cost`: the cost of one piece, 0 or more
   */
  items: ReadonlyArray<{ name: string; books: Num; counted: Num; cost: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StockSummaryInputs {
  /**
   * what came in and went out; for each product in the order of time. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `item`: the product
   * - column `date`: the day; never before the last day of the same product
   * - column `kind`: what happens
   * - column `quantity`: how many, above 0
   * - column `price`: for in: what one of them cost, 0 or more. For out it is not needed and not used
   */
  moves: ReadonlyArray<{ item: string; date: string; kind: "in" | "out"; quantity: Num; price?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the first day */
  from: string;
  /** the last day */
  to: string;
  /**
   * which goods go out first
   * - `fifo`: the oldest ones
   * - `average`: all at their average cost, worked out again whenever goods come in
   * - `lifo`: the newest ones; IAS 2 does not allow it, the United States do
   */
  by: "fifo" | "average" | "lifo";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LandedCostInputs {
  /**
   * the goods of the delivery; 500 at most. Quantities and weights have 10 decimals at most and are not above 10000000000, and amounts are not above 1000000000000000
   * - column `name`: what it is
   * - column `quantity`: how many, above 0
   * - column `amount`: what all of them cost on the bill, 0 or more, with no more decimals than places
   * - column `weight`: the weight of all of them together, 0 or more; needed when a cost goes by weight
   */
  items: ReadonlyArray<{ name: string; quantity: Num; amount: Num; weight?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the costs of the whole delivery; 20 at most
   * - column `name`: what it is, such as freight; each name once
   * - column `amount`: the amount, 0 or more, with no more decimals than places
   * - column `by`: how it is shared out
   */
  costs: ReadonlyArray<{ name: string; amount: Num; by: "value" | "weight" | "quantity" } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the decimals of money, from 0 to 10
   * Left out: `2`.
   */
  places?: Num;
}

export interface StockLedgerInputs {
  /**
   * what happened, in the order of time. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `date`: the day; never before the day of the row above it
   * - column `kind`: what happens
   * - column `item`: the product
   * - column `place`: the store or the shelf; for move, the one that they leave
   * - column `quantity`: how many, above 0
   * - column `price`: for in: what one of them cost, 0 or more. For out and move it is not needed and not used
   * - column `to`: only for move: the place where they go
   * - column `batch`: the batch; for out and move it can be left out, and then the oldest goods go
   */
  moves: ReadonlyArray<{ date: string; kind: "in" | "out" | "move"; item: string; place: string; quantity: Num; price?: Num; to?: string; batch?: string } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how goods get their cost
   * - `fifo`: the cost that they came in with, the oldest ones first
   * - `average`: the average cost of the product in the place
   */
  by: "fifo" | "average";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StockShortInputs {
  /**
   * what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `date`: the day; never before the day of the row above it
   * - column `kind`: what happens
   * - column `quantity`: how many, above 0
   * - column `price`: for in: what one of them cost, 0 or more. For out it is not needed and not used
   */
  moves: ReadonlyArray<{ date: string; kind: "in" | "out"; quantity: Num; price?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StockAgeInputs {
  /**
   * what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `date`: the day; never before the day of the row above it
   * - column `kind`: what happens
   * - column `quantity`: how many, above 0
   * - column `price`: for in: what one of them cost, 0 or more. For out it is not needed and not used
   */
  moves: ReadonlyArray<{ date: string; kind: "in" | "out"; quantity: Num; price?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the day for which the age is asked */
  on: string;
  /**
   * the last day of each band: whole numbers, 0 or more, each one larger than the one before; 20 at most
   * Left out: `30 60 90`.
   */
  bands?: ReadonlyArray<Num> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface AveragePricesInputs {
  /**
   * what was bought and sold, in any order; 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `kind`: what it was
   * - column `quantity`: how many, above 0
   * - column `price`: the price of one, 0 or more
   */
  trades: ReadonlyArray<{ kind: "bought" | "sold"; quantity: Num; price: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface GrossProfitBySaleInputs {
  /**
   * what came in and was sold, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
   * - column `date`: the day; never before the day of the row above it
   * - column `kind`: what happens
   * - column `quantity`: how many, above 0
   * - column `price`: for in: what one of them cost; for out: what one was sold for; 0 or more
   */
  moves: ReadonlyArray<{ date: string; kind: "in" | "out"; quantity: Num; price: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * which goods go out first
   * - `fifo`: the oldest ones
   * - `average`: all at their average cost, worked out again whenever goods come in
   * - `lifo`: the newest ones; IAS 2 does not allow it, the United States do
   */
  by: "fifo" | "average" | "lifo";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ActualCostingInputs {
  /** the standard price of one, at which the goods were booked in the month; 0 or more */
  standard: Num;
  /** the quantity at the start of the month, 0 or more */
  opening: Num;
  /** the quantity that was bought or made, 0 or more */
  received: Num;
  /** the quantity that went out, 0 or more and not more than was there */
  sold: Num;
  /**
   * the difference that the goods at the start brought with them: their real cost less their cost at the standard price
   * Left out: `0`.
   */
  opening_difference?: Num;
  /**
   * what the goods of the month cost more than the standard price, in total; less is below 0. 200 at most
   * - column `name`: what it is, such as price of material or wages
   * - column `amount`: the amount
   */
  differences?: ReadonlyArray<{ name: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CostSplitInputs {
  /**
   * the parts of the cost; 200 at most, each name once. Amounts are not above 1000000000000000
   * - column `name`: the part, such as material
   * - column `opening`: how much of it is in the stock at the start, 0 or more, with no more decimals than places
   * - column `added`: how much came in with the new goods, in the same way
   */
  parts: ReadonlyArray<{ name: string; opening: Num; added: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the quantity at the start, 0 or more; quantities have 10 decimals at most and are not above 10000000000 */
  opening_quantity: Num;
  /** the quantity that came in, 0 or more */
  added_quantity: Num;
  /** the quantity sold, 0 or more and not more than both together */
  sold: Num;
  /**
   * the decimals of money, from 0 to 10
   * Left out: `2`.
   */
  places?: Num;
}

export interface CostSheetInputs {
  /**
   * all costs and stocks; a group can have several lines or none. 1000 at most
   * - column `name`: what it is
   * - column `group`: where it belongs
   * - column `amount`: the amount, 0 or more, with 10 decimals at most and not above 1000000000000000. What is taken off is given without a minus
   */
  lines: ReadonlyArray<{ name: string; group: "material-start" | "material" | "material-end" | "wages" | "direct" | "works" | "work-start" | "work-end" | "scrap" | "admin" | "finished-start" | "finished-end" | "office" | "selling"; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the sales, for the profit */
  sales?: Num;
  /** how many were made, above 0, for the cost of one */
  units?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface MaterialLossInputs {
  /** how much was bought, above 0, with 10 decimals at most and not above 10000000000 */
  quantity: Num;
  /** what one unit cost, 0 or more, with 10 decimals at most and not above 10000000000 */
  price: Num;
  /** the normal loss in percent of the quantity, from 0 to below 100 */
  loss: Num;
  /** how much was really lost, from 0 to below the quantity */
  lost: Num;
  /**
   * freight and other costs of all of it, 0 or more
   * Left out: `0`.
   */
  extra?: Num;
  /**
   * what one lost unit brings in as scrap, 0 or more
   * Left out: `0`.
   */
  scrap_price?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface WageCostInputs {
  /** all hours that are paid, with idle time and overtime, above 0, with 10 decimals at most and not above 10000000000 */
  hours: Num;
  /** the hours after which overtime begins, 0 or more, with 10 decimals at most and not above 10000000000 */
  normal_hours: Num;
  /** the pay for one hour, 0 or more, with 10 decimals at most and not above 10000000000 */
  rate: Num;
  /** what is paid on top of the rate for an hour of overtime, in percent: 100 means double pay, 50 means one and a half. From 0 to 1000 */
  premium: Num;
  /**
   * who bears the extra pay for overtime
   * - `overhead`: all jobs, when there is much work in general
   * - `job`: the job, when the customer wanted it fast
   * - `loss`: nobody, when it came from a fault
   */
  premium_to: "overhead" | "job" | "loss";
  /**
   * who bears the normal idle time
   * - `overhead`: all jobs
   * - `job`: the job, as a higher rate for an hour worked
   */
  idle_to: "overhead" | "job";
  /**
   * idle hours that cannot be avoided, such as setting up, 0 or more, with 10 decimals at most and not above 10000000000
   * Left out: `0`.
   */
  idle_normal?: Num;
  /**
   * idle hours that should not be, such as a strike or a power cut, 0 or more. Together the idle hours must be fewer than hours, with 10 decimals at most and not above 10000000000
   * Left out: `0`.
   */
  idle_abnormal?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface HalseyBonusInputs {
  /** the hours that the work should take, above 0, with 10 decimals at most and not above 10000000000 */
  allowed: Num;
  /** the hours that it took, above 0, with 10 decimals at most and not above 10000000000 */
  taken: Num;
  /** the pay for one hour, 0 or more, with 10 decimals at most and not above 10000000000 */
  rate: Num;
  /**
   * the worker's share of what was saved, in percent, from 0 to 100; Halsey has 50, and Halsey-Weir 33.33
   * Left out: `50`.
   */
  share?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface RowanBonusInputs {
  /** the hours that the work should take, above 0, with 10 decimals at most and not above 10000000000 */
  allowed: Num;
  /** the hours that it took, above 0, with 10 decimals at most and not above 10000000000 */
  taken: Num;
  /** the pay for one hour, 0 or more, with 10 decimals at most and not above 10000000000 */
  rate: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface StaffTurnoverInputs {
  /** the people at the start */
  start: Num;
  /** how many came, in all */
  joined: Num;
  /** how many left, not more than start + joined */
  left: Num;
  /**
   * the method for the value
   * - `separation`: those who left
   * - `replacement`: those who were replaced
   * - `joining`: all who came
   * - `flux`: those who left and those who were replaced
   * - `flux-all`: those who left and all who came
   */
  by: "separation" | "replacement" | "joining" | "flux" | "flux-all";
  /**
   * how many of those who came took the place of somebody who left; not more than joined and not more than left
   * Left out: `0`.
   */
  replaced?: Num;
  /**
   * how many months the period has, above 0 and 1200 at most
   * Left out: `12`.
   */
  months?: Num;
}

export interface OverheadSharesInputs {
  /**
   * the departments, such as Cutting;Sewing;Stores. 50 at most
   * - column `name`: each name once
   */
  departments: ReadonlyArray<{ name: string } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the costs; 200 at most
   * - column `name`: what it is, such as rent; each name once
   * - column `amount`: the amount, 0 or more, with no more decimals than places
   * - column `shares`: one number for each department, in their order, with blanks between them, such as the floor space for rent: 300 500 200. 0 or more, and not all 0
   */
  costs: ReadonlyArray<{ name: string; amount: Num; shares: ReadonlyArray<Num> | string } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the decimals of money, from 0 to 10
   * Left out: `2`.
   */
  places?: Num;
}

export interface ServiceDepartmentsInputs {
  /**
   * the production departments; 50 at most
   * - column `name`: each name once
   * - column `amount`: its own overhead, 0 or more, with no more decimals than places
   */
  production: ReadonlyArray<{ name: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the service departments; 20 at most. Their order counts for step; usually the one that serves most others is first
   * - column `name`: each name once
   * - column `amount`: its own overhead, 0 or more, with no more decimals than places
   * - column `shares`: how its service is used: one number for each production department, and then one for each service department, in their order, with blanks between them. Percent, hours or anything else, 0 or more. Its own place must be 0, because what it uses itself is left out
   */
  services: ReadonlyArray<{ name: string; amount: Num; shares: ReadonlyArray<Num> | string } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how the service departments are treated
   * - `direct`: as if they did not serve each other
   * - `step`: one after the other
   * - `repeated`: again and again, until nothing is left
   * - `equations`: all at once (simultaneous equations)
   */
  method: "direct" | "step" | "repeated" | "equations";
  /**
   * the decimals of money, from 0 to 10
   * Left out: `2`.
   */
  places?: Num;
}

export interface OverheadRateInputs {
  /** the overheads, usually those of the plan, 0 or more, with 10 decimals at most and not above 1000000000000000 */
  overhead: Num;
  /** what they are spread over, above 0: machine hours, labour hours, units, or the amount of wages or of material */
  base: Num;
  /**
   * how the rate is written
   * - `each`: an amount for each hour or unit
   * - `percent`: a percentage, when the base is money
   */
  as: "each" | "percent";
  /** how much of the base one job took, 0 or more, for what it is charged */
  used?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface OverheadDifferenceInputs {
  /** the overheads of the plan, 0 or more, with no more decimals than places */
  planned: Num;
  /** the hours or units of the plan, above 0, with 10 decimals at most and not above 10000000000 */
  base_planned: Num;
  /** the overheads that came, 0 or more, with no more decimals than places */
  real: Num;
  /** the hours or units that were really worked, 0 or more, with 10 decimals at most and not above 10000000000 */
  base_real: Num;
  /**
   * where the work is now, when the difference is to be shared out: goods that were sold, finished goods, half-finished goods. 100 at most
   * - column `name`: each name once
   * - column `amount`: the hours, units or money in it, 0 or more, with 10 decimals at most and not above 10000000000
   */
  parts?: ReadonlyArray<{ name: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the decimals of money, from 0 to 10
   * Left out: `2`.
   */
  places?: Num;
}

export interface ActivityCostingInputs {
  /**
   * the activities; 100 at most
   * - column `name`: what is done, such as setting up; each name once
   * - column `amount`: what it costs in the period, 0 or more, with no more decimals than places
   * - column `shares`: how often each product needs it (the cost driver), in the order of the products, with blanks between them: 20 5. 0 or more, and not all 0
   */
  activities: ReadonlyArray<{ name: string; amount: Num; shares: ReadonlyArray<Num> | string } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the products; 50 at most
   * - column `name`: each name once
   * - column `units`: how many are made, above 0, with 10 decimals at most and not above 10000000000
   * - column `direct`: the direct costs of all of them: material and wages, 0 or more, with no more decimals than places
   */
  products: ReadonlyArray<{ name: string; units: Num; direct?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the decimals of money, from 0 to 10
   * Left out: `2`.
   */
  places?: Num;
}

export interface JobCostInputs {
  /**
   * what the job took directly; 1000 at most
   * - column `name`: what it is
   * - column `group`: what kind it is
   * - column `amount`: the amount, 0 or more, with 10 decimals at most and not above 1000000000000000
   */
  lines: ReadonlyArray<{ name: string; group: "material" | "wages" | "direct"; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * overhead of the factory in percent of the wages, from 0 to 10000
   * Left out: `0`.
   */
  wages_percent?: Num;
  /**
   * hours of machines or people, 0 or more, with 10 decimals at most and not above 10000000000
   * Left out: `0`.
   */
  hours?: Num;
  /**
   * overhead of the factory for one hour, 0 or more, with 10 decimals at most and not above 10000000000
   * Left out: `0`.
   */
  hour_rate?: Num;
  /**
   * overhead of the office and of selling in percent of the works cost, from 0 to 10000
   * Left out: `0`.
   */
  office_percent?: Num;
  /**
   * the profit in percent, from 0 to 10000, and below 100 when it is on the price
   * Left out: `0`.
   */
  profit?: Num;
  /**
   * what the profit in percent is counted on
   * - `cost`: on the whole cost
   * - `price`: on the price, so that the cost is the rest
   * Left out: `cost`.
   */
  profit_on?: "cost" | "price";
  /**
   * how many pieces the job has, above 0, with 10 decimals at most and not above 10000000000
   * Left out: `1`.
   */
  units?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface BatchSizeInputs {
  /** how many are needed in a year, above 0, with 10 decimals at most and not above 10000000000 */
  demand: Num;
  /** what it costs to get one batch ready, above 0, with 10 decimals at most and not above 10000000000 */
  setup: Num;
  /** what it costs to keep one unit for a year, above 0, with 10 decimals at most and not above 10000000000 */
  holding: Num;
  /** how many could be made in a year without a break, above the demand; without it a whole batch is there at once */
  makes?: Num;
  /** a batch of your own to compare, above 0 */
  size?: Num;
}

export interface ContractCostAccountInputs {
  /**
   * what was spent until now: material, wages, plant, overheads. 1000 at most
   * - column `name`: what it is
   * - column `amount`: the amount, 0 or more, with 10 decimals at most and not above 1000000000000000
   */
  costs: ReadonlyArray<{ name: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the price of the whole contract, above 0 */
  price: Num;
  /** the work that was certified, at its price, from 0 to the price */
  certified: Num;
  /** the cash received, 0 or more; for fractions not more than certified */
  cash: Num;
  /**
   * when the profit is taken
   * - `fractions`: one third or two thirds of it, as textbooks of cost accounting have it
   * - `stage`: in the ratio of the certified work, as IFRS 15 and Ind AS 115 have it for work measured by its output
   */
  rule: "fractions" | "stage";
  /**
   * the value of material and plant that is still on the site, 0 or more, and not more than the costs
   * Left out: `0`.
   */
  left?: Num;
  /**
   * work that is done and not certified, at its cost, 0 or more
   * Left out: `0`.
   */
  uncertified?: Num;
  /** the costs that are still to come until the end, 0 or more */
  to_complete?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ProcessCostInputs {
  /**
   * the processes in their order; 20 at most
   * - column `name`: each name once
   * - column `done`: the good units that were finished, above 0, with 10 decimals at most and not above 10000000000
   * - column `units`: units put in from outside: all of them in the first process, and those that are added in a later one, 0 or more
   * - column `material`: the cost of these units and of other material of this process, 0 or more; no cost has more decimals than places
   * - column `conversion`: wages and overheads of this process, 0 or more, with 10 decimals at most and not above 1000000000000000
   * - column `loss`: the normal loss in percent, from 0 to below 100
   * - column `scrap`: what one lost unit brings in, 0 or more
   */
  processes: ReadonlyArray<{ name: string; done: Num; units?: Num; material?: Num; conversion?: Num; loss?: Num; scrap?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * half-finished units at the start, for the processes that have some
   * - column `process`: the name of the process; each one once
   * - column `units`: how many, above 0
   * - column `conversion_done`: how far the conversion was done, from 0 to 100 percent
   * - column `before`: their cost from the processes before, 0 or more; must be 0 in the first process
   * - column `material`: the cost of their material, 0 or more
   * - column `conversion`: the cost of their wages and overheads, 0 or more
   * - column `material_done`: how far the material was put in, from 0 to 100 percent
   */
  opening?: ReadonlyArray<{ process: string; units: Num; conversion_done: Num; before?: Num; material?: Num; conversion?: Num; material_done?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * half-finished units at the end, for the processes that have some
   * - column `process`: the name of the process; each one once
   * - column `units`: how many, above 0
   * - column `conversion_done`: how far the conversion is done, from 0 to 100 percent
   * - column `material_done`: how far the material was put in, from 0 to 100 percent
   */
  closing?: ReadonlyArray<{ process: string; units: Num; conversion_done: Num; material_done?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * what happens with the work of the last period
   * - `average`: it is mixed with the work of this period (weighted average)
   * - `fifo`: the units of the start are finished first, and this period's cost is spread over this period's work only
   * Left out: `average`.
   */
  by?: "average" | "fifo";
  /**
   * what the normal loss is a percentage of
   * - `input`: of the units that came in during the period
   * - `throughput`: of the units that went through, which is opening + came in - closing
   * Left out: `input`.
   */
  loss_of?: "input" | "throughput";
  /**
   * the decimals of money, from 0 to 10
   * Left out: `2`.
   */
  places?: Num;
}

export interface EquivalentUnitsInputs {
  /** good units that were finished, with those that were half-finished at the start, 0 or more, with 10 decimals at most and not above 10000000000 */
  finished: Num;
  /**
   * what happens with the work of the last period
   * - `average`: it is mixed with the work of this period (weighted average)
   * - `fifo`: the units of the start are finished first, and this period's cost is spread over this period's work only
   */
  by: "average" | "fifo";
  /**
   * half-finished units at the end, 0 or more
   * Left out: `0`.
   */
  closing?: Num;
  /**
   * how far they are done for this kind of cost, from 0 to 100
   * Left out: `0`.
   */
  closing_done?: Num;
  /**
   * half-finished units at the start, 0 or more; for fifo not more than finished
   * Left out: `0`.
   */
  opening?: Num;
  /**
   * how far they were done, from 0 to 100
   * Left out: `0`.
   */
  opening_done?: Num;
  /**
   * units lost beyond the normal loss, fully done, 0 or more; a normal loss is left out
   * Left out: `0`.
   */
  lost?: Num;
  /** the cost of this period, 0 or more, with 10 decimals at most and not above 1000000000000000 */
  cost?: Num;
  /**
   * the cost that the half-finished units had at the start, 0 or more
   * Left out: `0`.
   */
  opening_cost?: Num;
}

export interface JointProductsInputs {
  /** the common cost, 0 or more, with no more decimals than places */
  cost: Num;
  /**
   * the products; 50 at most
   * - column `name`: each name once
   * - column `quantity`: how much of it came out, above 0, with 10 decimals at most and not above 10000000000
   * - column `split_price`: what one brings when it is sold right after the common process, 0 or more; needed for sales
   * - column `price`: what one brings after its further costs, 0 or more; needed for net and margin
   * - column `further`: the further costs of all of it, 0 or more, with no more decimals than places
   */
  products: ReadonlyArray<{ name: string; quantity: Num; split_price?: Num; price?: Num; further?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how the common cost is shared out
   * - `units`: by the quantities
   * - `sales`: by what they could bring in right after the common process
   * - `net`: by what they bring in later, less their further costs
   * - `margin`: so that all have the same gross margin
   */
  by: "units" | "sales" | "net" | "margin";
  /**
   * the decimals of money, from 0 to 10
   * Left out: `2`.
   */
  places?: Num;
}

export interface ByProductInputs {
  /** the cost of the whole process, 0 or more, with 10 decimals at most and not above 1000000000000000 */
  cost: Num;
  /** how much of the main product came out, above 0, with 10 decimals at most and not above 10000000000 */
  quantity: Num;
  /** how much of the side product came out, 0 or more, with 10 decimals at most and not above 10000000000 */
  by_quantity: Num;
  /** what one unit of the side product brings, 0 or more */
  by_price: Num;
  /**
   * what happens with its value
   * - `cost`: it is taken off the cost of the main product, as in IAS 2, paragraph 14
   * - `income`: it is other income, and the main product bears the whole cost
   */
  by: "cost" | "income";
  /**
   * the costs of finishing and selling all of the side product, 0 or more
   * Left out: `0`.
   */
  by_costs?: Num;
  /** how much of the main product was sold, from 0 to quantity, for the profit; give price with it */
  sold?: Num;
  /** what one unit of the main product brings, 0 or more */
  price?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ServiceCostInputs {
  /**
   * the costs of the period; 1000 at most
   * - column `name`: what it is
   * - column `group`: what kind it is
   * - column `amount`: the amount, 0 or more, with 10 decimals at most and not above 1000000000000000
   */
  costs: ReadonlyArray<{ name: string; group: "fixed" | "upkeep" | "running"; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the service of the period; 1000 at most. Empty trips have the load 0. For a hospital: beds in use and days; for a canteen: meals and 1
   * - column `load`: how much or how many, such as tonnes or passengers, 0 or more, with 10 decimals at most and not above 10000000000
   * - column `distance`: how far or how long, such as kilometres or days, 0 or more, with 10 decimals at most and not above 10000000000
   * - column `times`: how often, above 0, with 10 decimals at most and not above 10000000000
   */
  trips: ReadonlyArray<{ load: Num; distance: Num; times?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how the units are counted
   * - `absolute`: load x distance for every trip by itself
   * - `commercial`: the average load x the whole distance
   */
  units: "absolute" | "commercial";
  /**
   * the profit in percent, from 0 to 10000, and below 100 when it is on the price
   * Left out: `0`.
   */
  profit?: Num;
  /**
   * what the profit in percent is counted on
   * - `cost`: on the whole cost
   * - `price`: on the price, so that the cost is the rest
   * Left out: `cost`.
   */
  profit_on?: "cost" | "price";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CostReconciliationInputs {
  /** the profit that you start from; below 0 for a loss */
  profit: Num;
  /**
   * whose profit it is
   * - `cost`: of the cost books
   * - `financial`: of the financial books
   */
  from: "cost" | "financial";
  /**
   * everything that the two books show differently; what stands only in one of them has 0 in the other. 1000 at most
   * - column `name`: what it is, such as depreciation
   * - column `kind`: what it is for the profit
   * - column `cost_books`: the amount in the cost books
   * - column `financial_books`: the amount in the financial books
   */
  lines: ReadonlyArray<{ name: string; kind: "expense" | "income" | "opening" | "closing"; cost_books?: Num; financial_books?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the profit by the other books, when you know it */
  other?: Num;
}

export interface BackflushInputs {
  /** the material that was bought, 0 or more, with 10 decimals at most and not above 1000000000000000 */
  bought: Num;
  /** the real wages and overheads, 0 or more, with 10 decimals at most and not above 1000000000000000 */
  conversion: Num;
  /** the units that were finished, 0 or more, with 10 decimals at most and not above 10000000000 */
  finished: Num;
  /** the units that were sold, from 0 to finished */
  sold: Num;
  /** the standard cost of the material in one unit, 0 or more, with 10 decimals at most and not above 10000000000 */
  material_one: Num;
  /** the standard cost of wages and overheads for one unit, 0 or more, with 10 decimals at most and not above 10000000000 */
  conversion_one: Num;
  /**
   * when something is written in the books
   * - `bought-finished-sold`: at all three moments
   * - `bought-sold`: when material is bought and when goods are sold
   * - `finished-sold`: when goods are finished and when they are sold
   */
  points: "bought-finished-sold" | "bought-sold" | "finished-sold";
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface BreakEvenMixInputs {
  /** the costs that stay the same however much is sold, 0 or more */
  fixed: Num;
  /**
   * the products; 100 at most
   * - column `name`: each name once
   * - column `price`: what one brings, above 0
   * - column `variable`: what each one costs, 0 or more; it can be more than the price
   * - column `share`: how many of it are in one mix, above 0: 3 and 2 when three of one are sold for two of the other
   */
  products: ReadonlyArray<{ name: string; price: Num; variable: Num; share: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * a profit to earn on top, 0 or more
   * Left out: `0`.
   */
  profit?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface FinancialLeverageInputs {
  /** the operating profit: before interest and tax, above 0 */
  ebit: Num;
  /** the interest, 0 or more */
  interest: Num;
  /**
   * dividends on preference shares, 0 or more
   * Left out: `0`.
   */
  preferred?: Num;
  /**
   * the tax on the profit in percent, from 0 to below 100
   * Left out: `0`.
   */
  percent?: Num;
}

export interface TotalLeverageInputs {
  /** the sales less all variable costs, above 0 */
  contribution: Num;
  /** the costs that stay the same however much is sold, 0 or more */
  fixed: Num;
  /**
   * the interest, 0 or more
   * Left out: `0`.
   */
  interest?: Num;
  /**
   * dividends on preference shares, 0 or more
   * Left out: `0`.
   */
  preferred?: Num;
  /**
   * the tax on the profit in percent, from 0 to below 100
   * Left out: `0`.
   */
  percent?: Num;
}

export interface ContributionInputs {
  /** what one unit brings, above 0 */
  price: Num;
  /** the costs that each unit adds (variable costs), 0 or more */
  variable: Num;
  /**
   * how many are sold, 0 or more
   * Left out: `1`.
   */
  units?: Num;
  /** the fixed costs, 0 or more, for the profit */
  fixed?: Num;
}

export interface TargetProfitInputs {
  /** the costs that stay the same however much is sold, 0 or more */
  fixed: Num;
  /** what one unit brings, above 0 */
  price: Num;
  /** the variable costs of one unit, 0 or more and below the price */
  variable: Num;
  /** the wanted profit as an amount, 0 or more */
  profit?: Num;
  /** the wanted profit in percent of the sales, from 0 to below 100 */
  margin?: Num;
  /**
   * the tax on the profit in percent, from 0 to below 100
   * Left out: `0`.
   */
  percent?: Num;
}

export interface AbsorptionProfitInputs {
  /** units made, above 0 */
  made: Num;
  /** units sold, 0 or more, and not more than opening + made */
  sold: Num;
  /** what one unit brings, 0 or more */
  price: Num;
  /** the variable costs of making one unit, 0 or more */
  variable: Num;
  /** the fixed costs of making, for the period, 0 or more */
  fixed: Num;
  /**
   * units in stock at the start, 0 or more
   * Left out: `0`.
   */
  opening?: Num;
  /** the units that are usually made, above 0; the fixed costs are spread over them. Without it they are spread over the units made */
  normal?: Num;
  /**
   * the variable costs of selling one unit, 0 or more
   * Left out: `0`.
   */
  selling?: Num;
  /**
   * the fixed costs of office and selling, 0 or more
   * Left out: `0`.
   */
  other_fixed?: Num;
  /** the fixed costs in one unit of the opening stock, 0 or more; without it the rate of this period is used */
  opening_fixed?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface MarginalProfitInputs {
  /** units made, above 0 */
  made: Num;
  /** units sold, 0 or more, and not more than opening + made */
  sold: Num;
  /** what one unit brings, 0 or more */
  price: Num;
  /** the variable costs of making one unit, 0 or more */
  variable: Num;
  /** the fixed costs of making, for the period, 0 or more */
  fixed: Num;
  /**
   * units in stock at the start, 0 or more
   * Left out: `0`.
   */
  opening?: Num;
  /** the units that are usually made, above 0; the fixed costs are spread over them. Without it they are spread over the units made */
  normal?: Num;
  /**
   * the variable costs of selling one unit, 0 or more
   * Left out: `0`.
   */
  selling?: Num;
  /**
   * the fixed costs of office and selling, 0 or more
   * Left out: `0`.
   */
  other_fixed?: Num;
  /** the fixed costs in one unit of the opening stock, 0 or more; without it the rate of this period is used */
  opening_fixed?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CostBehaviourInputs {
  /**
   * periods with their units and their whole cost; 2 to 1000, with at least two different numbers of units
   * - column `units`: how much was made or worked, 0 or more
   * - column `cost`: the cost, 0 or more
   */
  levels: ReadonlyArray<{ units: Num; cost: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how the line is found
   * - `high-low`: through the periods with the most and the fewest units
   * - `line`: as close as possible to all periods (least squares)
   */
  by: "high-low" | "line";
  /** a number of units for which you want the cost, 0 or more */
  units?: Num;
}

export interface ScaleEconomiesInputs {
  /**
   * numbers of units with their whole cost, each number larger than the one before; 2 to 1000
   * - column `units`: the units, above 0
   * - column `cost`: what all of them cost, above 0
   */
  levels: ReadonlyArray<{ units: Num; cost: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface ShutdownPointInputs {
  /** the costs that stay the same however much is sold, 0 or more */
  fixed: Num;
  /** the fixed costs that stay when it is closed, such as rent, from 0 to fixed */
  stays: Num;
  /** what one unit brings, above 0 */
  price: Num;
  /** the variable costs of one unit, 0 or more and below the price */
  variable: Num;
  /**
   * the extra costs of closing and opening again, 0 or more
   * Left out: `0`.
   */
  closing?: Num;
  /** the units that you expect to sell, 0 or more */
  units?: Num;
}

export interface MarginLevelsInputs {
  /**
   * the products; 500 at most
   * - column `name`: each name once
   * - column `group`: the group or the division that it belongs to
   * - column `sales`: its sales, 0 or more
   * - column `variable`: its variable costs, 0 or more
   * - column `fixed`: fixed costs that only this product has, such as its own machine or its advertising, 0 or more
   */
  products: ReadonlyArray<{ name: string; group: string; sales: Num; variable: Num; fixed?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * fixed costs of a whole group; a group that is left out has none
   * - column `name`: the group, as in products; each one once
   * - column `amount`: its fixed costs, 0 or more
   */
  groups?: ReadonlyArray<{ name: string; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the fixed costs of the whole company, 0 or more
   * Left out: `0`.
   */
  company?: Num;
}

export interface MakeOrBuyInputs {
  /** how many are needed, above 0 */
  units: Num;
  /** what one costs when it is bought, 0 or more */
  price: Num;
  /** what one costs when it is made: material, wages, variable overheads, 0 or more */
  variable: Num;
  /**
   * fixed costs that end when it is not made, 0 or more
   * Left out: `0`.
   */
  fixed_saved?: Num;
  /**
   * what the room or the machine could earn when it is not used for this, 0 or more
   * Left out: `0`.
   */
  other_use?: Num;
  /**
   * further costs of buying, such as freight and checks, for all units, 0 or more
   * Left out: `0`.
   */
  buy_extra?: Num;
  /**
   * fixed costs that stay in any case; only shown
   * Left out: `0`.
   */
  fixed_stays?: Num;
}

export interface SpecialOrderInputs {
  /** how many the customer wants, above 0 */
  units: Num;
  /** the price for one in this order, 0 or more */
  price: Num;
  /** what one of this order costs: material, wages, variable overheads, 0 or more */
  variable: Num;
  /**
   * further costs of the whole order, such as a tool, 0 or more
   * Left out: `0`.
   */
  extra?: Num;
  /** how many could be made with the room that is free, 0 or more */
  free?: Num;
  /**
   * the usual price, needed when units are displaced, 0 or more
   * Left out: `0`.
   */
  normal_price?: Num;
  /**
   * the variable costs of one in the usual business, 0 or more
   * Left out: `0`.
   */
  normal_variable?: Num;
  /**
   * fixed costs that stay in any case; only shown
   * Left out: `0`.
   */
  fixed_stays?: Num;
}

export interface DropProductInputs {
  /** its sales, 0 or more */
  sales: Num;
  /** its variable costs, 0 or more */
  variable: Num;
  /** fixed costs that end with it, 0 or more */
  fixed_saved: Num;
  /**
   * fixed costs that it bears now and that stay, 0 or more; only shown
   * Left out: `0`.
   */
  fixed_stays?: Num;
  /**
   * the contribution that other products lose; below 0 when they gain
   * Left out: `0`.
   */
  others_lose?: Num;
  /**
   * what the room or the money could earn instead, 0 or more
   * Left out: `0`.
   */
  other_use?: Num;
  /**
   * what the closing costs, once, 0 or more
   * Left out: `0`.
   */
  closing?: Num;
}

export interface ScarceResourceInputs {
  /** how much there is of what is short, 0 or more */
  available: Num;
  /**
   * the products; 200 at most
   * - column `name`: each name once
   * - column `contribution`: the price less the variable costs of one; can be below 0
   * - column `need`: how much of what is short one needs, above 0
   * - column `most`: how many can be sold, 0 or more; without it there is no limit
   * - column `least`: how many must be made in any case, 0 or more, not more than most
   */
  products: ReadonlyArray<{ name: string; contribution: Num; need: Num; most?: Num; least?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the fixed costs, for the profit, 0 or more
   * Left out: `0`.
   */
  fixed?: Num;
}

export interface ProcessFurtherInputs {
  /**
   * the products; 200 at most
   * - column `name`: each name once
   * - column `quantity`: how much there is now, above 0
   * - column `price`: what one brings now, 0 or more
   * - column `later_price`: what one brings after more work, 0 or more
   * - column `further`: what the work on all of it costs, 0 or more
   * - column `later_quantity`: how much is left after the work, 0 or more; without it, the same as now
   */
  products: ReadonlyArray<{ name: string; quantity: Num; price: Num; later_price: Num; further: Num; later_quantity?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * the common cost until now; it is spent in any case and only shown
   * Left out: `0`.
   */
  joint_cost?: Num;
}

export interface ReplaceOrKeepInputs {
  /** the price of the new machine, 0 or more */
  price: Num;
  /** the running costs of the old one in each year, 0 or more: 90000 95000 100000. 1 to 100 years */
  old_costs: ReadonlyArray<Num> | string;
  /** the running costs of the new one in the same years, as many numbers */
  new_costs: ReadonlyArray<Num> | string;
  /** the interest in percent a year, from 0 to 1000; 0 compares without interest */
  percent: Num;
  /**
   * what the old one brings when it is sold today, 0 or more
   * Left out: `0`.
   */
  old_value?: Num;
  /**
   * what the old one brings at the end, 0 or more
   * Left out: `0`.
   */
  old_end?: Num;
  /**
   * what the new one brings at the end, 0 or more
   * Left out: `0`.
   */
  new_end?: Num;
  /**
   * the value of the old one in the books; only shown, in the table Not counted
   * Left out: `0`.
   */
  book_value?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface CostPlusPriceInputs {
  /** the variable costs of one unit, or its whole cost when fixed is 0; 0 or more */
  variable: Num;
  /** the profit in percent, from 0 to 10000, and below 100 when it is on the price */
  percent: Num;
  /**
   * what the percentage is counted on
   * - `cost`: on the cost of one
   * - `price`: on the price itself
   * - `capital`: on the capital
   */
  on: "cost" | "price" | "capital";
  /**
   * the fixed costs of all units, 0 or more
   * Left out: `0`.
   */
  fixed?: Num;
  /**
   * the units, above 0
   * Left out: `1`.
   */
  units?: Num;
  /**
   * only for capital: the money that is in it, above 0
   * Left out: `0`.
   */
  capital?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface TargetCostInputs {
  /** the price that customers pay, above 0 */
  price: Num;
  /** the wanted profit in percent, 0 or more, and below 100 when it is on the price */
  percent: Num;
  /**
   * what the profit in percent is counted on
   * - `cost`: on the whole cost
   * - `price`: on the price, so that the cost is the rest
   */
  profit_on: "cost" | "price";
  /** what one costs today, 0 or more; not with parts */
  cost?: Num;
  /**
   * the parts of the product; 100 at most
   * - column `name`: each name once
   * - column `cost`: what it costs today, 0 or more
   * - column `weight`: how much it matters to customers, in percent or points, 0 or more, and not all 0
   */
  parts?: ReadonlyArray<{ name: string; cost: Num; weight: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface BestPriceInputs {
  /**
   * prices with the quantity that is sold at each; 2 to 200 with different prices (for points, 1 is enough)
   * - column `price`: a price, 0 or more
   * - column `quantity`: how many are sold at it, 0 or more
   */
  points: ReadonlyArray<{ price: Num; quantity: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the variable costs of one, 0 or more */
  variable: Num;
  /**
   * where the best price is looked for
   * - `line`: on a straight line through the points
   * - `points`: only among the given prices
   */
  by: "line" | "points";
  /**
   * the fixed costs, 0 or more
   * Left out: `0`.
   */
  fixed?: Num;
  /** how many can be made, above 0; without it there is no limit */
  most?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface TransferPriceInputs {
  /** how many go to the other division, above 0 */
  units: Num;
  /** the variable costs of one for the selling division when it sells inside, 0 or more */
  variable: Num;
  /**
   * how many it could make without losing outside sales, 0 or more
   * Left out: `0`.
   */
  free?: Num;
  /** the price on the outside market, 0 or more; left out when there is none */
  outside_price?: Num;
  /** the variable costs of one that is sold outside, with its selling costs, 0 or more; without it, the same as variable */
  outside_variable?: Num;
  /** what the buying division would pay to somebody else, 0 or more */
  buy_price?: Num;
  /** what the buying division gets for the finished product, 0 or more */
  final_price?: Num;
  /**
   * its own variable costs for that, 0 or more
   * Left out: `0`.
   */
  final_costs?: Num;
}

export interface LifeCycleCostInputs {
  /**
   * all costs; what it brings in, such as its value at the end, is below 0. 200 at most
   * - column `name`: each name once
   * - column `amount`: the amount in its first year
   * - column `from`: its first year, from 0 (today) to 100
   * - column `to`: its last year, not before from and 100 at most; without it, the same as from
   * - column `growth`: how much it grows each year, in percent, above -100 and 1000 at most
   */
  costs: ReadonlyArray<{ name: string; amount: Num; from: Num; to?: Num; growth?: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the interest in percent a year, from 0 to 1000 */
  percent: Num;
  /** how many units it makes in its whole life, above 0 */
  units?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface QualityCostInputs {
  /**
   * the costs of the period; 1000 at most
   * - column `name`: what it is
   * - column `group`: what kind it is
   * - column `amount`: the amount, 0 or more, with 10 decimals at most and not above 1000000000000000
   */
  lines: ReadonlyArray<{ name: string; group: "prevention" | "checking" | "inside" | "outside"; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the sales of the period, above 0 */
  sales?: Num;
}

export interface ThroughputInputs {
  /**
   * the products; 200 at most
   * - column `name`: each name once
   * - column `price`: what one brings, 0 or more
   * - column `material`: the material in one, 0 or more; wages are not taken off
   * - column `time`: the hours that one needs at the narrowest machine, above 0; minutes work too, when available is in minutes
   * - column `units`: how many are made, 0 or more
   */
  products: ReadonlyArray<{ name: string; price: Num; material: Num; time: Num; units: Num } | ReadonlyArray<Num | boolean>> | string;
  /** the hours that this machine has in the period, above 0 */
  available: Num;
  /** all other costs of the factory in the period, with wages, above 0 */
  costs: Num;
}

export interface JustInTimeInputs {
  /** the average value of the stock now, 0 or more */
  stock_now: Num;
  /** its average value with just in time, 0 or more */
  stock_later: Num;
  /** what stock costs in percent of its value a year: interest, room, insurance, loss. From 0 to 1000 */
  percent: Num;
  /**
   * other costs of a year that change: orders, freight, higher prices, lost sales when something is missing, fewer faults. 200 at most
   * - column `name`: each name once
   * - column `now`: a year's cost now, 0 or more
   * - column `later`: a year's cost later, 0 or more
   */
  changes?: ReadonlyArray<{ name: string; now?: Num; later?: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface LearningCurveInputs {
  /** the time that the first unit took, or the average of the first batch when a unit is a batch; above 0 and 1000000000 at most */
  first: Num;
  /** the learning rate: what the time falls to, in percent, whenever the units double; 80 means 20% less. Above 0 and 100 at most */
  percent: Num;
  /** how many units are to be made, from 1. Together with before 1000000000 at most, and 10000 for unit */
  units: Num;
  /**
   * which time falls by this percentage
   * - `average`: the average time of all units until then (Wright)
   * - `unit`: the time of the single unit (Crawford)
   */
  by: "average" | "unit";
  /**
   * how many were made before them
   * Left out: `0`.
   */
  before?: Num;
  /** what one hour costs, 0 or more, for the cost */
  hour_rate?: Num;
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

export interface NormalInverseInputs {
  /** the part below the wanted number: above 0 and below 1, such as 0.975 for 97.5% */
  part: Num;
}

export interface LognormalInputs {
  /** the average of the natural logarithm of the number, and not of the number itself; from -30 to 30 */
  mean_log: Num;
  /** the standard deviation of the natural logarithm; from 0.000001 to 5 */
  deviation_log: Num;
  /**
   * what is asked
   * - `below`: the chance in percent of a number below x
   * - `above`: the chance in percent of a number above x
   * - `density`: the height of the curve at x, which is a plain number and no chance
   * - `value`: the number that has the chance `chance` below it (the inverse)
   */
  of: "below" | "above" | "density" | "value";
  /** the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0 */
  x?: Num;
  /** only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point */
  chance?: Num;
}

export interface StudentTInputs {
  /** the degrees of freedom: from 1 to 1000000, and not always a whole number */
  degrees: Num;
  /**
   * what is asked
   * - `below`: the chance in percent of a number below x
   * - `above`: the chance in percent of a number above x
   * - `density`: the height of the curve at x, which is a plain number and no chance
   * - `value`: the number that has the chance `chance` below it (the inverse)
   */
  of: "below" | "above" | "density" | "value";
  /** the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0 */
  x?: Num;
  /** only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point */
  chance?: Num;
}

export interface ChiSquareInputs {
  /** the degrees of freedom: from 1 to 1000000, and not always a whole number */
  degrees: Num;
  /**
   * what is asked
   * - `below`: the chance in percent of a number below x
   * - `above`: the chance in percent of a number above x
   * - `density`: the height of the curve at x, which is a plain number and no chance
   * - `value`: the number that has the chance `chance` below it (the inverse)
   */
  of: "below" | "above" | "density" | "value";
  /** the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0 */
  x?: Num;
  /** only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point */
  chance?: Num;
}

export interface FDistributionInputs {
  /** the degrees of freedom of the number above the line: from 1 to 1000000 */
  degrees_1: Num;
  /** the degrees of freedom of the number below the line: from 1 to 1000000 */
  degrees_2: Num;
  /**
   * what is asked
   * - `below`: the chance in percent of a number below x
   * - `above`: the chance in percent of a number above x
   * - `density`: the height of the curve at x, which is a plain number and no chance
   * - `value`: the number that has the chance `chance` below it (the inverse)
   */
  of: "below" | "above" | "density" | "value";
  /** the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0 */
  x?: Num;
  /** only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point */
  chance?: Num;
}

export interface BinomialInputs {
  /** the number of trials, from 1 to 1000000 */
  trials: Num;
  /** the chance of a success in each trial, in percent; the same in all trials, which do not touch each other; 0, or from 0.000001 to 100, and above 0 where a success is waited for */
  chance: Num;
  /**
   * which numbers are meant
   * - `exactly`: this count
   * - `at-most`: this count or fewer
   * - `at-least`: this count or more
   * - `between`: from count to up_to, both of them counted
   */
  of: "exactly" | "at-most" | "at-least" | "between";
  /** the number of successes; not more than there are trials */
  count: Num;
  /** only for between: the largest count that is meant */
  up_to?: Num;
}

export interface PoissonInputs {
  /** how many events there are on average in the same time; from 0.000001 to 100000 */
  mean: Num;
  /**
   * which numbers are meant
   * - `exactly`: this count
   * - `at-most`: this count or fewer
   * - `at-least`: this count or more
   * - `between`: from count to up_to, both of them counted
   */
  of: "exactly" | "at-most" | "at-least" | "between";
  /** the number of events; 1000000 at most */
  count: Num;
  /** only for between: the largest count that is meant */
  up_to?: Num;
}

export interface NegativeBinomialInputs {
  /** how many successes are needed, from 1 to 100000 */
  successes: Num;
  /** the chance of a success in each trial, in percent; the same in all trials, which do not touch each other; 0, or from 0.000001 to 100, and above 0 where a success is waited for */
  chance: Num;
  /**
   * what is counted; books differ
   * - `failures`: the failures before the last success that is needed
   * - `trials`: all trials up to it, with the successes
   */
  counts: "failures" | "trials";
  /**
   * which numbers are meant
   * - `exactly`: this count
   * - `at-most`: this count or fewer
   * - `at-least`: this count or more
   * - `between`: from count to up_to, both of them counted
   */
  of: "exactly" | "at-most" | "at-least" | "between";
  /** the number of failures or of trials, as `counts` says; 1000000 at most; trials are never fewer than successes */
  count: Num;
  /** only for between: the largest count that is meant */
  up_to?: Num;
}

export interface GeometricInputs {
  /** the chance of a success in each trial, in percent; the same in all trials, which do not touch each other; 0, or from 0.000001 to 100, and above 0 where a success is waited for */
  chance: Num;
  /**
   * what is counted; books differ
   * - `failures`: the failures before the last success that is needed
   * - `trials`: all trials up to it, with the successes
   */
  counts: "failures" | "trials";
  /**
   * which numbers are meant
   * - `exactly`: this count
   * - `at-most`: this count or fewer
   * - `at-least`: this count or more
   * - `between`: from count to up_to, both of them counted
   */
  of: "exactly" | "at-most" | "at-least" | "between";
  /** the number of failures or of trials, as `counts` says; 1000000 at most; there is at least 1 trial */
  count: Num;
  /** only for between: the largest count that is meant */
  up_to?: Num;
}

export interface ExponentialInputs {
  /** the average wait, which is 1 divided by the number of events for each unit of time; from 0.000001 to 1000000000000 */
  mean: Num;
  /**
   * what is asked
   * - `below`: the chance in percent of a number below x
   * - `above`: the chance in percent of a number above x
   * - `density`: the height of the curve at x, which is a plain number and no chance
   * - `value`: the number that has the chance `chance` below it (the inverse)
   */
  of: "below" | "above" | "density" | "value";
  /** the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0 */
  x?: Num;
  /** only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point */
  chance?: Num;
}

export interface GammaDistributionInputs {
  /** the shape, often k or alpha: from 0.01 to 1000000 */
  shape: Num;
  /** the scale, often theta or beta; from 0.000001 to 1000000000000. The average is shape x scale. Where a book gives a rate, the scale is 1 / rate */
  scale: Num;
  /**
   * what is asked
   * - `below`: the chance in percent of a number below x
   * - `above`: the chance in percent of a number above x
   * - `density`: the height of the curve at x, which is a plain number and no chance
   * - `value`: the number that has the chance `chance` below it (the inverse)
   */
  of: "below" | "above" | "density" | "value";
  /** the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0 */
  x?: Num;
  /** only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point */
  chance?: Num;
}

export interface ParetoInputs {
  /** how fast large numbers become rare, often alpha: from 0.01 to 1000 */
  shape: Num;
  /** the smallest number that there can be; from 0.000001 to 1000000000000 */
  least: Num;
  /**
   * what is asked
   * - `below`: the chance in percent of a number below x
   * - `above`: the chance in percent of a number above x
   * - `density`: the height of the curve at x, which is a plain number and no chance
   * - `value`: the number that has the chance `chance` below it (the inverse)
   */
  of: "below" | "above" | "density" | "value";
  /** the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0 */
  x?: Num;
  /** only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point */
  chance?: Num;
}

export interface WeibullInputs {
  /** the shape, often k or beta: from 0.05 to 1000; below 1 failures become rarer with age, above 1 more frequent */
  shape: Num;
  /** the scale, often lambda or eta: the time by which 63.2% have failed; from 0.000001 to 1000000000000 */
  scale: Num;
  /**
   * what is asked
   * - `below`: the chance in percent of a number below x
   * - `above`: the chance in percent of a number above x
   * - `density`: the height of the curve at x, which is a plain number and no chance
   * - `value`: the number that has the chance `chance` below it (the inverse)
   */
  of: "below" | "above" | "density" | "value";
  /** the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0 */
  x?: Num;
  /** only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point */
  chance?: Num;
}

export interface ExpectedValueInputs {
  /**
   * everything that can happen; 1000 rows at most
   * - column `value`: what this outcome brings; below 0 for a loss
   * - column `chance`: its chance in percent, from 0 to 100; all of them together must give exactly 100
   */
  outcomes: ReadonlyArray<{ value: Num; chance: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface BayesInputs {
  /** how likely it was before, in percent, such as 1 for 1 firm in 100 that fails */
  before: Num;
  /** how often the news comes when it is true, in percent, such as 90 */
  if_true: Num;
  /** how often the news comes although it is not true, in percent, such as 5 */
  if_false: Num;
}

export interface ChanceTreeInputs {
  /**
   * each branch of the tree once, in any order; 1000 at most, and 20 on one way
   * - column `path`: the names from the start to this branch with > between them: `up` starts at the root, and `up > down` starts where `up` ends. Each name on the way needs a row of its own
   * - column `chance`: how likely this branch is taken by one who stands where it begins, in percent; the branches from one place must give exactly 100 together
   * - column `value`: what it brings when the tree ends here; only for ends, and for all of them or for none
   */
  branches: ReadonlyArray<{ path: string; chance: Num; value?: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface PermutationsInputs {
  /** how many things there are; 1000000 at most */
  things: Num;
  /** how many of them are taken; 1000000 at most */
  taken: Num;
  /**
   * may the same thing be taken more than once?
   * Left out: `no`.
   */
  again?: boolean | "yes" | "no";
}

export interface CombinationsInputs {
  /** how many things there are; 1000000 at most */
  things: Num;
  /** how many of them are taken; 1000000 at most */
  taken: Num;
  /**
   * may the same thing be taken more than once?
   * Left out: `no`.
   */
  again?: boolean | "yes" | "no";
}

export interface SampleSizeInputs {
  /**
   * what the sample should tell
   * - `mean`: the average of a number
   * - `share`: how large a part of all is, such as the customers who pay late
   */
  of: "mean" | "share";
  /** how far the answer may be off on each side: in the unit of the number for an average, and in percentage points for a share, such as 5; above 0, and for a share below 100 */
  margin: Num;
  /** only for a mean: the standard deviation of the number */
  deviation?: Num;
  /** only for a share: what the share is likely to be, in percent, above 0 and below 100; 50 is the careful choice, because it gives the largest sample */
  share?: Num;
  /**
   * how sure the answer should be, in percent: from 1 to 99.999999
   * Left out: `95`.
   */
  confidence?: Num;
  /** how many there are in all, when they are few; left out, there are very many */
  population?: Num;
}

export interface ConfidenceIntervalInputs {
  /** the values of the sample, at least 2 and 10000 at most; or give mean, deviation and count */
  values?: ReadonlyArray<Num> | string;
  /** instead of the values: their average */
  mean?: Num;
  /** instead of the values: their standard deviation, divided by n - 1; with `known` it may be left out */
  deviation?: Num;
  /** instead of the values: how many there are, from 2 to 500000 */
  count?: Num;
  /**
   * how often such a range holds the true average, in percent: from 1 to 99.999999
   * Left out: `95`.
   */
  confidence?: Num;
  /** the standard deviation of all, when it is known from elsewhere, from 0.000001 to 1000000000000; then the normal distribution is used and not the Student t */
  known?: Num;
}

export interface TestMeanInputs {
  /** the average to compare with */
  compare: Num;
  /** the values of the sample, at least 2 and 10000 at most; or give mean, deviation and count */
  values?: ReadonlyArray<Num> | string;
  /** instead of the values: their average */
  mean?: Num;
  /** instead of the values: their standard deviation, divided by n - 1; with `known` it may be left out */
  deviation?: Num;
  /** instead of the values: how many there are, from 2 to 500000 */
  count?: Num;
  /**
   * what the test looks for
   * - `two-sided`: another average in any direction
   * - `less`: only below
   * - `greater`: only above
   * Left out: `two-sided`.
   */
  side?: "two-sided" | "less" | "greater";
  /**
   * how often the test may see a difference where there is none, in percent; from 0.000001, and below 50
   * Left out: `5`.
   */
  level?: Num;
  /** the standard deviation of all, when it is known from elsewhere, from 0.000001 to 1000000000000; then the normal distribution is used and not the Student t */
  known?: Num;
}

export interface TestTwoMeansInputs {
  /**
   * are both groups spread alike? It changes the result
   * - `equal`: yes, one spread is taken from both together (pooled), with n1 + n2 - 2 degrees of freedom
   * - `unequal`: not for sure, each group has its own (Welch)
   */
  spreads: "equal" | "unequal";
  /** the values of the first group, at least 2 and 10000 at most; or give mean_a, deviation_a and count_a */
  a?: ReadonlyArray<Num> | string;
  /** the values of the second group; or give mean_b, deviation_b and count_b */
  b?: ReadonlyArray<Num> | string;
  /** instead of the values of the first group: their average */
  mean_a?: Num;
  /** instead of the values of the first group: their standard deviation, divided by n - 1 */
  deviation_a?: Num;
  /** instead of the values of the first group: how many there are, from 2 to 500000 */
  count_a?: Num;
  /** instead of the values of the second group: their average */
  mean_b?: Num;
  /** instead of the values of the second group: their standard deviation, divided by n - 1 */
  deviation_b?: Num;
  /** instead of the values of the second group: how many there are, from 2 to 500000 */
  count_b?: Num;
  /**
   * the difference, first less second, that the test starts from
   * Left out: `0`.
   */
  difference?: Num;
  /**
   * what the test looks for
   * - `two-sided`: another difference in any direction
   * - `less`: only below
   * - `greater`: only above
   * Left out: `two-sided`.
   */
  side?: "two-sided" | "less" | "greater";
  /**
   * how often the test may see a difference where there is none, in percent; from 0.000001, and below 50
   * Left out: `5`.
   */
  level?: Num;
}

export interface TestVarianceInputs {
  /** the standard deviation to compare with; above 0. For a variance give its root */
  compare: Num;
  /** the values of the sample, at least 2 and 10000 at most; or give deviation and count */
  values?: ReadonlyArray<Num> | string;
  /** instead of the values: their standard deviation, divided by n - 1 */
  deviation?: Num;
  /** instead of the values: how many there are, from 2 to 500000 */
  count?: Num;
  /**
   * what the test looks for
   * - `two-sided`: another spread in any direction
   * - `less`: only below
   * - `greater`: only above
   * Left out: `two-sided`.
   */
  side?: "two-sided" | "less" | "greater";
  /**
   * how often the test may see a difference where there is none, in percent; from 0.000001, and below 50
   * Left out: `5`.
   */
  level?: Num;
}

export interface TestTwoVariancesInputs {
  /** the values of the first group, at least 2 and 10000 at most; or give deviation_a and count_a */
  a?: ReadonlyArray<Num> | string;
  /** the values of the second group; or give deviation_b and count_b */
  b?: ReadonlyArray<Num> | string;
  /** instead of the values of the first group: their standard deviation, divided by n - 1 */
  deviation_a?: Num;
  /** instead of the values of the first group: how many there are, from 2 to 500000 */
  count_a?: Num;
  /** instead of the values of the second group: their standard deviation, divided by n - 1 */
  deviation_b?: Num;
  /** instead of the values of the second group: how many there are, from 2 to 500000 */
  count_b?: Num;
  /**
   * what the test looks for
   * - `two-sided`: another spread in any direction
   * - `less`: only below
   * - `greater`: only above
   * Left out: `two-sided`.
   */
  side?: "two-sided" | "less" | "greater";
  /**
   * how often the test may see a difference where there is none, in percent; from 0.000001, and below 50
   * Left out: `5`.
   */
  level?: Num;
}

export interface TestCorrelationInputs {
  /** the first numbers, at least 3 and 10000 at most; or give correlation and count */
  a?: ReadonlyArray<Num> | string;
  /** the second numbers, one for each of the first */
  b?: ReadonlyArray<Num> | string;
  /** instead of a and b: their correlation, above -1 and below 1 */
  correlation?: Num;
  /** instead of a and b: how many pairs there are, from 3 to 500000 */
  count?: Num;
  /**
   * what the test looks for
   * - `two-sided`: another correlation than 0 in any direction
   * - `less`: only below
   * - `greater`: only above
   * Left out: `two-sided`.
   */
  side?: "two-sided" | "less" | "greater";
  /**
   * how often the test may see a difference where there is none, in percent; from 0.000001, and below 50
   * Left out: `5`.
   */
  level?: Num;
}

export interface TestIndependenceInputs {
  /** how many there are of each kind: a row with blanks between the numbers, and ; between the rows, such as 30 10;20 40, without totals. Whole numbers from 0; 2 to 50 rows and columns; no row and no column with only 0 */
  table: string;
  /**
   * only for 2 rows and 2 columns: take 0.5 from every difference before it is squared, or the whole difference when that is smaller (Yates)?
   * Left out: `no`.
   */
  yates?: boolean | "yes" | "no";
  /**
   * how often the test may see a difference where there is none, in percent; from 0.000001, and below 50
   * Left out: `5`.
   */
  level?: Num;
}

export interface TestRanksInputs {
  /**
   * how the two lists belong together
   * - `apart`: two separate groups (Wilcoxon rank sum, Mann-Whitney U)
   * - `pairs`: two numbers for each thing, in the same order (Wilcoxon signed ranks); the test looks at a - b
   */
  of: "apart" | "pairs";
  /** the first numbers; 1000 at most */
  a: ReadonlyArray<Num> | string;
  /** the second numbers; 1000 at most */
  b: ReadonlyArray<Num> | string;
  /**
   * how the p-value is found
   * - `usual`: exact when no values are equal and each group has 25 values at most, or for pairs 25 differences that are not 0, and otherwise normal
   * - `exact`: always exact, and refused where the usual way would not do it
   * - `normal`: always the normal distribution
   * Left out: `usual`.
   */
  method?: "usual" | "exact" | "normal";
  /**
   * only with the normal distribution: move U or W by 0.5 before z is found, because they move in steps? Two-sided 0.5 nearer to the middle and never past it, for less 0.5 is added, for greater 0.5 is taken away
   * Left out: `yes`.
   */
  continuity?: boolean | "yes" | "no";
  /**
   * what the test looks for
   * - `two-sided`: another level in any direction
   * - `less`: only below
   * - `greater`: only above
   * Left out: `two-sided`.
   */
  side?: "two-sided" | "less" | "greater";
  /**
   * how often the test may see a difference where there is none, in percent; from 0.000001, and below 50
   * Left out: `5`.
   */
  level?: Num;
}

export interface TestSignsInputs {
  /** the values, or the differences of pairs; 10000 at most */
  values: ReadonlyArray<Num> | string;
  /**
   * the middle value (median) to compare with
   * Left out: `0`.
   */
  compare?: Num;
  /**
   * what the test looks for
   * - `two-sided`: another middle value in any direction
   * - `less`: only below
   * - `greater`: only above
   * Left out: `two-sided`.
   */
  side?: "two-sided" | "less" | "greater";
  /**
   * how often the test may see a difference where there is none, in percent; from 0.000001, and below 50
   * Left out: `5`.
   */
  level?: Num;
}

export interface TestPowerInputs {
  /**
   * what is asked
   * - `size`: how many are needed for a power
   * - `power`: how likely a test with this count sees the difference
   */
  of: "size" | "power";
  /**
   * what is compared
   * - `one`: one average with a fixed number, or pairs
   * - `two`: the averages of two groups of the same size
   */
  means: "one" | "two";
  /** the difference that should be seen; its sign does not matter */
  difference: Num;
  /** the standard deviation of the values, or of the differences for pairs; the same in both groups */
  deviation: Num;
  /** only for size: how likely the test should see the difference, in percent, such as 80; above the level, and 99.999999 at most */
  power?: Num;
  /** only for power: how many there are, and for two averages how many in each group; 1000000 at most */
  count?: Num;
  /**
   * what the test looks for
   * - `two-sided`: a difference in any direction
   * - `one-sided`: only in one direction
   * Left out: `two-sided`.
   */
  side?: "two-sided" | "one-sided";
  /**
   * how often the test may see a difference where there is none, in percent; from 0.000001, and below 50
   * Left out: `5`.
   */
  level?: Num;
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

export interface CurrencyOptionInputs {
  /**
   * what the option is
   * - `call`: the right to buy the foreign currency at the strike
   * - `put`: the right to sell it at the strike
   */
  kind: "call" | "put";
  /** the price of one unit of the foreign currency today, in the own currency */
  spot: Num;
  /** the price at which the option lets you buy or sell one unit */
  strike: Num;
  /** the years until the last day, such as 0.5 */
  years: Num;
  /** the interest rate of the own currency in percent a year, continuous */
  percent: Num;
  /** the interest rate of the foreign currency in percent a year, continuous */
  foreign_percent: Num;
  /** the volatility of the exchange rate in percent a year */
  volatility: Num;
  /**
   * how many units of the foreign currency it is for, above 0
   * Left out: `1`.
   */
  amount?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ForwardPriceInputs {
  /** the price today, above 0 */
  spot: Num;
  /** the interest rate in percent a year */
  percent: Num;
  /** the years until the sale, such as 0.25; above 0 and 100 at most */
  years: Num;
  /**
   * how often interest is added in a year
   * - `year`: once a year
   * - `half-year`: twice a year
   * - `quarter`: 4 times a year
   * - `month`: 12 times a year
   * - `continuous`: all the time, so money grows by e^(rate x years)
   * Left out: `year`.
   */
  compounding?: "year" | "half-year" | "quarter" | "month" | "continuous";
  /**
   * what the thing earns in percent a year, in the same compounding: the dividend yield of shares, or the foreign rate for a currency; below 0 for storage in percent
   * Left out: `0`.
   */
  income_percent?: Num;
  /**
   * amounts that the owner gets before the sale, such as dividends and coupons; 200 at most
   * - column `years`: after how many years, 0 or more and not after the sale
   * - column `amount`: how much it is; below 0 for a cost such as storage
   */
  incomes?: ReadonlyArray<{ years: Num; amount: Num } | ReadonlyArray<Num | boolean>> | string;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface ProtectivePutInputs {
  /** what the share cost, above 0 */
  spot: Num;
  /** the price at which the option lets you buy or sell */
  strike: Num;
  /** what the put for one share cost, 0 or more */
  paid: Num;
  /** the price of the share on the last day, 0 or more */
  later: Num;
  /**
   * how many shares and as many puts, above 0
   * Left out: `1`.
   */
  shares?: Num;
}

export interface CollarInputs {
  /** what the share cost, above 0 */
  spot: Num;
  /** the strike of the put that is bought, above 0 */
  put_strike: Num;
  /** what the put for one share cost, 0 or more */
  put_paid: Num;
  /** the strike of the call that is sold, not below put_strike */
  call_strike: Num;
  /** what was paid to you for the call on one share, 0 or more */
  call_got: Num;
  /** the price of the share on the last day, 0 or more */
  later: Num;
  /**
   * how many shares, puts and calls, above 0
   * Left out: `1`.
   */
  shares?: Num;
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

export interface HarmonicMeanInputs {
  /** the numbers, all above 0; 10000 at most */
  values: ReadonlyArray<Num> | string;
  /** how much goes into each one, all above 0 and as many as there are values; left out, all count the same */
  weights?: ReadonlyArray<Num> | string;
}

export interface WeightedMeanInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /** how much each one counts, in the same order; amounts, percents or plain numbers, none below 0, and not all 0 */
  weights: ReadonlyArray<Num> | string;
}

export interface MedianInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
}

export interface ModeInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
}

export interface TrimmedMeanInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /** the part of all numbers that is taken, both ends together, from 0 to below 100; 20 takes the lowest tenth and the highest tenth, as TRIMMEAN in Excel does with 0.2 */
  percent: Num;
  /**
   * what happens with the numbers at the ends
   * - `leave`: they are left out (trimmed)
   * - `cap`: each one is replaced by the nearest number that stays (winsorized), and the average is taken of all n
   * Left out: `leave`.
   */
  ends?: "leave" | "cap";
}

export interface PercentileInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /** the part that lies below, from 0 to 100: 50 is the median, 25 and 75 are the lower and the upper quartile, 90 is the ninth decile */
  percent: Num;
  /**
   * how a percentile is found in the sorted list of n numbers; quartile 1 is the percentile of 25, quartile 2 that of 50, and quartile 3 that of 75
   * - `inclusive`: the place 1 + (n - 1) x percent / 100 in the sorted list, and between two numbers on the straight line (PERCENTILE.INC and QUARTILE.INC in Excel)
   * - `exclusive`: the same with the place (n + 1) x percent / 100, which must lie from 1 to n (PERCENTILE.EXC and QUARTILE.EXC in Excel)
   * - `nearest`: the place n x percent / 100, rounded up to a whole place, so that the result is always a number of the list; for 0 percent the first place
   * Left out: `inclusive`.
   */
  rule?: "inclusive" | "exclusive" | "nearest";
}

export interface VarianceInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /**
   * are the numbers a part of more numbers, or all there are?
   * - `sample`: a part of more numbers, divided by n - 1
   * - `population`: all there are, divided by n
   */
  spread: "sample" | "population";
}

export interface MeanDeviationInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /**
   * the middle that the distances are taken from
   * - `mean`: the average, as AVEDEV in Excel does
   * - `median`: the median
   * Left out: `mean`.
   */
  around?: "mean" | "median";
}

export interface VariationInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /**
   * are the numbers a part of more numbers, or all there are?
   * - `sample`: a part of more numbers, divided by n - 1
   * - `population`: all there are, divided by n
   */
  spread: "sample" | "population";
}

export interface QuartileDeviationInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /**
   * how a percentile is found in the sorted list of n numbers; quartile 1 is the percentile of 25, quartile 2 that of 50, and quartile 3 that of 75
   * - `inclusive`: the place 1 + (n - 1) x percent / 100 in the sorted list, and between two numbers on the straight line (PERCENTILE.INC and QUARTILE.INC in Excel)
   * - `exclusive`: the same with the place (n + 1) x percent / 100, which must lie from 1 to n (PERCENTILE.EXC and QUARTILE.EXC in Excel)
   * - `nearest`: the place n x percent / 100, rounded up to a whole place, so that the result is always a number of the list; for 0 percent the first place
   * Left out: `inclusive`.
   */
  rule?: "inclusive" | "exclusive" | "nearest";
}

export interface SkewnessInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /**
   * are the numbers a part of more numbers, or all there are?
   * - `sample`: n / ((n - 1)(n - 2)) x the sum of z^3, with the standard deviation of a sample, as SKEW in Excel; at least 3 numbers
   * - `population`: the sum of z^3 / n, with the standard deviation of all there are, as SKEW.P in Excel
   */
  spread: "sample" | "population";
}

export interface QuartileSkewnessInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /**
   * how a percentile is found in the sorted list of n numbers; quartile 1 is the percentile of 25, quartile 2 that of 50, and quartile 3 that of 75
   * - `inclusive`: the place 1 + (n - 1) x percent / 100 in the sorted list, and between two numbers on the straight line (PERCENTILE.INC and QUARTILE.INC in Excel)
   * - `exclusive`: the same with the place (n + 1) x percent / 100, which must lie from 1 to n (PERCENTILE.EXC and QUARTILE.EXC in Excel)
   * - `nearest`: the place n x percent / 100, rounded up to a whole place, so that the result is always a number of the list; for 0 percent the first place
   * Left out: `inclusive`.
   */
  rule?: "inclusive" | "exclusive" | "nearest";
}

export interface KurtosisInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /**
   * are the numbers a part of more numbers, or all there are?
   * - `sample`: n (n + 1) / ((n - 1)(n - 2)(n - 3)) x the sum of z^4 - 3 (n - 1)^2 / ((n - 2)(n - 3)), with the standard deviation of a sample, as KURT in Excel; at least 4 numbers
   * - `population`: the sum of z^4 / n - 3, with the standard deviation of all there are
   */
  spread: "sample" | "population";
}

export interface CovarianceInputs {
  /** the first numbers */
  a: ReadonlyArray<Num> | string;
  /** the second numbers, one for each of the first */
  b: ReadonlyArray<Num> | string;
  /**
   * are the numbers a part of more numbers, or all there are?
   * - `sample`: a part of more numbers, divided by n - 1
   * - `population`: all there are, divided by n
   */
  spread: "sample" | "population";
}

export interface RankCorrelationInputs {
  /** the first numbers; only their order counts */
  a: ReadonlyArray<Num> | string;
  /** the second numbers, one for each of the first */
  b: ReadonlyArray<Num> | string;
  /**
   * how the two orders are compared
   * - `spearman`: the correlation of the ranks, where equal numbers share the average of their places; without equal numbers this is 1 - 6 x the sum of d^2 / (n (n^2 - 1))
   * - `kendall`: tau-b, which is (pairs in the same order - pairs in the opposite order) / ((n0 - ties in a)^(1/2) x (n0 - ties in b)^(1/2)), with n0 = n (n - 1) / 2 pairs; 2000 numbers at most
   * Left out: `spearman`.
   */
  rule?: "spearman" | "kendall";
}

export interface ZScoreInputs {
  /** the number */
  value: Num;
  /** the average */
  mean: Num;
  /** the standard deviation, above 0 */
  deviation: Num;
}

export interface OutliersInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /**
   * where the limits are
   * - `fences`: quartile 1 - times x (quartile 3 - quartile 1), and quartile 3 + times x (quartile 3 - quartile 1) (Tukey)
   * - `deviations`: the average - times x the standard deviation, and the average + times x the standard deviation
   * Left out: `fences`.
   */
  how?: "fences" | "deviations";
  /** how far the limits are, above 0; left out, 1.5 for fences and 3 for deviations */
  times?: Num;
  /**
   * only for fences: how a quartile is found in the sorted list
   * - `inclusive`: the place 1 + (n - 1) x percent / 100 in the sorted list, and between two numbers on the straight line (PERCENTILE.INC and QUARTILE.INC in Excel)
   * - `exclusive`: the same with the place (n + 1) x percent / 100, which must lie from 1 to n (PERCENTILE.EXC and QUARTILE.EXC in Excel)
   * - `nearest`: the place n x percent / 100, rounded up to a whole place, so that the result is always a number of the list; for 0 percent the first place
   * Left out: `inclusive`.
   */
  rule?: "inclusive" | "exclusive" | "nearest";
  /**
   * only for deviations: are the numbers a part of more numbers, or all there are?
   * - `sample`: a part of more numbers, divided by n - 1
   * - `population`: all there are, divided by n
   * Left out: `sample`.
   */
  spread?: "sample" | "population";
}

export interface FrequencyTableInputs {
  /** the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken */
  values: ReadonlyArray<Num> | string;
  /** how wide each group is, above 0 */
  width: Num;
  /** where the first group begins; left out, the largest multiple of the width that leaves no number out. No number may lie below the first group */
  first?: Num;
  /**
   * which edge belongs to a group
   * - `lower`: 10 to 20 has 10 but not 20
   * - `upper`: 10 to 20 has 20 but not 10, as FREQUENCY in Excel counts
   * Left out: `lower`.
   */
  edge?: "lower" | "upper";
}

export interface RegressionInputs {
  /** the numbers that explain (the cause), such as what was spent on advertising; they must not all be the same. SLOPE and LINEST in Excel have y first */
  x: ReadonlyArray<Num> | string;
  /** the numbers that are explained (the effect), one for each x */
  y: ReadonlyArray<Num> | string;
}

export interface MultipleRegressionInputs {
  /** the numbers that are explained */
  y: ReadonlyArray<Num> | string;
  /** a row for each y, in the same order, with the value of every cause: blanks between the numbers and ; between the rows, such as 1 2;2 1;3 4. 1 to 10 causes, 1000 rows at most, and at least 2 rows more than causes */
  causes: string;
}

export interface AnovaInputs {
  /** for groups: a row for each group with its numbers, such as 6 8 4;8 12 9;13 9 11. For a line: a row for each point, the explained number first and then its causes, such as 3 1 1;5 2 1;8 3 2 */
  rows: string;
  /**
   * what the rows are
   * - `groups`: groups of numbers, which may have different lengths (one-way ANOVA)
   * - `line`: points of a regression with one cause or several
   */
  of: "groups" | "line";
}

export interface PredictionRangeInputs {
  /** the numbers that explain (the cause), such as what was spent on advertising; they must not all be the same. SLOPE and LINEST in Excel have y first */
  x: ReadonlyArray<Num> | string;
  /** the numbers that are explained (the effect), one for each x */
  y: ReadonlyArray<Num> | string;
  /** the x for which y is wanted */
  at: Num;
  /**
   * how sure the range shall be, in percent, above 0 and below 100
   * Left out: `95`.
   */
  confidence?: Num;
  /**
   * what shall lie in the range
   * - `one`: a single new y
   * - `average`: the average of all y that belong to this x
   * Left out: `one`.
   */
  range_for?: "one" | "average";
}

export interface CurveFitInputs {
  /** the numbers that explain (the cause), such as what was spent on advertising; they must not all be the same. SLOPE and LINEST in Excel have y first */
  x: ReadonlyArray<Num> | string;
  /** the numbers that are explained (the effect), one for each x */
  y: ReadonlyArray<Num> | string;
  /**
   * the shape
   * - `logarithmic`: y = a + b x ln(x); every x must be above 0
   * - `exponential`: y = a x e^(b x x), by a line through x and ln(y); every y must be above 0
   * - `power`: y = a x x^b, by a line through ln(x) and ln(y); every x and y must be above 0
   */
  curve: "logarithmic" | "exponential" | "power";
  /** an x for which y is wanted */
  at?: Num;
}

export interface TrendInputs {
  /** the numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1 */
  values: ReadonlyArray<Num> | string;
  /**
   * for how many periods after the last one a forecast is made, from 1 to 100
   * Left out: `1`.
   */
  ahead?: Num;
}

export interface GrowthTrendInputs {
  /** the numbers of the past, all above 0, the oldest one first, one for each period without a gap */
  values: ReadonlyArray<Num> | string;
  /**
   * for how many periods after the last one a forecast is made, from 1 to 100
   * Left out: `1`.
   */
  ahead?: Num;
}

export interface MovingAverageInputs {
  /** the numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1 */
  values: ReadonlyArray<Num> | string;
  /** how many periods go into each average, from 1 to as many as there are values */
  periods: Num;
  /**
   * where an average stands
   * - `trailing`: at the last of its periods, so that the last one is a forecast for the next period
   * - `centred`: at the middle one of its periods; for an even number it is the average of two neighbouring averages, so that it stands on a period too
   * Left out: `trailing`.
   */
  rule?: "trailing" | "centred";
  /** how much each period counts, the oldest one first; as many as there are periods, none below 0, not all 0, and only with the rule trailing. Left out, all count the same */
  weights?: ReadonlyArray<Num> | string;
}

export interface SmoothingInputs {
  /** the numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1 */
  values: ReadonlyArray<Num> | string;
  /**
   * what is followed. L is the level, T the trend, S the season, y the value, t the period, s the number of seasons
   * - `simple`: L1 = y1, or `first` is the forecast for period 1 and L1 = alpha x y1 + (1 - alpha) x first. Then L(t) = alpha x y(t) + (1 - alpha) x L(t-1). Every forecast is the last level
   * - `trend`: with a trend (Holt). L1 = y1 and T1 = y2 - y1. From period 2 on L(t) = alpha x y(t) + (1 - alpha) x (L(t-1) + T(t-1)) and T(t) = beta x (L(t) - L(t-1)) + (1 - beta) x T(t-1). The forecast for m periods later is L + m x T
   * - `additive`: with a trend and seasons that are added (Holt-Winters). After the first round of s periods L is the average of that round, T is the average of the second round less that of the first, divided by s, and S(i) = y(i) - L. From period s + 1 on L(t) = alpha x (y(t) - S(t-s)) + (1 - alpha) x (L(t-1) + T(t-1)), T as above, and S(t) = gamma x (y(t) - L(t)) + (1 - gamma) x S(t-s). The forecast is L + m x T + the newest S of that season
   * - `multiplicative`: with a trend and seasons that are multiplied. As additive, with S(i) = y(i) / L, y(t) / S(t-s) in place of y(t) - S(t-s), y(t) / L(t) in place of y(t) - L(t), and the forecast (L + m x T) x S. All values must be above 0
   */
  kind: "simple" | "trend" | "additive" | "multiplicative";
  /** how much the newest value counts for the level, from 0 to 1, such as 0.3 */
  alpha: Num;
  /** how much the newest change counts for the trend, from 0 to 1; needed for all kinds but simple */
  beta?: Num;
  /** how much the newest value counts for its season, from 0 to 1; needed for additive and multiplicative */
  gamma?: Num;
  /** how many periods a round of seasons has, from 2 to 366; needed for additive and multiplicative. At least two full rounds of values are needed */
  season?: Num;
  /** only for simple: the forecast for period 1, when there was one */
  first?: Num;
  /**
   * for how many periods after the last one a forecast is made, from 1 to 100
   * Left out: `1`.
   */
  ahead?: Num;
}

export interface SeasonalIndexInputs {
  /** the numbers of the past, the oldest one first, one for each period without a gap; for the rule ratio all above 0 */
  values: ReadonlyArray<Num> | string;
  /** how many periods a round of seasons has: 4 for quarters, 12 for months; from 2 to 366. Period 1 belongs to season 1. At least two full rounds of numbers are needed */
  season: Num;
  /**
   * how the index of a season is found
   * - `ratio`: ratio to the moving average. The moving average of one round stands at the middle of its periods; for an even season it is the average of two neighbours (centred). Each value is divided by the one of its period, where there is one. These ratios are averaged for each season
   * - `simple`: the average of the values of each season
   * Left out: `ratio`.
   */
  rule?: "ratio" | "simple";
}

export interface SeasonalForecastInputs {
  /** the numbers of the past, all above 0, the oldest one first, one for each period without a gap */
  values: ReadonlyArray<Num> | string;
  /** how many periods a round of seasons has: 4 for quarters, 12 for months; from 2 to 366. Period 1 belongs to season 1. At least two full rounds of numbers are needed */
  season: Num;
  /**
   * how the index of a season is found
   * - `ratio`: ratio to the moving average. The moving average of one round stands at the middle of its periods; for an even season it is the average of two neighbours (centred). Each value is divided by the one of its period, where there is one. These ratios are averaged for each season
   * - `simple`: the average of the values of each season
   * Left out: `ratio`.
   */
  rule?: "ratio" | "simple";
  /**
   * for how many periods after the last one a forecast is made, from 1 to 100
   * Left out: `1`.
   */
  ahead?: Num;
}

export interface AutoregressionInputs {
  /** the numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1 */
  values: ReadonlyArray<Num> | string;
  /**
   * how many periods back the equation looks, from 1 to 10; at least 2 x lags + 1 values are needed
   * Left out: `1`.
   */
  lags?: Num;
  /**
   * for how many periods after the last one a forecast is made, from 1 to 100
   * Left out: `1`.
   */
  ahead?: Num;
}

export interface ForecastErrorsInputs {
  /** what really came, in order */
  actual: ReadonlyArray<Num> | string;
  /** what was forecast for the same periods */
  forecast: ReadonlyArray<Num> | string;
}

export interface RandomNumbersInputs {
  /** how many, from 1 to 10000 */
  count: Num;
  /** a whole number from 0 to 1000000000 that the random numbers begin with; the same seed gives the same numbers, everywhere and always. The generator is SplitMix64, with whole numbers of 64 bits where what goes beyond is dropped. The state begins as the seed. For each draw: state = state + 0x9E3779B97F4A7C15; z = state; z = (z xor (z >> 30)) x 0xBF58476D1CE4E5B9; z = (z xor (z >> 27)) x 0x94D049BB133111EB; z = z xor (z >> 31). A draw u is ((z mod 10^12) + 0.5) / 10^12, so it is never 0 and never 1. Seed 0 gives z = 16294208416658607535 first */
  seed: Num;
  /**
   * what the numbers look like
   * - `uniform`: low + (high - low) x u
   * - `whole`: whole numbers from low to high, both included, low + the whole part of u x (high - low + 1)
   * - `normal`: mean + deviation x q, where q is the number below which the part u of the normal distribution lies, rounded to 12 places (half away from 0)
   * Left out: `uniform`.
   */
  kind?: "uniform" | "whole" | "normal";
  /**
   * for uniform and whole: the lower end
   * Left out: `0`.
   */
  low?: Num;
  /**
   * for uniform and whole: the upper end, not below the lower one
   * Left out: `1`.
   */
  high?: Num;
  /**
   * for normal: the average
   * Left out: `0`.
   */
  mean?: Num;
  /**
   * for normal: the standard deviation, not below 0
   * Left out: `1`.
   */
  deviation?: Num;
}

export interface SimulateInputs {
  /** a formula with names and numbers, such as price x units - rent. It has + - x (or *) / ^ and brackets. ^ comes first, then x and /, then + and -, each from left to right; a minus in front counts after ^, so -2^2 is -4, and a ^ b ^ c needs brackets. A name begins with a letter and has letters, digits and _; x alone is always the sign. Numbers have no commas. A power with a whole number from -1000 to 1000 is multiplied out; for any other one the number below must be above 0, and a power that falls below 10^-28 is 0 */
  formula: string;
  /**
   * the names of the formula, each with what its numbers look like; 20 at most
   * - column `name`: the name as it stands in the formula
   * - column `kind`: what its numbers look like
   * - column `first`: fixed: the number; uniform, whole, triangular: the lowest; normal: the average
   * - column `second`: uniform, whole: the highest; triangular: the most likely; normal: the standard deviation
   * - column `third`: triangular: the highest
   * - column `data`: data: your own numbers; 10000 at most
   */
  inputs: ReadonlyArray<{ name: string; kind: "fixed" | "uniform" | "whole" | "triangular" | "normal" | "data"; first?: Num; second?: Num; third?: Num; data?: ReadonlyArray<Num> | string } | ReadonlyArray<Num | boolean>> | string;
  /** how often the formula is worked out, from 2 to 100000 */
  runs: Num;
  /** a whole number from 0 to 1000000000 that the random numbers begin with; the same seed gives the same numbers, everywhere and always. The generator is SplitMix64, with whole numbers of 64 bits where what goes beyond is dropped. The state begins as the seed. For each draw: state = state + 0x9E3779B97F4A7C15; z = state; z = (z xor (z >> 30)) x 0xBF58476D1CE4E5B9; z = (z xor (z >> 27)) x 0x94D049BB133111EB; z = z xor (z >> 31). A draw u is ((z mod 10^12) + 0.5) / 10^12, so it is never 0 and never 1. Seed 0 gives z = 16294208416658607535 first */
  seed: Num;
  /**
   * the chance to fall below this number is given too
   * Left out: `0`.
   */
  limit?: Num;
  /**
   * how many groups the table has, from 1 to 100
   * Left out: `10`.
   */
  groups?: Num;
}

export interface BootstrapInputs {
  /** your own numbers, from 2 to 10000 */
  values: ReadonlyArray<Num> | string;
  /** how many new samples are drawn, from 2 to 100000; runs x numbers may be 5000000 at most */
  runs: Num;
  /** a whole number from 0 to 1000000000 that the random numbers begin with; the same seed gives the same numbers, everywhere and always. The generator is SplitMix64, with whole numbers of 64 bits where what goes beyond is dropped. The state begins as the seed. For each draw: state = state + 0x9E3779B97F4A7C15; z = state; z = (z xor (z >> 30)) x 0xBF58476D1CE4E5B9; z = (z xor (z >> 27)) x 0x94D049BB133111EB; z = z xor (z >> 31). A draw u is ((z mod 10^12) + 0.5) / 10^12, so it is never 0 and never 1. Seed 0 gives z = 16294208416658607535 first */
  seed: Num;
  /**
   * what is taken from each sample
   * - `mean`: the average
   * - `median`: the median
   * Left out: `mean`.
   */
  of?: "mean" | "median";
  /**
   * how much of all runs lies in the range, in percent, above 0 and below 100
   * Left out: `95`.
   */
  confidence?: Num;
}

export interface GoalSeekInputs {
  /** a formula with names and numbers, such as price x units - rent. It has + - x (or *) / ^ and brackets. ^ comes first, then x and /, then + and -, each from left to right; a minus in front counts after ^, so -2^2 is -4, and a ^ b ^ c needs brackets. A name begins with a letter and has letters, digits and _; x alone is always the sign. Numbers have no commas. A power with a whole number from -1000 to 1000 is multiplied out; for any other one the number below must be above 0, and a power that falls below 10^-28 is 0 */
  formula: string;
  /** what the formula shall give */
  goal: Num;
  /** the name in the formula that is looked for */
  find: string;
  /** the lowest number that it can have */
  low: Num;
  /** the highest number that it can have */
  high: Num;
  /**
   * the other names in the formula and their numbers
   * - column `name`: the name as it stands in the formula
   * - column `value`: its number
   */
  others?: ReadonlyArray<{ name: string; value: Num } | ReadonlyArray<Num | boolean>> | string;
}

export interface InterpolateInputs {
  /** the places that are known, in any order, none twice */
  x: ReadonlyArray<Num> | string;
  /** the value at each of these places */
  y: ReadonlyArray<Num> | string;
  /** the place between them */
  at: Num;
  /**
   * how it goes from one point to the next
   * - `line`: on the straight line, y1 + (y2 - y1) x (at - x1) / (x2 - x1)
   * - `log`: on the straight line of the logarithms, y1 x (y2 / y1)^((at - x1) / (x2 - x1)), as for discount factors; every y must be above 0
   * Left out: `line`.
   */
  rule?: "line" | "log";
}

export interface SeriesSumInputs {
  /** the first number */
  first: Num;
  /**
   * how the next number is made
   * - `add`: the same amount is added each time (arithmetic); the sum is count / 2 x (2 x first + (count - 1) x by)
   * - `multiply`: it is multiplied with the same number each time (geometric); the sum is first x (by^count - 1) / (by - 1), or count x first when by is 1
   */
  rule: "add" | "multiply";
  /** what is added, or what it is multiplied with: 1.05 for 5% more each time */
  by: Num;
  /** how many numbers, from 1 to 1000000; left out, they go on without end, which has a sum only for multiply with by between -1 and 1: first / (1 - by) */
  count?: Num;
}

export interface SolveEquationsInputs {
  /** a row for each equation, with the number in front of each unknown: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3 */
  matrix: string;
  /** the right side of each equation */
  right: ReadonlyArray<Num> | string;
}

export interface MatrixProductInputs {
  /** the first matrix, 20 rows and 20 columns at most: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3 */
  a: string;
  /** the second matrix, with as many rows as the first one has columns: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3 */
  b: string;
}

export interface MatrixInverseInputs {
  /** as many rows as columns, 20 at most: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3 */
  matrix: string;
}

export interface SplitRoundedInputs {
  /** the amount, with no more decimals than `places` */
  amount: Num;
  /** what each part is counted by: amounts, percents, or 1 1 1 for equal parts; none below 0 and not all 0; 1000 at most */
  weights: ReadonlyArray<Num> | string;
  /**
   * the number of decimals of each part, from 0 to 10
   * Left out: `2`.
   */
  places?: Num;
}

export interface ShareInRatioInputs {
  /** the amount, with no more decimals than `places` */
  amount: Num;
  /** the ratio with : between its numbers, such as 3:2:1 or 1.5:1 */
  ratio: string;
  /**
   * the number of decimals of each part, from 0 to 10
   * Left out: `2`.
   */
  places?: Num;
}

export interface AmountInWordsInputs {
  /** the amount, below 10^18 and with no more decimals than `places` */
  amount: Num;
  /**
   * how large numbers are named
   * - `indian`: thousand, lakh (100000) and crore (10000000); beyond that, the number of crores is itself said in words, such as one lakh crore
   * - `international`: thousand, million, billion, trillion, quadrillion
   */
  system: "indian" | "international";
  /** the name of the currency, for one and for many with / between them, such as rupee/rupees; a single name is used for both */
  currency: string;
  /** the name of its small unit in the same way, such as paisa/paise; needed when the amount has a small part */
  small?: string;
  /**
   * how many decimals the small unit has: 2 for paise and cents, 3 for fils, 0 for none
   * Left out: `2`.
   */
  places?: Num;
  /**
   * British style, with and before the last two digits of every three: one hundred and five, two thousand and five
   * Left out: `no`.
   */
  and?: boolean | "yes" | "no";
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

export interface PercentOfTotalInputs {
  /** the part; it can be larger than the total */
  amount: Num;
  /** the whole, not 0 */
  total: Num;
}

export interface MarginMarkupInputs {
  /** what it is sold for, above 0 */
  price?: Num;
  /** what it costs, above 0 */
  cost?: Num;
  /** the profit in percent of the price, below 100 */
  margin_percent?: Num;
  /** the profit in percent of the cost, above -100 */
  markup_percent?: Num;
  /**
   * how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none
   * Left out: `2`.
   */
  round?: string;
}

export interface Finance {
  /**
   * What do I pay every month?
   * Loans. Gives the payment each month.
   * Example: `finance.emi({ loan: "1000000", percent: "9", months: "12" })` gives the value "87451.48".
   */
  emi<S extends Show = "answer">(inputs: EmiInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do I pay every week, quarter or half-year, also with a sum left for the end?
   * Loans. Gives the payment each time.
   * Example: `finance.payment({ loan: "1000000", percent: "9", count: "20", every: "quarter", when: "end", last: "100000" })` gives the value "58627.86".
   */
  payment<S extends Show = "answer">(inputs: PaymentInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of each payment is interest, month by month?
   * Loans. Gives all interest of the loan together.
   * Example: `finance.plan({ loan: "1000000", percent: "9", months: "12", payment: "87451.48" })` gives the value "49417.73".
   */
  plan<S extends Show = "answer">(inputs: PlanInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How long does it take when I keep paying this much, and what is the plan?
   * Loans. Gives all interest of the loan together.
   * Example: `finance.plan_until_paid({ loan: "500000", percent: "10", payment: "25000" })` gives the value "49243.61".
   */
  plan_until_paid<S extends Show = "answer">(inputs: PlanUntilPaidInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How is one payment of a monthly plan worked out?
   * Loans. Gives what is still owed after that payment.
   * Example: `finance.explain({ loan: "12000", percent: "12", months: "3", payment: "4080.27", number: "2" })` gives the value "4039.86".
   */
  explain<S extends Show = "answer">(inputs: ExplainInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do I save when I pay something early: fewer months, or a smaller payment?
   * Loans. Gives no single value; the text has both ways.
   */
  prepay<S extends Show = "answer">(inputs: PrepayInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * What does a loan really cost a year, with all its fees?
   * Loans. Gives the yearly cost in percent (APR), as the Reserve Bank of India works it out.
   * Example: `finance.apr({ received: "980000", payments: "87451.48 87451.48 87451.48 87451.48 87451.48 87451.48 874..." })` gives the value "12.827156961876648".
   */
  apr<S extends Show = "answer">(inputs: AprInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * On which days are the payments due?
   * Loans with real dates. Gives no single value; the dates.
   */
  due_dates<S extends Show = "answer">(inputs: DueDatesInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * What is the interest for the days before the first normal period?
   * Loans with real dates. Gives the interest for those days.
   * Example: `finance.broken_interest({ loan: "1000000", percent: "9", from: "2026-01-12", to: "2026-01-31", rule: "act365" })` gives the value "4684.93".
   */
  broken_interest<S extends Show = "answer">(inputs: BrokenInterestInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the payment plan with real due dates?
   * Loans with real dates. Gives all interest of the loan together.
   * Example: `finance.plan_dates({ loan: "1000000", percent: "9", payment: "87451.48", paid_out: "2026-01-12", first_due: "2026-02-28", interest: "period", rule: "act365", extra_days: "apart", day: "last", count: "12" })` gives the value "54102.66".
   */
  plan_dates<S extends Show = "answer">(inputs: PlanDatesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the dated plan when I pay something early between two due dates?
   * Loans with real dates. Gives all interest of the loan together.
   * Example: `finance.plan_dates_early({ loan: "1000000", percent: "9", payment: "87451.48", paid_out: "2026-01-12", first_due: "2026-02-28", interest: "days", rule: "act365", extra_days: "apart", early: "2026-05-15=100000", day: "last", count: "12" })` gives the value "47255.91".
   */
  plan_dates_early<S extends Show = "answer">(inputs: PlanDatesEarlyInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How is one payment of a plan with due dates worked out?
   * Loans with real dates. Gives what is still owed after that payment.
   * Example: `finance.plan_dates_explain({ loan: "1000000", percent: "9", payment: "87451.48", paid_out: "2026-01-12", first_due: "2026-02-28", interest: "period", rule: "act365", extra_days: "apart", number: "3", day: "last", count: "12" })` gives the value "758342.15".
   */
  plan_dates_explain<S extends Show = "answer">(inputs: PlanDatesExplainInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the interest at the next due date when I pay something between two due dates?
   * Loans with real dates. Gives the interest at the next due date.
   * Example: `finance.prepay_between({ owed: "500000", percent: "9", last_due: "2026-03-05", on: "2026-03-20", next_due: "2026-04-05", extra: "100000", rule: "act365" })` gives the value "3427.40".
   */
  prepay_between<S extends Show = "answer">(inputs: PrepayBetweenInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do I pay to close the loan on this day?
   * Loans with real dates. Gives everything that is owed, with the interest since the last due date.
   * Example: `finance.close_on({ owed: "500000", percent: "9", last_due: "2026-03-05", on: "2026-03-20", rule: "act365" })` gives the value "501849.32".
   */
  close_on<S extends Show = "answer">(inputs: CloseOnInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a late payment cost?
   * Loans with real dates. Gives interest, penal charge and tax together.
   * Example: `finance.late_charge({ overdue: "87451.48", loan_percent: "9", from: "2026-06-05", to: "2026-06-25", percent: "24", rule: "act365" })` gives the value "1581.32".
   */
  late_charge<S extends Show = "answer">(inputs: LateChargeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much simple interest is there between two dates?
   * Interest and days. Gives the interest.
   * Example: `finance.simple_interest({ amount: "100000", percent: "8", from: "2026-01-01", to: "2026-07-01", rule: "act365" })` gives the value "3967.12".
   */
  simple_interest<S extends Show = "answer">(inputs: SimpleInterestInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does an amount grow to with interest on interest?
   * Interest and days. Gives the amount at the end.
   * Example: `finance.compound_interest({ amount: "100000", percent: "8", times_a_year: "4", periods: "20" })` gives the value "148594.74".
   */
  compound_interest<S extends Show = "answer">(inputs: CompoundInterestInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the real yearly rate behind a stated rate?
   * Interest and days. Gives the effective yearly rate in percent.
   * Example: `finance.effective({ percent: "12", times_a_year: "12" })` gives the value "12.682503013196972".
   */
  effective<S extends Show = "answer">(inputs: EffectiveInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which stated yearly rate gives this real yearly rate?
   * Interest and days. Gives the nominal yearly rate in percent.
   * Example: `finance.nominal({ percent: "12.682503", times_a_year: "12" })` gives the value "11.99999998817124".
   */
  nominal<S extends Show = "answer">(inputs: NominalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many days lie between two dates, by a day rule?
   * Interest and days. Gives the number of days.
   * Example: `finance.days({ from: "2026-01-31", to: "2026-03-31", rule: "euro" })` gives the value "60".
   */
  days<S extends Show = "answer">(inputs: DaysInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which part of a year lies between two dates?
   * Interest and days. Gives the part of a year, such as 0.5.
   * Example: `finance.year_fraction({ from: "2026-01-01", to: "2026-07-01", rule: "act365" })` gives the value "0.4958904109589041095890410959".
   */
  year_fraction<S extends Show = "answer">(inputs: YearFractionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are future amounts worth today, when the first amount is today?
   * Returns. Gives the net present value.
   * Example: `finance.npv({ percent: "10", flows: "-1000 400 400 400" })` gives the value "-5.26".
   */
  npv<S extends Show = "answer">(inputs: NpvInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does NPV in a spreadsheet give, where the first amount is one period away?
   * Returns. Gives the present value as a spreadsheet works it out.
   * Example: `finance.npv_excel({ percent: "10", flows: "-1000 400 400 400" })` gives the value "-4.78".
   */
  npv_excel<S extends Show = "answer">(inputs: NpvExcelInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are amounts on dates worth on the day of the first one?
   * Returns. Gives the present value.
   * Example: `finance.xnpv({ percent: "10", flows: "2026-01-01=-1000 2026-07-01=400 2027-01-01=800" })` gives the value "108.81".
   */
  xnpv<S extends Show = "answer">(inputs: XnpvInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the rate of return of these amounts, one period apart?
   * Returns. Gives the rate in percent for one period; no value when there are several rates or none.
   * Example: `finance.irr({ flows: "-1000 400 400 400" })` gives the value "9.701025740327293".
   */
  irr<S extends Show = "answer">(inputs: IrrInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the yearly rate of return of amounts on dates?
   * Returns. Gives the rate in percent a year; no value when there are several rates or none.
   * Example: `finance.xirr({ flows: "2026-04-10=-50000 2027-04-10=60000" })` gives the value "20".
   */
  xirr<S extends Show = "answer">(inputs: XirrInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * By how much did it grow a year, over whole years (CAGR)?
   * Returns. Gives the growth in percent a year.
   * Example: `finance.cagr({ begin: "100000", end: "161051", years: "5" })` gives the value "10".
   */
  cagr<S extends Show = "answer">(inputs: CagrInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * By how much did it grow a year, between two dates?
   * Returns. Gives the growth in percent a year.
   * Example: `finance.cagr_dates({ begin: "100000", end: "150000", from: "2023-04-01", to: "2026-10-01" })` gives the value "12.267172034217691".
   */
  cagr_dates<S extends Show = "answer">(inputs: CagrDatesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * When do I have my money back?
   * Returns. Gives the years until it is paid back, with money coming in evenly; no value when never.
   * Example: `finance.payback({ flows: "-1000 400 400 400" })` gives the value "2.5".
   */
  payback<S extends Show = "answer">(inputs: PaybackInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * When do I have my money back, if later money counts for less?
   * Returns. Gives the years until it is paid back; no value when never.
   * Example: `finance.payback_discounted({ percent: "10", flows: "-1000 400 400 400 400" })` gives the value "3.01925".
   */
  payback_discounted<S extends Show = "answer">(inputs: PaybackDiscountedInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do amounts come to at the end, when each one earns interest until then?
   * Returns. Gives the net future value on the day of the last amount, rounded once: each amount x (1 + percent / 100)^(periods until the last amount).
   * Example: `finance.future_value_of_flows({ percent: "10", flows: "-1000 400 400 400" })` gives the value "-7.00".
   */
  future_value_of_flows<S extends Show = "answer">(inputs: FutureValueOfFlowsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do amounts on dates come to on the last of these dates?
   * Returns. Gives the net future value on the latest date in the list, rounded once: each amount x (1 + percent / 100)^(days until then / 365). value_at takes any other day.
   * Example: `finance.future_value_on_dates({ percent: "10", flows: "2026-01-01=-1000 2026-07-01=400 2027-01-01=800" })` gives the value "119.69".
   */
  future_value_on_dates<S extends Show = "answer">(inputs: FutureValueOnDatesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did it bring in all while I held it, with price and income?
   * Returns. Gives the return of the whole time in percent: (end - begin + income) / begin x 100. It is not a rate for a year.
   * Example: `finance.holding_return({ begin: "1000", end: "1100", income: "50" })` gives the value "15".
   */
  holding_return<S extends Show = "answer">(inputs: HoldingReturnInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much did an investment bring for the money that went in (ROI)?
   * Returns. Gives the gain in percent of the cost: (returned - cost) / cost x 100. The time plays no part.
   * Example: `finance.return_on_investment({ cost: "80000", returned: "100000" })` gives the value "25".
   */
  return_on_investment<S extends Show = "answer">(inputs: ReturnOnInvestmentInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a return of some days as a return of a year?
   * Returns. Gives the return in percent a year, up to 15 decimals. compound: ((1 + percent / 100)^(year_days / count) - 1) x 100. simple: percent x year_days / count.
   * Example: `finance.yearly_from_short({ percent: "2", count: "90", by: "compound" })` gives the value "8.362364865431264".
   */
  yearly_from_short<S extends Show = "answer">(inputs: YearlyFromShortInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are the continuous (log) returns behind a list of prices?
   * Returns. Gives the log return from the first price to the last one in percent, which is the sum of all of them. The working has each one: ln(price / price before) x 100.
   * Example: `finance.log_returns({ prices: "100 120 90 105" })` gives the value "4.8790164169432".
   */
  log_returns<S extends Show = "answer">(inputs: LogReturnsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What was the return between two valuations when money went in and out (Dietz)?
   * Returns. Gives the return of the whole time in percent, not of a year: (end - begin - F) / (begin + D) x 100, where F is the sum of the deposits. modified: D is the sum of each deposit x (days from its date to the last day) / (days from the first day to the last day). simple: D is F / 2.
   * Example: `finance.dietz_return({ begin: "100000", end: "115000", from: "2026-01-01", to: "2026-03-31", way: "modified", deposits: "2026-02-15=10000" })` gives the value "4.764453961456103".
   */
  dietz_return<S extends Show = "answer">(inputs: DietzReturnInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is left of a yearly return after fees?
   * Returns. Gives the return in percent a year after all fees, up to 15 decimals: what gives the same end with interest on interest. In all: (1 - entry) x ((1 + return) x (1 - fee))^years x (1 - exit).
   * Example: `finance.return_after_fees({ percent: "10", fee_percent: "1.5", years: "10" })` gives the value "8.35".
   */
  return_after_fees<S extends Show = "answer">(inputs: ReturnAfterFeesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is left of a yearly return after tax?
   * Returns. Gives the return in percent a year after tax, up to 15 decimals. yearly: return x (1 - tax). end: the whole gain is taxed once, so it is (G - (G - 1) x tax)^(1 / years) - 1 with G = (1 + return)^years. A loss is not taxed, and no tax comes back for it.
   * Example: `finance.return_after_tax({ percent: "10", tax_percent: "20", years: "10", taxed: "end" })` gives the value "8.56704691932634".
   */
  return_after_tax<S extends Show = "answer">(inputs: ReturnAfterTaxInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do my regular savings (such as a SIP) grow to?
   * Saving and inflation. Gives the value at the end.
   * Example: `finance.savings_plan({ payment: "5000", percent: "12", count: "120", split: "divided", when: "beginning" })` gives the value "1161695.38".
   */
  savings_plan<S extends Show = "answer">(inputs: SavingsPlanInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do my savings grow to when the payment rises every year?
   * Saving and inflation. Gives the value at the end.
   * Example: `finance.rising_savings({ payment: "5000", rise_percent: "10", percent: "12", years: "10", split: "divided", when: "beginning" })` gives the value "1687163.26".
   */
  rising_savings<S extends Show = "answer">(inputs: RisingSavingsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much must I save each time to reach a goal?
   * Saving and inflation. Gives the payment in every period.
   * Example: `finance.savings_needed({ goal: "5000000", percent: "12", count: "120", split: "divided" })` gives the value "21735.47".
   */
  savings_needed<S extends Show = "answer">(inputs: SavingsNeededInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How long does it take to reach a goal?
   * Saving and inflation. Gives the number of payments.
   * Example: `finance.payments_to_goal({ goal: "1000000", payment: "10000", percent: "10", split: "divided" })` gives the value "74".
   */
  payments_to_goal<S extends Show = "answer">(inputs: PaymentsToGoalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much can I take out each time so that the money lasts?
   * Saving and inflation. Gives the amount of each withdrawal.
   * Example: `finance.withdrawal({ amount: "5000000", percent: "8", count: "240", split: "divided" })` gives the value "41822.00".
   */
  withdrawal<S extends Show = "answer">(inputs: WithdrawalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How long does my money last?
   * Saving and inflation. Gives how many full withdrawals there are; 0 when it lasts for ever.
   * Example: `finance.how_long({ amount: "1000000", takes: "10000", percent: "7", split: "divided" })` gives the value "150".
   */
  how_long<S extends Show = "answer">(inputs: HowLongInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is left of a return after inflation?
   * Saving and inflation. Gives the return after inflation in percent.
   * Example: `finance.real_return({ percent: "12", inflation: "6" })` gives the value "5.660377358490566".
   */
  real_return<S extends Show = "answer">(inputs: RealReturnInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What will something cost after some years of inflation?
   * Saving and inflation. Gives the price after those years.
   * Example: `finance.future_cost({ amount: "100000", inflation: "6", years: "10" })` gives the value "179084.77".
   */
  future_cost<S extends Show = "answer">(inputs: FutureCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What can money that comes later buy, in the money of today?
   * Saving and inflation. Gives the value in money of today.
   * Example: `finance.todays_money({ amount: "1000000", inflation: "6", years: "10" })` gives the value "558394.78".
   */
  todays_money<S extends Show = "answer">(inputs: TodaysMoneyInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which one of payment, value now, value later, rate and number of periods belongs to the other four?
   * Time value of money. Gives the one that is left out. Money that you get is above 0 and money that you pay is below 0, so with g = 1 + percent_period / 100 this is 0: value_now x g^count + payment x (g^count - 1) / (g - 1) + value_later; with when=beginning the part with the payment is multiplied by g once more, and at a rate of 0 it is payment x count. A rate is in percent for one period, and there is no value when several rates fit or none does; when every rate fits, because the amounts cancel each other, it is refused. A number of periods can have a part, such as 22.57. Rates and numbers of periods have up to 15 decimals and are not rounded with round.
   * Example: `finance.time_value({ value_now: "100000", value_later: "0", percent_period: "1", count: "12" })` gives the value "-8884.88".
   */
  time_value<S extends Show = "answer">(inputs?: TimeValueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which rate is behind the payments of a loan or of a saving plan?
   * Time value of money. Gives the rate in percent for one period, up to 15 decimals; no value when several rates fit or none does, and a refusal when every rate fits, because the amounts cancel each other. The working also has the rate for a year in two ways: the rate of a period times the number of periods in a year, and with interest on interest.
   * Example: `finance.rate_of_payments({ amount: "100000", payment: "8884.88", count: "12", what: "loan" })` gives the value "1.000002016788125".
   */
  rate_of_payments<S extends Show = "answer">(inputs: RateOfPaymentsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How long does it take until an amount has grown to a goal?
   * Time value of money. Gives the number of years with a part of a year: ln(goal / amount) / ln(1 + percent / 100), up to 15 decimals. The working also has the first whole year in which the goal is reached.
   * Example: `finance.time_to_reach({ amount: "100000", goal: "200000", percent: "8" })` gives the value "9.006468342000596".
   */
  time_to_reach<S extends Show = "answer">(inputs: TimeToReachInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does an amount grow to when every year has its own rate?
   * Time value of money. Gives the amount at the end, rounded once. The working also has the one rate that would give the same in every year.
   * Example: `finance.growth_by_rates({ amount: "100000", rates: "8 7.5 -2 6" })` gives the value "120604.68".
   */
  growth_by_rates<S extends Show = "answer">(inputs: GrowthByRatesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a rate worth when the interest is taken off in advance, and the other way round?
   * Time value of money. Gives the other rate in percent for the same time, up to 15 decimals. Interest i is paid at the end on what was received, and a discount d is taken off at the start from what is paid back: d = i / (1 + i) and i = d / (1 - d).
   * Example: `finance.discount_rate_of({ percent: "10", known: "interest" })` gives the value "9.090909090909091".
   */
  discount_rate_of<S extends Show = "answer">(inputs: DiscountRateOfInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much simple interest is there when the rate changes on the way?
   * Time value of money. Gives the interest of all parts together, rounded once at the end. It is simple interest: no interest on interest. Each part has amount x rate / 100 x its part of a year by the day rule, counted for itself.
   * Example: `finance.interest_by_rates({ amount: "100000", rates: "2026-01-01=8 2026-07-01=8.5", from: "2026-04-01", to: "2026-10-01", rule: "act365" })` gives the value "4136.99".
   */
  interest_by_rates<S extends Show = "answer">(inputs: InterestByRatesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are equal payments in every period worth today?
   * Time value of money. Gives the value on the first day, rounded once; the working also says what the payments are worth at the end of the last period, unless that has more than 19 digits before the point.
   * Example: `finance.annuity({ payment: "10000", percent: "8", count: "120", split: "divided" })` gives the value "824214.81".
   */
  annuity<S extends Show = "answer">(inputs: AnnuityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are payments that never end worth today?
   * Time value of money. Gives the value on the first day, rounded once: payment / (i - r) with the rate i and the rise r for one period, and with when=beginning that times 1 + i. The rate must be above the rise.
   * Example: `finance.perpetuity({ payment: "5000", percent: "8", split: "divided", every: "year" })` gives the value "62500.00".
   */
  perpetuity<S extends Show = "answer">(inputs: PerpetuityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are payments worth today when each one is larger by a percentage?
   * Time value of money. Gives the value on the first day, rounded once; the working also says what the payments are worth at the end of the last period, unless that has more than 19 digits before the point. Each payment is the one before it x (1 + rise_percent / 100), and none of them is rounded. rising_savings has payments that rise once a year.
   * Example: `finance.growing_annuity({ payment: "100000", percent: "8", rise_percent: "5", count: "20", split: "divided", every: "year" })` gives the value "1435799.11".
   */
  growing_annuity<S extends Show = "answer">(inputs: GrowingAnnuityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are payments worth today when each one is larger or smaller by a fixed amount?
   * Time value of money. Gives the value on the first day, rounded once; the working also says what the payments are worth at the end of the last period, unless that has more than 19 digits before the point. No payment may fall below 0.
   * Example: `finance.stepped_annuity({ payment: "10000", percent: "8", step: "1000", count: "10", split: "divided", every: "year" })` gives the value "93077.65".
   */
  stepped_annuity<S extends Show = "answer">(inputs: SteppedAnnuityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is money worth today that comes in evenly all the time?
   * Time value of money. Gives the value on the first day, rounded once: payment x (1 - e^(-c x years)) / c with the continuous rate c, and payment x years at a rate of 0; the working also says what the money is worth at the end.
   * Example: `finance.continuous_annuity({ payment: "100000", percent: "8", years: "10", rate: "yearly" })` gives the value "697504.22".
   */
  continuous_annuity<S extends Show = "answer">(inputs: ContinuousAnnuityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are payments worth when they are made more often than interest is added, such as every month with interest every quarter?
   * Time value of money. Gives the value on the day that at asks for, rounded once.
   * Example: `finance.annuity_often({ payment: "5000", percent: "8", count: "60", added: "quarter", between: "compound", at: "end" })` gives the value "366879.59".
   */
  annuity_often<S extends Show = "answer">(inputs: AnnuityOftenInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which one payment settles several debts that are due at different times?
   * Time value of money. Gives the missing payment, rounded once: all that is owed less all that is paid, each amount brought to the period settle_at with interest on interest, forward or back. Below 0 more is paid than owed, and that much comes back.
   * Example: `finance.equation_of_value({ owed: "0=10000;4=20000", percent_period: "2", settle_at: "2", paid: "1=5000" })` gives the value "24527.38".
   */
  equation_of_value<S extends Show = "answer">(inputs: EquationOfValueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are amounts on different dates worth on any day that I choose?
   * Time value of money. Gives the value on that day, rounded once: each amount x (1 + percent / 100)^(days / 365), with the days from its own date to that day, which are below 0 for amounts that come later. All amounts count, those before the day and those after it.
   * Example: `finance.value_at({ percent: "8", flows: "2026-01-01=100000 2028-01-01=100000", on: "2027-01-01" })` gives the value "200592.59".
   */
  value_at<S extends Show = "answer">(inputs: ValueAtInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do prices become an index with a base year?
   * Prices over time. Gives the index number of the last period: price / price of the base period x base_value. The table has all periods, each one with its change against the one before in percent, worked out from the prices.
   * Example: `finance.price_index({ prices: "2022=50;2023=52;2024=56", base: "2022" })` gives the value "112".
   */
  price_index<S extends Show = "answer">(inputs: PriceIndexInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do index numbers look with another base year?
   * Prices over time. Gives the index number of the last period on the new base: number x base_value / number of the new base period. The table has all periods, each one with its change against the one before in percent, which stays as it was.
   * Example: `finance.rebase_index({ numbers: "2022=110;2023=121;2024=132", base: "2023" })` gives the value "109.090909090909091".
   */
  rebase_index<S extends Show = "answer">(inputs: RebaseIndexInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * By how much did the price of a whole basket of goods change?
   * Prices over time. Gives the index, where 100 means no change. laspeyres: all prices now x quantities before / all prices before x quantities before x 100. paasche: the same with the quantities now. fisher: the root of the two multiplied.
   * Example: `finance.basket_index({ goods: "Rice=40=50=10=8;Milk=50=55=20=22", by: "laspeyres" })` gives the value "114.285714285714286".
   */
  basket_index<S extends Show = "answer">(inputs: BasketIndexInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What was the inflation a year between two dates?
   * Prices over time. Gives the inflation in percent a year, with interest on interest: ((end / begin)^(12 / months) - 1) x 100. The months are counted from the month of the first date to the month of the last one, because price indexes come out by the month; the days play no part. The working also has the inflation of the whole time.
   * Example: `finance.inflation_rate({ begin: "150", end: "180", from: "2021-06-01", to: "2025-06-01" })` gives the value "4.663513939210556".
   */
  inflation_rate<S extends Show = "answer">(inputs: InflationRateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a price such as 101.16, where 16 means 16 parts of 32, as a decimal number?
   * Prices over time. Gives the price as a decimal number: the digits after the point are divided by parts. They are read with as many digits as parts - 1 has, so with 32 parts 1.02 is 1 and 2/32, 1.1 is 1 and 10/32, and 1.025 is 1 and 2.5/32.
   * Example: `finance.price_from_fraction({ price: "101.16", parts: "32" })` gives the value "101.5".
   */
  price_from_fraction<S extends Show = "answer">(inputs: PriceFromFractionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How is a decimal price written with a fraction, such as 101.5 as 101.16 with 32 parts?
   * Prices over time. Gives the price with the number of parts behind the point, written with as many digits as parts - 1 has: with 32 parts 1.0625 is 1.02. It is not rounded to whole parts, so 1.01 is 1.0032, which means 0.32 of 32 parts.
   * Example: `finance.price_to_fraction({ price: "101.5", parts: "32" })` gives the value "101.16".
   */
  price_to_fraction<S extends Show = "answer">(inputs: PriceToFractionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many working days lie between two dates?
   * Working days and coupon dates. Gives the number of days that are no weekend and no holiday. The first day counts, and the last one too unless last_counts is no.
   * Example: `finance.working_days({ from: "2026-01-01", to: "2026-01-31", weekend: "saturday sunday", holidays: "2026-01-01 2026-01-26" })` gives the value "20".
   */
  working_days<S extends Show = "answer">(inputs: WorkingDaysInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which day is so many working days later, or earlier?
   * Working days and coupon dates. Gives the date. The first day itself never counts, so 1 is the next working day after it. With 0 it is the first day itself, whatever day that is. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.
   * Example: `finance.add_working_days({ from: "2026-01-23", count: "5", weekend: "saturday sunday", holidays: "2026-01-26" })` gives the value "2026-02-02".
   */
  add_working_days<S extends Show = "answer">(inputs: AddWorkingDaysInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * On which working day is something due when its date is a holiday?
   * Working days and coupon dates. Gives the date. A date that is a working day stays as it is. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.
   * Example: `finance.business_day({ on: "2026-01-31", roll: "modified-following", weekend: "saturday sunday" })` gives the value "2026-01-30".
   */
  business_day<S extends Show = "answer">(inputs: BusinessDayInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which date is so many days, weeks, months or years later, or earlier?
   * Working days and coupon dates. Gives the date. The first day does not count, so 1 day after 31 January is 1 February. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.
   * Example: `finance.date_after({ from: "2026-01-31", count: "90" })` gives the value "2026-05-01".
   */
  date_after<S extends Show = "answer">(inputs: DateAfterInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which day of the week is a date?
   * Working days and coupon dates. Gives a number from 1 for Monday to 7 for Sunday, as WEEKDAY(date, 2) in a spreadsheet; the working has the name.
   * Example: `finance.day_of_week({ on: "2026-01-26" })` gives the value "1".
   */
  day_of_week<S extends Show = "answer">(inputs: DayOfWeekInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * In which financial year, quarter and month does a day lie?
   * Working days and coupon dates. Gives the first day of the financial year, as a date. The working has its last day, its number of days, and which quarter, month and day of the year it is. A month of the year begins on the day of the month on which the year begins. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.
   * Example: `finance.financial_year({ on: "2026-02-10", start_month: "4" })` gives the value "2025-04-01".
   */
  financial_year<S extends Show = "answer">(inputs: FinancialYearInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * On which days do the months or quarters of a financial year begin and end?
   * Working days and coupon dates. Gives the number of days of the year. The table has each period with its first day, its last day and its number of days.
   * Example: `finance.periods_of_year({ first: "2026-04-01", every: "quarter" })` gives the value "365".
   */
  periods_of_year<S extends Show = "answer">(inputs: PeriodsOfYearInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * When was the last coupon of a bond, and when is the next one?
   * Working days and coupon dates. Gives the date of the next coupon after the day settle (COUPNCD), or with which=last the one on or before it (COUPPCD). The text has both, and all that are still to come. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.
   * Example: `finance.coupon_dates({ settle: "2026-02-10", maturity: "2030-06-15", every: "half-year" })` gives the value "2026-06-15".
   */
  coupon_dates<S extends Show = "answer">(inputs: CouponDatesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many days of this coupon period are over, and how many are left?
   * Working days and coupon dates. Gives the number of days that which asks for. gone: from the last coupon to the day settle (COUPDAYBS). whole: the whole coupon period (COUPDAYS), which is 360 / coupons a year with the three rules of 30-day months. left: from the day settle to the next coupon (COUPDAYSNC). With the three rules of 30-day months left is never below 0. The working has all three.
   * Example: `finance.coupon_days({ settle: "2026-02-10", maturity: "2030-06-15", every: "half-year", count_by: "actual" })` gives the value "57".
   */
  coupon_days<S extends Show = "answer">(inputs: CouponDaysInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many coupons are still to come until a bond is paid back?
   * Working days and coupon dates. Gives the number of coupons after the day settle, with the last one at the maturity.
   * Example: `finance.coupon_count({ settle: "2026-02-10", maturity: "2030-06-15", every: "half-year" })` gives the value "9".
   */
  coupon_count<S extends Show = "answer">(inputs: CouponCountInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much tax is taken off when an income is only just above a limit?
   * Taxes without any country. Gives the relief, rounded: what the tax is more than tax_at_limit + (income - limit), and 0 when it is not more or when the income is not above the limit. The working also has the tax that is left to pay. So nobody pays more tax for the part above the limit than that part itself.
   * Example: `finance.marginal_relief({ income: "5100000", tax: "1471250", limit: "5000000", tax_at_limit: "1312500" })` gives the value "58750.00".
   */
  marginal_relief<S extends Show = "answer">(inputs: MarginalReliefInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a tax come to with a surcharge for high incomes and a cess on top?
   * Taxes without any country. Gives the tax with the surcharge and the cess, rounded once at the end. The surcharge is one percentage of the whole tax: that of the highest limit which the income is above. At exactly a limit, the one before it still holds. The cess is a percentage of tax and surcharge together. marginal_relief is not in it.
   * Example: `finance.surcharge({ tax: "1500000", income: "6000000", limits: "5000000=10;10000000=15", cess_percent: "4" })` gives the value "1716000.00".
   */
  surcharge<S extends Show = "answer">(inputs: SurchargeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What tax is left after credits that are used in an order?
   * Taxes without any country. Gives the tax that is still to be paid. The credits are used in the order of the list, each one until nothing of the tax or of the credit is left. The table has what is used of each one and what is left of it. A rest that is paid back does not make the value go below 0; it is a line of its own in the working.
   * Example: `finance.tax_credit({ tax: "100000", credits: "Foreign tax=30000=lost;Old credit=90000=carried;Tax paid ..." })` gives the value "0.00".
   */
  tax_credit<S extends Show = "answer">(inputs: TaxCreditInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of this year's income do losses of earlier years take away, and what is left of them?
   * Taxes without any country. Gives the income of the year after the losses. Together the losses take away most_percent of the income at most. Below 100 that limit is rounded, and at 100 it is the income itself. A loss counts up to and including its last year: one whose last year is before this year is lost and not used. What is left is carried to the next year, unless this year is the last one; then it is lost too. The table has each loss.
   * Example: `finance.losses_carried({ income: "500000", year: "2026", losses: "2018=100000=2026;2023=300000=2031;2024=400000=2032" })` gives the value "0.00".
   */
  losses_carried<S extends Show = "answer">(inputs: LossesCarriedInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a fee that grows in steps with the amount?
   * Taxes without any country. Gives the fee, rounded: the fixed amount of the step in which the amount lies, and its percentage. A step holds for amounts above its start, up to and including the start of the next one. An amount of 0 is in the first step.
   * Example: `finance.stepped_fee({ amount: "750000", steps: "0=1000=0;100000=1000=1;500000=5000=0.5" })` gives the value "6250.00".
   */
  stepped_fee<S extends Show = "answer">(inputs: SteppedFeeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the interest when every part of a month counts as a whole month?
   * Taxes without any country. Gives the interest, rounded: amount x percent_month / 100 x months. It is simple interest. dates: the smallest number of months with which the date from, moved on by so many months, is not before the date to; a day that a month does not have becomes its last day, and from 15 January to 15 February is 1 month and to 16 February 2. calendar: the months from that of from to that of to, both counted. When from and to are the same day, it is 0 in both ways.
   * Example: `finance.interest_by_months({ amount: "50000", percent_month: "1", from: "2026-07-31", to: "2026-10-05", month: "dates" })` gives the value "1500.00".
   */
  interest_by_months<S extends Show = "answer">(inputs: InterestByMonthsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does it cost when something is handed in or paid so many days late?
   * Taxes without any country. Gives the fee: a_day x days late, and not more than most. The day on which it was due is not late, and the day on which it is done is. The first free_days days late cost nothing. When it is done in time, the fee is 0. It is not rounded.
   * Example: `finance.late_fee({ a_day: "200", due: "2026-07-31", done: "2026-09-15", most: "5000" })` gives the value "5000".
   */
  late_fee<S extends Show = "answer">(inputs: LateFeeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the tax when it must be a part of the profit at least?
   * Taxes without any country. Gives the tax to pay: the larger one of the normal tax and profit x percent / 100; the second one is rounded before the two are compared, and the normal tax is never rounded. The working also says how much more than the normal tax it is, which many laws give back as a credit in later years.
   * Example: `finance.minimum_tax({ tax: "900000", profit: "8000000", percent: "15" })` gives the value "1200000.00".
   */
  minimum_tax<S extends Show = "answer">(inputs: MinimumTaxInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much tax must be paid on each date of the year?
   * Taxes without any country. Gives all parts together. The table has each date with the percentage that must be paid by then, the amount in all until then, which is rounded, and the amount to pay on that date, which is that less what was due before.
   * Example: `finance.advance_tax_plan({ tax: "100000", parts: "2026-06-15=15 2026-09-15=45 2026-12-15=75 2027-03-15=100" })` gives the value "100000.00".
   */
  advance_tax_plan<S extends Show = "answer">(inputs: AdvanceTaxPlanInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much tax is held back from a payment?
   * Taxes without any country. Gives the tax that is held back, rounded, and never more than the payment, also when rounding would make it more. Nothing is held back as long as the sum is not above the limit; at exactly the limit nothing is held back either. The sum is the payment, or with by=year the payments of the year so far and this one. Above the limit: on=all takes the percentage of the whole sum less held_before, on=this that of this payment only, and on=above that of the part of the sum above the limit less held_before. Never below 0. The working also has what is paid out.
   * Example: `finance.tax_withheld({ amount: "40000", percent: "10", limit: "50000", by: "year", paid_before: "30000" })` gives the value "7000.00".
   */
  tax_withheld<S extends Show = "answer">(inputs: TaxWithheldInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of the tax paid abroad counts against the tax at home?
   * Taxes without any country. Gives the credit, rounded: the smaller one of the tax paid abroad and the tax at home on that income, which is tax x foreign_income / income. Rounding never makes it more than the tax paid abroad. The working also has the tax that is left to pay at home and the foreign tax that gives no credit.
   * Example: `finance.foreign_tax_credit({ foreign_income: "300000", foreign_tax: "90000", income: "1500000", tax: "300000" })` gives the value "60000.00".
   */
  foreign_tax_credit<S extends Show = "answer">(inputs: ForeignTaxCreditInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which part of my income is tax, and what is the tax on the next amount that I earn?
   * Taxes without any country. Gives the average rate in percent: tax / income x 100, and 0 for an income of 0. The working also has the rate on the next amount, which is that of the slab that begins at or below the income: at exactly the start of a slab it is the rate of that slab.
   * Example: `finance.tax_rates_of({ income: "1500000", slabs: "0=0;400000=5;800000=10;1200000=15" })` gives the value "7".
   */
  tax_rates_of<S extends Show = "answer">(inputs: TaxRatesOfInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much value does an asset lose each year by a table of percentages?
   * Taxes without any country. Gives no single value; the table of the years. Each year is cost x percentage / 100, rounded. When the percentages add up to 100, the last year takes what is left, so that nothing of the cost stays. No year ever takes more than what is left.
   */
  depreciation_by_table<S extends Show = "answer">(inputs: DepreciationByTableInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * How much interest has built up since the last coupon?
   * Bonds and bills. Gives the accrued interest for a face value of 100.
   * Example: `finance.accrued_interest({ bond: "indian", maturity: "2034-10-07", coupon: "6.79", settle: "2025-07-24" })` gives the value "2.018138888888889".
   */
  accrued_interest<S extends Show = "answer">(inputs: AccruedInterestInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a bond worth at this yield?
   * Bonds and bills. Gives the quoted price for a face value of 100, without accrued interest.
   * Example: `finance.bond_price({ bond: "indian", maturity: "2034-10-07", coupon: "6.79", settle: "2025-07-24", percent: "6.4" })` gives the value "102.67".
   */
  bond_price<S extends Show = "answer">(inputs: BondPriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a bond yield at this price?
   * Bonds and bills. Gives the yield in percent a year, compounded as often as the coupon is paid.
   * Example: `finance.bond_yield({ bond: "indian", maturity: "2034-10-07", coupon: "6.79", settle: "2025-07-24", clean: "102.5" })` gives the value "6.424072073234995".
   */
  bond_yield<S extends Show = "answer">(inputs: BondYieldInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much does a bond price move when the yield moves (duration)?
   * Bonds and bills. Gives the modified duration.
   * Example: `finance.bond_risk({ bond: "indian", maturity: "2034-10-07", coupon: "6.79", settle: "2025-07-24", percent: "6.4" })` gives the value "6.67802349427476784484".
   */
  bond_risk<S extends Show = "answer">(inputs: BondRiskInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the coupon as a part of the price?
   * Bonds and bills. Gives the current yield in percent.
   * Example: `finance.current_yield({ coupon: "6.79", clean: "102.5" })` gives the value "6.624390243902439".
   */
  current_yield<S extends Show = "answer">(inputs: CurrentYieldInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does an Indian treasury bill yield at this price?
   * Bonds and bills. Gives the yield in percent a year.
   * Example: `finance.bill_yield({ price: "98.65", days_left: "91" })` gives the value "5.488935798109645".
   */
  bill_yield<S extends Show = "answer">(inputs: BillYieldInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the price of an Indian treasury bill at this yield?
   * Bonds and bills. Gives the price for a face value of 100.
   * Example: `finance.bill_price({ percent: "5.5", days_left: "91" })` gives the value "98.65".
   */
  bill_price<S extends Show = "answer">(inputs: BillPriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the discount rate of a United States treasury bill at this price?
   * Bonds and bills. Gives the discount rate in percent.
   * Example: `finance.bill_discount({ price: "98.65", days_left: "91" })` gives the value "5.340659340659341".
   */
  bill_discount<S extends Show = "answer">(inputs: BillDiscountInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the price of a United States treasury bill at this discount rate?
   * Bonds and bills. Gives the price for a face value of 100.
   * Example: `finance.bill_price_from_discount({ percent: "5.25", days_left: "91" })` gives the value "98.67".
   */
  bill_price_from_discount<S extends Show = "answer">(inputs: BillPriceFromDiscountInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much interest is paid when all of it comes at the end?
   * More about bonds. Gives the interest: amount x percent / 100 x the part of a year, rounded. Simple interest. In Excel (ACCRINTM) the rules us, act360, act365 and euro are the bases 0, 2, 3 and 4. Basis 1 is near to actact, and the two can differ when the time touches a leap year.
   * Example: `finance.interest_at_maturity({ amount: "1000", percent: "10", from: "2008-04-01", to: "2008-06-15", rule: "act365" })` gives the value "20.55".
   */
  interest_at_maturity<S extends Show = "answer">(inputs: InterestAtMaturityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a paper worth that pays all its interest at the end?
   * More about bonds. Gives the quoted price for a face value of 100, without accrued interest, rounded: (100 + coupon x T) / (1 + percent / 100 x L) - coupon x G. T, L and G are parts of a year by the rule, each one counted by itself: T from issued to maturity, L from settle to maturity, G from issued to settle. Simple interest, as PRICEMAT in Excel. The working has "accrued interest" (coupon x G), "with interest" and "price".
   * Example: `finance.price_at_maturity({ coupon: "6.1", percent: "6.1", issued: "2007-11-11", settle: "2008-02-15", maturity: "2008-04-13", rule: "us" })` gives the value "99.98".
   */
  price_at_maturity<S extends Show = "answer">(inputs: PriceAtMaturityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a paper yield that pays all its interest at the end?
   * More about bonds. Gives the yield in percent a year with simple interest: ((100 + coupon x T) / (clean + coupon x G) - 1) / L x 100. T, L and G are parts of a year by the rule, each one counted by itself: T from issued to maturity, L from settle to maturity, G from issued to settle. As YIELDMAT in Excel.
   * Example: `finance.yield_at_maturity({ coupon: "6.25", clean: "100.0123", issued: "2007-11-08", settle: "2008-03-15", maturity: "2008-11-03", rule: "us" })` gives the value "6.095433369153852".
   */
  yield_at_maturity<S extends Show = "answer">(inputs: YieldAtMaturityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a bond worth whose first coupon period is shorter or longer than the others?
   * More about bonds. Gives the quoted price for a face value of 100, without accrued interest. The dates of normal coupon periods are counted back from the maturity, also before first_coupon. Inside each normal period, days are counted from its first day by the day rule of the bond (30E/360, 30/360 or real days), and divided by the whole period (180 for a half-year, or its real days). A longer first period is cut into normal periods, and the parts are added. So the first coupon is coupon / coupons a year x (the periods from issued to first_coupon), and the accrued interest the same from issued to settle. All payments are discounted to settle: with g = 1 + percent / 100 / coupons a year, a payment that comes n whole periods and a part p of a period later is divided by g^(n + p), or with part_period=simple by g^n x (1 + (g - 1) x p). The bond kind indian and part_period=end give interest on interest here, because more than one payment is left. As ODDFPRICE in Excel. The working has "first coupon", "accrued interest" and "with interest".
   * Example: `finance.odd_first_price({ bond: "own", every: "half-year", days: "actual", part_period: "compound", maturity: "2021-03-01", coupon: "7.85", settle: "2008-11-11", issued: "2008-10-15", first_coupon: "2009-03-01", percent: "6.25" })` gives the value "113.60".
   */
  odd_first_price<S extends Show = "answer">(inputs: OddFirstPriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a bond yield whose first coupon period is shorter or longer than the others?
   * More about bonds. Gives the yield in percent a year, compounded as often as the coupon is paid: the one at which odd_first_price, before rounding, gives this price. As ODDFYIELD in Excel.
   * Example: `finance.odd_first_yield({ bond: "own", every: "half-year", days: "bond", part_period: "compound", maturity: "2021-03-01", coupon: "5.75", settle: "2008-11-11", issued: "2008-10-15", first_coupon: "2009-03-01", clean: "84.5" })` gives the value "7.724554159781739".
   */
  odd_first_yield<S extends Show = "answer">(inputs: OddFirstYieldInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a bond worth whose last coupon period is shorter or longer than the others?
   * More about bonds. Gives the quoted price for a face value of 100, without accrued interest. Normal coupon periods are counted on from last_coupon. Inside each of them, days are counted from its first day by the day rule of the bond, and divided by the whole period (180 for a half-year, or its real days). The parts are added. So the last payment is 100 + coupon / coupons a year x (the periods from last_coupon to maturity), and the accrued interest is the same from last_coupon to settle. With p = the periods from settle to maturity, which are the periods from last_coupon to maturity less those from last_coupon to settle, and i = percent / 100 / coupons a year, the last payment is divided by 1 + i x p, because only one payment is left. Spreadsheets do it like this (ODDLPRICE). Only with part_period=compound it is divided by (1 + i)^p. The working has "last payment", "accrued interest" and "with interest".
   * Example: `finance.odd_last_price({ bond: "own", every: "half-year", days: "bond", part_period: "end", maturity: "2008-06-15", coupon: "3.75", settle: "2008-02-07", last_coupon: "2007-10-15", percent: "4.05" })` gives the value "99.88".
   */
  odd_last_price<S extends Show = "answer">(inputs: OddLastPriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a bond yield whose last coupon period is shorter or longer than the others?
   * More about bonds. Gives the yield in percent a year: the one at which odd_last_price, before rounding, gives this price. With simple interest: (last payment / (clean + accrued interest) - 1) / p x coupons a year x 100, where p is the number of periods from settle to maturity. As ODDLYIELD in Excel.
   * Example: `finance.odd_last_yield({ bond: "own", every: "half-year", days: "bond", part_period: "end", maturity: "2008-06-15", coupon: "3.75", settle: "2008-04-20", last_coupon: "2007-12-24", clean: "99.875" })` gives the value "4.519223562916887".
   */
  odd_last_yield<S extends Show = "answer">(inputs: OddLastYieldInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a United States treasury bill yield when it is compared with a bond?
   * More about bonds. Gives the bond-equivalent yield in percent a year. The price is P = 100 - percent x days_left / 360. Up to half a year (days_left x 2 is not more than year_days) it is (100 - P) / P x year_days / days_left x 100. For more days a bond would pay a coupon in between, so it is the i with P x (1 + i / 2) x (1 + i x (days_left / year_days - 1/2)) = 100, in percent. As TBILLEQ in Excel and as the US Treasury works it out.
   * Example: `finance.bill_bond_yield({ percent: "9.14", days_left: "62" })` gives the value "9.415149356594302".
   */
  bill_bond_yield<S extends Show = "answer">(inputs: BillBondYieldInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much do I get at the end for money put into a paper that is sold at a discount?
   * More about bonds. Gives the amount at the end, rounded: amount / (1 - percent / 100 x the part of a year). The discount is a part of the amount at the end, and not of what is paid in. As RECEIVED in Excel.
   * Example: `finance.received_at_maturity({ amount: "1000000", percent: "5.75", from: "2008-02-15", to: "2008-05-15", rule: "act360" })` gives the value "1014584.65".
   */
  received_at_maturity<S extends Show = "answer">(inputs: ReceivedAtMaturityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which rate did I earn on a paper that was bought and held to the end?
   * More about bonds. Gives the rate in percent a year with simple interest: (received / amount - 1) / the part of a year x 100. As INTRATE in Excel.
   * Example: `finance.invested_rate({ amount: "1000000", received: "1014420", from: "2008-02-15", to: "2008-05-15", rule: "act360" })` gives the value "5.768".
   */
  invested_rate<S extends Show = "answer">(inputs: InvestedRateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * By how much does a bond price move when the yield moves, from duration and convexity?
   * More about bonds. Gives the change of the price in percent: -duration x points + convexity x points x points / 200. This is near the truth for small moves only. The working has "from duration", "from convexity" (both in percent), "change" (the value), and "new price" (price x (1 + change / 100), not rounded).
   * Example: `finance.bond_price_change({ duration: "6.68", convexity: "55", points: "1" })` gives the value "-6.405".
   */
  bond_price_change<S extends Show = "answer">(inputs: BondPriceChangeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * After how many years does money come back on average (duration of any payments)?
   * More about bonds. Gives Macaulay's duration in years: the years of each payment, weighted with its worth today, which is amount / (1 + percent / 100 / m)^(m x years), where m is how often interest is added in a year, or amount x e^(-percent / 100 x years) with continuous. The table "Payments" has the columns years, amount, worth today and share in percent, and a last row total. The working has "worth today", "duration", "modified duration" (duration / (1 + percent / 100 / m), or the duration itself with continuous) and "convexity" (the average of years x (years + 1 / m), weighted in the same way, / (1 + percent / 100 / m)^2, or of years x years with continuous).
   * Example: `finance.duration_of_flows({ flows: "1=100;2=100;3=1100", percent: "8" })` gives the value "2.742360188428554".
   */
  duration_of_flows<S extends Show = "answer">(inputs: DurationOfFlowsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much money do I lose when the yield rises by one basis point (0.01 points)?
   * More about bonds. Gives the money that is lost when the yield rises by points, and won when it falls by as much: amount x duration x points / 100, rounded. The working also has "money duration" (amount x duration), which is 100 times what one percentage point costs.
   * Example: `finance.basis_point_value({ amount: "10000000", duration: "6.68" })` gives the value "6680".
   */
  basis_point_value<S extends Show = "answer">(inputs: BasisPointValueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the duration of several bonds together?
   * More about bonds. Gives the average of the durations, weighted with what each bond is worth. It fits when all yields move by the same points. The table "Bonds" has the columns name, amount, share (in percent), duration and part (share / 100 x duration), and a last row total. The working has "amount" (the total) and "duration"; when every bond has a convexity, also "convexity", weighted in the same way.
   * Example: `finance.portfolio_duration({ bonds: "Short=400000=1.9;Long=600000=7.2" })` gives the value "5.08".
   */
  portfolio_duration<S extends Show = "answer">(inputs: PortfolioDurationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a bond yield when the company pays it back early (yield to call)?
   * More about bonds. Gives the yield in percent a year, compounded as often as the coupon is paid: as bond_yield, but the bond ends on called, and then call_price is paid with the coupon of that day. part_period=end and the kind indian use simple interest when called is the next coupon day.
   * Example: `finance.yield_to_call({ bond: "own", every: "half-year", days: "bond", part_period: "compound", maturity: "2036-01-01", coupon: "8", settle: "2026-01-01", clean: "105", called: "2031-01-01", call_price: "103" })` gives the value "7.296537237851473".
   */
  yield_to_call<S extends Show = "answer">(inputs: YieldToCallInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the least that a bond can yield when the company may pay it back early (yield to worst)?
   * More about bonds. Gives the lowest of all yields in percent a year: to each call, as yield_to_call, and to the maturity at 100, as bond_yield. The table "Yields" has the columns date, paid back and yield, in the order of time; the last row is the maturity.
   * Example: `finance.yield_to_worst({ bond: "own", every: "half-year", days: "bond", part_period: "compound", maturity: "2036-01-01", coupon: "8", settle: "2026-01-01", clean: "105", calls: "2029-01-01=104;2031-01-01=103;2033-01-01=101" })` gives the value "7.190829080273165".
   */
  yield_to_worst<S extends Show = "answer">(inputs: YieldToWorstInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What may I pay for a bond that can be paid back early, when I want this yield at least?
   * More about bonds. Gives the highest quoted price for a face value of 100, without accrued interest, at which every ending still yields percent or more. It is the lowest of all prices at that yield: for each call, and for the maturity at 100. The table "Prices" has the columns date, paid back and price, in the order of time; the last row is the maturity. Every price is rounded.
   * Example: `finance.callable_price({ bond: "own", every: "half-year", days: "bond", part_period: "compound", maturity: "2036-01-01", coupon: "8", settle: "2026-01-01", percent: "7", calls: "2029-01-01=104;2031-01-01=103;2033-01-01=101" })` gives the value "105.92".
   */
  callable_price<S extends Show = "answer">(inputs: CallablePriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a bond worth that pays no coupon (zero-coupon bond)?
   * More about bonds. Gives the price, rounded: amount / (1 + percent / 100 / m)^(m x years), where m is how often interest is added in a year; amount x e^(-percent / 100 x years) with continuous. The working also has "gain until the end" (amount - price) and "modified duration" (years / (1 + percent / 100 / m), or the years with continuous).
   * Example: `finance.zero_coupon({ amount: "100000", percent: "7", years: "10" })` gives the value "50256.59".
   */
  zero_coupon<S extends Show = "answer">(inputs: ZeroCouponInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a bond worth that is paid back in parts?
   * More about bonds. Gives the price of the whole bond on a coupon day, rounded. The face value is the sum of parts. Each payment is the part and the interest on what was still owed: owed x coupon / 100 / m, where m is how many coupons a year has. It is divided by (1 + percent / 100 / m)^number. Only the price is rounded. The table "Payments" has the columns number, owed (before the payment), interest, part, payment and worth today. The working has "price" and "average life" in years: each part weighted with its years, number / m.
   * Example: `finance.amortising_bond({ parts: "25000 25000 25000 25000", coupon: "8", percent: "7", every: "year" })` gives the value "102188.53".
   */
  amortising_bond<S extends Show = "answer">(inputs: AmortisingBondInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a floating-rate note worth?
   * More about bonds. Gives the price for a face value of 100 on a coupon day, rounded. The reference rate is taken to stay as it is: every coupon is (reference + margin) / m and every payment is divided by (1 + (reference + wanted_margin) / 100 / m)^number, where m is how many coupons a year has. When next_percent is given, the next coupon is next_percent / m instead. So at margin = wanted_margin the price is 100. The working has "coupon", "rate per period" and "price".
   * Example: `finance.floating_note({ reference: "5", margin: "0.5", wanted_margin: "0.75", count: "20", every: "quarter" })` gives the value "98.92".
   */
  floating_note<S extends Show = "answer">(inputs: FloatingNoteInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do I pay for a bond that is linked to prices (inflation-linked bond)?
   * More about bonds. Gives what the buyer pays for a first face value of 100, with accrued interest, rounded: (real price + accrued interest) x index ratio. The real price is that of bond_price at the real yield, without rounding. The index ratio is index_now / index_begin, rounded by ratio_round. The working has "index ratio", "real price", "accrued interest" (real), "quoted price with inflation" (real price x index ratio), "face value now" (100 x index ratio) and "next coupon now" (coupon / coupons a year x index ratio, at the index of today). Many of these bonds pay back at least 100 when prices have fallen; that right is not in the price.
   * Example: `finance.inflation_bond({ bond: "own", every: "half-year", days: "actual", part_period: "compound", maturity: "2036-01-15", coupon: "2", settle: "2026-04-15", percent: "1.8", index_begin: "300", index_now: "330" })` gives the value "112.51".
   */
  inflation_bond<S extends Show = "answer">(inputs: InflationBondInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a bond worth that is never paid back (perpetual bond)?
   * More about bonds. Gives the price on a coupon day, rounded: amount x coupon / percent. The coupon and the yield are for the same periods, so how often it pays does not change the price. The working also has "interest a year" (amount x coupon / 100) and "modified duration" (100 / percent).
   * Example: `finance.perpetual_bond({ amount: "1000", coupon: "8", percent: "9.5" })` gives the value "842.11".
   */
  perpetual_bond<S extends Show = "answer">(inputs: PerpetualBondInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a preference share worth?
   * More about bonds. Gives the worth today of its dividends, and of what is paid back, rounded. With D = amount x dividend_percent / 100, paid at the end of every year, and i = percent / 100: without years it is D / i. With years it is D x (1 - (1 + i)^-years) / i + paid_back / (1 + i)^years. The next dividend comes in a year.
   * Example: `finance.preference_share({ amount: "100", dividend_percent: "9", percent: "10", years: "5", paid_back: "105" })` gives the value "99.31".
   */
  preference_share<S extends Show = "answer">(inputs: PreferenceShareInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * At what value does a bond stand in the books over time?
   * More about bonds. Gives the book value after the coupon number after. The first book value is the price at percent, rounded: the coupons and amount, each divided by (1 + percent / 100 / m)^number, where m is how many coupons a year has. The coupon amount x coupon / 100 / m is rounded too. effective: the interest of each period is the book value x percent / 100 / m, rounded, and the book value changes by interest - coupon. straight: the book value changes by the same sum each time, (amount - first book value) / count, rounded, and the interest is the coupon + that sum. In the last period the book value becomes amount exactly, and the interest takes the rest. The table "Book value" has the columns number, before, interest, coupon, change and after. The working has "first book value", "coupon" and "book value".
   * Example: `finance.bond_book_value({ amount: "1000000", coupon: "8", percent: "9", count: "10", after: "4" })` gives the value "974210.64".
   */
  bond_book_value<S extends Show = "answer">(inputs: BondBookValueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Where does the return of a bond come from: coupons, interest on them, or its price?
   * More about bonds. Gives the whole gain in money for a face value of 100, rounded. Bought and sold on coupon days. coupons: count x coupon / m, where m is how many coupons a year has. interest on coupons: what the coupons have grown to on the last day, each one put away at reinvest_percent / 100 / m a period, less the coupons. price: sold - price. Each one is rounded, and the gain is their sum. The table "Sources" has the rows coupons, interest on coupons, price and total, with the columns source, money and share (in percent of the gain; empty when the gain is not above 0).
   * Example: `finance.bond_return_sources({ price: "95", coupon: "8", reinvest_percent: "6", sold: "100", count: "10" })` gives the value "50.86".
   */
  bond_return_sources<S extends Show = "answer">(inputs: BondReturnSourcesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did I earn on a bond that I held for a while?
   * More about bonds. Gives the return for the whole time in percent: (sold_clean + accrued interest then + coupons in between) / (clean + accrued interest at the start) x 100 - 100. settle is the day of the purchase. The coupons after settle up to sold_on count, that of sold_on too, and no interest on them. Accrued interest is counted as accrued_interest does it, and it is 0 on a coupon day. When sold_on is the maturity, sold_clean is what is paid back for 100. The working has "paid", "coupons", "received", "return" and "return a year" (return x 365 / real days, without interest on interest).
   * Example: `finance.bond_holding_return({ bond: "indian", maturity: "2034-10-07", coupon: "6.79", settle: "2025-07-24", clean: "102.5", sold_on: "2026-07-24", sold_clean: "103.1" })` gives the value "7.070543045027006".
   */
  bond_holding_return<S extends Show = "answer">(inputs: BondHoldingReturnInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a bond earn a year when the coupons are put away at another rate (total return)?
   * More about bonds. Gives the return in percent a year, compounded as often as the coupon is paid: ((money at the end / price)^(1 / count) - 1) x m x 100, where m is how many coupons a year has. The money at the end is sold and all coupons, each one grown at reinvest_percent / 100 / m a period from its day to the last day. Bought and sold on coupon days. The working has "coupons at the end", "money at the end", "return" and "once a year" (the same return compounded once a year).
   * Example: `finance.bond_total_return({ price: "95", coupon: "8", reinvest_percent: "6", sold: "100", count: "10" })` gives the value "8.761265714588335".
   */
  bond_total_return<S extends Show = "answer">(inputs: BondTotalReturnInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a bond worth at least that can be changed into shares (convertible bond)?
   * More about bonds. Gives the larger one of two values, on a coupon day: the bond value (coupons and amount, discounted with (1 + percent / 100 / m)^number, where m is how many coupons a year has) and the conversion value (shares x share_price). Both are rounded. The right to wait and choose later is worth more on top; no option model is in this number. The working has "bond value", "conversion value", "least value", "conversion price" (amount / shares), "price paid for a share" (price / shares), "premium over conversion value" and "premium over bond value" (both (price - value) / value, in percent). With a dividend, and when it is less than the coupon, also "years to earn the premium back": (price - conversion value) / (amount x coupon / 100 - shares x dividend).
   * Example: `finance.convertible_bond({ amount: "1000", coupon: "5", percent: "8", count: "20", shares: "25", share_price: "36", price: "1050", dividend: "0.8" })` gives the value "900.00".
   */
  convertible_bond<S extends Show = "answer">(inputs: ConvertibleBondInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Is it worth it to call back our bond and to borrow again at a lower rate (refunding)?
   * More about bonds. Gives what the company gains today, rounded; above 0 it is worth it. With t = tax_percent / 100. Paid now: amount x premium_percent / 100 x (1 - t), new_costs, and the interest of both bonds for the months in which both run, amount x old_percent / 1200 x overlap_months x (1 - t); less the tax saved on old costs, old_costs x t, which can be taken off at once. Saved each year for years: amount x (old_percent - new_percent) / 100 x (1 - t), and the tax on new_costs / years, less the tax on old_costs / years, which is lost. The yearly saving comes at the end of each year and is discounted with new_percent x (1 - t), the cost of the new bond after tax. Both bonds have the same amount and end on the same day. The working has "paid now", "saved each year", "worth of the savings" and "gain". Nothing but the gain is rounded.
   * Example: `finance.refunding({ amount: "60000000", old_percent: "15", new_percent: "12", years: "20", premium_percent: "10", new_costs: "2650000", old_costs: "2400000", tax_percent: "40", overlap_months: "1" })` gives the value "5577973.95".
   */
  refunding<S extends Show = "answer">(inputs: RefundingInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How strongly does a price move when the payments themselves can change (effective duration)?
   * More about bonds. Gives the effective duration: (price_down - price_up) / (2 x price x points / 100). The three prices come from a model that knows how the payments change, such as calls. The working also has "effective convexity": (price_down + price_up - 2 x price) / (price x (points / 100)^2).
   * Example: `finance.effective_duration({ price: "101.5", price_down: "103.2", price_up: "99.1", points: "0.5" })` gives the value "4.039408866995074".
   */
  effective_duration<S extends Show = "answer">(inputs: EffectiveDurationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How strongly does a price move when only one point of the rate curve moves (key rates)?
   * More about bonds. Gives the sum of all key rate durations, which is close to the effective duration for a move of the whole curve. For each point of the curve its rate alone is moved down and up by points, all payments are valued again as price_on_curve does it, and its key rate duration is (price when down - price when up) / (2 x price x points / 100). Rates between the points move with their neighbours, as the input between says. The table "Key rates" has the columns years, percent, price when down, price when up and duration, and a last row total. Prices are not rounded.
   * Example: `finance.key_rate_duration({ flows: "1=6;2=6;3=6;5=106", curve: "1=5;2=5.5;5=6.2" })` gives the value "4.220838483981945".
   */
  key_rate_duration<S extends Show = "answer">(inputs: KeyRateDurationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which rates for every length of time are hidden in market prices (spot rates, bootstrapping)?
   * Rates over time. Gives the spot rate of the last quote in percent. The quotes are worked through in the order of their years, and each one gives the spot rate at its years that makes its price right with the rates before it. deposit: simple interest, factor = price / (100 x (1 + percent / 100 x years)). spot: a rate that is known already, in the same compounding. bond: pays percent / m with every coupon and 100 at the end, where m is how many coupons a year has, and its price is the sum of all payments x their factors; coupons between the last known point and the end of the bond use the curve that goes to the new point. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Curve" has the columns years, factor, spot, forward and par. forward is the rate from the point before (or from today) to this one, in the same compounding: with n = how often interest is added, ((factor before / factor)^(1 / (n x years between)) - 1) x n x 100. par is the coupon at which a bond of these years costs 100, as par_rate gives it; it is empty when the years are no whole number of coupons. Nothing is rounded.
   * Example: `finance.rate_curve({ quotes: "deposit=0.5=5;bond=1=5.4;bond=1.5=5.6;bond=2=6=100.3" })` gives the value "5.943238849703556".
   */
  rate_curve<S extends Show = "answer">(inputs: RateCurveInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which rate for a later time is hidden in the rates of today (forward rate)?
   * Rates over time. Gives the forward rate in percent a year from after years_from to after years_to, in the same compounding as the curve: with n = how often interest is added, ((factor at years_from / factor at years_to)^(1 / (n x (years_to - years_from))) - 1) x n x 100, or ln(factor at years_from / factor at years_to) / (years_to - years_from) x 100 with continuous. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The working also has the two spot rates and the two factors.
   * Example: `finance.forward_rate({ curve: "1=5;2=6", years_from: "1", years_to: "2" })` gives the value "7.00952380952381".
   */
  forward_rate<S extends Show = "answer">(inputs: ForwardRateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which coupon must a new bond pay so that it costs exactly 100 (par rate)?
   * Rates over time. Gives the coupon in percent a year: m x (1 - last factor) / (the sum of the factors at all coupons) x 100, where m is how many coupons a year has. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous.
   * Example: `finance.par_rate({ curve: "1=5;2=6;3=6.5", years: "3", every: "year" })` gives the value "6.447052683200185".
   */
  par_rate<S extends Show = "answer">(inputs: ParRateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are payments worth today when each time has its own rate?
   * Rates over time. Gives the worth today, rounded: the sum of amount x factor. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous; the rate is that of the curve at t, with spread added. The table "Payments" has the columns years, amount, rate (with the spread), factor and worth today.
   * Example: `finance.price_on_curve({ flows: "1=6;2=6;3=106", curve: "1=5;2=6;3=6.5" })` gives the value "98.81".
   */
  price_on_curve<S extends Show = "answer">(inputs: PriceOnCurveInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the rate between two points of a rate curve?
   * Rates over time. Gives the spot rate at years in percent a year. With between=rates it lies on a straight line between the two points next to it. With between=factors the logarithm of the discount factor lies on a straight line, and the rate follows from it. Before the first point and after the last one the rate is that of the nearest point. The working also has "factor", the discount factor. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous.
   * Example: `finance.curve_rate({ curve: "1=5;2=6;5=7", years: "3" })` gives the value "6.333333333333333".
   */
  curve_rate<S extends Show = "answer">(inputs: CurveRateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * By how much does a bond yield more than a curve of safe rates (spread over the curve)?
   * Rates over time. Gives the spread in percentage points that must be added to every rate of the curve so that the payments are worth price: the one at which price_on_curve, before rounding, gives this price. No payment may be below 0, so there is only one. It is searched between -50 and 1000 points.
   * Example: `finance.curve_spread({ flows: "1=6;2=6;3=106", price: "97", curve: "1=5;2=6;3=6.5" })` gives the value "0.696394493342342".
   */
  curve_spread<S extends Show = "answer">(inputs: CurveSpreadInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is an interest rate swap worth, and which fixed rate would be fair?
   * Rates over time. Gives what the swap is worth today for the one who asks, rounded, on a day of payment: the fixed side less the floating side for side=gets_fixed, and the other way round for pays_fixed. Both sides pay on the same days. Fixed: amount x percent / 100 / m; floating: amount x the forward rate / 100 / m, or float_percent for the next payment when it is given. The forward rate of a period is (factor at its start / factor at its end - 1) x m x 100, where m is how many payments a year has. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Payments" has the columns years, factor, fixed, forward (in percent), floating and worth (the worth today of this payment to the one who asks). The working has "fixed side", "floating side", "worth" and "fair rate": the fixed rate in percent at which the swap is worth 0. Only the worth is rounded.
   * Example: `finance.interest_swap({ amount: "10000000", percent: "6", side: "pays_fixed", years: "3", curve: "1=5;2=6;3=6.5", every: "year" })` gives the value "119373.19".
   */
  interest_swap<S extends Show = "answer">(inputs: InterestSwapInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is paid for a forward rate agreement (FRA) when its day comes?
   * Rates over time. Gives what the one who asks gets, rounded; below 0 it is paid. It is paid at the start of the time, so it is discounted: amount x (market_percent - percent) / 100 x days / year_days / (1 + market_percent / 100 x days / year_days) for side=buyer, and the same with the other sign for seller. The working also has "difference at the end", the same before it is discounted.
   * Example: `finance.forward_rate_agreement({ amount: "10000000", percent: "6", market_percent: "6.8", days: "91", side: "buyer" })` gives the value "19880.50".
   */
  forward_rate_agreement<S extends Show = "answer">(inputs: ForwardRateAgreementInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does it cost to make sure that the rate of a loan never goes above a limit (cap)?
   * Rates over time. Gives the price of the cap today. Every period but the first one has an option of its own; the rate of the first period is known today, so nothing is paid for it. The forward rate of a period is (factor at its start / factor at its end - 1) x m x 100, where m is how many payments a year has. With F the forward rate and K the strike as parts of 1, s = volatility / 100 and T the years until the period starts: d1 = (ln(F / K) + s^2 x T / 2) / (s x T^(1/2)) and d2 = d1 - s x T^(1/2). It is paid at the end of the period. This is Black's model, and every forward rate must be above 0. Each option is rounded, and the value is their sum. One option (caplet) is worth amount / m x factor at the end of the period x (F x N(d1) - K x N(d2)). The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Periods" has the columns from (years), to, forward (in percent), factor and price.
   * Example: `finance.rate_cap({ amount: "10000000", strike: "6.5", volatility: "20", years: "3", curve: "1=5;2=6;3=6.5", every: "year" })` gives the value "189011.88".
   */
  rate_cap<S extends Show = "answer">(inputs: RateCapInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does it cost to make sure that a rate never goes below a limit (floor)?
   * Rates over time. Gives the price of the floor today. Every period but the first one has an option of its own; the rate of the first period is known today, so nothing is paid for it. The forward rate of a period is (factor at its start / factor at its end - 1) x m x 100, where m is how many payments a year has. With F the forward rate and K the strike as parts of 1, s = volatility / 100 and T the years until the period starts: d1 = (ln(F / K) + s^2 x T / 2) / (s x T^(1/2)) and d2 = d1 - s x T^(1/2). It is paid at the end of the period. This is Black's model, and every forward rate must be above 0. Each option is rounded, and the value is their sum. One option (floorlet) is worth amount / m x factor at the end of the period x (K x N(-d2) - F x N(-d1)). The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Periods" has the columns from (years), to, forward (in percent), factor and price.
   * Example: `finance.rate_floor({ amount: "10000000", strike: "6.5", volatility: "20", years: "3", curve: "1=5;2=6;3=6.5", every: "year" })` gives the value "60292.87".
   */
  rate_floor<S extends Show = "answer">(inputs: RateFloorInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many interest rate futures protect a loan, and which rate do I end up with?
   * Rates over time. Gives the number of contracts: amount / contract_amount x months / contract_months, rounded by round. A borrower sells them, a lender buys them. When price_then and percent_then are given, the working also has "interest" (amount x percent_then / 100 x months / 12), "gain on futures" (contracts x contract_amount x (price_now - price_then) / 100 x contract_months / 12 for a borrower; for a lender price_then - price_now) and "rate in the end": for a borrower (interest - gain) and for a lender (interest + gain), divided by amount x months / 12, in percent a year. Prices are 100 less the rate.
   * Example: `finance.rate_futures_hedge({ amount: "20000000", months: "6", side: "borrow", price_now: "94", price_then: "92.8", percent_then: "7.1" })` gives the value "40".
   */
  rate_futures_hedge<S extends Show = "answer">(inputs: RateFuturesHedgeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which bonds do I buy so that they pay exactly what I owe, year after year (cash matching)?
   * Matching money and debts. Gives what the bonds cost together, rounded. It is worked out from the last debt back to the first one: in each period, what is owed less the coupons of the later bonds is paid by the bond that ends then, and its face value is that need / (1 + coupon / 100 / m), where m is how many periods a year has. Any face value can be bought. A bond whose end nobody needs is not bought. When the coupons of later bonds are more than what is owed, the rest is left over; it is shown, and not used for later debts. It is refused when a period needs money and no bond ends then. The table "Bonds" has the columns name, ends after, face value and cost, in the order of bonds, and a last row total. The table "Periods" has the columns period, owed, paid by bonds and left over. Only the cost of each bond is rounded, and the total is their sum.
   * Example: `finance.cash_matching({ debts: "50000 60000 70000", bonds: "A=99=5=1;B=98=5.5=2;C=97=6=3" })` gives the value "156763.16".
   */
  cash_matching<S extends Show = "answer">(inputs: CashMatchingInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Is my money protected when rates move (immunisation)?
   * Matching money and debts. Gives what the assets are worth today, not rounded. Every amount is divided by (1 + percent / 100 / n)^(n x years), where n is how often interest is added in a year, or multiplied with e^(-percent / 100 x years) with continuous. When no asset has an amount, there must be exactly two of them, and then both amounts are worked out so that worth and duration fit those of the debts; an amount below 0 is refused. The table "Sides" has the rows assets and debts, with the columns side, worth today, duration (Macaulay's, in years) and convexity (the average of years x years, weighted with the worth). The table "Assets" has the columns years, amount and worth today. The table "Tests" has the columns test and answer (yes or no), with the rows: "worth fits", "duration fits" (worth x duration of both sides), both yes when they differ by less than a millionth of the debts' number; "convexity is larger" (that of the assets, by more than a millionth); "Redington" (all three: protected against small moves); "full" (protected against a move of any size that is the same for all years: worth and duration fit, and all debts come on one day).
   * Example: `finance.immunise({ assets: "2;8", debts: "5=1000000", percent: "7" })` gives the value "712986.179483668437928".
   */
  immunise<S extends Show = "answer">(inputs: ImmuniseInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much more money than debts gets a new rate or comes due in each stretch of time (gap)?
   * Matching money and debts. Gives the gap of all stretches together: all assets less all debts. The table "Gaps" has the columns time, assets, debts, gap (assets - debts), gap so far (this gap and all before it), and ratio (assets / debts, empty when there are no debts), and a last row total, where gap so far is empty. The working has "assets", "debts", "gap", and "lowest gap so far" and "highest gap so far". These are sums only, and nothing is rounded.
   * Example: `finance.maturity_gap({ times: "up to 3 months=400=650;3 to 12 months=300=350;1 to 5 year..." })` gives the value "200".
   */
  maturity_gap<S extends Show = "answer">(inputs: MaturityGapInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a sudden move of rates do to my yearly income and to what I own?
   * Matching money and debts. Gives the change of what is owned (assets less debts), rounded. Each line changes its worth by -amount x duration x points / 100 + amount x convexity x points x points / 20000, and the income of the next 12 months by amount x points / 100 x (12 - reset_months) / 12 when it gets a new rate after reset_months, and by 0 when that is 12 or more or is left out. Debts count with the other sign. The table "Lines" has the columns name, kind, amount, change of income and change of worth, and a last row total, where the amount is assets less debts. Each cell is rounded, and the totals are their sums. The working has "change of income" and "change of worth", and when assets less debts is above 0 also "change of worth in percent" of it.
   * Example: `finance.rate_shock({ lines: "Loans=asset=8000000=3.2=3;Bonds=asset=2000000=5.5;Deposit...", points: "2" })` gives the value "-534000.00".
   */
  rate_shock<S extends Show = "answer">(inputs: RateShockInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does a lease stand in the books (IFRS 16)?
   * Leases and depreciation. Gives the lease liability on the first day.
   * Example: `finance.lease({ payments: "120000 120000 120000 120000 120000", percent: "9", split: "divided", asset_periods: "5", every: "year", when: "beginning" })` gives the value "388766.39".
   */
  lease<S extends Show = "answer">(inputs: LeaseInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What happens to a lease when its length or its payments change?
   * Leases and depreciation. Gives the lease liability after the change.
   * Example: `finance.lease_change({ payments: "120000 120000 120000", percent: "9", split: "divided", asset_periods: "3", after: "2", new_payments: "130000 130000 130000", change: "longer", new_asset_periods: "3", new_percent: "10", every: "year" })` gives the value "323290.76".
   */
  lease_change<S extends Show = "answer">(inputs: LeaseChangeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much value does an asset lose each year, in equal parts?
   * Leases and depreciation. Gives no single value; the table of the years.
   */
  straight_line<S extends Show = "answer">(inputs: StraightLineInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * How much value does an asset lose each year, as a percentage of what is left?
   * Leases and depreciation. Gives no single value; the table of the years.
   */
  written_down<S extends Show = "answer">(inputs: WrittenDownInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * Which yearly percentage writes an asset down to its residual value?
   * Leases and depreciation. Gives the percentage for written_down.
   * Example: `finance.rate_from_life({ cost: "100000", residual: "10000", life: "5" })` gives the value "36.904265551980675".
   */
  rate_from_life<S extends Show = "answer">(inputs: RateFromLifeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which accounts do I have, and on which side does each of them grow?
   * Books. Gives the number of accounts. The table "chart of accounts" has them in the order assets, liabilities, equity, income, expenses, and inside a kind as they were given. Each one has a number (assets from 1001, liabilities from 2001, equity from 3001, income from 4001, expenses from 5001), its kind, the side on which it grows (debit for assets and expenses, credit for the others), and the statement in which it ends (balance sheet, or profit and loss).
   * Example: `finance.account_list({ accounts: "Cash=asset;Sales=income;Capital=equity;Rent=expense" })` gives the value "4".
   */
  account_list<S extends Show = "answer">(inputs: AccountListInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Does my journal entry balance, and if not, by how much?
   * Books. Gives how far the entries are from balancing: for each entry the debits less the credits, without its sign, and all of these together. It is 0 when every entry balances. The table "entries" has one row for each entry with the columns entry, debit, credit and difference, which is debit less credit. For an entry that does not balance the working says what could be the reason: a row that is missing, a row on the wrong side (the difference is twice its amount), or two digits that changed places (the difference can be divided by 9).
   * Example: `finance.journal_entry({ entries: "2026-04-01=Cash=50000==Capital paid in;2026-04-01=Capital..." })` gives the value "0".
   */
  journal_entry<S extends Show = "answer">(inputs: JournalEntryInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is on each account after all entries, and do the books balance?
   * Books. Gives the total of the debits in the trial balance at the end, which is the same as the total of its credits. There is one table for each account, called "account NAME", with its opening balance, its entries in the order of their dates, and the running balance; the balance is counted on the side on which the account grows, so a balance below 0 stands on the unusual side. The table "trial balance" has all accounts in the order in which they were given, each with its balance in the column debit or credit, and a row total. The working has the profit so far (income less expenses), and checks that assets = liabilities + equity + profit. An entry that does not balance is refused, and so are opening balances that do not.
   * Example: `finance.ledger({ accounts: "Cash=asset=20000;Capital=equity==20000;Sales=income;Rent=...", entries: "2026-04-02=Cash=9000==Sold goods;2026-04-02=Sales==9000;2..." })` gives the value "29000".
   */
  ledger<S extends Show = "answer">(inputs: LedgerInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do the balances of all my accounts agree?
   * Books. Gives the total of the debits less the total of the credits. 0 means that they agree. An account with both a debit and a credit is netted first, so totals can be given as well as balances. The table "trial balance" has each account with its balance in the column debit or credit, and a row total. When they do not agree, the working has the numbers to look for: the difference itself (an amount booked on one side only), half of it (an amount booked on the wrong side), and whether it can be divided by 9 (two digits that changed places).
   * Example: `finance.trial_balance({ accounts: "Cash=asset=25000;Capital=equity==20000;Sales=income==9000..." })` gives the value "0".
   */
  trial_balance<S extends Show = "answer">(inputs: TrialBalanceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What goes into the sales book, the purchase book and the other registers, and what is posted from them?
   * Books. Gives all money that is posted, which is the total of the debits and the same as the total of the credits. There is a table for each register that has rows: "sales", "purchases", "sales returns", "purchase returns", "receipts" and "payments", with the columns date, party, amount, tax and total, in the order of the dates, and a row total. The table "posting" has the totals with the accounts they go to: sales: debit Customers, credit Sales and Tax on sales. Purchases: debit Purchases and Tax on purchases, credit Suppliers. Returns are the other way round, on Sales returns and Purchase returns, with their tax. Receipts: debit Bank, credit Customers. Payments: debit Suppliers, credit Bank.
   * Example: `finance.day_book({ documents: "2026-04-02=sale=Asha=10000=1800;2026-04-03=purchase=Ravi=..." })` gives the value "23880".
   */
  day_book<S extends Show = "answer">(inputs: DayBookInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What was the balance of an account after each entry?
   * Books. Gives the balance at the end. The table "balance" has each row in the order of the dates (rows of one date stay in the order in which they were given) with the balance after it. The working also has the highest and the lowest balance, with the opening one among them.
   * Example: `finance.running_balance({ opening: "1000", lines: "2026-04-02=500==Sale;2026-04-05==700=Rent" })` gives the value "800".
   */
  running_balance<S extends Show = "answer">(inputs: RunningBalanceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What was the average balance of an account?
   * Books. Gives the average balance, rounded. days: the balance at the end of each day from the first to the last day, both counted, added up and divided by the number of days. month_ends: the average of the balances at the end of each month of the calendar that ends in this time, and of the last day when no month ends on it. ends: (the balance before the first day + the balance at the end of the last day) / 2. A change counts from the end of its own day on. The time can be 100 years at most. The table "balances" has each balance with the days that it lasted.
   * Example: `finance.average_balance({ opening: "10000", changes: "2026-04-11=5000 2026-04-21=-3000", from: "2026-04-01", to: "2026-04-30" })` gives the value "12333.33".
   */
  average_balance<S extends Show = "answer">(inputs: AverageBalanceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which opening balances do I book, and which amount makes them balance?
   * Books. Gives what the account into gets so that debits and credits agree: debits less credits of everything else. Above 0 it is a credit, such as the owner's capital; below 0 it is a debit. Rows with the same account are parts of one balance and are added up, such as the open bills of one customer. Accounts of 0 are left out of the table. The table "opening entry" has each account with its balance on one side, then the account into, and a row total.
   * Example: `finance.opening_balance({ accounts: "Cash=asset=5000;Customers=asset=3000;Customers=asset=4500..." })` gives the value "10000".
   */
  opening_balance<S extends Show = "answer">(inputs: OpeningBalanceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much does the petty cash need to be full again, and what was it spent on?
   * Books. Gives the money that fills it up to its fixed amount (imprest): float less what is in the box. What is in the box is counted, or without counted it is float less all payments. The table "petty cash book" has each payment in the order of the dates. The table "entry" has the debit for each kind of cost and the credit of the petty cash; when the count shows less or more than there should be, the difference goes to "Cash short or over".
   * Example: `finance.petty_cash({ float: "5000", payments: "2026-04-02=Tea=400;2026-04-03=Post=250;2026-04-09=Tea=350", counted: "3980" })` gives the value "1020".
   */
  petty_cash<S extends Show = "answer">(inputs: PettyCashInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which entries bring my accounts up to date at the end of the year, and what is the profit then?
   * The end of a year in the books. Gives the profit after the adjustments: all income less all expenses. The table "adjusting entries" has two rows for each adjustment, the debit and the credit. The table "adjusted trial balance" has all accounts after them, the new ones at the end, and a row total. accrued_expense: debit the account, credit Accrued expenses. prepaid_expense: debit Prepaid expenses, credit the account. accrued_income: debit Accrued income, credit the account. income_in_advance: debit the account, credit Income in advance. depreciation: debit Depreciation, credit the account. bad_debt: debit Bad debts, credit the account. stock_left: debit Stock at the end, credit the account. goods_taken: debit Drawings, credit the account. An account with such a name that is in the list already is used. The accounts must balance before, and then they balance after.
   * Example: `finance.adjusting_entries({ accounts: "Cash=asset=15000;Machine=asset=20000;Capital=equity==2500...", adjustments: "accrued_expense=Rent=1000;depreciation=Machine=2000" })` gives the value "7000".
   */
  adjusting_entries<S extends Show = "answer">(inputs: AdjustingEntriesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which entries close the income and the expenses at the end of the year?
   * The end of a year in the books. Gives the profit of the year, below 0 for a loss. The table "closing entries" has the rows that take every income and expense to 0 against "Profit and loss", then the profit from there to the account capital, and then the drawings to it. The table "trial balance after closing" has the accounts that are left: assets, liabilities and equity, and a row total.
   * Example: `finance.closing_entries({ accounts: "Cash=asset=23000;Capital=equity==20000;Drawings=equity=20...", capital: "Capital", drawings: "Drawings" })` gives the value "5000".
   */
  closing_entries<S extends Show = "answer">(inputs: ClosingEntriesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which entries correct errors in the books, and what was on the suspense account?
   * The end of a year in the books. Gives the balance of the suspense account before the corrections: the credits less the debits of all that was booked wrongly, above 0 for a debit balance. It is 0 when each wrong entry balanced in itself. The table "correcting entries" has for each error and account what is right less what was booked, on the side where it is missing; what does not balance then goes to Suspense. The table "suspense account" shows that the corrections close it. When the accounts have a kind, the working says by how much the profit changes.
   * Example: `finance.correct_errors({ rows: "1=booked=Rent=540==expense;1=booked=Cash==450=asset;1=rig..." })` gives the value "-90".
   */
  correct_errors<S extends Show = "answer">(inputs: CorrectErrorsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Why does my bank show another balance than my cash book, and is everything explained?
   * The end of a year in the books. Gives what is not explained: the bank's balance less the balance that it should show. 0 means that everything fits. It should show book_balance + cheques not paid yet - deposits not seen yet + what the bank added - what the bank took + errors in the cash book - errors of the bank. The table "from the cash book to the bank" goes this way line by line. The table "right balance" has both balances after their own corrections: the cash book with what the bank added and took and with its errors, and the bank with the cheques, the deposits and its errors.
   * Example: `finance.bank_reconciliation({ book_balance: "50000", bank_balance: "54600", items: "Cheque 101=cheque_not_paid=8000;Deposit of 31 March=depos..." })` gives the value "0".
   */
  bank_reconciliation<S extends Show = "answer">(inputs: BankReconciliationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What was the profit when there are no full books?
   * The end of a year in the books. Gives the profit, below 0 for a loss: capital at the end + drawings - new capital - capital at the start, where capital is assets less liabilities. This is the way by two statements of affairs. A single amount that is missing, such as the sales on credit, comes from roll_forward. The table "statement of affairs" has everything at the start and at the end.
   * Example: `finance.incomplete_records({ items: "Cash=asset=5000=9000;Stock=asset=20000=26000;Suppliers=li...", drawings: "12000", added: "3000" })` gives the value "20000".
   */
  incomplete_records<S extends Show = "answer">(inputs: IncompleteRecordsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the surplus of a club, a trust or a society, and how does its balance sheet look?
   * The end of a year in the books. Gives the surplus: income less expenses, below 0 when there is a deficit. The table "income and expenditure" has them. The table "funds" has each fund for a purpose: what was there + its own income - its own expenses; these do not touch the surplus, but where a fund falls below 0, what is missing is charged to the surplus. The table "balance sheet" has assets, liabilities, the funds, and the general fund: at the start + to_general_fund + surplus. Without a row general_fund, the one at the start is the amount that makes the balance sheet balance. With one, the working says by how much it does not balance.
   * Example: `finance.non_profit_accounts({ items: "Subscriptions=income=50000;Salaries=expense=32000;Prizes=..." })` gives the value "18000".
   */
  non_profit_accounts<S extends Show = "answer">(inputs: NonProfitAccountsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do money received and paid become the income and the expenses of the year?
   * The end of a year in the books. Gives the surplus: all income less all expenses of the year, below 0 for a deficit. For each head: the money of the year - what was due at the start + what is due at the end + what was paid in advance at the start - what is paid in advance at the end. The same rule holds for income and for expenses. The table "income and expenditure" has each head with these numbers and the result. The working also has what goes into the balance sheet at the end: assets (income due, expenses in advance) and liabilities (expenses due, income in advance). Receipts that are capital, and the buying of assets, do not belong here.
   * Example: `finance.income_from_receipts({ heads: "Subscriptions=income=52000=3000=4000=1000=2000;Rent=expen..." })` gives the value "39000".
   */
  income_from_receipts<S extends Show = "answer">(inputs: IncomeFromReceiptsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is my profit when it is counted by what was earned, and not by when money moved?
   * The end of a year in the books. Gives the profit on the accrual basis: money received - money paid + the growth of each asset - the growth of each liability - depreciation. Assets here are open bills of customers, stock and costs paid in advance; liabilities are open bills of suppliers, costs not paid yet and income received in advance. The table "from cash to accrual" has each of them with its change and its effect on the profit.
   * Example: `finance.accrual_from_cash({ received: "500000", paid: "380000", balances: "Customers=asset=40000=55000;Stock=asset=30000=26000;Suppl...", depreciation: "10000" })` gives the value "115000".
   */
  accrual_from_cash<S extends Show = "answer">(inputs: AccrualFromCashInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does an opening balance become the closing balance, and which number is missing?
   * The end of a year in the books. Gives the one number that was left out: the opening balance, the closing balance, or the amount of one movement. opening + all movements = closing. When nothing is left out, it is what does not fit: closing less (opening + all movements), and 0 when all is well. So the sales on credit come out as the missing movement on the account of the customers. The table "roll forward" has every line with the balance after it.
   * Example: `finance.roll_forward({ movements: "Sales on credit;Money received=-90000;Returns=-2000", opening: "25000", closing: "31000" })` gives the value "98000".
   */
  roll_forward<S extends Show = "answer">(inputs: RollForwardInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do bad and doubtful customers cost this year, and what goes into the balance sheet?
   * The end of a year in the books. Gives the charge to the profit: written_off + write_off + the new provision for doubtful debts - the old one + the new provision for discounts - the old one - recovered. Below 0 it is a gain. New provision for doubtful debts: (debtors - write_off) x doubtful_percent / 100. New provision for discounts: (debtors - write_off - that provision) x discount_percent / 100. Both are rounded. The table "charge" has each part, and the table "balance sheet" has the debtors less the three.
   * Example: `finance.doubtful_debts({ debtors: "102000", doubtful_percent: "5", write_off: "2000", discount_percent: "2", written_off: "1500", old_doubtful: "4000" })` gives the value "6400.00".
   */
  doubtful_debts<S extends Show = "answer">(inputs: DoubtfulDebtsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of a payment for a longer time belongs to each month, and how much until today?
   * The end of a year in the books. Gives the part that belongs to the time until the end of the day on. The rest is paid or received in advance. The table "months" has each month of the calendar with its days, its part, and what is left after it; the row total is the amount. Each part is the rounded sum until then less the rounded sum before, so the parts add up exactly.
   * Example: `finance.spread_over_months({ amount: "12000", from: "2026-01-16", to: "2027-01-15", on: "2026-03-31", by: "months" })` gives the value "2516.13".
   */
  spread_over_months<S extends Show = "answer">(inputs: SpreadOverMonthsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a bill that comes every month or quarter add up to, with a first and a last part?
   * The end of a year in the books. Gives the total of all bills. The table "bills" has each one with its first day, its last day, its days, and its amount. A period that is not whole costs, by the input part, amount x its days / the days of the whole period, or the full amount, or nothing. Each bill is rounded for itself.
   * Example: `finance.recurring_bill({ amount: "3000", from: "2026-01-15", to: "2026-04-10" })` gives the value "8645.16".
   */
  recurring_bill<S extends Show = "answer">(inputs: RecurringBillInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did I gain or lose because the rate of another currency changed, on bills that are paid and on open ones?
   * The end of a year in the books. Gives the gain of all bills together, below 0 for a loss, in the own currency. Settled: the part that was paid x (settled_rate - rate). Not settled: the open part x (closing_rate - rate). For a payable the signs are turned round, because a higher rate costs more. Each of the two is rounded for each bill. The table "currency gains" has both for each bill, and a row total.
   * Example: `finance.currency_gain({ bills: "Bill 1=receivable=1000=83=400=84.5;Bill 2=payable=500=82.5", closing_rate: "85" })` gives the value "550.00".
   */
  currency_gain<S extends Show = "answer">(inputs: CurrencyGainInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much does each customer owe me, and how much do I owe each supplier?
   * Customers, suppliers and bills. Gives what all of them owe less what they are owed: all debits less all credits. The table "parties" has each party in the order in which it comes first, with its debits, its credits, and in the column owes_me or i_owe the difference; the row total adds up each column. A party that is both customer and supplier under one name is netted.
   * Example: `finance.party_balances({ entries: "2026-04-01=Asha=10000;2026-04-03=Ravi==6000;2026-04-09=As..." })` gives the value "0".
   */
  party_balances<S extends Show = "answer">(inputs: PartyBalancesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which bills does a payment pay, and what is still open?
   * Customers, suppliers and bills. Gives what is still open on all bills together. First each payment with a named bill goes to this bill. Then, in the order of their dates, all payments and rests go to the oldest bill that is open, and bills of one date are taken in the order of the list. A bill that is younger than the payment is paid too. The table "matches" has each payment with its bill, the amount, and chosen or oldest; the table "bills" has each bill with its amount, what was paid and what is open, and a row total; the table "payments" has what each payment has left, which is an advance.
   * Example: `finance.match_payments({ bills: "B1=2026-04-01=5000;B2=2026-04-20=3000", payments: "P1=2026-05-02=6000" })` gives the value "2000".
   */
  match_payments<S extends Show = "answer">(inputs: MatchPaymentsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many days does a customer take to pay, bill by bill?
   * Customers, suppliers and bills. Gives the average number of days from a bill to its payment over all paid bills, each one weighted by its amount: sum of amount x days / sum of amounts. The day of the bill does not count, and the day of the payment does. The working also has the plain average, and with due dates the days late on average, weighted in the same way, over the paid bills that have a due date: days from due to paid, and a payment before the due date counts as 0 days late. The table "bills" has each bill with its days and its days late. A bill without a payment does not count; with the input on, the table says how old it is.
   * Example: `finance.days_to_pay({ bills: "B1=2026-04-01=1000=2026-05-01;B2=2026-04-10=3000=2026-04-20" })` gives the value "15".
   */
  days_to_pay<S extends Show = "answer">(inputs: DaysToPayInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of an advance is used for each bill, and what is left of it?
   * Customers, suppliers and bills. Gives what is left of the advance after all bills. The bills take from it in the order of the list. Each bill takes percent of its amount, rounded, but never more than what is left; with 100 percent it takes its whole amount, which is not rounded. The table "bills" has each bill with its amount, what it takes from the advance, what is still to be paid, and the advance that is left after it.
   * Example: `finance.apply_advance({ advance: "10000", bills: "B1=6000;B2=7000", percent: "100" })` gives the value "0.00".
   */
  apply_advance<S extends Show = "answer">(inputs: ApplyAdvanceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * When is a bill of exchange due, what does the bank pay for it, and how is it booked?
   * Customers, suppliers and bills. Gives the money that the one who drew the bill gets: amount less the discount when a bank buys it, and the amount when it is kept until it is due. When it is dishonoured, it is what the one who accepted it then owes: amount + noting. Due date: drawn and count days or months later (the same day of the month, or the last day of a shorter month), and then the days of grace; holidays are not looked at. Discount: amount x discount_percent / 100 x the time from discount_on to the due date, counted by rule; it is rounded, and refused when it is more than the bill. The table "dates" has the days; the tables "books of the drawer" and "books of the acceptor" have the entries of both, from the acceptance to the end.
   * Example: `finance.bill_of_exchange({ amount: "50000", drawn: "2026-04-01", count: "3", grace: "3", discount_percent: "12", discount_on: "2026-04-04" })` gives the value "48504.11".
   */
  bill_of_exchange<S extends Show = "answer">(inputs: BillOfExchangeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * On which one day can I pay several bills, so that nobody loses interest?
   * Customers, suppliers and bills. Gives the date: the base day + the sum of amount x days from the base day, divided by the sum of the amounts. The days are rounded to a whole day, half a day up. The base day does not change the result. Bills that go the other way have a minus, and the sum must not be 0. Then the day can lie outside of the due dates, which the working notes; when it lies further outside than the whole time from the first to the last due date, it is refused, because the two sides cancel each other for the most part. The table "products" has each bill with its days and its product.
   * Example: `finance.average_due_date({ amounts: "2026-04-10=5000 2026-05-20=3000 2026-06-15=2000" })` gives the value "2026-05-05".
   */
  average_due_date<S extends Show = "answer">(inputs: AverageDueDateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the balance of a running account between two people, with interest?
   * Customers, suppliers and bills. Gives the balance at the end of the day to, with the interest: above 0 the other one owes it to me (a debit), below 0 I owe it. Interest of each row: amount x percent / 100 x the time from its date to the day to, counted by rule; the first day does not count. Debits bring interest to me, credits take it away, and it is simple interest. A row after the day to counts in the balance and its interest is taken back (red ink). Only the sum of the interest is rounded. The table "account" has each row with its days and its product, amount x days.
   * Example: `finance.account_current({ lines: "2026-01-01=10000;2026-02-15==4000;2026-03-10=2500", to: "2026-06-30", percent: "10" })` gives the value "8921.92".
   */
  account_current<S extends Show = "answer">(inputs: AccountCurrentInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does each partner get when the profit is shared, when one joins or leaves, or when the firm is closed?
   * Partners, branches and special sales. Gives depends on event. share: the profit that is left for the ratio after interest and salaries. join, change: the goodwill that moves between the partners. leave: what the firm owes to those who leave. close: the gain on the assets that are sold, realised - assets - expenses, below 0 for a loss. The table "capital accounts" has one row for each partner, with the capital before, each change, and the capital after, and a row total. Rules. share: interest on capital = capital x capital_percent / 100, and none on a capital below 0; interest on drawings = drawings x drawings_percent / 100 x drawings_months / 12, which the partner pays to the firm; the profit + interest on drawings - interest on capital - salaries is shared by share. When the profit together with the interest on drawings does not reach for interest on capital and salaries, the input short decides. The table "appropriation account" shows all this with debits and credits. join, leave, change: revaluation and reserves go to the old partners by share; goodwill x (old part - new part) goes to those whose part gets smaller, and is taken from those whose part grows; the old and the new parts are in the table "ratios", above 0 for a sacrifice and below 0 for a gain. brings is added to the capital. Goodwill itself does not stay in the books. close: the gain and the reserves are shared by share; a partner with a number in can_pay, also 0, counts as insolvent: this one pays can_pay at most and bears nothing for others, and the others bear what is missing, by the input shortfall; the last column is the money that each one gets, or pays in when it is below 0, and all of it together is the cash that is left after the liabilities. The tables "realisation account" and "cash account" show the sale and the money. Each share is rounded, and the last one that is not 0 takes what is left.
   * Example: `finance.partnership({ event: "share", partners: "Asha=100000=3==12000;Ravi=60000=2===24000", profit: "100000", capital_percent: "10", drawings_percent: "12", drawings_months: "6" })` gives the value "60720.00".
   */
  partnership<S extends Show = "answer">(inputs: PartnershipInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a firm owe to the family of a partner who died?
   * Partners, branches and special sales. Gives what the executors get: the capital - drawings + interest on the capital for the months + the part of reserves, revaluation and the insurance policy + the part of the goodwill + the part of the profit since the last balance sheet. Profit until then: profit_year x months / 12, or with sales_year and sales_until profit_year / sales_year x sales_until; only the part of it is rounded. The policy (joint life policy) brings policy - policy_in_books to all partners by share. The goodwill x share is taken from the others in the ratio in which they gain: new part less old part, where without new_share they keep their ratio. The table "capital accounts" has all partners: reserves, revaluation and the policy change all of them, goodwill too; the interest and the profit until the death are only those of the partner who died, and are booked against "Profit and loss suspense". The table "ratios" has the old and the new part of each partner. Each share is rounded, and the last one that is not 0 takes what is left.
   * Example: `finance.partner_death({ partners: "Asha=100000=3;Ravi=80000=2;Meera=60000=1", who: "Ravi", months: "3", profit_year: "120000", goodwill: "90000", reserves: "30000", policy: "60000" })` gives the value "150000.00".
   */
  partner_death<S extends Show = "answer">(inputs: PartnerDeathInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * When a firm is closed bit by bit, who gets the money each time some comes in?
   * Partners, branches and special sales. Gives what the partners lose in the end: all capitals less all that they got. Each time the liabilities are paid first, and the rest goes to the partners. surplus: those whose capital is highest for their share are paid first, until all capitals stand in the ratio of the shares (surplus capital method, also called highest relative capital). maximum_loss: each time it is assumed that no more money comes: the whole loss is shared by share, a partner whose capital would fall below 0 gets nothing, and the others bear this by their capitals at the start, as in Garner v Murray; the rest of each capital is paid out. The table "payments" has for each receipt the amount, what the liabilities get, and what each partner gets, and a row total. The table "partners" has the capital, what was paid, and the loss. Each share is rounded, and the last one that is not 0 takes what is left.
   * Example: `finance.piecemeal_payments({ partners: "Asha=50000=2;Ravi=30000=2;Meera=10000=1", liabilities: "20000", receipts: "30000 25000 20000" })` gives the value "35000.00".
   */
  piecemeal_payments<S extends Show = "answer">(inputs: PiecemealPaymentsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a company pay for a firm, and what does each partner get?
   * Partners, branches and special sales. Gives the price (purchase consideration): price when it is given, and else the assets at their agreed values less the liabilities at theirs. The table "realisation" closes the books of the firm: the assets against the liabilities and the price, and the gain or the loss with the expenses. The table "partners" has each capital, its part of the gain by share, its shares in the company, and the cash; below 0 a partner pays in. The table "books of the company" has what the company takes over, with goodwill when the price is above the net assets ("Goodwill", or "Goodwill from the price" when the firm has an account with that name already), or a capital reserve when it is below. The shares go to the partners by share, or by their capital after the gain. Each share is rounded, and the last one that is not 0 takes what is left.
   * Example: `finance.firm_to_company({ items: "Machine=asset=60000=70000;Stock=asset=30000=28000;Supplie...", partners: "Asha=40000=3;Ravi=30000=2", price: "90000", in_shares: "60000" })` gives the value "90000".
   */
  firm_to_company<S extends Show = "answer">(inputs: FirmToCompanyInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did a branch earn when the head office keeps its books?
   * Partners, branches and special sales. Gives the profit of the branch, below 0 for a loss, by one branch account in the books of the head office (debtors system): goods_back + received + what the branch has at the end - what it had at the start - goods_sent - money_sent; liabilities count the other way round. When goods are sent at a price above cost, markup_percent takes the loading out of the two stocks, the goods sent and the goods back: amount x markup_percent / (100 + markup_percent), each rounded. The table "branch account" has every line with its debit or credit, the loadings, the profit, and a row total.
   * Example: `finance.branch_accounts({ items: "Stock=stock_start=12000;Debtors=asset_start=6000;Goods=go...", markup_percent: "20" })` gives the value "28000.00".
   */
  branch_accounts<S extends Show = "answer">(inputs: BranchAccountsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does each department of a shop earn?
   * Partners, branches and special sales. Gives the profit of all departments together. For each one: sales + stock_end - stock_start - purchases = gross profit, less its own expenses and its parts of the shared costs = profit. The table "departments" has one column for each number, a row for each department, and a row total. Goods that one department gives to another one at a price above cost are not looked at. Each share is rounded, and the last one that is not 0 takes what is left.
   * Example: `finance.department_accounts({ departments: "Shoes=60000=8000=35000=6000=5000;Bags=40000=4000=22000=50...", shared: "Rent=6000=ratio=2:1;Advertising=5000=sales" })` gives the value "23000.00".
   */
  department_accounts<S extends Show = "answer">(inputs: DepartmentAccountsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do the books of a branch in another currency look in the currency of the head office?
   * Partners, branches and special sales. Gives the exchange difference that makes the trial balance agree in the own currency: debits less credits, above 0 for a gain, which is a credit. Assets and liabilities are turned at closing_rate, income and expenses at average_rate, each account rounded. An account with its own rate uses that one, such as a machine at the rate of the day on which it was bought. An account of the kind equity, such as the account of the head office, needs its own rate, or in home the amount that stands in the books of the head office; with a balance of 0 it needs neither. Accounts of 0 are left out of the table. The table "trial balance" has each account with its rate, its debit and its credit, the exchange difference, and a row total. The working also has the profit of the branch before this difference.
   * Example: `finance.foreign_branch({ accounts: "Bank=asset=5000;Machine=asset=10000==80;Head office=equit...", closing_rate: "85", average_rate: "83" })` gives the value "1000.00".
   */
  foreign_branch<S extends Show = "answer">(inputs: ForeignBranchInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do I earn on goods that an agent sells for me, and what does the agent owe me?
   * Partners, branches and special sales. Gives the profit on the consignment, below 0 for a loss: sales + goods left + goods lost - cost of the goods - sent_costs - agent_costs - selling_costs - commission - bad debts. Goods lost by accident: lost x (quantity x cost + sent_costs) / quantity; this happens on the way, before agent_costs, and what the insurance does not pay is a loss of its own and not of the consignment. Goods left: (quantity x cost + sent_costs - goods lost + agent_costs) x left / (quantity - lost - normal_loss), where left = quantity - lost - normal_loss - sold; so the goods that are good bear the normal loss. Commission: sales x (commission_percent + del_credere_percent) / 100, each rounded. Bad debts are mine when del_credere_percent is 0, and the agent's otherwise. The table "consignment account" has all lines and a row total. The table "agent's account" has what the agent owes: sales - agent_costs - selling_costs - commission - bad debts that are mine - advance.
   * Example: `finance.consignment({ quantity: "100", cost: "500", sold: "80", sales: "52000", sent_costs: "2000", agent_costs: "1000", selling_costs: "800", commission_percent: "5" })` gives the value "6200.00".
   */
  consignment<S extends Show = "answer">(inputs: ConsignmentInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did a deal that we did together bring, and who pays whom?
   * Partners, branches and special sales. Gives the profit of the deal, below 0 for a loss: all that was received + the goods that somebody kept - all that was paid - the commissions. The table "settlement" has for each one: paid + earned + the part of the profit - received - taken. Above 0 the others owe this, below 0 it is to be paid, and all of it together is 0. Each share is rounded, and the last one that is not 0 takes what is left.
   * Example: `finance.venture_account({ people: "Asha=3=50000=20000;Ravi=2=10000=65000=5000" })` gives the value "30000".
   */
  venture_account<S extends Show = "answer">(inputs: VentureAccountInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Goods are with customers who may still give them back: what is sold, and what is my stock?
   * Partners, branches and special sales. Gives the sales that count: the prices of the goods that customers kept. Goods that are still open were booked as sales when they were sent; the table "entries" takes them back: debit Sales, credit Customers at their price; and debit Stock with customers, credit Profit and loss (trading account) at their cost. Goods that came back: debit Sales, credit Customers. Cost of an item: price x 100 / (100 + markup_percent), rounded. The table "goods" has each item with its price, its state, and its cost when it is still open.
   * Example: `finance.goods_on_approval({ items: "Asha=12000=kept;Ravi=6000=open;Meera=2400=returned", markup_percent: "20" })` gives the value "12000".
   */
  goods_on_approval<S extends Show = "answer">(inputs: GoodsOnApprovalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much interest is in each instalment when I buy something on hire purchase?
   * Partners, branches and special sales. Gives all interest together: down + all instalments - cash price. With a rate, the interest of each period is what is still owed x percent / 100 / the periods in a year, rounded, and the last instalment takes what is left. Without a rate, the interest is shared by what is still to be paid in instalments before each one, as textbooks do it (equal instalments: the sum of the digits), and the last one takes the rest. Without a cash price, it is worked out from the rate: down + each instalment / (1 + rate of a period)^number, rounded. The table "instalments" has for each one what was owed, the interest, what it pays back, and what is left, and a row total.
   * Example: `finance.hire_purchase({ down: "20000", instalments: "22000 22000 22000", cash_price: "74000", every: "year" })` gives the value "12000.00".
   */
  hire_purchase<S extends Show = "answer">(inputs: HirePurchaseInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do I split a cost over cost centres, when some pay a fixed amount and the rest is shared?
   * Partners, branches and special sales. Gives the amount that is shared by the shares: amount less all fixed amounts. Each centre gets its fixed amount and its part of the rest. The parts are cut off to their places, and the smallest units that are left go to the parts that lost most by the cut, as in split_rounded. The table "cost centres" has the fixed amount, the shared one and the sum for each centre, and the row total is the amount exactly.
   * Example: `finance.split_cost_centres({ amount: "10000", centres: "Shop=50;Office=30;Store=20=1000" })` gives the value "9000".
   */
  split_cost_centres<S extends Show = "answer">(inputs: SplitCostCentresInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much does an asset lose in a year with one fixed percentage that is worked out from its life?
   * Fixed assets. Gives the depreciation of that period, rounded once at the end, as DB of Excel works it out. The rate is 1 - (residual / cost)^(1 / life), rounded to three decimals, half up. Period 1: cost x rate x months / 12. Each later period: (cost - all depreciation before) x rate. When months is below 12 there is a period life + 1, with the rate x (12 - months) / 12; with 12 months it is refused. The residual value is not met exactly, because the rate is rounded. Excel's order is cost, residual, life, period, months.
   * Example: `finance.fixed_declining({ cost: "1000000", residual: "100000", life: "6", period: "1", months: "7" })` gives the value "186083.33".
   */
  fixed_declining<S extends Show = "answer">(inputs: FixedDecliningInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much does an asset lose in a period with the double declining method?
   * Fixed assets. Gives the depreciation of that period, rounded once at the end, as DDB of Excel works it out: the smaller one of (cost - all depreciation before) x factor / life and what is still left above the residual value. A rate of factor / life above 1 counts as 1. It never changes to equal parts; variable_declining does.
   * Example: `finance.double_declining({ cost: "2400", residual: "300", life: "10", period: "1" })` gives the value "480.00".
   */
  double_declining<S extends Show = "answer">(inputs: DoubleDecliningInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much does an asset lose between two times, when the declining method changes to equal parts as soon as that is more?
   * Fixed assets. Gives the depreciation between start and end, rounded once at the end, as VDB of Excel works it out. Each whole period takes the larger one of: value x factor / life (never more than what is left above the residual value), and what is left above the residual value / periods left. Once equal parts are larger, they stay to the end. A part of a period takes the same part of that period's depreciation. With switch=no it stays with the declining method.
   * Example: `finance.variable_declining({ cost: "2400", residual: "300", life: "120", start: "6", end: "18" })` gives the value "396.31".
   */
  variable_declining<S extends Show = "answer">(inputs: VariableDecliningInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much does an asset lose in a year by the sum of the years' digits?
   * Fixed assets. Gives the depreciation of that period, rounded once at the end: (cost - residual) x (life - period + 1) / (1 + 2 + ... + life), as SYD of Excel.
   * Example: `finance.sum_of_years({ cost: "30000", residual: "7500", life: "10", period: "1" })` gives the value "4090.91".
   */
  sum_of_years<S extends Show = "answer">(inputs: SumOfYearsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much does a machine lose in value by what it makes?
   * Fixed assets. Gives the depreciation of the last period in the list; the table has all periods. Each period: units x (cost - residual) / total_units, rounded, and never more than what is left above the residual value. In the period in which all units together reach total_units, the charge is all that is left; units above that cost nothing more.
   * Example: `finance.units_of_production({ cost: "100000", residual: "10000", total_units: "90000", units: "20000 25000" })` gives the value "25000.00".
   */
  units_of_production<S extends Show = "answer">(inputs: UnitsOfProductionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much does an asset lose in a year by the French straight-line method (AMORLINC)?
   * Fixed assets. Gives the depreciation of that period, rounded once at the end. Period 0 is the one in which the asset was bought: cost x percent / 100 x the part of a year from bought to first_end. Each later period: cost x percent / 100, as long as all charges together are not more than cost - residual; the last one takes the rest, and after it there is 0. If period 0 alone is more than cost - residual, it is not cut, as in Excel. The rule actact is that of ISDA: days of a leap year over 366 and all others over 365. Basis 1 of Excel can count differently when the first period crosses a new year. Excel's order is cost, bought, first_end, residual, period, rate, basis.
   * Example: `finance.french_linear({ cost: "2400", residual: "300", percent: "15", bought: "2008-08-19", first_end: "2008-12-31", period: "1", rule: "actact" })` gives the value "360.00".
   */
  french_linear<S extends Show = "answer">(inputs: FrenchLinearInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much does an asset lose in a year by the French declining method (AMORDEGRC)?
   * Fixed assets. Gives the depreciation of that period in whole units. The life is 100 / percent years, and it decides how much faster it goes: 3 to 4 years 1.5 times, 5 to 6 years 2 times, more than 6 years 2.5 times. Other lives (below 3, or between 4 and 5) are refused, as Microsoft describes it. The rate is percent x that coefficient. Period 0: cost x rate x the part of a year from bought to first_end. Each later period: what is left x rate. Every charge is rounded half up to a whole unit before the next one. The first period after period 0 whose charge would bring the value below the residual value takes half of what is left instead, and after it there is 0. That end follows OpenOffice and LibreOffice; Excel may end in another way. The rule actact is that of ISDA: days of a leap year over 366 and all others over 365. Basis 1 of Excel can count differently when the first period crosses a new year. Excel's order is cost, bought, first_end, residual, period, rate, basis.
   * Example: `finance.french_declining({ cost: "2400", residual: "300", percent: "15", bought: "2008-08-19", first_end: "2008-12-31", period: "1", rule: "actact" })` gives the value "776".
   */
  french_declining<S extends Show = "answer">(inputs: FrenchDecliningInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much depreciation belongs to a year in which the asset was there only for a part?
   * Fixed assets. Gives the part of the yearly charge, rounded once at the end, and never more than the whole charge. What counts as the part is chosen with by.
   * Example: `finance.part_year_depreciation({ yearly: "36500", from: "2026-10-01", to: "2027-03-31", by: "days" })` gives the value "18200.00".
   */
  part_year_depreciation<S extends Show = "answer">(inputs: PartYearDepreciationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How is an asset written off when its parts have different lives (IAS 16)?
   * Fixed assets. Gives the depreciation of all parts together in that year. Each part is written off in equal yearly parts over its own life: (cost - residual) / life, rounded. The last year of a part takes what is left, and after it there is nothing more. The table has each part with its value at the end of the year.
   * Example: `finance.asset_components({ parts: "Body=6000000=600000=20;Engines=3000000=0=10;Cabin=1000000..." })` gives the value "770000.00".
   */
  asset_components<S extends Show = "answer">(inputs: AssetComponentsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much interest belongs to the cost of something that is being built (IAS 23)?
   * Fixed assets. Gives the interest that becomes a part of the cost. A loan taken only for this pays for the first spending, up to special_loan; its real interest counts in full (special_interest). What is spent above that is paid from general loans: each such amount x percent / 100 x days from its date to to / year_days. The general part is rounded once, after adding, and it is never more than most. Days are real days, and the last one does not count. Spending on to or later is refused.
   * Example: `finance.capitalised_interest({ spending: "2026-04-01=1000000 2026-10-01=2000000", percent: "10", to: "2027-03-31" })` gives the value "198904.11".
   */
  capitalised_interest<S extends Show = "answer">(inputs: CapitalisedInterestInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the depreciation after the life or the residual value of an asset was estimated anew?
   * Fixed assets. Gives the new depreciation a year in equal parts: (book value - new residual value) / years left, rounded. The book value is the cost less the old yearly charge, (cost - residual) / life rounded, for each year that has passed. The years before are not changed (IAS 8). If the new residual value is not below the book value, the charge is 0.
   * Example: `finance.changed_estimate({ cost: "100000", residual: "10000", life: "10", after: "4", years_left: "8" })` gives the value "6750.00".
   */
  changed_estimate<S extends Show = "answer">(inputs: ChangedEstimateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Does money spent on an asset count as a cost of the year, or does it add to the asset?
   * Fixed assets. Gives the value of the asset in the books after it. With adds=yes: book value + spent - the book value of a part that was replaced; that part is a loss of the year. With adds=no: the book value stays, and the money is a cost of the year. The working also has the cost of the year and the new depreciation a year: (new value - residual) / years_left, rounded, and 0 when nothing is left above the residual value.
   * Example: `finance.asset_improvement({ book_value: "500000", spent: "200000", adds: "yes", years_left: "10", replaced: "50000" })` gives the value "650000".
   */
  asset_improvement<S extends Show = "answer">(inputs: AssetImprovementInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the gain or the loss when an asset is sold?
   * Fixed assets. Gives the gain, or a loss below 0: price - costs - (cost - depreciation). Nothing is rounded. A surplus from an earlier revaluation does not pass through the profit; it moves to retained earnings (IAS 16), and it is a line of its own.
   * Example: `finance.asset_sale({ cost: "500000", depreciation: "320000", price: "210000", costs: "5000" })` gives the value "25000".
   */
  asset_sale<S extends Show = "answer">(inputs: AssetSaleInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does a grant from the state for an asset stand in the books (IAS 20)?
   * Fixed assets. Gives what the asset costs the profit of that year: depreciation less grant income. Equal yearly parts over the life; each of the two is rounded, and the last year takes what is left. With way=income the asset is written off from its whole cost, and the grant is income in equal parts; with way=cost the grant is taken off the cost first. Both give the same, apart from rounding. The working also has the asset and the grant not yet used at the end of the year.
   * Example: `finance.government_grant({ grant: "300000", cost: "1000000", residual: "0", life: "10", way: "income" })` gives the value "70000.00".
   */
  government_grant<S extends Show = "answer">(inputs: GovernmentGrantInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How far apart are the company's books and the tax books for one asset, and what deferred tax comes from it?
   * Fixed assets. Gives the deferred tax at the end of the last year shown: a debt above 0 when the books have the higher value, an asset below 0. Books: equal yearly parts, (cost - residual) / life rounded, the last year takes the rest. Tax: tax_percent of the value left, or of the cost, rounded, never below 0. Deferred tax: (value in the books - value for tax) x tax_rate / 100, rounded. The table has each year with the change of the deferred tax.
   * Example: `finance.two_books({ cost: "100000", residual: "0", life: "5", tax_percent: "40", tax_by: "left", tax_rate: "25", years: "3" })` gives the value "4600.00".
   */
  two_books<S extends Show = "answer">(inputs: TwoBooksInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What happens when an asset is put in the books at a new value (IAS 16)?
   * Fixed assets. Gives what goes into the revaluation surplus in equity; below 0 it is taken out of it. A rise is first income, as far as it makes good an earlier loss of this asset in the profit, and the rest is surplus. A fall first uses up the surplus of this asset, and the rest is a loss of the year. The working has the part in the profit, the new surplus, and the new cost and depreciation in the books. Without any tax. Only the new cost of way=gross is rounded.
   * Example: `finance.revaluation({ cost: "1000000", depreciation: "400000", new_value: "750000" })` gives the value "150000".
   */
  revaluation<S extends Show = "answer">(inputs: RevaluationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much must be written off when an asset is worth less than it stands for in the books (IAS 36)?
   * Fixed assets. Gives the loss, above 0. What can be got back is the higher one of fair_value and value_in_use, or the only one given. The loss is book_value less that, and 0 when the book value is not higher. It first uses up a revaluation surplus of this asset; the rest goes into the profit. When more can be got back than stands in the books and without_loss is given, an earlier loss is made good: then the value is below 0, and the asset rises at most to without_loss. That is not for goodwill. Nothing is rounded.
   * Example: `finance.impairment({ book_value: "800000", fair_value: "600000", value_in_use: "650000" })` gives the value "150000".
   */
  impairment<S extends Show = "answer">(inputs: ImpairmentInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How is a loss shared among assets that earn money only together (IAS 36)?
   * Fixed assets. Gives the loss that is written off. The loss of the unit is goodwill + all book values - recoverable, and 0 when that is not above 0. It takes the goodwill first. The rest is shared in the ratio of the book values, but no asset goes below its least value; what one cannot take is shared again among the others. Each share is rounded, and the last asset that has room takes the difference. When all assets are at their least value, the rest is not written off; the working says how much that is.
   * Example: `finance.impairment_of_unit({ goodwill: "100000", assets: "Building=500000=450000;Machines=300000;Patent=200000", recoverable: "800000" })` gives the value "300000.00".
   */
  impairment_of_unit<S extends Show = "answer">(inputs: ImpairmentOfUnitInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a property that is let bring to the profit of a year (IAS 40)?
   * Fixed assets. Gives the part of the profit: rent - running costs, and then with model=fair + (closing - opening - added), and with model=cost - depreciation. The depreciation is (opening + added - residual) / years_left, rounded, and never below 0.
   * Example: `finance.investment_property({ model: "fair", opening: "10000000", rent: "600000", costs: "150000", closing: "10400000" })` gives the value "850000".
   */
  investment_property<S extends Show = "answer">(inputs: InvestmentPropertyInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * At what value does an asset stand that is to be sold soon (IFRS 5)?
   * Fixed assets. Gives its new value in the books: the lower one of book_value and fair_value - selling_costs. When the sale would bring more than the book value, an earlier loss can come back, at most earlier_loss. The working has the loss, or the gain below 0. From this day there is no depreciation. Nothing is rounded.
   * Example: `finance.held_for_sale({ book_value: "500000", fair_value: "470000", selling_costs: "20000" })` gives the value "450000".
   */
  held_for_sale<S extends Show = "answer">(inputs: HeldForSaleInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did animals and plants gain in value in a year (IAS 41)?
   * Fixed assets. Gives the gain in the profit, rounded once: value now - value at the start + taken. For each group the value at the start is count_before x price_before, and the value now is count_now x price_now. The gain from prices is count_before x (price_same - price_before); all the rest of it is from growth, births, deaths and what was taken. So animals born in the year, with a count_before of 0, get no gain from prices: all they are worth counts as growth. All prices are less the costs of selling.
   * Example: `finance.living_assets({ groups: "Cows of 2 years=10=100=105=10=120;Bought cow=1=108=111=1=..." })` gives the value "292.00".
   */
  living_assets<S extends Show = "answer">(inputs: LivingAssetsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much is written off when assets of one kind are written down together in one pool or block?
   * Fixed assets. Gives the allowance of the year, rounded. The pool is opening + added + added_part - sold. Assets in added_part get only part_percent of the rate, and only as far as the pool is not smaller than added_part: allowance = (pool - low) x percent / 100 + low x percent / 100 x part_percent / 100, where low is the smaller one of added_part and pool. When sold is more than all the rest, the pool is 0 and the difference is a gain. When the pool is empty of assets, there is no allowance, and what is left of it is a loss. The working has the value carried to the next year, the gain and the loss.
   * Example: `finance.asset_pool({ opening: "1000000", percent: "15", added: "200000", added_part: "100000", sold: "300000" })` gives the value "142500.00".
   */
  asset_pool<S extends Show = "answer">(inputs: AssetPoolInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What changes in equity when a company uses new accounting standards for the first time (IFRS 1)?
   * Fixed assets. Gives the change of the equity on the first day, after tax. For each item: new value - old value, and the other way round for a debt. The deferred tax is the sum of these x tax_percent / 100, rounded once, and it is taken off. For an asset the new value may be its fair value on that day, its old book value, or the value as if the new standards had always been used; that is your choice here.
   * Example: `finance.first_adoption({ items: "Land=asset=1000000=2500000;Pension=debt=300000=500000", tax_percent: "25" })` gives the value "975000.00".
   */
  first_adoption<S extends Show = "answer">(inputs: FirstAdoptionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do all assets of a company develop in a year: cost, additions, depreciation, sales and value at the end?
   * Fixed assets. Gives the value of all assets at the end of the year. One table has the assets by group and one has each asset, with cost and depreciation at the start, added, taken out, and at the end; a third one has the gain or loss of each sale. The day of buying counts, and the day of the sale does not. method=line: all depreciation until a day is (cost - residual) x time since buying / whole life, rounded, and the charge of the year is the difference of two such numbers; the life ends on the same day of the calendar after that many years, and nothing is written off after it. method=declining: each year of accounts takes the value at its start x percent / 100, for the part of the year in which the asset was there, rounded, and never below the residual value; the years before are worked out in the same way. method=none: no depreciation, as for land.
   * Example: `finance.asset_register({ assets: "Land=Land=5000000=2015-04-01=none;Press=Machines=1000000=...", from: "2026-04-01", by: "months" })` gives the value "6329000.00".
   */
  asset_register<S extends Show = "answer">(inputs: AssetRegisterInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much is written off each year from a patent, a licence or another intangible asset (IAS 38)?
   * Intangible assets. Gives the charge of that year; the table has all years. Equal parts over the life, or over legal_life when that is shorter or when it is given alone: (cost - residual) / life, rounded. When the first year has less than 12 months, it takes (cost - residual) / life x months / 12, rounded only at the end, and one more year follows at the end. The last year takes what is left. Without life and without legal_life nothing is written off, because its end cannot be seen; then the value is 0, and it must be tested for impairment every year.
   * Example: `finance.amortisation({ cost: "1000000", life: "10", legal_life: "8", months: "6", year: "2" })` gives the value "125000.00".
   */
  amortisation<S extends Show = "answer">(inputs: AmortisationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which costs of research and development become an asset, and which are a cost of the year (IAS 38)?
   * Intangible assets. Gives the asset: all costs of the kind development on the day ready or later. Development before that day, all research and all other costs are costs of the year, and they never become an asset later. Without ready nothing becomes an asset. Nothing is rounded.
   * Example: `finance.development_costs({ costs: "Study=2026-04-10=400000=research;Design=2026-06-01=300000...", ready: "2026-08-01" })` gives the value "700000".
   */
  development_costs<S extends Show = "answer">(inputs: DevelopmentCostsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Is the goodwill of a part of a company still worth what it stands for, and if not, how much is written off (IAS 36)?
   * Intangible assets. Gives the goodwill that is written off in the books, rounded. Loss of the unit: goodwill / owned_percent x 100 + net_assets - recoverable, and 0 when that is not above 0. The goodwill takes as much of it as it can, and owned_percent of that is the loss in the books. What goes beyond the goodwill falls on the other assets; impairment_of_unit shares it out. A loss of goodwill never comes back.
   * Example: `finance.goodwill_impairment({ goodwill: "400000", net_assets: "1500000", recoverable: "1700000", owned_percent: "80" })` gives the value "240000.00".
   */
  goodwill_impairment<S extends Show = "answer">(inputs: GoodwillImpairmentInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which costs of searching for oil, gas or minerals become an asset (IFRS 6)?
   * Intangible assets. Gives the asset at the end of the year. method=successful: places where something was found, and places not decided yet, are an asset; dry ones and general surveys are a cost of the year. method=full: all of them are an asset. When reserves and produced are given, the asset without the places not decided yet is written off by what was taken out: x produced / reserves, rounded.
   * Example: `finance.exploration_cost({ places: "North=5000000=found;East=2000000=dry;West=1000000=open;Ma...", method: "successful", reserves: "1000000", produced: "100000" })` gives the value "5500000.00".
   */
  exploration_cost<S extends Show = "answer">(inputs: ExplorationCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which costs of software or of a cloud service become an asset?
   * Intangible assets. Gives the asset before any charge. Own software (control=yes): building, setting up and tailoring are an asset (IAS 38). A cloud service that you only use (control=no): only building of your own code is an asset; setting up is a cost of the year; tailoring by the supplier that cannot be had without the service is paid ahead and spread over the years. Planning, training and running are always a cost of the year. The table also has the cost of the first year, with asset / years and paid ahead / years, each rounded.
   * Example: `finance.software_cost({ costs: "Choice=50000=planning;Links to our systems=300000=buildin...", control: "no", years: "5" })` gives the value "300000".
   */
  software_cost<S extends Show = "answer">(inputs: SoftwareCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does a contract with several promises become revenue, period by period (IFRS 15)?
   * Revenue from contracts. Gives the revenue of all periods together, which is the price with all its changes. The price is shared among the promises in the ratio of their own prices, as allocate_price does it: rounded shares, and the last one takes the difference. A promise is revenue in equal parts of the periods from its first to its last one; with from = until it is revenue in one go. A change of the price is shared in the same way, and what belongs to the work done before is made up for in the period of the change. For each promise and period: share of the price as it is then x periods done / all periods, rounded, less what was revenue before. The tables have the shares, the revenue of each period by promise, and each period's contract balance: all revenue until then less all that was billed until then. Above 0 it is a contract asset, below 0 a contract liability.
   * Example: `finance.contract_revenue({ promises: "Machine=800000=1;Service=200000=1=4", price: "900000", billed: "450000 450000", changes: "3=-50000" })` gives the value "850000.00".
   */
  contract_revenue<S extends Show = "answer">(inputs: ContractRevenueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How is one price split among several things that are sold together (IFRS 15)?
   * Revenue from contracts. Gives the discount: all own prices together less the price; below 0 when the whole costs more. The table has each share: price x own price / all own prices, rounded; the last one takes the difference that rounding leaves. At most one promise may come without an own price, when nobody knows it: it gets what is left of the price after the own prices of all others, and the discount is then 0; it is refused when nothing is left for it.
   * Example: `finance.allocate_price({ price: "100", promises: "A=50;B=25;C=75" })` gives the value "50".
   */
  allocate_price<S extends Show = "answer">(inputs: AllocatePriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of a price with a bonus, a penalty or returns counts as revenue (IFRS 15)?
   * Revenue from contracts. Gives the price that counts, rounded once at the end. The variable part is estimated from the cases: expected = every amount x its chance, added; likely = the amount with the highest chance (of two that are equal, the smaller amount). With sure_percent the estimate is cut to the largest amount of the cases that will be reached or passed with at least that chance, when the estimate is above it. Then returned_percent of fixed + variable part is taken off as a debt for returns. The working has each part.
   * Example: `finance.variable_price({ fixed: "1000000", cases: "150000=60;100000=30;0=10", way: "expected", sure_percent: "80" })` gives the value "1100000.00".
   */
  variable_price<S extends Show = "answer">(inputs: VariablePriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much revenue belongs to this period when the work goes on over several periods (IFRS 15)?
   * Revenue from contracts. Gives the revenue of this period, rounded: all revenue until now less before. All revenue until now: at_cost + (price - at_cost) x (done - at_cost) / (total - at_cost), rounded. With measurable=no nobody can say how far the work is, but the costs will be paid: then all revenue until now is done, which is the cost until now, at most the price.
   * Example: `finance.revenue_over_time({ price: "5000000", done: "2000000", total: "4000000", at_cost: "1500000" })` gives the value "2200000.00".
   */
  revenue_over_time<S extends Show = "answer">(inputs: RevenueOverTimeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does a building contract over several years stand in the books: revenue, profit, a loss to come, and what was billed?
   * Revenue from contracts. Gives the profit of the last year in the list. For each year: part done = all costs until then / (all costs until then + costs still to come); revenue until then = price x part done, rounded; the year's revenue is the difference. When all costs are higher than the price, the loss of the work still to do is booked at once as a provision: (all costs - price) less the loss until then. Profit = revenue - cost - change of that provision. The contract balance is all revenue less all that was billed: an asset above 0, a debt below 0.
   * Example: `finance.construction_contract({ price: "10000000", years: "2025=2000000=6000000=3000000;2026=4000000=5000000=3500000..." })` gives the value "0.00".
   */
  construction_contract<S extends Show = "answer">(inputs: ConstructionContractInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of a price is really interest, because it is paid much later or much earlier (IFRS 15)?
   * Revenue from contracts. Gives the revenue, rounded. paid=later: amount / (1 + percent / 100)^years, and the rest is interest income. paid=earlier: amount x (1 + percent / 100)^years, and the rest is an interest cost. The table has each year: the amount at its start, the interest of the year, rounded, and the amount at its end; the last year takes the difference. For a year or less the standard lets you leave it out.
   * Example: `finance.financing_in_price({ amount: "4000", percent: "6", years: "2", paid: "earlier" })` gives the value "4494.40".
   */
  financing_in_price<S extends Show = "answer">(inputs: FinancingInPriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of the sales belongs to points that customers will use later (IFRS 15)?
   * Revenue from contracts. Gives what is still a debt for points: their share of the sales less the part already used. Their share: sales x points worth / (sales + points worth), rounded, where points worth = point_value x expected. Revenue from points until now: share x used / expected_now, rounded.
   * Example: `finance.loyalty_points({ sales: "100000", point_value: "1", expected: "9500", used: "4500" })` gives the value "4566.21".
   */
  loyalty_points<S extends Show = "answer">(inputs: LoyaltyPointsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much must be set aside for repairs under warranty (IAS 37)?
   * Revenue from contracts. Gives the provision at the end: sold x the chance of each fault x its cost, added, and rounded once. The working also has the cost of the year: provision at the end - (opening - spent). This is for a warranty that the thing works as agreed; a warranty that is sold as a service of its own is a promise with its own price (IFRS 15).
   * Example: `finance.warranty_provision({ sold: "1", faults: "Small=20=1000000;Large=5=4000000" })` gives the value "400000.00".
   */
  warranty_provision<S extends Show = "answer">(inputs: WarrantyProvisionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Is the cost of winning a contract, such as a commission, an asset or a cost of the year (IFRS 15)?
   * Revenue from contracts. Gives the asset that is left after done periods: amount - amount x done / periods, rounded. When still_expected is given and lower, the asset falls to it, and the difference is a loss. With only_if_won=no it was a cost at once, and the value is 0. The working has what was written off. For a year or less the standard lets you take it as a cost at once.
   * Example: `finance.contract_cost({ amount: "120000", periods: "36", done: "12" })` gives the value "80000.00".
   */
  contract_cost<S extends Show = "answer">(inputs: ContractCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Is the whole price my revenue, or only my commission (IFRS 15)?
   * Revenue from contracts. Gives the revenue: the whole price when you control the goods or the service before the customer gets them (principal), and price - supplier when you do not (agent). Only controls decides. The three other answers are signs of control; the working says how many of them fit to your answer, and warns when most of them speak against it. The profit is the same both ways. Nothing is rounded.
   * Example: `finance.principal_or_agent({ price: "10000", supplier: "8500", controls: "no", responsible: "no", stock_risk: "no", sets_price: "no" })` gives the value "1500".
   */
  principal_or_agent<S extends Show = "answer">(inputs: PrincipalOrAgentInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What may a company with prices set by the state still charge, or what must it give back (IFRS 14)?
   * Revenue from contracts. Gives the balance at the end of the last year: above 0 it may be charged later (an asset), below 0 it must be given back (a debt). Each year: balance at the start + interest on it (x percent / 100, rounded) + allowed - billed.
   * Example: `finance.regulatory_balance({ years: "2025=1000000=900000;2026=1000000=1050000", percent: "8" })` gives the value "58000.00".
   */
  regulatory_balance<S extends Show = "answer">(inputs: RegulatoryBalanceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much tax belongs to the year, and how much of it is still to be paid (IAS 12)?
   * Tax in the books. Gives the current tax of the year in the profit: tax on the taxable income - credits + earlier. Taxable income: profit + all changes - losses; the losses take away at most the income, and below 0 it counts as 0. The tax is the taxable income x percent / 100, rounded, and the credits take away at most that tax. The working also has the loss left for later years, and what is still to be paid (above 0) or comes back (below 0) after paid.
   * Example: `finance.current_tax({ profit: "1000000", percent: "25", changes: "Fines=40000;Extra depreciation=-140000", losses: "100000", paid: "150000" })` gives the value "200000.00".
   */
  current_tax<S extends Show = "answer">(inputs: CurrentTaxInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What deferred tax comes from values that differ between the books and the tax law (IAS 12)?
   * Tax in the books. Gives the deferred tax of all items together: a debt above 0, an asset below 0. For something owned: (book value - tax value) x rate / 100; for something owed: (tax value - book value) x rate / 100; each item is rounded. The tables have each item, and then the debt, the asset, and the change since the year before in the profit and in equity. IAS 12 has exceptions that you must leave out of the list yourself: goodwill, most things whose first booking changed neither profit nor taxable income, and shares in companies of the group whose profits will not be paid out soon. Assets are counted in full; whether there will be enough income to use them is for you to judge, and loss_tax_asset helps with losses.
   * Example: `finance.deferred_tax({ items: "Machines=asset=600000=400000;Land=asset=900000=500000==eq...", percent: "25" })` gives the value "130000.00".
   */
  deferred_tax<S extends Show = "answer">(inputs: DeferredTaxInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of old losses may stand in the books as a tax asset (IAS 12)?
   * Tax in the books. Gives the tax asset: the losses that will be used x percent / 100, rounded once. Year by year, in the order of the years, the expected income takes losses, at most most_percent of it. A loss counts only in years after its own, up to and including its last year, and in each year the loss that ends first is used first (one without an end comes last, and of two that are equal the one that stands first). The table has each loss with what is used and what is not.
   * Example: `finance.loss_tax_asset({ losses: "2022=500000=2028;2024=800000=2032", incomes: "2027=300000;2028=100000;2029=200000", percent: "25" })` gives the value "150000.00".
   */
  loss_tax_asset<S extends Show = "answer">(inputs: LossTaxAssetInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Why is the tax in the books not the rate of the law times the profit (IAS 12)?
   * Tax in the books. Gives the real rate in percent: tax / profit x 100, with up to 15 decimals. The table begins with profit x percent / 100, then has each reason in money and in percent of the profit, then what none of them explains, and ends with the tax. A reason of the kind income counts with amount x percent / 100, one of the kind tax counts as it is. Each amount of money is rounded.
   * Example: `finance.tax_reconciliation({ profit: "1000000", percent: "25", tax: "232000", reasons: "Fines=40000=income;Income without tax=-100000=income;Lowe..." })` gives the value "23.2".
   */
  tax_reconciliation<S extends Show = "answer">(inputs: TaxReconciliationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which part of its profit does a company really pay as tax, in the books and in cash?
   * Tax in the books. Gives the rate in the books: tax / profit x 100, with up to 15 decimals. With paid the working also has the rate in cash, paid / profit x 100, and the difference of the two rates. A loss as profit is worked out too, with a note, because such a rate says little.
   * Example: `finance.effective_tax_rate({ profit: "1000000", tax: "232000", paid: "180000" })` gives the value "23.2".
   */
  effective_tax_rate<S extends Show = "answer">(inputs: EffectiveTaxRateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How high is a provision when the amount is not certain (IAS 37)?
   * Provisions. Gives the provision, rounded once. way=expected, for many cases of one kind: every amount x its chance, added. way=likely, for one single case: when the chance of having to pay anything is not above 50%, the value is 0, and it is only told in the notes; otherwise it is the amount above 0 with the highest chance (of two that are equal, the larger one). The working has the chance of having to pay, and for likely also the expected value to compare with.
   * Example: `finance.best_estimate({ cases: "0=30;400000=45;1000000=25", way: "likely" })` gives the value "400000.00".
   */
  best_estimate<S extends Show = "answer">(inputs: BestEstimateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a provision worth today when it must be paid only in some years (IAS 37)?
   * Provisions. Gives the provision today, rounded: amount x (1 + price_rise / 100)^years / (1 + percent / 100)^years. When price_rise is given, the amount that will be paid is rounded first; without it, amount is taken as it is. The table has each year: the provision at its start, the interest of the year, rounded, which is a finance cost, and the provision at its end; the last year takes the difference, so it ends exactly at the amount to be paid.
   * Example: `finance.discounted_provision({ amount: "1000000", percent: "8", years: "5" })` gives the value "680583.20".
   */
  discounted_provision<S extends Show = "answer">(inputs: DiscountedProvisionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much must be set aside for a contract that will lose money (IAS 37)?
   * Provisions. Gives the provision: the smaller one of the loss when the contract is carried out, cost - income, and the price for getting out of it, exit. It is 0 when the income covers the cost. Nothing is rounded and nothing is discounted; give amounts of today when the contract is long.
   * Example: `finance.onerous_contract({ income: "500000", cost: "800000", exit: "250000" })` gives the value "250000".
   */
  onerous_contract<S extends Show = "answer">(inputs: OnerousContractInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does the later cost of clearing a site stand in the books (IAS 16, IAS 37, IFRIC 1)?
   * Provisions. Gives the provision: today's value of the cost, amount / (1 + percent / 100)^years, rounded; with a change, the new provision on the day of the change, new_amount / (1 + new_percent / 100)^(years - after), rounded. On the first day the provision is added to the cost of the asset. The table has each year: the interest on the provision (the last year takes the difference), the depreciation of the asset in equal parts over the years, rounded, and both values at the end. On the day of a change, at the end of the year after, the difference of the two provisions goes to the asset, and the depreciation is worked out anew over the years left. When the provision falls by more than the asset stands for, the asset becomes 0, and the rest is income.
   * Example: `finance.site_restoration({ amount: "500000", percent: "8", years: "10", asset: "2000000" })` gives the value "231596.74".
   */
  site_restoration<S extends Show = "answer">(inputs: SiteRestorationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What happens after the end of the year: which events change the accounts, and which are only told (IAS 10)?
   * Provisions. Gives the profit with all events that change the accounts. An event counts from the day after year_end until and including approved. It changes the accounts when what it shows was there at the end of the year already (existed=yes), such as a customer who was broke; otherwise it is only told in the notes, such as a fire or a dividend. An event after approved belongs to the next accounts. One on or before year_end is refused, because it belongs in the accounts anyway. Nothing is rounded and no tax is worked out. The table says for each event what to do.
   * Example: `finance.events_after({ profit: "1000000", year_end: "2026-03-31", approved: "2026-06-30", events: "Customer broke=2026-05-10=-80000=yes;Fire=2026-04-20=-300..." })` gives the value "920000".
   */
  events_after<S extends Show = "answer">(inputs: EventsAfterInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What were the earnings per share of earlier years, when shares are counted as after a bonus issue, a split or a rights issue (IAS 33)?
   * Shares in the books. Gives the earnings per share of the last year in the list, restated and rounded: profit / (shares x factor). The factor is for bonus (held + new) / held; for split new / held; for rights market / price after the issue, where that price is (held x market + new x price) / (held + new). The table has each year before and after. All years in the list must lie before the event; factors are not rounded.
   * Example: `finance.restated_earnings_per_share({ years: "2024=1100=500", event: "rights", new: "1", held: "5", price: "5", market: "11" })` gives the value "2.00".
   */
  restated_earnings_per_share<S extends Show = "answer">(inputs: RestatedEarningsPerShareInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What goes into share capital and what into the premium when shares are issued, also when they are paid in steps?
   * Shares in the books. Gives the cash that came in, less the costs of the issue. Without steps the whole price is paid at once. With steps each one asks for an amount per share; the part named premium goes into the share premium, and the rest into the share capital. Shares that did not pay a step leave arrears. The costs are taken off the share premium (IAS 32). The working has capital, premium, arrears and equity; the table has each step. Nothing is rounded.
   * Example: `finance.share_issue({ shares: "10000", face: "10", price: "15", steps: "Application=5;Allotment=7=5;Call=3==200" })` gives the value "149400".
   */
  share_issue<S extends Show = "answer">(inputs: ShareIssueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What changes in equity when a company buys back its own shares?
   * Shares in the books. Gives the cash that goes out, and by which equity falls: shares x price + costs. way=kept: all of it stands as one amount taken off equity (IAS 32), and no account changes. way=cancelled: the capital falls by shares x face; what was paid above it, with the costs, is taken from the share premium as far as it lasts, and then from the other reserves. When price and costs together are less than the face value, nothing is taken from them: the difference is a capital reserve of its own, and the line from other reserves is below 0. With reserve=yes the law asks for a redemption reserve: an amount like the capital that fell moves into it from the other reserves. Nothing is rounded; it is refused when the reserves are not enough.
   * Example: `finance.share_buyback_books({ shares: "1000", price: "150", face: "10", way: "cancelled", premium: "100000", reserves: "500000", reserve: "yes" })` gives the value "150000".
   */
  share_buyback_books<S extends Show = "answer">(inputs: ShareBuybackBooksInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many shares are given out in a bonus issue, and which reserves become capital?
   * Shares in the books. Gives the amount that moves from reserves into share capital: new shares x face. New shares: shares x new / held, cut to whole shares. The reserves are used in the order of the list. With market the working also has the price after the issue, market x shares / all shares after it, rounded. Equity as a whole stays the same. It is refused when the reserves are not enough.
   * Example: `finance.bonus_issue({ shares: "100000", new: "1", held: "4", face: "10", reserves: "Redemption reserve=100000;Share premium=80000;Free reserv...", market: "250" })` gives the value "250000".
   */
  bonus_issue<S extends Show = "answer">(inputs: BonusIssueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a share worth after a rights issue, and what is a right worth?
   * Shares in the books. Gives the price of a share after the issue, in theory (the theoretical ex-rights price): (held x market + new x price) / (held + new), rounded. The working also has the value of the right that belongs to one held share, market - that price, and the gain on one new share, that price - price; both are worked out exactly and then rounded. With shares it has what the holder can buy (cut to whole shares), what that costs, and what all rights are worth when they are sold.
   * Example: `finance.rights_issue({ held: "5", new: "1", price: "5", market: "11" })` gives the value "10.00".
   */
  rights_issue<S extends Show = "answer">(inputs: RightsIssueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What happens in the books when preference shares are paid back?
   * Shares in the books. Gives the cash that is paid: amount + premium. With reserve=yes the law protects the capital: what is not replaced by the face value of new shares, amount - new_shares and never below 0, moves from the profits into a redemption reserve; with reserve=no nothing moves. The premium is taken from the share premium as far as it lasts, and then from the profits. The working has the reserve, the profits left and the share premium left. Nothing is rounded; it is refused when the profits are not enough.
   * Example: `finance.preference_redemption({ amount: "500000", profits: "600000", reserve: "yes", premium: "50000", new_shares: "200000", share_premium: "30000" })` gives the value "550000".
   */
  preference_redemption<S extends Show = "answer">(inputs: PreferenceRedemptionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What happens in the books when debentures are paid back?
   * Shares in the books. Gives the gain, or the loss below 0: book_value - paid. When a law asks for a reserve, the working also has the reserve needed, face x reserve_percent / 100, rounded, what must still be moved into it from the profits (never below 0), the profits left, and that the whole reserve goes back when all is paid. It is refused when the profits are not enough.
   * Example: `finance.debenture_redemption({ face: "1000000", paid: "1050000", book_value: "1020000", reserve_percent: "10", reserve_there: "60000", profits: "400000" })` gives the value "-30000".
   */
  debenture_redemption<S extends Show = "answer">(inputs: DebentureRedemptionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What happens in the books when shares are taken back because a call was not paid, and then sold again?
   * Shares in the books. Gives what goes into the capital reserve: reissued x (paid - discount), where discount = credited - reissue_price, and 0 when the new price is not lower. On the day they are taken back, the capital falls by shares x called, the arrears of shares x (called - paid) are gone, and shares x paid stands as forfeited shares. The discount must not be more than paid. What is paid above credited is share premium. The working has each of these, and what is left in forfeited shares for those not sold again. All amounts per share are without premium. Nothing is rounded.
   * Example: `finance.share_forfeiture({ shares: "200", called: "10", paid: "6", reissued: "150", reissue_price: "8", credited: "10" })` gives the value "600".
   */
  share_forfeiture<S extends Show = "answer">(inputs: ShareForfeitureInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many shares must each underwriter take when an issue is not fully taken up, and what does each one get?
   * Shares in the books. Gives the number of shares that all underwriters must take, without the firm ones. Each one starts with the shares underwritten. Applications without a mark (applied less all marked ones) are shared among all in the ratio of the shares underwritten; then each one's marked applications come off. When somebody is then below 0, that surplus is shared among the others in the same ratio, again and again until nobody is below 0. Each time the shares of the applications are cut to whole numbers, and the last one in the list among those who share gets what is left over. firm=marked: each one's firm shares come off like marked ones; firm=unmarked: all firm shares are added to the applications without a mark. The table has each step, the shares with the firm ones, and the commission: shares underwritten x price x commission_percent / 100, rounded.
   * Example: `finance.underwriting({ shares: "100000", underwriters: "A=60000=20000;B=25000=14000;C=15000=6000", applied: "80000", price: "10", commission_percent: "2" })` gives the value "20000".
   */
  underwriting<S extends Show = "answer">(inputs: UnderwritingInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do shares cost that are given for work or know-how instead of money (IFRS 2)?
   * Shares in the books. Gives the whole cost: shares that are expected to stay x (value - price), rounded. Those are shares x (100 - leave_percent) / 100, not rounded. The cost is spread over the years in equal parts: all cost until a year = whole cost x year / years, rounded, and the year's cost is the difference. For know-how the same amount is an asset and not a cost. The working has the cash, and when the shares are issued the share capital (x face) and the premium (x (value - face)). A face value above value is worked out too: the premium is then below 0, and a note says that this is strange. The value of one share is that of the day on which they are promised, and it is not changed later.
   * Example: `finance.sweat_equity({ shares: "10000", value: "120", face: "10", price: "20", years: "4", leave_percent: "10" })` gives the value "900000.00".
   */
  sweat_equity<S extends Show = "answer">(inputs: SweatEquityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a buyer pay for a company, in the sense of the books (IFRS 3)?
   * Groups of companies. Gives the price (consideration transferred): cash + shares x share_price + what is paid later, at today's value + earn_out + other. What is paid later: later / (1 + later_percent / 100)^later_years. The shares and the later payment are each rounded, and then all is added. The costs of the deal are not a part of the price: they go into the profit, and the working shows them only.
   * Example: `finance.purchase_price({ cash: "5000000", shares: "100000", share_price: "42", later: "1100000", later_percent: "10", later_years: "1", earn_out: "300000", costs: "150000" })` gives the value "10500000.00".
   */
  purchase_price<S extends Show = "answer">(inputs: PurchasePriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What was found in a company that was bought, at which values, and how much goodwill is left (purchase price allocation, IFRS 3)?
   * Groups of companies. Gives the goodwill: price + others_value - the fair values of all items + deferred tax. Below 0 it is a gain from a cheap purchase. Each item that the company has is above 0, and each one that it owes is below 0. Deferred tax is (all fair values - all book values) x tax_percent / 100, rounded: a liability when above 0, an asset when below 0; for that the book values count as the values for the tax law, and goodwill gets no deferred tax. The table has each item with its book value, its fair value and the difference, then deferred tax, and the net assets as the total.
   * Example: `finance.fair_value_allocation({ price: "900000", items: "Land=200000=350000;Machines=300000=280000;Brand=0=170000;...", tax_percent: "25" })` gives the value "425000.00".
   */
  fair_value_allocation<S extends Show = "answer">(inputs: FairValueAllocationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much goodwill comes from buying a company?
   * Groups of companies. Gives the goodwill: price + the share of the outside owners + old_share - net_assets (IFRS 3, paragraph 32). Below 0 it is a gain from a cheap purchase. The share of the outside owners is others_value, or net_assets x (100 - owned_percent) / 100, rounded; with others_value and owned_percent=100 it is refused.
   * Example: `finance.goodwill({ price: "800000", net_assets: "900000", owned_percent: "80" })` gives the value "80000.00".
   */
  goodwill<S extends Show = "answer">(inputs: GoodwillInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How large is the gain when a company is bought for less than it is worth?
   * Groups of companies. Gives the gain: net_assets + corrections - price - others - old_share, and 0 when that is not above 0, because then the rest is goodwill and the working shows it. IFRS 3 (paragraph 36) wants everything looked at again first; corrections has what that changed. Under IFRS the gain goes into the profit; some laws put it into equity. Nothing is rounded.
   * Example: `finance.bargain_purchase({ price: "600000", net_assets: "900000", others: "180000", corrections: "Claim of a customer=-20000" })` gives the value "100000".
   */
  bargain_purchase<S extends Show = "answer">(inputs: BargainPurchaseInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What belongs to the outside owners of a company in the group?
   * Groups of companies. Gives the share of the outside owners (non-controlling interest) at the end of the year: opening + their part of the profit + their part of other_income - their part of the dividends. Their part is (100 - owned_percent) / 100, each one rounded. The profit for it is profit + corrections. It may fall below 0, because outside owners bear losses too (IFRS 10, B94).
   * Example: `finance.minority_interest({ owned_percent: "80", opening: "180000", profit: "150000", corrections: "-10000", dividends: "50000" })` gives the value "198000.00".
   */
  minority_interest<S extends Show = "answer">(inputs: MinorityInterestInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is left of sales, costs and debts when deals inside the group are taken out?
   * Groups of companies. Gives the sales of the group: all sales less the sales inside. The table has sales, costs, gross profit, receivables and payables, for each company, what is taken out, and the group. Costs of the group: all costs - sales inside + in_stock of all deals - in_opening of all deals. Receivables and payables both fall by unpaid. Nothing is rounded. It is refused when a company's sales, receivables or payables are smaller than what is taken out of them.
   * Example: `finance.intragroup_removal({ companies: "Parent=1000000=700000=150000=90000;Daughter=600000=450000...", inside: "Parent=Daughter=200000=30000=10000" })` gives the value "1400000".
   */
  intragroup_removal<S extends Show = "answer">(inputs: IntragroupRemovalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much profit is still in goods that one company of a group sold to another one?
   * Groups of companies. Gives the profit in the goods that are still in stock at the end, rounded: in_stock x percent / 100 when percent is a part of the price, and in_stock x percent / (100 + percent) when it was put on the cost. The working also has the same for opening_stock, the change of the year (end - start, by which the profit of the group is smaller), who bears the change, and the deferred tax on the profit at the end. seller=parent: the owners of the parent bear all of it. seller=subsidiary: outside owners bear the change x (100 - owned_percent) / 100, rounded.
   * Example: `finance.unrealised_profit({ in_stock: "120000", percent: "25", of: "cost", seller: "subsidiary", owned_percent: "80", opening_stock: "50000" })` gives the value "24000.00".
   */
  unrealised_profit<S extends Show = "answer">(inputs: UnrealisedProfitInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What happens when a buyer who has some shares buys more and gets control (IFRS 3)?
   * Groups of companies. Gives the goodwill: price + old_fair + the share of the outside owners - net_assets; below 0 it is a gain from a cheap purchase. The outside owners have 100 - old_percent - new_percent; their share is others_value, or that part of net_assets, rounded. The working also has the gain or loss on the old shares, old_fair - old_book + recycled, which goes into the profit.
   * Example: `finance.step_acquisition({ old_percent: "30", old_book: "300000", old_fair: "360000", new_percent: "40", price: "520000", net_assets: "1000000" })` gives the value "180000.00".
   */
  step_acquisition<S extends Show = "answer">(inputs: StepAcquisitionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the gain when so much of a company is sold that control is lost (IFRS 10)?
   * Groups of companies. Gives the gain for the owners of the parent, below 0 for a loss: price + kept_value + others - net_assets - goodwill + recycled. The part that is kept starts again at its fair value. Nothing is rounded. When control stays, there is no gain in the profit; ownership_change does that.
   * Example: `finance.part_disposal({ price: "900000", net_assets: "1000000", goodwill: "150000", others: "200000", kept_value: "300000", recycled: "20000" })` gives the value "270000".
   */
  part_disposal<S extends Show = "answer">(inputs: PartDisposalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What changes when the parent buys or sells a part of a company and keeps control (IFRS 10, paragraph 23)?
   * Groups of companies. Gives what is added to the equity of the parent's owners, below 0 when it falls. Nothing goes into the profit. When more is bought: others x (after_percent - before_percent) / (100 - before_percent) - price. When a part is sold: price - net_assets x (before_percent - after_percent) / 100. The amount that moves between the owners and the outside owners is rounded. The working also has the share of the outside owners afterwards.
   * Example: `finance.ownership_change({ before_percent: "80", after_percent: "90", price: "150000", others: "240000" })` gives the value "-30000.00".
   */
  ownership_change<S extends Show = "answer">(inputs: OwnershipChangeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What was paid, and how much goodwill is there, when the company that gives out the shares is really the one that was taken over (IFRS 3, B19 to B27)?
   * Groups of companies. Gives the goodwill: price - net_assets, below 0 for a gain. The company that gives out shares (the legal parent) counts as bought, and the other one as the buyer. The price is what the real buyer would have had to give for the same result: target_shares x parent_shares / new_shares of its own shares, times target_price; rounded once. All owners of the target must have exchanged their shares. The working also has the part of all shares that the owners of the target hold afterwards.
   * Example: `finance.reverse_acquisition({ parent_shares: "100", new_shares: "150", target_shares: "60", target_price: "40", net_assets: "1300" })` gives the value "300.00".
   */
  reverse_acquisition<S extends Show = "answer">(inputs: ReverseAcquisitionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a share in an associate stand for in the books, year by year (IAS 28)?
   * Groups of companies. Gives the value in the books at the end of the last year. First day: the cost, or percent of net_assets (rounded) when that is more; the difference is then a gain of the first year. Each year, in this order: + percent of the profit, + percent of other_income (each rounded), - percent of the dividends (rounded), - impairment. The value never falls below 0. A loss that is too much for it is only noted, and later gains first make up for what was noted before they count again. Where the dividends are more than what is left, the rest is income. An impairment may not be more than the value. The table has each year, and a goodwill inside the cost is in the working; it is not written off by itself.
   * Example: `finance.equity_method({ cost: "500000", percent: "30", net_assets: "1500000", years: "2025=200000==50000;2026=-100000=20000" })` gives the value "521000.00".
   */
  equity_method<S extends Show = "answer">(inputs: EquityMethodInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a share in a joint venture stand for in the books, when a part of it was paid with an asset (IFRS 11, IAS 28)?
   * Groups of companies. Gives the value in the books at the end of the first year, by the equity method: cash + asset_fair - own part of the gain + percent of the profit + the own part that counts this year - percent of the dividends. The gain on the asset is asset_fair - asset_book; the own part of it, gain x percent / 100, has not been earned yet, and it counts over the life of the asset in equal parts, one of them each year (own part / life). A loss counts at once and in full. The working has the gain that counts on the first day. The own part, each part of a year, of the profit and of the dividends is rounded. The value does not fall below 0, and a note says what is left out.
   * Example: `finance.joint_venture({ percent: "50", cash: "200000", profit: "120000", dividends: "40000", asset_book: "300000", asset_fair: "500000", life: "10" })` gives the value "650000.00".
   */
  joint_venture<S extends Show = "answer">(inputs: JointVentureInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does a part of a joint operation stand in the own books, line by line (IFRS 11, paragraph 20)?
   * Groups of companies. Gives the profit with the part of the joint operation: all income less all expenses. Each line is the own amount + joint x its percentage / 100, the part rounded. The table has each line, and the working has assets, liabilities, equity, income and expenses. A line whose share is another one in the contract has its own percentage.
   * Example: `finance.joint_operation({ percent: "40", lines: "Plant=asset=500000=1000000;Loan=liability=100000=300000;S..." })` gives the value "260000.00".
   */
  joint_operation<S extends Show = "answer">(inputs: JointOperationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do the books look after two companies of the same owner are merged (pooling of interests)?
   * Groups of companies. Gives what the merger adds to the reserves, below 0 when it takes from them: the share capital of the merged company - what is given for it (new_capital + cash). Everything is added at its book value; there is no goodwill, and the reserves stay what they were. The table has each line for the buyer, the merged company, what changes, and together. The capital of the merged company goes away, new_capital joins as the line "new shares", what the merger adds to the reserves is the line "reserve from the merger", cash comes off the line cash_line, and debts between the two come off both sides. Nothing is rounded. It is refused when one of the two balance sheets does not balance: assets = liabilities + capital + reserves.
   * Example: `finance.common_control_merger({ lines: "Plant=asset=500000=300000;Debtors=asset=200000=100000;Cre...", new_capital: "250000" })` gives the value "-50000".
   */
  common_control_merger<S extends Show = "answer">(inputs: CommonControlMergerInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many shares of the new company do the owners of each old company get, and how much goodwill arises?
   * Groups of companies. Gives the new shares given for all companies together. For each company: new shares = (value - cash) / share_price, cut to whole shares; what that leaves over, less than the price of one share, is paid in money too. Goodwill = value - net_assets; below 0 it is a capital reserve. The table has for each company the new shares, how many new shares there are for one old share, the cash with what was left over, the face value of the new shares, the premium on them, the net assets and the goodwill. Exact; cash is not rounded.
   * Example: `finance.amalgamation({ companies: "North=1200000=1000000=50000;South=800000=850000=40000=50000", share_price: "20", face: "10" })` gives the value "97500".
   */
  amalgamation<S extends Show = "answer">(inputs: AmalgamationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Is it enough when a company cuts its share capital to get rid of old losses, and what is left (internal reconstruction)?
   * Groups of companies. Gives what is left for the capital reserve: what the cut of the capital and the other sources bring, less everything that is written off. Below 0 that much is still not covered. Each class of shares brings shares x (face - new_face). The table "shares" has the capital of each class before and after, and the table "use" has where the amount comes from and what it is used for. Nothing is rounded.
   * Example: `finance.capital_reduction({ classes: "Equity=100000=10=4;Preference=5000=100=80", writeoffs: "Old losses=450000;Goodwill=150000;Plant=120000", sources: "Creditors=50000" })` gives the value "30000".
   */
  capital_reduction<S extends Show = "answer">(inputs: CapitalReductionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of a company belongs to the top of a chain, when one company owns the next one?
   * Groups of companies. Gives the percentage of the last company that belongs to the owners of the parent, 15 places. The first row is a company right under the parent, and each later row is a company under the one before it. Share of a row: direct + percent x share of the row before / 100; for the first row the share before is 100. The table has each share, the part of the outside owners, and what each of them gets of the profit: the outside part is rounded, and the owners get the rest. Control is another question: the parent controls a company when it controls each link, even where its share is below half.
   * Example: `finance.chain_holding({ companies: "Daughter=80==200000;Granddaughter=60=10=100000" })` gives the value "58".
   */
  chain_holding<S extends Show = "answer">(inputs: ChainHoldingInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Who earns what when companies own parts of each other?
   * Groups of companies. Gives the whole profit of the first company with its part of the others, rounded. The whole profit of each one is its own profit + for each company that it owns a part of: percent x the whole profit of that one / 100. All of these hold at once and are solved as equations, not step by step. The table has for each company the own profit, the whole profit, the percentage of its outside owners (100 less what the others in the list own), and what these outside owners get: whole profit x that percentage / 100, rounded, where the last company takes what rounding leaves. All outside owners together get exactly the sum of all own profits. It is refused when nobody outside owns anything of a ring of companies.
   * Example: `finance.cross_holding({ companies: "A=100000;B=60000", holdings: "A=B=80;B=A=10" })` gives the value "160869.57".
   */
  cross_holding<S extends Show = "answer">(inputs: CrossHoldingInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do the accounts of a whole group look: a parent and its subsidiaries, line by line, with everything inside the group taken out (IFRS 10)?
   * Groups of companies. Gives the profit of the group that belongs to the owners of the parent. Lines with the same name and kind are added. The tables "profit and loss" and "balance sheet" have a column for each company, then what is taken out or added: purchase, inside deals, profit in stock, written off, outside owners; and last the group. The table "subsidiaries" has the goodwill and the share of the outside owners of each one. GOODWILL of a subsidiary: cost + first share of the outside owners - equity_then - difference. That first share is others_value, or (100 - percent)% of (equity_then + difference), rounded. A goodwill below 0 was a gain of an earlier time and stands in the line "earned by subsidiaries before this year"; that line also bears in_opening of all deals and impaired_before. It stands in the balance sheet less impaired_before and impaired_now. DIFFERENCE: a row "fair value differences" in the assets, less written_before and written_now. The expense row "written off on purchases" has written_now + impaired_now. PROFIT of a subsidiary for its outside owners: its profit - written_now - in_stock + in_opening of goods that it sold (and with others_value also - impaired_now) x (100 - percent) / 100, rounded. OUTSIDE OWNERS at the end: first share + that part of (equity of the subsidiary without this year's profit and dividends - equity_then - written_before - in_opening of goods it sold, and with others_value - impaired_before), rounded + their profit - their dividends. Dividends of a subsidiary: percent of them, rounded, come off the parent's line dividend_line, and the rest is that of the outside owners. INSIDE DEALS: sales come off sales_line and cost_line, unpaid off receivable_line and payable_line; in_stock comes off stock_line, and cost_line rises by in_stock - in_opening. Deferred tax is not worked out. The subsidiaries are owned for the whole year and by the parent itself. It is refused when a company does not balance, and the group always balances.
   * Example: `finance.group_accounts({ parent: "P", lines: "P=Investments=asset=800;P=Plant=asset=1000;P=Stock=asset=...", subsidiaries: "S=80=800=700=100==10=10===50", inside: "P=S=300=60=15" })` gives the value "357.00".
   */
  group_accounts<S extends Show = "answer">(inputs: GroupAccountsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a deal in another currency gain or lose until it is paid (IAS 21)?
   * Foreign money in the books. Gives the exchange gain from the first day to the last one, below 0 for a loss. At each rate the amount is worth amount x rate, rounded; the gain of a step is the new value less the one before, and the other way round when you owe the money. The goods, the sale or the service keep the value of the first day; only the debt changes. The table has each step, so that each year gets its own gain.
   * Example: `finance.foreign_deal({ amount: "10000", rates: "83 84.5 82", side: "receive" })` gives the value "-10000.00".
   */
  foreign_deal<S extends Show = "answer">(inputs: ForeignDealInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do balances in other currencies stand at the end of a year, and what goes into the profit (IAS 21, paragraph 23)?
   * Foreign money in the books. Gives the exchange gain that goes into the profit, below 0 for a loss: the sum of the differences of all rows of the kind money. Each new value is amount x rate, rounded, and the difference is the new value less book. kind=cost: the value stays as it is in the books, and its rate is not used. kind=fair: amount is the new fair value in the other currency and is turned at the rate of its day; the difference goes where the change of that fair value goes, so it is shown apart. Debts are below 0 in amount and in book.
   * Example: `finance.restate_balances({ items: "Bank=money=5000=410000=84;Supplier=money=-2000=-166000=84..." })` gives the value "8000.00".
   */
  restate_balances<S extends Show = "answer">(inputs: RestateBalancesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do the accounts of a foreign company look in the currency of the group (closing rate method, IAS 21, paragraph 39)?
   * Foreign money in the books. Gives the currency translation reserve that makes the balance sheet fit, a part of equity, below 0 for a loss: assets - liabilities - equity - profit, all in the currency of the group. Assets and liabilities are turned at closing_rate; income and expenses at average_rate, or at their own rate; each line of equity at its own rate, or it has its amount in home, such as profits kept from earlier years. Each line is rounded. The reserve is that of all years until now. The table has each line with its rate, the profit, the reserve, and the working shows the reserve a second time from equity and profit, without rounding, when no line has home. It is refused when the accounts do not balance in their own currency.
   * Example: `finance.translate_statements({ lines: "Plant=asset=800;Cash=asset=400;Loan=liability=300;Capital...", closing_rate: "80", average_rate: "78" })` gives the value "6400.00".
   */
  translate_statements<S extends Show = "answer">(inputs: TranslateStatementsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do the accounts of a foreign company look when it is treated like a part of the parent (temporal method)?
   * Foreign money in the books. Gives the exchange gain that goes into the profit, below 0 for a loss: assets - liabilities - equity - profit before it, all in the currency of the parent. Money items are turned at closing_rate. All other assets and debts need their own rate, that of the day they arose; so does equity, or it has its amount in home. Income and expenses are turned at average_rate, or at their own rate: depreciation and goods used take the rate of the asset. Each line is rounded. The working has the profit before and after the gain. It is refused when the accounts do not balance in their own currency.
   * Example: `finance.translate_temporal({ lines: "Plant=other-asset=800=70;Cash=money-asset=400;Loan=money-...", closing_rate: "80", average_rate: "78" })` gives the value "-1400.00".
   */
  translate_temporal<S extends Show = "answer">(inputs: TranslateTemporalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do accounts look in money of the last day when prices rise very fast (IAS 29)?
   * Foreign money in the books. Gives the gain on the money items, below 0 for a loss: assets - liabilities - equity - profit before it, all in money of the last day. It goes into the profit. Money items stay as they are. Every other asset and debt, and each line of equity, is amount x closing_index / its index, where its index is that of the day it was bought or paid in; what stands at its value of the last day already has closing_index as its index. Income and expenses are amount x closing_index / average_index, or their own index, such as that of the asset for depreciation. Each line is rounded. Who owes more money than he has gains. A line of equity may have its amount in money of the last day in home. It is refused when the accounts do not balance before.
   * Example: `finance.hyperinflation({ lines: "Plant=other-asset=800=100;Cash=money-asset=400;Loan=money...", closing_index: "200", average_index: "160" })` gives the value "125.00".
   */
  hyperinflation<S extends Show = "answer">(inputs: HyperinflationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What happens in the books of the tenant when a lease gets less space or a shorter time (IFRS 16, paragraph 45)?
   * Leases: owners, changes and special cases. Gives the gain for the profit, below 0 for a loss: what comes off the liability - what comes off the asset. less=space: both fall by (100 - kept_percent)%. less=time: the asset falls by (100 - kept_percent)%, and the liability falls to the value of old_payments at old_percent. Then the liability is worked out again from new_payments at percent, and the difference to what was left changes the asset and not the profit; where the asset would fall below 0, the rest is added to the gain. Every amount is rounded where it is worked out. The working has the new liability and the new asset.
   * Example: `finance.lease_reduction({ liability: "210618", asset: "184002", less: "space", kept_percent: "50", new_payments: "30000 30000 30000 30000 30000", percent: "5", split: "divided", every: "year", round: "0" })` gives the value "13308".
   */
  lease_reduction<S extends Show = "answer">(inputs: LeaseReductionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does a lease stand in the books of the owner when the tenant gets almost all risks and rewards (finance lease, IFRS 16)?
   * Leases: owners, changes and special cases. Gives the net investment in the lease on the first day, which is a receivable: all payments and the residual value at today's value, rounded once. With when=beginning the first payment falls on the first day; it is in this amount and is taken off at once. The table has each period: at the start, interest (rounded, the last one takes the difference), received, at the end; the last row ends at exactly the residual value. With cost the working has the gain of the first day, net investment - cost, as a maker or dealer has it; with the implicit rate and the fair value as cost it is 0.
   * Example: `finance.lessor_finance_lease({ payments: "30000 30000 30000", percent: "10", split: "divided", residual: "10000", cost: "80000", every: "year" })` gives the value "82118.71".
   */
  lessor_finance_lease<S extends Show = "answer">(inputs: LessorFinanceLeaseInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does the owner of a thing earn on a lease that is only a rental (operating lease, IFRS 16, paragraph 81)?
   * Leases: owners, changes and special cases. Gives the income of one period: all payments + what was received on the first day - what was given to the tenant, in equal parts, rounded; the last period takes the difference. The table has each period: received, income, the difference that stands in the balance sheet at the end (above 0 the tenant still owes it, below 0 it was received early), depreciation of the thing, and its value at the end. Depreciation of a period: (cost - residual) / life, rounded, and for the periods of the lease also deal_costs / the number of periods, rounded, where the last period of the lease takes the difference.
   * Example: `finance.lessor_lease({ payments: "0 12000 12000", cost: "100000", residual: "20000", life: "10", deal_costs: "600" })` gives the value "8000.00".
   */
  lessor_lease<S extends Show = "answer">(inputs: LessorLeaseInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does somebody gain who sells a thing and rents it back (IFRS 16, paragraphs 98 to 103)?
   * Leases: owners, changes and special cases. Gives the gain that counts, below 0 for a loss: (fair - book) x (fair - kept right) / fair, rounded. The kept right is the value of the lease payments today (rounded) - (price - fair): what the buyer paid above the fair value is a loan, and what the buyer paid too little is a prepaid rent. The right-of-use asset is book x kept right / fair, rounded. The working has the lease liability, the loan or the prepaid rent, the asset and the gain. With sale=no nothing was sold (IFRS 15): the thing stays in the books, the price is a loan, and the gain is 0. It is refused when the kept right is below 0 or more than fair.
   * Example: `finance.sale_leaseback({ price: "2000000", fair: "1800000", book: "1000000", payments: "120000 120000 120000 120000 120000 120000 120000 120000 1...", percent: "4.5", split: "divided", every: "year", round: "0" })` gives the value "240356".
   */
  sale_leaseback<S extends Show = "answer">(inputs: SaleLeasebackInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does a lease stand in the books when the rent follows a price index (IFRS 16, paragraphs 28 and 42)?
   * Leases: owners, changes and special cases. Gives the lease liability just after the last change of the rent that is known. The rent of a period is payment x its index / the first index, rounded. On the first day the lease is worked out as if the rent never changed. Each time the index at the start of a period gives another rent, the liability is worked out again with that rent for all periods left, at the old rate, and the asset changes by the same amount; where the asset would fall below 0, the rest goes to the profit. Periods after the last index keep its rent. The table has each period: rent, liability at the start, change, interest, liability at the end, asset at the end. With when=beginning the first rent is paid on the first day: it goes into the asset and never into the liability, and a changed rent that falls due at once is in the liability just after the change. The asset is written off in equal parts over the periods left, each rounded. Interest is rounded, and the last one takes the difference.
   * Example: `finance.indexed_lease({ payment: "50000", count: "10", indexes: "125 125 135", percent: "5", split: "divided", every: "year", when: "beginning", round: "0" })` gives the value "366464".
   */
  indexed_lease<S extends Show = "answer">(inputs: IndexedLeaseInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * May a short or a small lease stay out of the balance sheet, and what does it cost in each period (IFRS 16, paragraphs 5 to 8)?
   * Leases: owners, changes and special cases. Gives the cost of one period: all payments / the number of payments, rounded; the last period takes the difference. It is refused when neither rule holds: a lease is short with 12 months or less and without an option to buy; it is small when the thing, when new, is worth no more than limit. The table has each period with what is paid, the cost, and what stands in the balance sheet at the end (above 0 paid early, below 0 still owed).
   * Example: `finance.short_lease({ payments: "0 3000 3000 3000", months: "12" })` gives the value "2250.00".
   */
  short_lease<S extends Show = "answer">(inputs: ShortLeaseInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Is a lease a finance lease or an operating lease for the owner (IFRS 16, paragraphs 61 to 65)?
   * Leases: owners, changes and special cases. Gives 1 for a finance lease and 0 for an operating lease. It is a finance lease when at least one sign is there: the thing goes over to the tenant; an option to buy will surely be used; months / life x 100 is at least major_percent; payments_today / fair x 100 is at least nearly_percent; only this tenant can use the thing. IFRS gives no numbers for the two percentages; 75 and 90 are those that many use. The table has each sign with what was found, the limit, and yes or no. Ratios are compared without rounding.
   * Example: `finance.lease_kind({ months: "48", life: "60", payments_today: "80000", fair: "100000" })` gives the value "1".
   */
  lease_kind<S extends Show = "answer">(inputs: LeaseKindInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the real interest rate of a loan or a bond with all its fees, and what does it stand for after each period (effective interest method, IFRS 9)?
   * Financial instruments. Gives the real rate in percent a year: (1 + rate of a period)^(periods in a year) - 1, 15 places. The working also has the rate of one period. The real rate of a period is the one at which all payments together are worth the first amount; it is not rounded. Interest of a period: the amount at its start x this rate, rounded; the last one takes the difference, so that the amount ends at exactly 0. The table has each period: at the start, interest, paid, at the end (amortised cost), and a row total.
   * Example: `finance.effective_interest({ amount: "1000", payments: "59 59 59 59 1309", every: "year", round: "0" })` gives the value "9.995318668906873".
   */
  effective_interest<S extends Show = "answer">(inputs: EffectiveInterestInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How are fees and a premium or discount spread over the life of a loan or a bond?
   * Financial instruments. Gives the whole amount that is spread: premium + fees for the one who lends, and premium - fees for the one who borrows. Above 0 it makes the interest of each period smaller than what is paid, below 0 larger. The loan starts at face + this amount and ends at face. way=effective: interest at the real rate; the part of a period is what is paid as interest less that. The real rate of a period is the one at which all payments together are worth the first amount; it is not rounded. Interest of a period: the amount at its start x this rate, rounded; the last one takes the difference, so that the amount ends at exactly 0. way=equal: the same part each period, rounded, and the last one takes the difference. The interest paid in a period is face x percent / 100 / periods in a year, rounded. The table has each period with the interest paid, the part, the interest in the profit, and the loan at the end.
   * Example: `finance.spread_fees({ face: "100000", percent: "8", count: "4", premium: "-3000", fees: "500", side: "borrow", every: "year" })` gives the value "-3500".
   */
  spread_fees<S extends Show = "answer">(inputs: SpreadFeesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Where do the changes go when shares or bonds stand in the books at fair value (IFRS 9)?
   * Financial instruments. Gives all changes that go into the profit, below 0 for a loss. kind=profit: each change goes into the profit, and costs too, on the first day. kind=shares: everything goes into a reserve in equity (other comprehensive income) and never into the profit; when they are sold, the reserve moves to other reserves. kind=debt: a change of the fair value less the change of the amortised cost goes into the reserve (the interest that makes the amortised cost change is not shown here); when it is sold, the reserve goes into the profit. For shares and debt the costs are a part of the first amount. Nothing is rounded. The table has each date with the value, the change, what goes to the profit, what goes to equity, and the reserve.
   * Example: `finance.fair_value_changes({ values: "100000 104000 101000", kind: "debt", amortised: "100000 100500 101000", sold: "yes" })` gives the value "0".
   */
  fair_value_changes<S extends Show = "answer">(inputs: FairValueChangesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much is set aside for customers who may not pay, by the age of their bills (expected credit losses, IFRS 9)?
   * Financial instruments. Gives the allowance at the end: for each age amount x percent / 100, rounded, all added. With opening and written_off the working has the cost of the year: allowance - (opening - written_off), below 0 for income. The table has each age, and a row total.
   * Example: `finance.credit_loss_table({ ages: "Not due=15000000=0.3;1 to 30 days=7500000=1.6;31 to 60 da..." })` gives the value "580000.00".
   */
  credit_loss_table<S extends Show = "answer">(inputs: CreditLossTableInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much is set aside for loans in the three stages (expected credit losses, IFRS 9)?
   * Financial instruments. Gives the allowance for all loans, each one rounded. Stage 1: exposure x default_percent x loss_percent / (1 + rate), that is the loss of the next 12 months. Stage 2: the same for every year until the end: in year t the loan fails with the chance (1 - default)^(t - 1) x default, and the loss of that year is divided by (1 + rate)^t. Stage 3: exposure x loss_percent, because the loan has failed already; default_percent and years are not used. A loss counts at the end of its year, and the exposure stays the same. The table also has the interest of the next year: exposure x rate, and for stage 3 (exposure - allowance) x rate, rounded.
   * Example: `finance.credit_loss_stages({ loans: "A=1=1000000=2=40=10;B=2=500000=8=50=10=3;C=3=200000==60=10" })` gives the value "173379.42".
   */
  credit_loss_stages<S extends Show = "answer">(inputs: CreditLossStagesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of a convertible bond is debt, and how much is equity, for the company that issued it (IAS 32)?
   * Financial instruments. Gives the debt part: all payments at today's value, at the rate of a bond without the right to convert, rounded once. The equity part is the rest: amount - debt, and it never changes later. It is refused when the debt is more than the amount. Costs of the issue are shared in the ratio of the two parts: the part of the debt is rounded. The table has the debt over time, starting at debt - its costs, at its real rate. The real rate of a period is the one at which all payments together are worth the first amount; it is not rounded. Interest of a period: the amount at its start x this rate, rounded; the last one takes the difference, so that the amount ends at exactly 0.
   * Example: `finance.split_convertible({ amount: "2000000", payments: "120000 120000 2120000", percent: "9", split: "divided", every: "year", round: "0" })` gives the value "1848122".
   */
  split_convertible<S extends Show = "answer">(inputs: SplitConvertibleInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Does a hedge work: do its gains make up for the losses of what it protects?
   * Financial instruments. Gives the dollar offset in percent: -(all changes of the hedge added) / (all changes of the item added) x 100, 15 places. 100 is a perfect hedge. The working says whether it lies from low_percent to high_percent. With 3 or more periods it also has the regression with the item as x and the hedge as y: the slope (-1 is perfect) and R2. IFRS 9 has no limits in numbers any more; 80 to 125 comes from IAS 39 and is still used by many. The table has each period with its own offset and the one of all periods until then; where the item did not change there is none.
   * Example: `finance.hedge_effect({ item: "-1000 400 -700 500", hedge: "950 -420 690 -460" })` gives the value "95".
   */
  hedge_effect<S extends Show = "answer">(inputs: HedgeEffectInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How are the gains and losses of a hedge booked (IFRS 9, part 6.5)?
   * Financial instruments. Gives what goes into the profit in all periods together, below 0 for a loss. kind=fair (fair value hedge): the changes of the hedge and of the item both go into the profit, so only what does not fit together is left. kind=cash (cash flow hedge, and a hedge of a foreign company): the reserve in equity at the end of each period is the smaller one, without sign, of all changes of the hedge until then and all changes of the item until then, with the sign of the hedge; it is 0 when both have the same sign; the change of the reserve goes to equity, and the rest of the change of the hedge goes into the profit. What was in the reserve goes into the profit or into the cost of the goods when the hedged payment comes; that is not shown here. Nothing is rounded. The table "periods" has all changes, and the table "entries" has what is debited and credited.
   * Example: `finance.hedge_entries({ kind: "cash", item: "-1000 -300 500", hedge: "1100 250 -520" })` gives the value "30".
   */
  hedge_entries<S extends Show = "answer">(inputs: HedgeEntriesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is gained or lost when the terms of a loan are changed, or when it is paid back early (IFRS 9)?
   * Financial instruments. Gives the gain of the one who borrowed, below 0 for a loss. Test: new_payments at today's value at the old rate (percent) + fees, against book. When the difference is at least test_percent of book, the old loan is gone and a new one starts: gain = book - new_payments at today's value at market_percent - fees. When it is less, the loan goes on: gain = book - new_payments at today's value at the old rate; the fees come off the loan and are spread over its life. Today's values are rounded once. Without new_payments the loan is paid back with paid: gain = book - paid - fees. The working has the difference in percent and the new book value.
   * Example: `finance.loan_modification({ book: "100000", new_payments: "5000 5000 5000 105000", percent: "8", split: "divided", market_percent: "9", fees: "1000", every: "year" })` gives the value "9936.38".
   */
  loan_modification<S extends Show = "answer">(inputs: LoanModificationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a guarantee for the loan of somebody else stand for in the books of the one who gives it (IFRS 9)?
   * Financial instruments. Gives the liability at the end of period done: the larger one of the expected loss and what is left of the fee. What is left of the fee is fee - fee x done / periods, where the part that was earned is rounded. The working has the income until then, and what the expected loss adds to the cost.
   * Example: `finance.financial_guarantee({ fee: "30000", periods: "5", done: "2", expected_loss: "25000" })` gives the value "25000".
   */
  financial_guarantee<S extends Show = "answer">(inputs: FinancialGuaranteeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do shares or bonds stand for after buying, selling, bonus shares and dividends, and what was gained?
   * Financial instruments. Gives the cost of what is left at the end, rounded as below. by=average: a sale takes cost x quantity sold / quantity held, rounded, and everything when nothing is left. by=fifo: the oldest pieces are sold first, each purchase at its own cost; a part of a purchase takes its cost in the ratio of the pieces, rounded. Rows in their order. buy: amount without interest joins the cost. bonus: more pieces for no cost, a purchase of their own with cost 0 for fifo. sell: gain = amount - the cost of what is sold. income: dividends and interest, straight into the profit. back: money that gives back a part of the cost, such as a dividend from profits of the time before the purchase; it comes off the cost in the ratio of the costs of the purchases (rounded, the last one takes the difference) and cannot be more than the cost. interest: what was paid for interest that had run up inside a purchase comes off the income, and what was received for it in a sale adds to it. The table has each row with the pieces, the cost afterwards, the gain and the income, and a row total.
   * Example: `finance.investment_accounts({ moves: "buy=100=10000;bonus=50;sell=60=6000;income==900;buy=20=2400", by: "average", worth: "8000" })` gives the value "8400.00".
   */
  investment_accounts<S extends Show = "answer">(inputs: InvestmentAccountsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which price is the fair value when there are several sources (IFRS 13)?
   * Financial instruments. Gives the fair value: quantity x (price - transport) of the source that counts, rounded. First only the sources with the lowest level number that is there. Among them, when each one has a volume, the principal market counts, the one with the largest volume; the first one in the list when two are equal. Otherwise the most advantageous one counts: the largest price - transport - costs. Costs of selling decide which market that is, but they never come off the fair value. The table has each source.
   * Example: `finance.fair_value_level({ sources: "Market A=1=26=2=3;Market B=1=25=2=1;Own model=3=27", quantity: "100" })` gives the value "2300.00".
   */
  fair_value_level<S extends Show = "answer">(inputs: FairValueLevelInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How is a company doing? All its ratios for two years.
   * Company numbers. Gives no single value; the table of ratios.
   */
  read_company<S extends Show = "answer">(inputs: ReadCompanyInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * How is one ratio of read_company worked out for this year?
   * Company numbers. Gives that ratio.
   * Example: `finance.explain_company({ revenue: "1000 1200", operating_profit: "150 200", profit: "90 130", assets: "800 900", equity: "400 500", days: "365", ratio: "net margin" })` gives the value "10.833333333333333".
   */
  explain_company<S extends Show = "answer">(inputs: ExplainCompanyInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did a company earn in the year (profit and loss)?
   * Statements. Gives the profit for the year, before other comprehensive income. The table "Profit and loss" has the columns line and amount: all lines, with expenses below 0, and the subtotals between them, each one after the lines that it adds up. The working has the subtotals: "gross profit" (revenue - cost), "operating profit" (+ income - expense), "profit before tax" (+ finance-income - finance-cost + associate), "profit from continuing business" (- tax) and "profit for the year" (+ discontinued). When there are lines of other-comprehensive, "total comprehensive income" follows. Groups without lines are 0. These are sums only, and nothing is rounded.
   * Example: `finance.income_statement({ lines: "Sales=390000=revenue;Cost of sales=245000=cost;Other inco..." })` gives the value "121250".
   */
  income_statement<S extends Show = "answer">(inputs: IncomeStatementInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a company own, what does it owe, and does the balance sheet balance?
   * Statements. Gives the total of all assets. The table "Balance sheet" has the columns line and amount. The working has "long-term assets", "current assets", "total assets", "equity", "long-term liabilities", "current liabilities", "equity and liabilities", "difference" (total assets less equity and liabilities; a balance sheet with a difference is not refused) and "working capital" (current assets less current liabilities). These are sums only, and nothing is rounded.
   * Example: `finance.balance_sheet({ lines: "Machines=500000=long-asset;Depreciation so far=-120000=lo..." })` gives the value "500000".
   */
  balance_sheet<S extends Show = "answer">(inputs: BalanceSheetInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How did the profit become cash (cash flow statement, indirect method)?
   * Statements. Gives the change in cash: cash from operations + cash from investing + cash from financing, without the effect of exchange rates. Cash from operations is profit + non-cash - asset-rise + liability-rise + operating. The table "Cash flow" has the columns line and amount, with amounts as they change cash. After the three parts and "change in cash" the table goes on with the rows "cash at the start", "effect of exchange rates" (the lines of exchange added; only when there is one), "cash at the end" and, when closing is given and differs, "difference". The working has "cash from operations", "cash from investing", "cash from financing", "change in cash" (the three added), "effect of exchange rates" when there is such a line, and "cash at the end" (opening + change in cash + effect of exchange rates). With closing it also has "difference" (closing less cash at the end), which should be 0. These are sums only, and nothing is rounded.
   * Example: `finance.cash_flow_indirect({ profit: "3350", lines: "Depreciation=450=non-cash;Customers=500=asset-rise;Stock=...", opening: "160" })` gives the value "760".
   */
  cash_flow_indirect<S extends Show = "answer">(inputs: CashFlowIndirectInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Where did cash come from and where did it go (cash flow statement, direct method)?
   * Statements. Gives the change in cash: cash from operations + cash from investing + cash from financing, without the effect of exchange rates. The table "Cash flow" has the columns line and amount. After the three parts and "change in cash" the table goes on with the rows "cash at the start", "effect of exchange rates" (the lines of exchange added; only when there is one), "cash at the end" and, when closing is given and differs, "difference". The working has "cash from operations", "cash from investing", "cash from financing", "change in cash" (the three added), "effect of exchange rates" when there is such a line, and "cash at the end" (opening + change in cash + effect of exchange rates). With closing it also has "difference" (closing less cash at the end), which should be 0. These are sums only, and nothing is rounded.
   * Example: `finance.cash_flow_direct({ lines: "From customers=30150=operating;To suppliers and staff=-27...", opening: "160", closing: "-40" })` gives the value "-200".
   */
  cash_flow_direct<S extends Show = "answer">(inputs: CashFlowDirectInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do the lines of the profit and loss become cash received and paid (indirect turned into direct)?
   * Statements. Gives cash from operations: the sum of all lines as cash. Each line is amount - non_cash - asset_rise + liability_rise. The table "Cash by line" has the columns line, in the profit, without cash, rise of assets, rise of liabilities and cash, with the signs of the inputs, and a last row total. The working also starts from the profit (all amounts added) and comes to the same number: "profit", "without cash", "rise of assets", "rise of liabilities" and "cash from operations". These are sums only, and nothing is rounded.
   * Example: `finance.cash_flow_convert({ lines: "Customers=30650=0=500;Suppliers and staff=-26910=-450=-10..." })` gives the value "2100".
   */
  cash_flow_convert<S extends Show = "answer">(inputs: CashFlowConvertInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How did the owners' equity change in the year, part by part?
   * Statements. Gives all equity at the end. The table "Changes in equity" has one column for each part of equity, in the order of opening, and a column total. Its rows are at the start, corrections, at the start corrected, profit for the year, other comprehensive income, shares, dividends, transfers, other changes and at the end; a row for which there is no change is left out, and "at the start corrected" is there only with a correction. Transfers between parts must add up to 0. These are sums only, and nothing is rounded.
   * Example: `finance.equity_changes({ opening: "Capital=600000;Retained=118100;Reserves=-4000", changes: "Retained=correction=400;Retained=profit=53200;Retained=di..." })` gives the value "814100".
   */
  equity_changes<S extends Show = "answer">(inputs: EquityChangesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do all statements of a company come out of its trial balance, and do they fit together?
   * Statements. Gives the profit for the year. Five tables, all made from the two trial balances. "Profit and loss", with the columns line, this year and year before: all accounts of profit and loss with expenses below 0, and the rows gross profit, operating profit, profit before tax and profit for the year. "Balance sheet", with the same columns: the accounts, and the rows long-term assets, current assets, total assets, retained earnings (retained + profit for the year - dividends), equity, long-term liabilities, current liabilities and equity and liabilities. "Cash flow" of this year, indirect, with the columns line and amount: it starts from the profit for the year, so interest and tax stay in operations; depreciation is added back, gains on sale are taken off, and the change of every other account since the year before is a cash flow: current-asset and current-liability in operations, fixed-asset and investment in investing, short-loan, long-loan, capital and dividends in financing; what is 0 has no line there. The rows that add up are cash from operations, cash from investing, cash from financing, change in cash, cash at the start and cash at the end. "Changes in equity", with the columns what, capital, retained earnings and total: at the start, profit for the year, shares, dividends, at the end. "Checks", with the columns check, difference and fits (yes or no): assets against equity and liabilities in both years, change in cash against the cash accounts, and retained earnings at the start against the end of the year before. The differences are total assets less equity and liabilities, for "balance sheet, this year" and "balance sheet, year before"; cash at the end less the cash accounts of this year, for "cash flow"; and retained earnings at the start of this year less those at the end of the year before, for "retained earnings". These are sums only, and nothing is rounded.
   * Example: `finance.statements({ trial: "Sales=revenue=-5000=-4000;Cost of sales=cost=3000=2500;Wa..." })` gives the value "600".
   */
  statements<S extends Show = "answer">(inputs: StatementsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is every line in percent of sales or of all assets (common size)?
   * Statements. Gives the last line in percent of the base line: amount / amount of the base x 100. The table "Common size" has the columns line, amount and percent for every line, with 15 decimals in the data.
   * Example: `finance.common_size({ lines: "Sales=250000;Cost of sales=-150000;Expenses=-62500;Profit...", base: "Sales" })` gives the value "15".
   */
  common_size<S extends Show = "answer">(inputs: CommonSizeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How did the lines of a statement develop over several years, side by side?
   * Statements. Gives the first line in the last period, in percent of the first period. Three tables, each with a row for every line and a column for every period, both in the order in which they first appear: "Amounts", "Change in percent" (against the period before, and empty for the first one) and "Trend" (in percent of the first period). A percentage is empty when the amount that it is measured against is 0 or below, and an amount that is not given is empty too, with everything that needs it. There must be from 2 to 100 periods. The first line must have an amount above 0 in the first period, and one in the last. Percentages have 15 decimals in the data.
   * Example: `finance.trend_table({ amounts: "Sales=2022=200;Sales=2023=230;Sales=2024=260;Profit=2022=..." })` gives the value "130".
   */
  trend_table<S extends Show = "answer">(inputs: TrendTableInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do earlier years look after a mistake is put right or a method is changed?
   * Statements. Gives what is added to the equity at the start of the last period, after tax (IAS 8): the effects of all periods before it. The effect of a period on profit is correction - correction x percent / 100, where the tax is rounded for each period by itself. The table "Restated" has the columns period, profit reported, effect on profit, profit restated, equity reported, effect on equity (all effects up to the end of that period, with before) and equity restated. All periods are corrected as if it had always been done right.
   * Example: `finance.restate_earlier({ periods: "2023=20000=34000=-6500;2024=23800=57800=0", percent: "30" })` gives the value "-4550".
   */
  restate_earlier<S extends Show = "answer">(inputs: RestateEarlierInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which parts of a company must be reported by themselves (segments)?
   * Statements. Gives how much of the outside sales the segments to report have, in percent. By IFRS 8 (and ASC 280) a segment is to be reported when it reaches 10% in one of three tests: its sales, outside and inside together, against those of all segments; its profit or loss, without the sign, against the larger one of all profits added and all losses added; its assets against those of all segments. The table "Segments" has the columns segment, sales in percent, profit in percent, assets in percent and report (yes or no); a percentage is empty when all segments together have 0. When the reported segments have less than 75% of the outside sales, a note says that more of them must be reported; which ones is the company's choice, so none is added. Without any outside sales the percentage has no meaning, and it is refused. Percentages have 15 decimals in the data.
   * Example: `finance.segment_report({ segments: "Cars=5000=0=200=4000;Engines=900=3000=-70=1500;Software=4..." })` gives the value "98.550724637681159".
   */
  segment_report<S extends Show = "answer">(inputs: SegmentReportInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the profit of a quarter or a half-year, with the tax rate of the whole year?
   * Statements. Gives the profit after tax of this part of the year. A line of this part is to_date - earlier. By IAS 34 the tax follows the rate that is expected for the whole year: tax from the start of the year = profit before tax x percent / 100, rounded; the tax of this part is that less earlier_tax, so a new expectation is caught up here. The same holds for a loss, where tax is below 0. The table "Part of the year" has the columns line, this part and year to date, with expenses below 0, and the rows profit before tax, tax and profit after tax.
   * Example: `finance.interim_report({ lines: "Sales=income=900000=400000;Costs=expense=700000=320000", percent: "25" })` gives the value "90000".
   */
  interim_report<S extends Show = "answer">(inputs: InterimReportInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How is a stopped business shown apart from the rest (discontinued operations)?
   * Statements. Gives the one line for the stopped business after tax (IFRS 5): its income - its expenses - its tax + gain - gain_tax. The table "With and without the stopped business" has the columns line, whole company, stopped and going on, with expenses and tax below 0, and the rows profit before tax, profit after tax, gain of the sale after tax (gain - gain_tax; empty in the column going on), stopped business (in the column going on: the one line) and profit for the year (in the column going on: profit after tax of what goes on + that line). These are sums only, and nothing is rounded.
   * Example: `finance.discontinued_part({ lines: "Sales=income=100000=15000;Costs=expense=80000=17000;Tax=t...", gain: "-3000", gain_tax: "-750" })` gives the value "-3750".
   */
  discontinued_part<S extends Show = "answer">(inputs: DiscontinuedPartInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Where did working capital come from and what was it used for (fund flow statement)?
   * Statements. Gives the change in working capital: current assets less current liabilities at the end, less the same at the start. The table "Working capital" has the columns account, before, now and effect (a current asset that rose and a current liability that fell are above 0), and a last row "working capital" with current assets less current liabilities. "Funds from operations" has the columns line and amount: profit + add-back - take-off. "Sources and uses" has the same columns: funds from operations and every source above 0, every use below 0, and a last row "sources less uses". The working has "working capital before", "working capital now", "change in working capital", "funds from operations", "sources less uses" and "difference" (sources less uses, less the change), which should be 0 and is not refused when it is not. These are sums only, and nothing is rounded.
   * Example: `finance.fund_flow({ profit: "50000", lines: "Depreciation=12000=add-back;Gain on a machine sold=2000=t...", balances: "Stock=asset=30000=45000;Customers=asset=25000=32000;Cash=..." })` gives the value "25000".
   */
  fund_flow<S extends Show = "answer">(inputs: FundFlowInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much value did a company add, and who got it (value added statement)?
   * Statements. Gives the value added: sales + income - bought, and with net also - depreciation. The table "Value added" has the columns line and amount, with what is taken off below 0, then the row "gross value added" and, with net, depreciation and the row "net value added". The table "Who got it" has the columns line, amount and percent (of the value added, with 15 decimals in the data; empty when the value added is not above 0), and a last row total; with gross the depreciation is one of its lines, because it stays in the company. The working has "difference", the value added less all that was shared out; it should be 0 and is not refused when it is not. Apart from the percentages nothing is rounded.
   * Example: `finance.value_added_statement({ lines: "Sales=500000=sales;Materials=260000=bought;Services=40000...", by: "gross" })` gives the value "200000".
   */
  value_added_statement<S extends Show = "answer">(inputs: ValueAddedStatementInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did a trader earn, and what do the trader's books look like at the end of the year (final accounts)?
   * Statements. Gives the net profit, or the net loss below 0. "Trading account": sales - returns - cost of goods sold, where that is opening stock + purchases - purchase returns + direct expenses - closing stock. "Profit and loss": gross profit + income - expenses, with the adjustments. "Balance sheet": fixed assets, current assets with the closing stock and prepaid expenses, against capital + net profit - drawings, loans and liabilities with unpaid expenses. All three tables have the columns line and amount, with what is taken off below 0; their rows that add up are cost of goods sold (below 0 in the table, above 0 in the working), gross profit, net profit, total assets, capital at the end, and capital and liabilities. The working has the same numbers. These are sums only, and nothing is rounded.
   * Example: `finance.trader_accounts({ trial: "Opening stock=20000=opening-stock;Purchases=150000=purcha...", closing_stock: "25000", adjustments: "Salaries unpaid=2000=unpaid;Rent prepaid=1000=prepaid;Fur..." })` gives the value "48500".
   */
  trader_accounts<S extends Show = "answer">(inputs: TraderAccountsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does each branch, project, customer or product earn?
   * Statements. Gives the profit of all parts together: sales - own costs - shared costs. The table "Profit by part" has the columns part, sales, own costs, before shared costs, shared costs, profit and profit in percent (of its sales, with 15 decimals in the data; empty when the sales are 0 or below), and a last row total. The shared costs are shared out so that the rounded shares add up to them exactly: each share is cut off at places, and the units left over go to the parts that lost most by the cut, the first one in the list when they are equal.
   * Example: `finance.profit_by_part({ parts: "North=500000=350000;South=300000=240000;Online=200000=110000", shared: "100000" })` gives the value "200000".
   */
  profit_by_part<S extends Show = "answer">(inputs: ProfitByPartInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does this month, quarter and year so far compare with the one before and with last year?
   * Statements. Gives the sum of the year so far. The table "Comparison" has the rows month, quarter to date and year to date, and the columns period, now, before, change, change in percent, a year ago, change in a year and change in a year in percent. Only whole months count: everything from the 1st of the first month to the last day of the month of on. "Before" is the month before, and for the quarter the same number of months from the start of the quarter before; it is empty for the year. "A year ago" is the same months of the year before. Quarters count from the first month of the year. Dates without an amount count as 0, and amounts outside these periods are left out. A percentage is the change / the earlier amount x 100, with 15 decimals in the data, and empty when the earlier amount is 0 or below.
   * Example: `finance.compare_periods({ amounts: "2025-04-30=100 2025-05-31=110 2026-01-31=120 2026-02-28=1...", on: "2026-05-31", first_month: "4" })` gives the value "290".
   */
  compare_periods<S extends Show = "answer">(inputs: ComparePeriodsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does the profit and loss look in the new groups of IFRS 18?
   * Statements. Gives the operating profit. The table "Profit and loss" has the columns line and amount, sorted by group. The working has "operating profit" (all lines of operating), "profit before financing and income taxes" (+ investing), "profit before income taxes" (+ financing), "profit from continuing business" (+ tax) and "profit for the year" (+ discontinued). IFRS 18 asks for the first two and the last one, for years that begin in 2027 or later. These are sums only, and nothing is rounded.
   * Example: `finance.income_statement_groups({ lines: "Sales=367000=operating;Cost of sales=-241600=operating;Se..." })` gives the value "70600".
   */
  income_statement_groups<S extends Show = "answer">(inputs: IncomeStatementGroupsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did each fund of a town or a state receive and spend, and what is left in it?
   * Statements. Gives what is left in all funds together at the end. The table "Funds" has one column for each fund, in the order of opening, and a column total. Its rows are revenue, spending (below 0), revenue less spending, transfers, borrowing, change, at the start and at the end; all rows are always there. Transfers between the funds must add up to 0. The table "Lines" has the columns line, fund and amount as it changes the fund; first all lines of revenue, then spending, transfer and borrowing, each in the order in which they were given. A note names every fund that ends below 0. These are sums only, and nothing is rounded.
   * Example: `finance.government_funds({ opening: "General=50000;Roads=12000", lines: "Property tax=General=revenue=300000;Fuel tax=Roads=revenu..." })` gives the value "92000".
   */
  government_funds<S extends Show = "answer">(inputs: GovernmentFundsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is my stock worth when the oldest goods go out first (FIFO)?
   * Stock of goods. Gives the value of the goods that are left. The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out), quantity left and value left. The table "Totals" has the rows came in, went out and left, with the columns quantity and cost. The table "Left" has the goods that are left by the day on which they came, with the columns date, quantity, price and value. The working has "came in", "left" and "cost of sales". Inside nothing is rounded. What came in and what is left are rounded at the end, and the cost of what went out is the one less the other, so that they add up; the cells of the table Moves are rounded each by itself. When more goes out than is there, it is refused; stock_short shows such days.
   * Example: `finance.stock_fifo({ moves: "2026-04-01=in=100=10;2026-04-10=in=200=12;2026-04-15=out=..." })` gives the value "1660.00".
   */
  stock_fifo<S extends Show = "answer">(inputs: StockFifoInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is my stock worth at its weighted average cost?
   * Stock of goods. Gives the value of the goods that are left: quantity left x average cost. With moving, the average is worked out again whenever goods come in: (value left + cost of the new ones) / (quantity left + new quantity). With period there is one average: the cost of all that came in / its quantity, and it is used for everything that went out, also before the last goods came; value left in the table Moves is then the quantity left x this average of the whole period, in every row. The average itself is not rounded. The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out), quantity left and value left. The table "Totals" has the rows came in, went out and left, with the columns quantity and cost. The working has "came in", "average cost" (of the goods left; the last one when nothing is left), "left" and "cost of sales". Inside nothing is rounded. What came in and what is left are rounded at the end, and the cost of what went out is the one less the other, so that they add up; the cells of the table Moves are rounded each by itself. When more goes out than is there, it is refused; stock_short shows such days, with period too.
   * Example: `finance.stock_average({ moves: "2026-04-01=in=100=10;2026-04-10=in=200=12;2026-04-15=out=...", when: "moving" })` gives the value "1560.00".
   */
  stock_average<S extends Show = "answer">(inputs: StockAverageInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is my stock worth when the newest goods go out first (LIFO)?
   * Stock of goods. Gives the value of the goods that are left. With moving, each sale takes the newest goods that are there on its day. With period, the goods left are the oldest ones of all that came in, whenever they were sold; then a single sale has no cost of its own, and the cells cost of goods that went out and value left are empty in the table Moves. The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out), quantity left and value left. The table "Totals" has the rows came in, went out and left, with the columns quantity and cost. The table "Left" has the goods that are left, with the columns date, quantity, price and value. The working has "came in", "left" and "cost of sales". Inside nothing is rounded. What came in and what is left are rounded at the end, and the cost of what went out is the one less the other, so that they add up; the cells of the table Moves are rounded each by itself. When more goes out than is there, it is refused; stock_short shows such days, with period too. IAS 2 does not allow LIFO; the United States do.
   * Example: `finance.stock_lifo({ moves: "2026-04-01=in=100=10;2026-04-10=in=200=12;2026-04-15=out=...", when: "moving" })` gives the value "1360.00".
   */
  stock_lifo<S extends Show = "answer">(inputs: StockLifoInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do LIFO numbers become FIFO numbers (LIFO reserve)?
   * Stock of goods. Gives the LIFO reserve at the end: stock by FIFO less stock by LIFO. The working also has "change of the reserve" (reserve - before), "cost of sales by FIFO" (cost - change of the reserve), "tax on the reserve" (reserve x percent / 100, rounded) and "equity by FIFO is higher by" (reserve - that tax). The table "LIFO and FIFO" has the rows stock and cost of sales, with the columns LIFO, FIFO and difference. Only the tax is rounded.
   * Example: `finance.lifo_reserve({ lifo: "80000", fifo: "95000", before: "11000", cost: "400000", percent: "25" })` gives the value "15000".
   */
  lifo_reserve<S extends Show = "answer">(inputs: LifoReserveInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is my stock worth when each thing has its own cost (cars, jewels, houses)?
   * Stock of goods. Gives the cost of the things that are not sold. The table "Items" has the columns item, cost, sold for, profit and left (the cost of a thing that is not sold; the other cells are empty then), and a last row total. The working has "left", "cost of sales", "sales" and "profit". These are sums only, and nothing is rounded.
   * Example: `finance.stock_by_item({ items: "Ring A=12000=15000;Ring B=18000;Ring C=9000=10500;Ring D=..." })` gives the value "43000".
   */
  stock_by_item<S extends Show = "answer">(inputs: StockByItemInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did the stock of a shop cost, when only its sale prices are known (retail method)?
   * Stock of goods. Gives the stock at the end at cost, rounded. First at sale prices: opening_retail + retail + markups - markdowns - sales, which must not be below 0. Then times the share of cost, which is not rounded. average: (opening_cost + cost) / (opening_retail + retail + markups - markdowns). conventional: the same without taking off the markdowns, which comes near to the lower of cost and sale value. fifo: cost / (retail + markups - markdowns), so that the stock at the end is from this year; what is more than that at sale prices is from the opening stock, at opening_cost / opening_retail. When nothing was bought (cost and retail are 0), all goods are from the opening stock, and fifo gives the same as average. The table "Stock" has the columns what and amount, and the rows stock at sale prices, stock at cost and cost of sales. The working has "stock at sale prices", "share of cost" in percent, "stock at cost" and "cost of sales" (opening_cost + cost - the rounded stock).
   * Example: `finance.stock_retail({ cost: "64000", retail: "100000", sales: "92000", opening_cost: "14000", opening_retail: "20000", markups: "5000", markdowns: "3000", by: "conventional" })` gives the value "18720.00".
   */
  stock_retail<S extends Show = "answer">(inputs: StockRetailInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Must my stock be written down, because it will bring less than it cost (lower of cost and net realisable value)?
   * Stock of goods. Gives the value of the stock after the write-down (IAS 2). What one piece will bring is price - selling; when that is below 0 it counts as 0. For each item, quantity x cost and quantity x what one piece will bring are rounded. Then the smaller one of the two counts: for each item, or for the sums of each group, or for the sums of all. The table "Stock" has the columns item (or the name of the group, or all stock), cost, will bring, value and write-down, and a last row total. The working has "cost", "write-down" and "value".
   * Example: `finance.stock_lower_value({ items: "Lamps=100=50=60=5;Chairs=40=120=110=10;Tables=10=300=290=0" })` gives the value "11900.00".
   */
  stock_lower_value<S extends Show = "answer">(inputs: StockLowerValueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do profit and ratios change with the method for stock: FIFO, average or LIFO?
   * Stock of goods. Gives the profit after tax by FIFO less the profit after tax by LIFO. The table "Methods" has the rows FIFO, average and LIFO, and the columns stock left, cost of sales, gross profit (sales - cost of sales), gross margin in percent, tax, profit after tax, stock turned over (cost of sales / stock left) and current ratio ((other_assets + stock left) / liabilities). Stock left and cost of sales are as in stock_fifo, stock_average and stock_lifo with the same when. Tax is percent of gross profit - expenses, rounded, and 0 for a loss. Margin and ratios have 15 decimals in the data; a cell is empty when it would be a division by 0 or when its inputs are not given. When more goes out than is there, it is refused; stock_short shows such days.
   * Example: `finance.stock_method_effect({ moves: "2026-04-01=in=100=10;2026-04-10=in=200=12;2026-04-15=out=...", sales: "5400", when: "moving", expenses: "800", percent: "25", other_assets: "2000", liabilities: "1500" })` gives the value "225".
   */
  stock_method_effect<S extends Show = "answer">(inputs: StockMethodEffectInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How far is the stock that was counted from the stock in the books?
   * Stock of goods. Gives the value of the differences, where less than in the books is below 0. For each item it is (counted - books) x cost, rounded. The table "Count" has the columns item, books, counted, difference, cost and value, and a last row total with the value. The working has "too much" (the values above 0 added), "missing" (those below 0 added), "difference" (both together), "books" (books x cost, rounded for each item and added) and "items that fit", the percentage of items without a difference, with 15 decimals.
   * Example: `finance.stock_count({ items: "Nails=1200=1150=0.5;Hammers=40=40=250;Saws=25=27=400" })` gives the value "775.00".
   */
  stock_count<S extends Show = "answer">(inputs: StockCountInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What was there at the start, what came in, what went out and what is left, for each product?
   * Stock of goods. Gives the value of everything that is left at the end of the last day. The table "Summary" has one row for each product, in the order in which they first appear, and a last row total with the values. Its columns are item, opening quantity, opening value, in quantity, in value, out quantity, out value, closing quantity and closing value. Moves before from make the opening stock, moves from from to to (both days count) are in and out, and later moves are left out. Opening, in and closing values are rounded for each product, and out value is opening + in - closing. When more goes out than is there, it is refused; stock_short shows such days.
   * Example: `finance.stock_summary({ moves: "Pens=2026-03-20=in=100=5;Pens=2026-04-05=in=200=6;Pens=20...", from: "2026-04-01", to: "2026-04-30", by: "fifo" })` gives the value "2900.00".
   */
  stock_summary<S extends Show = "answer">(inputs: StockSummaryInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do goods really cost when freight, duty and insurance are shared out (landed cost)?
   * Stock of goods. Gives the cost of all goods with everything: all amounts + all costs. Each cost is shared out by itself, in the ratio of value, weight or quantity, so that its rounded shares add up to it exactly: each share is cut off at places, and the units left over go to the items that lost most by the cut, the first one in the list when they are equal. The table "Landed cost" has the columns item, quantity, amount, one column for each cost with its name, landed cost, and for one (landed cost / quantity, not rounded, with 15 decimals in the data), and a last row total.
   * Example: `finance.landed_cost({ items: "Lamps=100=50000=200;Chairs=50=30000=600", costs: "Freight=8000=weight;Duty=8800=value;Handling=1000=quantity" })` gives the value "97800.00".
   */
  landed_cost<S extends Show = "answer">(inputs: LandedCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of each product is in which place and in which batch, and what is it worth?
   * Stock of goods. Gives the value of everything that is left. Goods that go out or are moved are the oldest ones of the product in that place, by the day on which they first came in (the row that stands first when the days are equal); with a batch, the oldest ones of that batch. fifo: each piece keeps the price that it came in with. average: all pieces of a product in a place have one average cost, without regard to batches, and it is worked out again whenever goods come in there, also from another place; it is not rounded. Moved goods take their cost and their first day with them. Four tables. "Moves" has the columns date, kind, item, place, to, batch, quantity, cost and left in place (the quantity of the product in the place, after the move; its cells are rounded each by itself). "Places" has item, place, quantity and value. "Batches" has item, place, batch, quantity and value; the value of each row is rounded, and goods without a batch have an empty cell. The values of "Places" are sums of those. "Products" has item, came in, went out, quantity left and value left: came in is rounded, value left is the sum of the batches, and went out is the one less the other. Places and batches with nothing in them are left out of the tables. More goods than are in the place, or in its batch, are refused, and so is a move from a place to the same place.
   * Example: `finance.stock_ledger({ moves: "2026-04-01=in=Milk=Pune=100=40==B1;2026-04-03=in=Milk=Pun...", by: "fifo" })` gives the value "4320.00".
   */
  stock_ledger<S extends Show = "answer">(inputs: StockLedgerInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What happens when more goods go out than are there (negative stock)?
   * Stock of goods. Gives the largest quantity that was missing at any time; 0 when there was always enough. The goods go out first in, first out. Goods that are not there get for the time being the price of the goods that came in last before that, or 0 when none came yet. When goods come in, they fill the gap first, the oldest gap first, and the cost is put right: quantity x (real price - price for the time being). The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out, with the price for the time being), correction (of the cost of what went out earlier) and quantity left, which is below 0 when goods are missing; its money is rounded for each cell by itself. The working has "largest gap", "quantity left", "cost of sales" (with all corrections, rounded at the end) and "value left" (rounded at the end; goods that are still missing count below 0, at their price for the time being).
   * Example: `finance.stock_short({ moves: "2026-04-01=in=50=10;2026-04-05=out=80;2026-04-09=in=100=1..." })` gives the value "30".
   */
  stock_short<S extends Show = "answer">(inputs: StockShortInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How old is my stock?
   * Stock of goods. Gives the average age of the goods left in days, weighted by quantity, with 15 decimals. The goods left are found first in, first out. The age is the number of days from the day on which they came in until on, so goods that came in on that day have age 0. The table "Age" has the columns days, quantity, value and percent (of the quantity, with 15 decimals in the data), and a last row total. With the bands 30 60 90 its rows are 0 to 30, 31 to 60, 61 to 90 and over 90. The value of each row is rounded, and the total is their sum. Moves after on are left out. When more goes out than is there, it is refused; stock_short shows such days. When nothing is left, it is refused.
   * Example: `finance.stock_age({ moves: "2026-01-10=in=100=10;2026-02-20=in=80=11;2026-03-25=in=60...", on: "2026-04-30" })` gives the value "64.588235294117647".
   */
  stock_age<S extends Show = "answer">(inputs: StockAgeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * At what price did I buy and sell on average?
   * Stock of goods. Gives the average buying price: quantity x price of everything bought, added, / the quantity bought. The working also has "average selling price", worked out the same way, and "difference" (selling less buying), when something was sold. The table "Average prices" has the rows bought and sold, with the columns quantity, amount and average price. At least one row must be bought. The prices have 15 decimals.
   * Example: `finance.average_prices({ trades: "bought=100=20;bought=300=24;sold=250=30" })` gives the value "23".
   */
  average_prices<S extends Show = "answer">(inputs: AveragePricesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did I earn on each sale?
   * Stock of goods. Gives the gross profit of all sales together. For each sale, quantity x price and the cost of the goods are rounded, and the profit is the one less the other; the total adds these rows up. The cost is worked out at every move. The table "Sales" has the columns date, quantity, price, sales, cost, profit and margin in percent (profit / sales x 100, with 15 decimals in the data; empty when the sales are 0), and a last row total. When more goes out than is there, it is refused; stock_short shows such days.
   * Example: `finance.gross_profit_by_sale({ moves: "2026-04-01=in=100=10;2026-04-10=in=200=12;2026-04-15=out=...", by: "fifo" })` gives the value "1800.00".
   */
  gross_profit_by_sale<S extends Show = "answer">(inputs: GrossProfitBySaleInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did goods really cost, when the differences from the standard price are known after the month?
   * Stock of goods. Gives the real cost of one piece: standard + all differences / (opening + received), with 15 decimals. All differences are opening_difference + the rows of differences. The working has "differences", "difference for one", "real cost of one", "difference for sales" (all differences x sold / (opening + received), rounded), "difference for stock" (the rest of all differences), "cost of sales" (sold x standard, rounded, + difference for sales) and "stock left" ((opening + received - sold) x standard, rounded, + difference for stock). The table "Real cost" has the rows sold, left and total, with the columns quantity, at the standard price, difference and at real cost. All goods of the month have the same real cost.
   * Example: `finance.actual_costing({ standard: "50", opening: "200", received: "800", sold: "700", opening_difference: "300", differences: "Material=2500;Wages=-800" })` gives the value "52".
   */
  actual_costing<S extends Show = "answer">(inputs: ActualCostingInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much material, wages and other costs are in the cost of what was sold?
   * Stock of goods. Gives the cost of sales: all costs x sold / (opening_quantity + added_quantity), rounded half up to places; when all costs are 0 it is 0. Goods from the start and new goods are mixed, as with a weighted average. The cost of sales is shared out to the parts in the ratio of opening + added, so that the rounded shares add up to it exactly: each share is cut off at places, and the units left over go to the parts that lost most by the cut, the first one in the list when they are equal. The table "Parts" has the columns part, opening, added, cost of sales, left (opening + added - cost of sales) and percent (of all costs, with 15 decimals in the data), and a last row total.
   * Example: `finance.cost_split({ parts: "Material=6000=30000;Wages=3000=14000;Other costs=1000=6000", opening_quantity: "200", added_quantity: "1000", sold: "900" })` gives the value "45000.00".
   */
  cost_split<S extends Show = "answer">(inputs: CostSplitInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did my goods cost, step by step (cost sheet)?
   * Cost of a product. Gives the cost of sales, rounded. The table "Cost sheet" has the columns line and amount: all lines, and under them these sums, which are also in the working. "material used" = material-start + material - material-end. "prime cost" = material used + wages + direct. "works cost" = prime cost + works + work-start - work-end - scrap. "cost of production" = works cost + admin. "cost of goods sold" = cost of production + finished-start - finished-end. "cost of sales" = cost of goods sold + office + selling. Only with sales: "profit" = sales - cost of sales, and "profit in percent of sales" (15 decimals). Only with units: "cost of one unit made" = cost of production / units, rounded. Nothing else is rounded. What is taken off stands in the table with a minus.
   * Example: `finance.cost_sheet({ lines: "Stock of material=material-start=20000;Material bought=ma...", sales: "420000", units: "1000" })` gives the value "360000.00".
   */
  cost_sheet<S extends Show = "answer">(inputs: CostSheetInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does usable material cost when some of it is lost?
   * Cost of a product. Gives the cost of one good unit, not rounded (15 decimals). Normal loss is what cannot be avoided: its cost is borne by the good units. What is lost beyond it (abnormal loss) is a loss of its own, and less loss than normal is an abnormal gain. Steps: "cost" = quantity x price + extra; "normal loss" = quantity x loss / 100; "normal scrap" = normal loss x scrap_price; "expected units" = quantity - normal loss; "cost of one" = (cost - normal scrap) / expected units; "good units" = quantity - lost; "cost of the good units" = good units x cost of one, rounded; "abnormal loss" = lost - normal loss (units; below 0 it is a gain); "cost of the abnormal loss" = abnormal loss x cost of one, rounded; "into the profit" = abnormal loss x scrap_price - cost of the abnormal loss, the product rounded first (below 0: a loss). The table "Material" has the rows bought, normal loss, abnormal loss (or abnormal gain) and good units with the columns what, units and amount; for a gain the units and the amount are below 0, and normal loss has its scrap value.
   * Example: `finance.material_loss({ quantity: "1000", price: "50", extra: "4000", loss: "10", lost: "130", scrap_price: "5" })` gives the value "59.444444444444444".
   */
  material_loss<S extends Show = "answer">(inputs: MaterialLossInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do wages cost with overtime and idle time, and who bears it?
   * Cost of a product. Gives all wages, rounded: hours x rate + overtime hours x rate x premium / 100. Overtime hours are hours - normal_hours, or 0. Three parts add up to it, and the table "Wages" has them as the rows direct wages, factory overhead, loss and total, with the column amount. Hours worked = hours - idle_normal - idle_abnormal; they are direct wages at the plain rate. Abnormal idle time at the plain rate is always a loss. Normal idle time at the plain rate goes where idle_to says, and the extra pay for overtime where premium_to says. Overhead and loss are rounded each, and the direct wages take the rest. Other steps: "overtime" (hours), "extra pay for overtime" (rounded), "hours worked", and "one hour worked" = all wages / hours worked, not rounded.
   * Example: `finance.wage_cost({ hours: "56", normal_hours: "48", rate: "100", premium: "100", idle_normal: "2", idle_abnormal: "3", premium_to: "overhead", idle_to: "overhead" })` gives the value "6400.00".
   */
  wage_cost<S extends Show = "answer">(inputs: WageCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What bonus does a worker get for saved time (Halsey)?
   * Cost of a product. Gives the bonus, rounded: (allowed - taken) x rate x share / 100, and 0 when no time was saved. Steps: "time wages" = taken x rate, rounded; "time saved"; "earnings" = time wages + bonus; "earnings of one hour" = earnings / taken, not rounded; "bonus" comes last. Slow workers keep their time wages.
   * Example: `finance.halsey_bonus({ allowed: "10", taken: "8", rate: "60" })` gives the value "60.00".
   */
  halsey_bonus<S extends Show = "answer">(inputs: HalseyBonusInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What bonus does a worker get for saved time (Rowan)?
   * Cost of a product. Gives the bonus, rounded: (allowed - taken) / allowed x taken x rate, and 0 when no time was saved. So it is never more than the time wages. Steps: "time wages" = taken x rate, rounded; "time saved"; "earnings" = time wages + bonus; "earnings of one hour" = earnings / taken, not rounded; "bonus" comes last.
   * Example: `finance.rowan_bonus({ allowed: "10", taken: "8", rate: "60" })` gives the value "96.00".
   */
  rowan_bonus<S extends Show = "answer">(inputs: RowanBonusInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many of my people leave (staff turnover)?
   * Cost of a product. Gives the turnover of the period in percent of the average staff, by the chosen method, with 15 decimals. Average staff = (start + end) / 2, and end = start + joined - left. The table "Turnover" has a row for every method, with the columns method, people, percent (of the period) and percent a year (percent x 12 / months). People: separation = left; replacement = replaced; joining = joined; flux = left + replaced; flux-all = left + joined.
   * Example: `finance.staff_turnover({ start: "480", joined: "60", left: "40", replaced: "25", by: "separation" })` gives the value "8.163265306122449".
   */
  staff_turnover<S extends Show = "answer">(inputs: StaffTurnoverInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How are common costs shared out over departments?
   * Cost of a product. Gives all costs together. Each cost is shared out by itself, in the ratio of its shares: each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. The table "Overheads" has the columns cost, one for each department with its name, and total; a row for each cost, and a last row total.
   * Example: `finance.overhead_shares({ departments: "Cutting;Sewing;Stores", costs: "Rent=50000=300 500 200;Power=12000=40 60 0;Canteen=9000=1..." })` gives the value "71000.00".
   */
  overhead_shares<S extends Show = "answer">(inputs: OverheadSharesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does the cost of departments that serve each other reach the production departments?
   * Cost of a product. Gives the overheads of all departments together, which is also what the production departments have at the end. Four methods. direct: each service department gives its cost to the production departments only, in the ratio of their shares. step: the service departments are closed one after the other, in the order in which they are given; each one gives its own cost and what it got to the production departments and to the service departments after it. repeated: as step, but to all departments, also to those before it, again and again in the same order, until no service department has more than a hundredth of the smallest unit (by places); more than 2000 turns are refused. equations: the whole cost of each service department is its own cost + its share of the whole cost of the others; these equations are solved exactly, and the whole cost is shared out once. repeated and equations give the same but for rounding. Inside nothing is rounded. The table "Result" has the columns department, own overhead, from service departments and total, a row for each production department, and a last row total: the totals are rounded half up, the last production department takes the rest so that they add up, and from service departments = total - own overhead. The table "Distribution" has the columns step and one for each department: the row own overhead, then a row for each department that was closed (what it gave away stands in its own column with a minus), then the row total; its cells are rounded each by itself. For equations the steps have the whole cost of each service department as "whole cost of NAME".
   * Example: `finance.service_departments({ production: "Machines=60000;Assembly=40000", services: "Power=20000=50 30 0 20;Repairs=10000=40 50 10 0", method: "equations" })` gives the value "130000.00".
   */
  service_departments<S extends Show = "answer">(inputs: ServiceDepartmentsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * At what rate are overheads charged to the work?
   * Cost of a product. Gives the rate, with 15 decimals and not rounded: overhead / base, or overhead / base x 100 as percent. With used, the step "charged" = overhead x used / base, rounded; the value stays the rate.
   * Example: `finance.overhead_rate({ overhead: "450000", base: "30000", as: "each", used: "12" })` gives the value "15".
   */
  overhead_rate<S extends Show = "answer">(inputs: OverheadRateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Were too many or too few overheads charged?
   * Cost of a product. Gives charged - real: above 0 too much was charged (over-absorbed), below 0 too little. Steps: "rate" = planned / base_planned; "charged" = planned x base_real / base_planned, rounded half up to places; "difference" = charged - real; "because of the costs" = planned - real; "because of the work" = charged - planned, and these two add up to the difference; "correction for one" = -difference / base_real, not rounded, only when base_real is above 0. With parts the difference is shared out in the ratio of their amounts: each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. The table "Parts" then has the columns part, charged on and correction (what is added to its cost: above 0 when too little was charged), and a last row total.
   * Example: `finance.overhead_difference({ planned: "500000", base_planned: "25000", real: "530000", base_real: "26000", parts: "Sold=18000;Finished=5000;Half-finished=3000" })` gives the value "-10000.00".
   */
  overhead_difference<S extends Show = "answer">(inputs: OverheadDifferenceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does each product cost when overheads follow the work that it causes (activity based costing, ABC)?
   * Cost of a product. Gives the cost of all products together: all direct costs + the cost of all activities. Each activity is shared out by itself, in the ratio of its shares: each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. The table "Activities" has the columns activity, cost, driver (all shares added) and rate (cost / driver, not rounded). The table "Products" has the columns product, units, direct costs, one for each activity with its name, cost, and for one (cost / units, not rounded), and a last row total.
   * Example: `finance.activity_costing({ activities: "Setting up=60000=20 40;Machines=150000=3000 2000;Checking...", products: "Plain=10000=400000;Special=2000=120000" })` gives the value "754000.00".
   */
  activity_costing<S extends Show = "answer">(inputs: ActivityCostingInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a job cost, and what should it be sold for?
   * Cost of a product. Gives the whole cost of the job, rounded. The table "Job" has the columns line and amount: all lines, and these sums and additions, which are also in the working. "prime cost" = all lines. "overhead on wages" = all wages x wages_percent / 100. "overhead by the hour" = hours x hour_rate. "works cost" = prime cost + both. "office overhead" = works cost x office_percent / 100. "total cost" = works cost + office overhead. "profit" = total cost x profit / 100 when it is on cost, or total cost x profit / (100 - profit) when it is on price. "price" = total cost + profit. "cost of one" = total cost / units and "price of one" = price / units, not rounded. Each overhead and the profit are rounded when they are found, the others are their sums. An addition that is 0 is left out.
   * Example: `finance.job_cost({ lines: "Steel=material=40000;Cutting=wages=15000;Welding=wages=10...", wages_percent: "60", hours: "50", hour_rate: "100", office_percent: "10", profit: "20", profit_on: "price", units: "100" })` gives the value "99000.00".
   */
  job_cost<S extends Show = "answer">(inputs: JobCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many should I make in one batch?
   * Cost of a product. Gives the batch with the lowest cost, exactly (15 decimals), which can be a part of a unit: the square root of 2 x demand x setup / holding. With makes, holding is first multiplied by (1 - demand / makes), because goods leave while others are made. The step "whole units" has the whole number with the lower cost of the two around it (the lower one when they cost the same, and at least 1). The table "Costs" has the columns batch (the words best, whole units and, with size, yours), units, batches a year (demand / units), setting up (batches x setup), holding (units / 2 x holding, with the factor above) and both. Nothing is rounded.
   * Example: `finance.batch_size({ demand: "24000", setup: "300", holding: "4", size: "1500" })` gives the value "1897.366596101027599".
   */
  batch_size<S extends Show = "answer">(inputs: BatchSizeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did I earn so far on a contract that is not finished?
   * Cost of a product. Gives the profit that is taken now, rounded; below 0 it is a loss. Steps: "cost of the work" = all costs - left; "value of the work" = certified + uncertified; "profit so far" (notional profit) = value of the work - cost of the work; "certified in percent" = certified / price x 100. Only with to_complete: "cost in the end" = cost of the work + to_complete and "profit in the end" = price - cost in the end. Then "profit taken", "kept back" = profit so far - profit taken, "work in progress" = value of the work - kept back, and "still to get" = work in progress - cash (below 0: paid in advance). With fractions, the old cautious rule of textbooks: when the profit so far is a loss, all of it is taken; certified under 25%: nothing; from 25% to under 50%: 1/3 x profit so far x cash / certified; from 50% to under 90%: 2/3 x profit so far x cash / certified; from 90%: profit in the end x certified / price, which needs to_complete. With stage: profit in the end x certified / price, which always needs to_complete. In both, when the profit in the end is known and is a loss, all of that loss is taken now. The table "Contract" has the columns line and amount: all costs, and these amounts.
   * Example: `finance.contract_cost_account({ costs: "Material=400000;Wages=300000;Plant=200000;Overheads=50000", price: "2000000", left: "170000", certified: "1000000", uncertified: "20000", cash: "800000", rule: "fractions" })` gives the value "128000.00".
   */
  contract_cost_account<S extends Show = "answer">(inputs: ContractCostAccountInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do goods cost that go through several processes, with losses and half-finished units?
   * Cost of a product. Gives the cost of the good units of the last process. The good units of a process go to the next one with their rounded cost. Three kinds of cost are kept apart: from before (units of the process before, always fully done), material, and conversion (wages and overheads). For each process: units that came in = units from before + units put in. Normal loss = loss percent of them (or of opening + came in - closing, see loss_of); it bears no cost, and its scrap value (normal loss x scrap) is taken off the cost of this period: off from before when units came from the process before, otherwise off material. Abnormal loss = opening + came in - done - closing - normal loss; below 0 it is an abnormal gain. It counts as fully done in all three kinds. Equivalent units with average: done + closing x its degree + abnormal loss; the cost is that of the opening units + this period. With fifo: done - opening x its degree + closing x its degree + abnormal loss; the cost is that of this period only, and opening units are finished first, so done must not be less than opening. Cost of one = cost / equivalent units, for each kind, not rounded. Closing units, abnormal loss and scrap value are rounded half up to places, and the good units take the rest, so that everything adds up. For each process there is a table "Cost of NAME" with the columns line, units and amount: the rows opening units, from before, units put in (with the material), conversion, abnormal gain, to account for; then normal loss (with its scrap value), abnormal loss, good units, closing units, accounted for. Rows that are 0 in units and amount are left out. A table "Units of NAME" has the columns what, from before, material and conversion, and the rows good units, abnormal loss (below 0 for a gain), closing units, less opening units (only with fifo; below 0), equivalent units, cost, and cost of one; the column from before is empty in the first process. Steps for each process: "NAME: good units" (their cost), "NAME: cost of one good unit" = that / done, not rounded, and when there is one "NAME: abnormal loss" or "NAME: abnormal gain" = what it does to the profit: abnormal units x scrap, rounded, less their cost (above 0 for a gain).
   * Example: `finance.process_cost({ processes: "Mixing=900=1000=50000=32000=5=10;Baking=870=0=6000=17000=4=0", closing: "Mixing=40=50", by: "average" })` gives the value "101562.91".
   */
  process_cost<S extends Show = "answer">(inputs: ProcessCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many whole units are half-finished units worth?
   * Cost of a product. Gives the equivalent units of one period for one kind of cost, such as material or wages. average: finished + lost + closing x closing_done / 100. fifo: that less opening x opening_done / 100. Not rounded. With cost, the step "cost of one" = (opening_cost + cost) / equivalent units with average, and cost / equivalent units with fifo, not rounded; the value stays the units. Units started = finished + lost + closing - opening, which must not be below 0.
   * Example: `finance.equivalent_units({ finished: "800", closing: "200", closing_done: "40", opening: "100", opening_done: "60", by: "fifo", cost: "41000" })` gives the value "820".
   */
  equivalent_units<S extends Show = "answer">(inputs: EquivalentUnitsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How is one cost shared out over several products of the same process?
   * Cost of a product. Gives the cost of all products together: the common cost + all further costs. units: in the ratio of the quantities. sales: in the ratio of quantity x split_price. net: in the ratio of quantity x price - further (net realisable value), which must not be below 0 for any of them. For these three, each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. margin: so that every product has the same gross margin: the margin of all = (all sales - all further costs - cost) / all sales, and the share of a product = its sales x (1 - margin) - its further costs, rounded half up to places, and the last product takes the rest; a share can be below 0, and a note says so. The table "Products" has the columns product, quantity, share of the common cost, further costs, cost, for one (cost / quantity, not rounded), sales (quantity x price, or quantity x split_price when there is no price; empty without both), profit (sales - cost) and margin in percent of sales, and a last row total.
   * Example: `finance.joint_products({ cost: "120000", products: "Petrol=2000=40=55=20000;Diesel=3000=30=38=24000", by: "net" })` gives the value "164000.00".
   */
  joint_products<S extends Show = "answer">(inputs: JointProductsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does my main product cost when a side product brings in some money?
   * Cost of a product. Gives the cost of the main product, rounded. Steps: "value of the side product" = by_quantity x by_price - by_costs, rounded; "cost of the main product" = cost - that value with cost, or cost itself with income; "cost of one" = cost of the main product / quantity, not rounded. Only with sold and price: "sales" = sold x price, rounded; "cost of what was sold" = cost of the main product x sold / quantity, rounded; "other income" = the value of the side product, only with income; "profit" = sales - cost of what was sold + other income. The table "Main product" has these lines with the columns line and amount, without cost of one.
   * Example: `finance.by_product({ cost: "200000", quantity: "10000", by_quantity: "500", by_price: "24", by_costs: "2000", by: "cost", sold: "8000", price: "25" })` gives the value "190000.00".
   */
  by_product<S extends Show = "answer">(inputs: ByProductInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does one unit of a service cost, such as a tonne carried for one kilometre?
   * Cost of a product. Gives the cost of one unit of service, not rounded (15 decimals): all costs / units of service. absolute: units = load x distance x times of every row, added. commercial: units = average load x all distance, where the average load = all (load x times) / all times, and all distance = all (distance x times). Steps: "fixed costs", "upkeep", "running costs" (the sums of their lines), "all costs", "units of service", "profit" = all costs x profit / 100 when it is on cost, or all costs x profit / (100 - profit) when it is on price, rounded; "to charge" = all costs + profit; "price of one" = to charge / units, not rounded; "cost of one" comes last. The table "Service" has the columns line, amount and for one (not rounded): all lines, the three sums, all costs, and with a profit also profit and to charge.
   * Example: `finance.service_cost({ costs: "Driver=fixed=30000;Insurance=fixed=6000;Repairs=upkeep=90...", trips: "8=120=25;6=120=25", units: "absolute", profit: "25", profit_on: "price" })` gives the value "2.142857142857143".
   */
  service_cost<S extends Show = "answer">(inputs: ServiceCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Why do my cost books and my financial books show different profits?
   * Cost of a product. Gives the profit by the other books. From the cost books to the financial books, each line changes the profit by: cost_books - financial_books for an expense and for opening stock; financial_books - cost_books for income and for closing stock. From the financial books to the cost books the signs are the other way round. The table "Reconciliation" has the columns line, in the cost books, in the financial books and change: the first row is the profit that is given, then all lines, and the last row is the other profit, both in the column change. Steps: "what makes it higher", "what makes it lower" (below 0), "profit by the financial books" or "profit by the cost books". With other there is also "not explained" = other - the profit that was found; the value stays the profit that was found. Nothing is rounded.
   * Example: `finance.cost_reconciliation({ profit: "172400", from: "cost", lines: "Works overhead=expense=31200=28080;Loss on a sale=expense..." })` gives the value "171520".
   */
  cost_reconciliation<S extends Show = "answer">(inputs: CostReconciliationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do I find costs backwards from what was finished (backflush costing)?
   * Cost of a product. Gives the cost of sales at standard cost, rounded: sold x (material_one + conversion_one). The table "Balances" has the columns line and amount with the rows material and work in progress, finished goods, cost of sales, and conversion not charged (real conversion costs - those that were charged; below 0 when too much was charged). The table "Entries" has the columns when, debit, credit and amount. bought-finished-sold: material and work in progress = bought - finished x material_one; finished goods = (finished - sold) x (material_one + conversion_one); charged conversion = finished x conversion_one. bought-sold: everything that is not sold stays in material and work in progress at its material cost, bought - sold x material_one; finished goods = 0; charged conversion = sold x conversion_one. finished-sold: material is only written down when goods are finished, so material and work in progress = 0; the rest as with bought-finished-sold. All amounts are rounded each by itself. There is no stock at the start.
   * Example: `finance.backflush({ bought: "520000", conversion: "310000", finished: "10000", sold: "9500", material_one: "50", conversion_one: "30", points: "bought-finished-sold" })` gives the value "760000.00".
   */
  backflush<S extends Show = "answer">(inputs: BackflushInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much must I sell to lose nothing when I sell several products?
   * Costs and profit. Gives the sales in money, rounded, at which all products together cover the fixed costs and the wanted profit, when they are always sold in the same mix. Steps: "sales of one mix" = all share x price; "contribution of one mix" = all share x (price - variable), which must be above 0; "mixes" = (fixed + profit) / contribution of one mix, not rounded; "contribution in percent of sales"; "sales" = mixes x sales of one mix. The table "Products" has the columns product, share, contribution of one, units (mixes x share, not rounded), whole units (always up), sales (rounded each by itself) and contribution (units x contribution of one, rounded), and a last row total, where sales and contribution are the rounded sums and not the sums of the cells.
   * Example: `finance.break_even_mix({ fixed: "180000", products: "Chair=100=60=3;Table=250=130=2" })` gives the value "400000.00".
   */
  break_even_mix<S extends Show = "answer">(inputs: BreakEvenMixInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * By how much does the profit of the owners move when the operating profit moves by 1%?
   * Costs and profit. Gives the financial leverage, with 15 decimals: ebit / (ebit - interest - preferred / (1 - percent / 100)). The part below the line is the step "left for the owners before tax"; when it is not above 0, it is refused.
   * Example: `finance.financial_leverage({ ebit: "500000", interest: "100000", preferred: "75000", percent: "25" })` gives the value "1.666666666666667".
   */
  financial_leverage<S extends Show = "answer">(inputs: FinancialLeverageInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * By how much does the profit of the owners move when the sales move by 1%?
   * Costs and profit. Gives the total leverage, with 15 decimals: contribution / (contribution - fixed - interest - preferred / (1 - percent / 100)). Steps: "operating profit" = contribution - fixed, "operating leverage" = contribution / operating profit, "left for the owners before tax", "financial leverage" = operating profit / that, and "total leverage", which is the one times the other. When the operating profit or what is left for the owners is not above 0, it is refused.
   * Example: `finance.total_leverage({ contribution: "800000", fixed: "300000", interest: "100000" })` gives the value "2".
   */
  total_leverage<S extends Show = "answer">(inputs: TotalLeverageInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does each sale leave for the fixed costs and the profit (contribution)?
   * Costs and profit. Gives the contribution of all units, exactly: units x (price - variable); it can be below 0. Steps: "contribution of one" = price - variable; "contribution in percent of sales" (P/V ratio) = contribution of one / price x 100, with 15 decimals; "contribution"; only with fixed: "profit" = contribution - fixed; the value stays the contribution.
   * Example: `finance.contribution({ price: "250", variable: "150", units: "8000", fixed: "500000" })` gives the value "800000".
   */
  contribution<S extends Show = "answer">(inputs: ContributionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much must I sell to earn a certain profit?
   * Costs and profit. Gives the whole units, always up. Give profit (an amount) or margin (a percentage of the sales), both after the tax in percent. Steps: "from each unit" = price - variable; with profit: "profit before tax" = profit / (1 - percent / 100) and "units" = (fixed + profit before tax) / from each unit; with margin: "profit before tax in each unit" = price x margin / (100 - percent) and "units" = fixed / (from each unit - that), which is refused when nothing is left there. Then "whole units", and "sales" = whole units x price. Units and the profit before tax are not rounded.
   * Example: `finance.target_profit({ fixed: "500000", price: "250", variable: "150", profit: "300000", percent: "25" })` gives the value "9000".
   */
  target_profit<S extends Show = "answer">(inputs: TargetProfitInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is my profit when fixed costs are a part of the stock (absorption costing)?
   * Costs and profit. Gives the profit, rounded: sales - cost of what was sold (its variable and its fixed costs of making) - fixed costs that were not charged - selling costs. Opening stock is sold first, and its variable cost is that of this period. Rate = fixed / normal. Stock at the end = opening + made - sold; the fixed costs in it are (the units of this period that are left) x rate + (units of the opening stock that are left) x opening_fixed. The table "Reconciliation" has the columns line and amount with the rows profit with fixed costs in stock (absorption), fixed costs in the stock at the end (taken off), fixed costs in the stock at the start (added), rounding (only when the rounded lines make a difference), and profit without them (marginal). The table "Profit" has the columns line and amount: sales; stock at the start, variable costs of making, fixed costs charged (made x rate), stock at the end (taken off), cost of sales; fixed costs not charged = fixed - made x rate (below 0 when too much was charged); gross profit = sales - cost of sales - fixed costs not charged; variable selling costs; other fixed costs; profit. Every line is rounded, and the sums are made of the rounded lines.
   * Example: `finance.absorption_profit({ opening: "0", made: "10000", sold: "8000", price: "50", variable: "20", fixed: "100000", selling: "3", other_fixed: "40000" })` gives the value "96000.00".
   */
  absorption_profit<S extends Show = "answer">(inputs: AbsorptionProfitInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is my profit when fixed costs are never a part of the stock (marginal or variable costing)?
   * Costs and profit. Gives the profit, rounded: sold x (price - variable - selling) - fixed - other_fixed. Opening stock is sold first, and its variable cost is that of this period. Rate = fixed / normal. Stock at the end = opening + made - sold; the fixed costs in it are (the units of this period that are left) x rate + (units of the opening stock that are left) x opening_fixed. The table "Reconciliation" has the columns line and amount with the rows profit with fixed costs in stock (absorption), fixed costs in the stock at the end (taken off), fixed costs in the stock at the start (added), rounding (only when the rounded lines make a difference), and profit without them (marginal). The table "Profit" has the columns line and amount: sales, variable costs of what was sold, variable selling costs, contribution, fixed costs of making, other fixed costs, profit. Every line is rounded, and the sums are made of the rounded lines.
   * Example: `finance.marginal_profit({ opening: "0", made: "10000", sold: "8000", price: "50", variable: "20", fixed: "100000", selling: "3", other_fixed: "40000" })` gives the value "76000.00".
   */
  marginal_profit<S extends Show = "answer">(inputs: MarginalProfitInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which part of a cost is fixed, and which part moves with the units?
   * Costs and profit. Gives the variable cost of one unit, with 15 decimals. high-low: (cost at the most units - cost at the fewest units) / (most units - fewest units); when several rows have the same number of units, the first one counts. line: the slope of the straight line through all rows (least squares). Steps: "variable cost of one", "fixed cost" = with high-low, cost at the most units - most units x variable cost of one; with line, average cost - average units x variable cost of one. It can be below 0, and a note says what that means. Only with units: "cost of N units" = fixed cost + units x variable cost of one, with a note when this is outside of the rows. With line also "explained in percent" (R squared x 100). Nothing is rounded but to 15 decimals. The value stays the variable cost of one.
   * Example: `finance.cost_behaviour({ levels: "1000=52000;1500=61000;1200=55000;2000=72000", by: "high-low", units: "1800" })` gives the value "20".
   */
  cost_behaviour<S extends Show = "answer">(inputs: CostBehaviourInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Does one unit get cheaper when I make more (economies of scale)?
   * Costs and profit. Gives the units with the lowest average cost; the fewest when several are equal. The table "Scale" has the columns units, cost, for one (cost / units), one more (the cost of each further unit since the row before: change of the cost / change of the units; empty in the first row), elasticity (one more / for one of the row before: below 1 the average falls) and effect (cheaper, same or dearer, by comparing the average with the row before; an empty text in the first row). Steps: "lowest average cost" and "units with the lowest average cost". Ratios have 15 decimals.
   * Example: `finance.scale_economies({ levels: "1000=50000;2000=80000;4000=140000;8000=300000" })` gives the value "4000".
   */
  scale_economies<S extends Show = "answer">(inputs: ScaleEconomiesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * From which sales on is it better to keep a factory running than to close it for some time?
   * Costs and profit. Gives the units at which both are equally good, with 15 decimals: (fixed - stays - closing) / (price - variable); 0 when that is below 0, and then running is always better. Steps: "saved by closing" = fixed - stays - closing; "from each unit" = price - variable, which must be above 0; "sales" = units x price; only with units: "result when running" = units x from each unit - fixed, "result when closed" = -(stays + closing), "running is better by" = the one less the other. The value stays the units of the shutdown point.
   * Example: `finance.shutdown_point({ fixed: "600000", stays: "250000", price: "100", variable: "60", closing: "50000", units: "6000" })` gives the value "7500".
   */
  shutdown_point<S extends Show = "answer">(inputs: ShutdownPointInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does each product and each group leave, level by level (contribution in several steps)?
   * Costs and profit. Gives the profit of the company, exactly: all sales - all variable costs - own fixed costs of the products - fixed costs of the groups - fixed costs of the company. The table "Products" has the columns product, group, sales, variable costs, contribution 1 (sales - variable costs), own fixed costs, contribution 2 (contribution 1 - own fixed costs) and percent (contribution 2 / sales x 100), and a last row total. The table "Groups" has the columns group, contribution 2 (of its products), fixed costs of the group and contribution 3 (the difference), in the order in which the groups first come, and a last row total. Steps: "contribution 1", "contribution 2", "contribution 3" and "profit".
   * Example: `finance.margin_levels({ products: "Milk=Dairy=500000=300000=50000;Cheese=Dairy=400000=220000...", groups: "Dairy=90000;Drinks=40000", company: "100000" })` gives the value "60000".
   */
  margin_levels<S extends Show = "answer">(inputs: MarginLevelsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Should I make a part myself or buy it?
   * Decisions. Gives the cost of buying less the cost of making: above 0 making is cheaper by this, below 0 buying is. The cost of making = units x variable + fixed_saved + other_use; the cost of buying = units x price + buy_extra. Only what changes is counted. Nothing is rounded. The table "Make or buy" has the columns line, make and buy, with the rows each unit (the amounts for all units), fixed costs that end, lost by making (other_use), further costs of buying, and total. The table "Not counted" has the row fixed costs that stay. Steps: "cost of making", "cost of buying", "buying less making", and, when price is not variable, "equally good at" = (fixed_saved + other_use - buy_extra) / (price - variable) units, with 15 decimals, only when that is above 0; the value stays buying less making.
   * Example: `finance.make_or_buy({ units: "10000", price: "52", variable: "40", fixed_saved: "60000", other_use: "25000", buy_extra: "5000", fixed_stays: "80000" })` gives the value "40000".
   */
  make_or_buy<S extends Show = "answer">(inputs: MakeOrBuyInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Should I take an order at a lower price?
   * Decisions. Gives what the order adds to the profit; below 0 it takes something away. = units x price - units x variable - extra - displaced units x (normal_price - normal_variable). Displaced units = units - free, or 0; without free there is enough room. Only what changes is counted. Nothing is rounded. The table "Order" has the columns line and amount with the rows sales of the order, variable costs, further costs, lost on usual sales, change of the profit (costs with a minus). The table "Not counted" has the row fixed costs that stay. Steps: "displaced units", "lost on usual sales", "lowest price" = variable + (extra + lost on usual sales) / units, with 15 decimals, and "change of the profit" at the end.
   * Example: `finance.special_order({ units: "3000", price: "70", variable: "50", extra: "10000", free: "2500", normal_price: "100", normal_variable: "55", fixed_stays: "200000" })` gives the value "27500".
   */
  special_order<S extends Show = "answer">(inputs: SpecialOrderInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Should I drop a product or close a branch?
   * Decisions. Gives how the profit changes when it is dropped; above 0 dropping is better. = -sales + variable + fixed_saved - others_lose + other_use - closing. Only what changes is counted. Nothing is rounded. The table "Dropped" has the columns line and amount with the rows lost sales, variable costs saved, fixed costs saved, lost on other products, earned with the room, costs of closing, change of the profit. The table "Not counted" has the row fixed costs that stay. Steps: "result as it is shown now" = sales - variable - fixed_saved - fixed_stays; "contribution after its own fixed costs" = sales - variable - fixed_saved; "change of the profit" at the end.
   * Example: `finance.drop_product({ sales: "400000", variable: "280000", fixed_saved: "70000", fixed_stays: "90000", others_lose: "15000" })` gives the value "-65000".
   */
  drop_product<S extends Show = "answer">(inputs: DropProductInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What should I make when there is not enough of something, such as machine hours?
   * Decisions. Gives the highest contribution that is possible, exactly. First the least units of every product are made. Then the products follow by their contribution for each unit of what is short (contribution / need), the highest first, and the order of the list when they are equal; each one is made up to most, or as far as it reaches. The last one can be a part of a unit. Products with a contribution of 0 or below are not made beyond least. Steps: "contribution" and, only when fixed is above 0, "profit" = contribution - fixed; "left over" (what is not used), and "worth of one more" (contribution / need of the product that would be made next; 0 when nothing more can be sold). The value is the contribution. The table "Plan" has the columns rank, product, contribution of one, need, for one unit of what is short (15 decimals), units, used and contribution, in the order of the ranks, and a last row total. Refused when the least units need more than there is.
   * Example: `finance.scarce_resource({ available: "10000", products: "A=60=3=2000=0;B=50=2=1800=0;C=40=4=1500=200" })` gives the value "210000".
   */
  scarce_resource<S extends Show = "answer">(inputs: ScarceResourceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Should I sell a product now, or work on it and sell it for more?
   * Decisions. Gives what the right choice for every product gains over selling everything now: the sum of all gains above 0. For each product: gain = later_quantity x later_price - quantity x price - further. When the gain is 0 or below, it is sold now. Only what changes is counted. Nothing is rounded. The table "Products" has the columns product, sales now, sales later, further costs, gain and choice (the words sell now or work on), and a last row total of the four amounts. The table "Not counted" has the row common cost. Steps: a line for each product with its name (its gain), and "gain of the right choices".
   * Example: `finance.process_further({ products: "Oil=1000=50=70=15000;Cake=800=20=30=9000", joint_cost: "60000" })` gives the value "5000".
   */
  process_further<S extends Show = "answer">(inputs: ProcessFurtherInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Should I replace a machine now or keep it?
   * Decisions. Gives what replacing gains over keeping, in money of today, rounded; above 0 replacing is better. = (all costs of keeping - all costs of replacing) at today's value. Costs of keeping: old_costs of each year less old_end at the end of the last year. Costs of replacing: price - old_value today, new_costs of each year, less new_end at the end of the last year. Yearly costs come at the end of each year and are divided by (1 + percent / 100)^year. The table "Years" has the columns year, keep, replace, saved (keep - replace), factor (15 decimals) and saved today (rounded each by itself); year 0 is today, and a last row total. Steps: "keeping today", "replacing today" and "replacing is better by", each rounded from the exact numbers. The value in the books is not counted, because it is spent. Taxes are not in it.
   * Example: `finance.replace_or_keep({ price: "200000", old_value: "40000", old_costs: "90000 95000 100000", new_costs: "40000 40000 45000", old_end: "0", new_end: "60000", percent: "10", book_value: "80000" })` gives the value "17310.29".
   */
  replace_or_keep<S extends Show = "answer">(inputs: ReplaceOrKeepInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What price covers my cost and a profit?
   * Decisions. Gives the price of one unit, rounded. "cost of one" = variable + fixed / units. cost: price = cost of one x (1 + percent / 100) (markup). price: price = cost of one / (1 - percent / 100) (margin). capital: price = cost of one + capital x percent / 100 / units (return on the money in the business). Steps: "cost of one", "profit in one" (both not rounded), "price", and "rounded".
   * Example: `finance.cost_plus_price({ variable: "300", fixed: "100000", units: "1000", percent: "20", on: "price" })` gives the value "500.00".
   */
  cost_plus_price<S extends Show = "answer">(inputs: CostPlusPriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What may a product cost, when the market sets the price?
   * Decisions. Gives the cost that is allowed, rounded: price x (1 - percent / 100) when the profit is on the price, and price / (1 + percent / 100) when it is on the cost. Only when the cost of today is known (cost, or the sum of the parts): "cost today", "to save" = cost today - allowed cost (below 0: it is already cheap enough) and "to save in percent" = to save / cost today x 100. The value stays the allowed cost. With parts, the table "Parts" has the columns part, cost today, allowed cost (the allowed cost x weight / all weights, rounded half up to the same places, and the last part takes the rest), to save (cost today - allowed cost), and value index (share of the weights / share of the cost today: below 1 the part costs more than it matters; 15 decimals; empty when the part costs 0), and a last row total. The table "Target" has these lines with the columns line and amount.
   * Example: `finance.target_cost({ price: "1000", percent: "20", profit_on: "price", parts: "Motor=450=40;Case=250=20;Battery=200=40" })` gives the value "800.00".
   */
  target_cost<S extends Show = "answer">(inputs: TargetCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which price brings the most profit?
   * Decisions. Gives the price with the highest profit, rounded. line: a straight line through the points, quantity = a - b x price (least squares; exact with two points). The best price is (a / b + variable) / 2, and when more than most would be sold at it, the price at which just most is sold, (a - most) / b. Steps: "lost for each step of the price" (b), "sold at a price of 0" (a), "price at which nothing is sold" = a / b, "best price", "rounded", "quantity" = a - b x the rounded price (at most most), "profit" = quantity x (rounded price - variable) - fixed. Refused when more is sold at higher prices, or when nothing is sold at a price above the variable cost. points: the point with the highest profit; the quantity of a point is at most most; the first one when several are equal. Steps: one line for each point, named "profit at a price of P", and then "best price", "rounded". The value is the rounded price.
   * Example: `finance.best_price({ points: "100=5000;120=4000", variable: "60", fixed: "50000", by: "line" })` gives the value "130.00".
   */
  best_price<S extends Show = "answer">(inputs: BestPriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * At what price should one division sell to another division of the same company?
   * Decisions. Gives the lowest price that the selling division can take, with 15 decimals: variable + lost outside / units. Lost outside = displaced units x (outside_price - outside_variable); displaced units = units - free, or 0, when there is an outside price; it is never below 0. The highest price for the buying division is the lower one of buy_price and final_price - final_costs, of those that are given. Steps: "displaced units", "lost outside", "highest price" (only when it is known), "gain of the company" = (highest - lowest) x units (only when it is known; below 0 the divisions should not trade), and "lowest price" at the end. Nothing is rounded but to 15 decimals.
   * Example: `finance.transfer_price({ units: "5000", variable: "40", free: "2000", outside_price: "70", outside_variable: "45", buy_price: "65", final_price: "130", final_costs: "60" })` gives the value "55".
   */
  transfer_price<S extends Show = "answer">(inputs: TransferPriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does something cost over its whole life?
   * Decisions. Gives all costs in money of today, rounded from the exact sum. Each cost comes at the end of every year from `from` to `to`; year 0 is today. In the year y it is amount x (1 + growth / 100)^(y - from), and it is divided by (1 + percent / 100)^y. Steps: "all costs" (without interest, rounded), "cost for a year" = the cost of today spread evenly over the years 1 to the last year with interest (annuity: cost x i / (1 - (1 + i)^-n), or cost / n at 0 percent), rounded, only when the last year is 1 or later; with units "cost of one" = cost of today / units, not rounded; and "cost of today" at the end. The table "Years" has the columns year, cost, factor (15 decimals) and today; the table "Costs" has the columns cost, all years, today and percent (of the cost of today; empty when that is not above 0). Both have a last row total, which is rounded from the exact sum; the cells are rounded each by itself.
   * Example: `finance.life_cycle_cost({ costs: "Price=500000=0;Power=60000=1=5=4;Repairs=20000=1=5;Sold a...", percent: "10", units: "100000" })` gives the value "789323.94".
   */
  life_cycle_cost<S extends Show = "answer">(inputs: LifeCycleCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does good and bad quality cost me?
   * Decisions. Gives all costs of quality, exactly. Steps: the sums "prevention", "checking", "faults found inside", "faults found by customers"; "cost of good quality" = the first two; "cost of bad quality" = the last two; only with sales "percent of sales"; "cost of quality" at the end. The table "Quality" has the columns line, amount, percent of all and percent of sales (empty without sales): all lines and these seven sums. Percentages have 15 decimals in the data.
   * Example: `finance.quality_cost({ lines: "Training=prevention=40000;Tests=checking=60000;Scrap=insi...", sales: "5000000" })` gives the value "300000".
   */
  quality_cost<S extends Show = "answer">(inputs: QualityCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which product earns most at the machine that limits everything (throughput accounting)?
   * Decisions. Gives the throughput accounting ratio of all products together, with 15 decimals: all throughput / costs. Throughput of one = price - material. Throughput of one hour = that / time. "cost of one hour" = costs / available. Ratio of a product = throughput of one hour / cost of one hour; above 1 it earns more than the factory costs in that time. Steps: "cost of one hour", "hours used" = all units x time, "throughput" = all units x throughput of one, "profit" = throughput - costs, "ratio". The table "Products" has the columns rank (by the ratio, the highest first; equal ones in the order of the list), product, throughput of one, throughput of one hour, ratio, units, hours and throughput, in the order of the ranks, and a last row total. Refused when the units need more hours than there are.
   * Example: `finance.throughput({ products: "A=150=70=2=400;B=130=40=3=300", available: "2000", costs: "50000" })` gives the value "1.18".
   */
  throughput<S extends Show = "answer">(inputs: ThroughputInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do I save a year when goods come just in time?
   * Decisions. Gives what is saved in a year, rounded; below 0 it costs more. = (stock_now - stock_later) x percent / 100, rounded, + all changes (now - later). Steps: "money set free" = stock_now - stock_later (once, not in the value), "saved on the stock", "saved on other costs" (below 0 when they rise), "saved in a year". The table "Year" has the columns cost, now, later and saved: a first row cost of the stock (stock x percent / 100, rounded; its saved cell is the step, and the cell later is now less saved), all changes, and a last row total.
   * Example: `finance.just_in_time({ stock_now: "2000000", stock_later: "400000", percent: "18", changes: "Orders=50000=170000;Store room=150000=60000;Lost sales=0=..." })` gives the value "213000.00".
   */
  just_in_time<S extends Show = "answer">(inputs: JustInTimeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much time does work take when people get faster with practice (learning curve)?
   * Decisions. Gives the time for these units together, with 15 decimals. b = ln(percent / 100) / ln 2. average (Wright): the average time of the first x units is first x x^b, so the time for all x is first x x^(b + 1). unit (Crawford): the time of unit number x alone is first x x^b, and the times are added up unit by unit. With before, these units come after those: the time for before + units less the time for before. Steps: "learning index" (b), "time of all units" (before + units), only with before "time of the units before", "time of the last unit" (average: the time for all units less the time for one fewer; unit: first x x^b), "average time" = time / units, only with hour_rate "cost" = time x hour_rate, not rounded; "time" at the end.
   * Example: `finance.learning_curve({ first: "100", percent: "80", units: "4", before: "4", by: "average", hour_rate: "50" })` gives the value "153.6".
   */
  learning_curve<S extends Show = "answer">(inputs: LearningCurveInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is left of sales after the cost of the goods?
   * Ratios. Gives the gross margin in percent.
   * Example: `finance.gross_margin({ revenue: "1200", cost_of_sales: "700" })` gives the value "41.666666666666667".
   */
  gross_margin<S extends Show = "answer">(inputs: GrossMarginInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the EBITDA margin?
   * Ratios. Gives operating profit before depreciation, in percent of sales.
   * Example: `finance.ebitda_margin({ revenue: "1200", operating_profit: "200", depreciation: "50" })` gives the value "20.833333333333333".
   */
  ebitda_margin<S extends Show = "answer">(inputs: EbitdaMarginInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the operating margin?
   * Ratios. Gives operating profit in percent of sales.
   * Example: `finance.operating_margin({ revenue: "1200", operating_profit: "200" })` gives the value "16.666666666666667".
   */
  operating_margin<S extends Show = "answer">(inputs: OperatingMarginInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of each sale is profit?
   * Ratios. Gives profit in percent of sales.
   * Example: `finance.net_margin({ revenue: "1200", profit: "130" })` gives the value "10.833333333333333".
   */
  net_margin<S extends Show = "answer">(inputs: NetMarginInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does the company earn on the owners' money (ROE)?
   * Ratios. Gives the return on equity in percent.
   * Example: `finance.return_on_equity({ profit: "130", equity: "400 500" })` gives the value "28.888888888888889".
   */
  return_on_equity<S extends Show = "answer">(inputs: ReturnOnEquityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does the company earn on everything it has (ROA)?
   * Ratios. Gives the return on assets in percent.
   * Example: `finance.return_on_assets({ profit: "130", assets: "900" })` gives the value "14.444444444444444".
   */
  return_on_assets<S extends Show = "answer">(inputs: ReturnOnAssetsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does the business earn on the capital at work (ROCE)?
   * Ratios. Gives the return on capital employed in percent, before tax.
   * Example: `finance.return_on_capital({ operating_profit: "200", capital: "700" })` gives the value "28.571428571428571".
   */
  return_on_capital<S extends Show = "answer">(inputs: ReturnOnCapitalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does the business earn on the money put into it, after tax (ROIC)?
   * Ratios. Gives the return on invested capital in percent.
   * Example: `finance.return_on_invested_capital({ operating_profit: "200", tax_percent: "25", invested: "700" })` gives the value "21.428571428571429".
   */
  return_on_invested_capital<S extends Show = "answer">(inputs: ReturnOnInvestedCapitalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How large is the debt next to the owners' money?
   * Ratios. Gives debt divided by equity.
   * Example: `finance.debt_to_equity({ debt: "300", equity: "500" })` gives the value "0.6".
   */
  debt_to_equity<S extends Show = "answer">(inputs: DebtToEquityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which part of the assets is paid for with debt?
   * Ratios. Gives debt in percent of the assets.
   * Example: `finance.debt_to_assets({ debt: "300", assets: "900" })` gives the value "33.333333333333333".
   */
  debt_to_assets<S extends Show = "answer">(inputs: DebtToAssetsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What debt is left after paying with all the cash?
   * Ratios. Gives the net debt.
   * Example: `finance.net_debt({ debt: "300", cash: "80" })` gives the value "220".
   */
  net_debt<S extends Show = "answer">(inputs: NetDebtInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many years of EBITDA would pay the net debt?
   * Ratios. Gives the number of years.
   * Example: `finance.net_debt_to_ebitda({ debt: "300", cash: "80", ebitda: "250" })` gives the value "0.88".
   */
  net_debt_to_ebitda<S extends Show = "answer">(inputs: NetDebtToEbitdaInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many times does the profit pay the interest?
   * Ratios. Gives the interest cover, in times.
   * Example: `finance.interest_cover({ operating_profit: "200", interest: "30" })` gives the value "6.666666666666667".
   */
  interest_cover<S extends Show = "answer">(inputs: InterestCoverInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many times is a year of interest and repayments covered (DSCR)?
   * Ratios. Gives the debt service cover, in times.
   * Example: `finance.debt_service_cover({ available: "250", interest: "30", principal: "70" })` gives the value "2.5".
   */
  debt_service_cover<S extends Show = "answer">(inputs: DebtServiceCoverInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Can the company pay what is due within a year?
   * Ratios. Gives the current ratio, in times.
   * Example: `finance.current_ratio({ current_assets: "500", current_liabilities: "250" })` gives the value "2".
   */
  current_ratio<S extends Show = "answer">(inputs: CurrentRatioInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Can it pay without selling its goods first?
   * Ratios. Gives the quick ratio, in times.
   * Example: `finance.quick_ratio({ current_assets: "500", inventory: "200", current_liabilities: "250" })` gives the value "1.2".
   */
  quick_ratio<S extends Show = "answer">(inputs: QuickRatioInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Can it pay with its cash alone?
   * Ratios. Gives the cash ratio, in times.
   * Example: `finance.cash_ratio({ cash: "80", current_liabilities: "250" })` gives the value "0.32".
   */
  cash_ratio<S extends Show = "answer">(inputs: CashRatioInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the working capital?
   * Ratios. Gives current assets less current liabilities.
   * Example: `finance.working_capital({ current_assets: "500", current_liabilities: "250" })` gives the value "250".
   */
  working_capital<S extends Show = "answer">(inputs: WorkingCapitalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many times a year do the sales turn over what is held, such as the assets?
   * Ratios. Gives the turnover, in times.
   * Example: `finance.turnover({ revenue: "1200", held: "800 900" })` gives the value "1.411764705882353".
   */
  turnover<S extends Show = "answer">(inputs: TurnoverInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many days do the goods lie in store?
   * Ratios. Gives the days.
   * Example: `finance.inventory_days({ inventory: "200", cost_of_sales: "700", days: "365" })` gives the value "104.285714285714286".
   */
  inventory_days<S extends Show = "answer">(inputs: InventoryDaysInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many days do customers take to pay?
   * Ratios. Gives the days.
   * Example: `finance.receivable_days({ receivables: "150", revenue: "1200", days: "365" })` gives the value "45.625".
   */
  receivable_days<S extends Show = "answer">(inputs: ReceivableDaysInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many days does the company take to pay its suppliers?
   * Ratios. Gives the days.
   * Example: `finance.payable_days({ payables: "100", purchases: "720", days: "365" })` gives the value "50.694444444444444".
   */
  payable_days<S extends Show = "answer">(inputs: PayableDaysInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many days pass from paying a supplier to being paid by a customer?
   * Ratios. Gives the days of the cash cycle.
   * Example: `finance.cash_cycle({ inventory_days: "104", receivable_days: "46", payable_days: "51" })` gives the value "99".
   */
  cash_cycle<S extends Show = "answer">(inputs: CashCycleInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * By how many percent did a number grow?
   * Ratios. Gives the growth in percent.
   * Example: `finance.growth({ before: "1000", now: "1200" })` gives the value "20".
   */
  growth<S extends Show = "answer">(inputs: GrowthInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What profit belongs to one share (EPS)?
   * Ratios. Gives the earnings per share.
   * Example: `finance.earnings_per_share({ profit: "1300000", shares: "100000" })` gives the value "13".
   */
  earnings_per_share<S extends Show = "answer">(inputs: EarningsPerShareInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the profit for one share if more shares existed already?
   * Ratios. Gives the diluted earnings per share.
   * Example: `finance.diluted_earnings_per_share({ profit: "1300000", shares: "100000", added_shares: "20000" })` gives the value "10.833333333333333".
   */
  diluted_earnings_per_share<S extends Show = "answer">(inputs: DilutedEarningsPerShareInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many shares earned the profit, when shares were issued or bought back in the year?
   * Ratios. Gives the weighted number of shares.
   * Example: `finance.weighted_shares({ at_start: "100000", from: "2025-04-01", to: "2026-03-31", changes: "2025-10-01=20000" })` gives the value "109972.602739726027397".
   */
  weighted_shares<S extends Show = "answer">(inputs: WeightedSharesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What equity belongs to one share?
   * Ratios. Gives the book value of one share.
   * Example: `finance.book_value_per_share({ equity: "5000000", shares: "100000" })` gives the value "50".
   */
  book_value_per_share<S extends Show = "answer">(inputs: BookValuePerShareInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which part of the profit was paid out as dividends?
   * Ratios. Gives the payout in percent.
   * Example: `finance.payout({ dividends: "40", profit: "130" })` gives the value "30.769230769230769".
   */
  payout<S extends Show = "answer">(inputs: PayoutInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many years of earnings does a share cost (P/E)?
   * Ratios. Gives the price to earnings ratio.
   * Example: `finance.price_to_earnings({ price: "260", earnings_per_share: "13" })` gives the value "20".
   */
  price_to_earnings<S extends Show = "answer">(inputs: PriceToEarningsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many times the book value does a share cost?
   * Ratios. Gives the price to book ratio.
   * Example: `finance.price_to_book({ price: "260", book_value_per_share: "50" })` gives the value "5.2".
   */
  price_to_book<S extends Show = "answer">(inputs: PriceToBookInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many years of sales do all shares cost?
   * Ratios. Gives the price to sales ratio.
   * Example: `finance.price_to_sales({ market_value: "2600", revenue: "1200" })` gives the value "2.166666666666667".
   */
  price_to_sales<S extends Show = "answer">(inputs: PriceToSalesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does the dividend bring on the price?
   * Ratios. Gives the dividend yield in percent.
   * Example: `finance.dividend_yield({ dividend: "4", price: "260" })` gives the value "1.538461538461538".
   */
  dividend_yield<S extends Show = "answer">(inputs: DividendYieldInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Is the price high for the growth (PEG)?
   * Ratios. Gives the P/E divided by the growth.
   * Example: `finance.peg({ price_to_earnings: "20", growth_percent: "16" })` gives the value "1.25".
   */
  peg<S extends Show = "answer">(inputs: PegInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does the whole business cost?
   * Ratios. Gives the enterprise value.
   * Example: `finance.enterprise_value({ market_value: "2600", debt: "300", cash: "80" })` gives the value "2820".
   */
  enterprise_value<S extends Show = "answer">(inputs: EnterpriseValueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many years of EBITDA does the whole business cost?
   * Ratios. Gives EV / EBITDA.
   * Example: `finance.ev_to_ebitda({ enterprise_value: "2820", ebitda: "250" })` gives the value "11.28".
   */
  ev_to_ebitda<S extends Show = "answer">(inputs: EvToEbitdaInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many years of sales does the whole business cost?
   * Ratios. Gives EV / sales.
   * Example: `finance.ev_to_sales({ enterprise_value: "2820", revenue: "1200" })` gives the value "2.35".
   */
  ev_to_sales<S extends Show = "answer">(inputs: EvToSalesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Where does the return on equity come from (DuPont)?
   * Ratios. Gives the return on equity in percent.
   * Example: `finance.dupont({ profit: "130", revenue: "1200", assets: "900", equity: "500" })` gives the value "26".
   */
  dupont<S extends Show = "answer">(inputs: DupontInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Where does the return on equity come from, in five parts?
   * Ratios. Gives the return on equity in percent.
   * Example: `finance.dupont_five({ profit: "130", before_tax: "170", operating_profit: "200", revenue: "1200", assets: "900", equity: "500" })` gives the value "26".
   */
  dupont_five<S extends Show = "answer">(inputs: DupontFiveInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What return do owners expect (CAPM)?
   * Worth of a company. Gives the cost of equity in percent a year.
   * Example: `finance.cost_of_equity({ risk_free: "7", beta: "1.2", premium: "6" })` gives the value "14.2".
   */
  cost_of_equity<S extends Show = "answer">(inputs: CostOfEquityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What would the beta be without debt?
   * Worth of a company. Gives the beta without debt.
   * Example: `finance.unlevered_beta({ beta: "1.2", debt: "300", equity: "700", tax_percent: "25" })` gives the value "0.908108108108108".
   */
  unlevered_beta<S extends Show = "answer">(inputs: UnleveredBetaInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the beta with this much debt?
   * Worth of a company. Gives the beta with the debt.
   * Example: `finance.relevered_beta({ unlevered: "0.9", debt: "300", equity: "700", tax_percent: "25" })` gives the value "1.189285714285714".
   */
  relevered_beta<S extends Show = "answer">(inputs: ReleveredBetaInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does the money of a company cost (WACC)?
   * Worth of a company. Gives the weighted average cost of capital in percent a year.
   * Example: `finance.cost_of_capital({ equity: "700", cost_of_equity: "14.2", debt: "300", cost_of_debt: "10", tax_percent: "25" })` gives the value "12.19".
   */
  cost_of_capital<S extends Show = "answer">(inputs: CostOfCapitalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What cash does a year of business leave for owners and lenders?
   * Worth of a company. Gives the free cash flow.
   * Example: `finance.free_cash_flow({ operating_profit: "200", tax_percent: "25", depreciation: "50", capital_spending: "80", more_working_capital: "20" })` gives the value "100".
   */
  free_cash_flow<S extends Show = "answer">(inputs: FreeCashFlowInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a company and one share worth (discounted cash flow)?
   * Worth of a company. Gives the worth of one share.
   * Example: `finance.dcf({ flows: "100 112 125 138 150", percent: "11", ending: "growth", shares: "100", debt: "200", cash: "50", growth: "3" })` gives the value "14.48".
   */
  dcf<S extends Show = "answer">(inputs: DcfInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What growth does a price expect?
   * Worth of a company. Gives the growth after the last year in percent, for ever.
   * Example: `finance.implied_growth({ flows: "100 112 125 138 150", percent: "11.22", enterprise: "2400" })` gives the value "6.411064902900413".
   */
  implied_growth<S extends Show = "answer">(inputs: ImpliedGrowthInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a share worth from its growing dividend (Gordon)?
   * Worth of a company. Gives the worth of one share.
   * Example: `finance.dividend_value({ next_dividend: "5", cost_percent: "12", growth_percent: "7" })` gives the value "100.00".
   */
  dividend_value<S extends Show = "answer">(inputs: DividendValueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is a share worth from the dividends of coming years and a steady growth after?
   * Worth of a company. Gives the worth of one share.
   * Example: `finance.dividend_stages({ dividends: "5 6 7", cost_percent: "12", growth_percent: "7" })` gives the value "120.85".
   */
  dividend_stages<S extends Show = "answer">(inputs: DividendStagesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What yearly return can a buyer expect at this share price?
   * Worth of a company. Gives the return in percent a year.
   * Example: `finance.return_in_price({ price: "100", next_dividend: "5", growth_percent: "7" })` gives the value "12".
   */
  return_in_price<S extends Show = "answer">(inputs: ReturnInPriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does the worth of a share move with the rate and the ending?
   * Worth of a company. Gives no single value; a table.
   */
  sensitivity<S extends Show = "answer">(inputs: SensitivityInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * What is a company worth next to others like it?
   * Worth of a company. Gives the worth at the median multiple.
   * Example: `finance.peers({ what: "EBITDA", peers: "A=900=100;B=1500=150;C=800=100", metric: "120" })` gives the value "1080".
   */
  peers<S extends Show = "answer">(inputs: PeersInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much must I sell to lose nothing?
   * Worth of a company. Gives the number of whole units.
   * Example: `finance.break_even({ fixed: "500000", price: "250", variable: "150" })` gives the value "5000".
   */
  break_even<S extends Show = "answer">(inputs: BreakEvenInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How far can sales fall before there is a loss?
   * Worth of a company. Gives the fall in percent.
   * Example: `finance.safety_margin({ sales: "2000000", break_even_sales: "1250000" })` gives the value "37.5".
   */
  safety_margin<S extends Show = "answer">(inputs: SafetyMarginInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * By how much does profit move when sales move by 1%?
   * Worth of a company. Gives the operating leverage.
   * Example: `finance.operating_leverage({ units: "8000", price: "250", variable: "150", fixed: "500000" })` gives the value "2.666666666666667".
   */
  operating_leverage<S extends Show = "answer">(inputs: OperatingLeverageInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are the returns behind a list of prices?
   * Risk and portfolios. Gives no single value; the returns in percent.
   */
  returns_of<S extends Show = "answer">(inputs: ReturnsOfInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * What is the plain average of the returns?
   * Risk and portfolios. Gives the average in percent.
   * Example: `finance.average_return({ returns: "12 -5 8 10" })` gives the value "6.25".
   */
  average_return<S extends Show = "answer">(inputs: AverageReturnInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which return a year gives the same growth as all periods together?
   * Risk and portfolios. Gives the return in percent a year.
   * Example: `finance.yearly_return({ returns: "2 -1 3 1", a_year: "12" })` gives the value "15.926278581289462".
   */
  yearly_return<S extends Show = "answer">(inputs: YearlyReturnInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much do the returns jump around?
   * Risk and portfolios. Gives the volatility in percent a year.
   * Example: `finance.volatility({ returns: "2 -1 3 1 -2", a_year: "12", spread: "sample" })` gives the value "7.183313998427188".
   */
  volatility<S extends Show = "answer">(inputs: VolatilityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How far do the returns move away from a benchmark?
   * Risk and portfolios. Gives the tracking error in percent a year.
   * Example: `finance.tracking_error({ returns: "2 -1 3 1 -2", benchmark: "1 -1 2 2 -1", a_year: "12", spread: "sample" })` gives the value "3.464101615137755".
   */
  tracking_error<S extends Show = "answer">(inputs: TrackingErrorInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How large is the risk of falling below a target?
   * Risk and portfolios. Gives the downside risk in percent a year.
   * Example: `finance.downside_risk({ returns: "2 -1 3 1 -2", a_year: "12" })` gives the value "3.464101615137755".
   */
  downside_risk<S extends Show = "answer">(inputs: DownsideRiskInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Was the return worth the risk (Sharpe ratio)?
   * Risk and portfolios. Gives the Sharpe ratio.
   * Example: `finance.sharpe({ returns: "2 -1 3 1 -2 4", risk_free: "6", a_year: "12", split: "divided", spread: "sample" })` gives the value "0.996889572558454".
   */
  sharpe<S extends Show = "answer">(inputs: SharpeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Was the return worth the risk of losses (Sortino ratio)?
   * Risk and portfolios. Gives the Sortino ratio.
   * Example: `finance.sortino({ returns: "2 -1 3 1 -2 4", risk_free: "6", a_year: "12", split: "divided" })` gives the value "1.940285000290664".
   */
  sortino<S extends Show = "answer">(inputs: SortinoInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do two lists of returns move together?
   * Risk and portfolios. Gives the correlation, from -1 to 1.
   * Example: `finance.correlation({ a: "2 -1 3 1 -2", b: "1 -1 2 2 -1" })` gives the value "0.890348201048451".
   */
  correlation<S extends Show = "answer">(inputs: CorrelationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How did the returns move with the market (beta and alpha)?
   * Risk and portfolios. Gives the beta.
   * Example: `finance.market_risk({ returns: "2 -1 3 1 -2", market: "1 -1 2 2 -1", risk_free: "6", a_year: "12", split: "divided" })` gives the value "1.217391304347826".
   */
  market_risk<S extends Show = "answer">(inputs: MarketRiskInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What did the money grow by, whatever was paid in or taken out?
   * Risk and portfolios. Gives the time-weighted return in percent.
   * Example: `finance.time_weighted({ stretches: "100000=110000;160000=152000" })` gives the value "4.5".
   */
  time_weighted<S extends Show = "answer">(inputs: TimeWeightedInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How deep did it fall from a high to a later low?
   * Risk and portfolios. Gives the deepest fall in percent.
   * Example: `finance.drawdown({ values: "100 120 90 105 130 125" })` gives the value "25".
   */
  drawdown<S extends Show = "answer">(inputs: DrawdownInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do my holdings bring together, and how much do they move?
   * Risk and portfolios. Gives the volatility of the whole in percent a year.
   * Example: `finance.portfolio({ holdings: "Shares=600000=12=18;Bonds=400000=7=5", correlations: "1 0.2;0.2 1" })` gives the value "11.370136322841516".
   */
  portfolio<S extends Show = "answer">(inputs: PortfolioInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which mix of two holdings moves least?
   * Risk and portfolios. Gives the share of the first holding in percent.
   * Example: `finance.least_risk({ volatility_a: "18", volatility_b: "5", correlation: "0.2" })` gives the value "2.236421725239617".
   */
  least_risk<S extends Show = "answer">(inputs: LeastRiskInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * To how many holdings of equal size does my portfolio compare?
   * Risk and portfolios. Gives that number of holdings.
   * Example: `finance.concentration({ amounts: "500000 200000 200000 100000" })` gives the value "2.941176470588235".
   */
  concentration<S extends Show = "answer">(inputs: ConcentrationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What must I buy or sell to get back to my plan?
   * Risk and portfolios. Gives no single value; the trades.
   */
  rebalance<S extends Show = "answer">(inputs: RebalanceInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * Below which number does this part of the normal distribution lie?
   * Chance. Gives the number of standard deviations from the average, with 15 decimals, and not rounded in any other way; below 0 for a part below 0.5. It is the opposite of normal, and so it takes a part from 0 to 1 and no percent.
   * Example: `finance.normal_inverse({ part: "0.975" })` gives the value "1.959963984540054".
   */
  normal_inverse<S extends Show = "answer">(inputs: NormalInverseInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is a number whose logarithm is normal, such as a price?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.lognormal({ mean_log: "0", deviation_log: "0.25", of: "below", x: "1.5" })` gives the value "94.758338235719833".
   */
  lognormal<S extends Show = "answer">(inputs: LognormalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is a number of the Student t distribution?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.student_t({ degrees: "9", of: "value", chance: "97.5" })` gives the value "2.262157162798206".
   */
  student_t<S extends Show = "answer">(inputs: StudentTInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is a number of the chi-square distribution?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.chi_square({ degrees: "5", of: "above", x: "11.07" })` gives the value "5.000961862240549".
   */
  chi_square<S extends Show = "answer">(inputs: ChiSquareInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is a number of the F distribution?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.f_distribution({ degrees_1: "3", degrees_2: "20", of: "value", chance: "95" })` gives the value "3.09839121214078".
   */
  f_distribution<S extends Show = "answer">(inputs: FDistributionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely are so many successes in a number of trials?
   * Chance. Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.binomial({ trials: "10", chance: "20", of: "exactly", count: "3" })` gives the value "20.1326592".
   */
  binomial<S extends Show = "answer">(inputs: BinomialInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely are so many events, when only their average number is known?
   * Chance. Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.poisson({ mean: "2.5", of: "at-most", count: "4" })` gives the value "89.117801891415124".
   */
  poisson<S extends Show = "answer">(inputs: PoissonInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How long does it take until there are so many successes?
   * Chance. Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.negative_binomial({ successes: "3", chance: "40", counts: "failures", of: "exactly", count: "4" })` gives the value "12.4416".
   */
  negative_binomial<S extends Show = "answer">(inputs: NegativeBinomialInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How long does it take until the first success?
   * Chance. Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.geometric({ chance: "20", counts: "trials", of: "at-most", count: "3" })` gives the value "48.8".
   */
  geometric<S extends Show = "answer">(inputs: GeometricInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is such a wait until the next event?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.exponential({ mean: "10", of: "below", x: "5" })` gives the value "39.346934028736658".
   */
  exponential<S extends Show = "answer">(inputs: ExponentialInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is a number of the gamma distribution, such as the wait for several events?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.gamma_distribution({ shape: "3", scale: "2", of: "below", x: "5" })` gives the value "45.618688411667048".
   */
  gamma_distribution<S extends Show = "answer">(inputs: GammaDistributionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is a very large number, such as a large loss or income (Pareto)?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.pareto({ shape: "2", least: "1000", of: "above", x: "5000" })` gives the value "4".
   */
  pareto<S extends Show = "answer">(inputs: ParetoInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely does something last for less than this time (Weibull)?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.
   * Example: `finance.weibull({ shape: "1.5", scale: "10", of: "below", x: "5" })` gives the value "29.78114986734404".
   */
  weibull<S extends Show = "answer">(inputs: WeibullInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do I get on average, and how far can it be off?
   * Chance. Gives the expected value. The working also has the lines variance and standard deviation (of all outcomes, each square weighed with its chance).
   * Example: `finance.expected_value({ outcomes: "500=30;100=50;-400=20" })` gives the value "120".
   */
  expected_value<S extends Show = "answer">(inputs: ExpectedValueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is it now, after this news?
   * Chance. Gives the chance in percent after the news has come. The working also has the line `without the news`: the chance when it is known that the news did not come.
   * Example: `finance.bayes({ before: "1", if_true: "90", if_false: "5" })` gives the value "15.384615384615385".
   */
  bayes<S extends Show = "answer">(inputs: BayesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is each end of a chain of chances?
   * Chance. Gives the expected value when every end has a value, and otherwise no single value. The table lists every end with its chance in percent: all chances on its way multiplied. In the working each end is a line of its own, named with its path, such as `up > down`, and the last line is `expected value` when there is one.
   * Example: `finance.chance_tree({ branches: "up=60;down=40;up > up=70=144;up > down=30=108;down > up=5..." })` gives the value "117.72".
   */
  chance_tree<S extends Show = "answer">(inputs: ChanceTreeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * In how many orders can things be taken?
   * Chance. Gives the number of ways, exact; the order counts, so first A and then B is another way than first B and then A. To take nothing is 1 way, also from 0 things. More than there are is refused, unless the same thing can be taken again. A number of ways with more than 24 digits is refused.
   * Example: `finance.permutations({ things: "10", taken: "3" })` gives the value "720".
   */
  permutations<S extends Show = "answer">(inputs: PermutationsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * In how many ways can things be chosen, whatever the order?
   * Chance. Gives the number of ways, exact; the order does not count. To take nothing is 1 way, also from 0 things. More than there are is refused, unless the same thing can be taken again. A number of ways with more than 24 digits is refused.
   * Example: `finance.combinations({ things: "10", taken: "3" })` gives the value "120".
   */
  combinations<S extends Show = "answer">(inputs: CombinationsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many must I ask or measure?
   * Chance. Gives the number, always rounded up. It is z^2 x deviation^2 / margin^2 for an average and z^2 x share x (1 - share) / margin^2 for a share, where z is the number of standard deviations for the confidence with all its digits and not 1.96. With a population that number n, before it is rounded, becomes n / (1 + (n - 1) / population). A number above 1000000000000 is refused, before the population counts.
   * Example: `finance.sample_size({ of: "share", margin: "5", share: "50" })` gives the value "385".
   */
  sample_size<S extends Show = "answer">(inputs: SampleSizeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * In which range does the true average lie?
   * Tests. Gives the margin: half of the range. The working has the lines low and high, which are the average of the sample less the margin and with it. The margin is t x deviation / count^(1/2), with the Student t and count - 1 degrees of freedom; with `known` it is z x known / count^(1/2). Nothing is rounded on the way.
   * Example: `finance.confidence_interval({ values: "48 52 51 47 55 49" })` gives the value "3.08945487205436".
   */
  confidence_interval<S extends Show = "answer">(inputs?: ConfidenceIntervalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Is the true average different from this number, or could that be chance?
   * Tests. Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines standard error, t (or z with `known`), degrees of freedom, critical value. Two measurements of the same things (pairs) are tested with this function too: give the differences, and compare with 0.
   * Example: `finance.test_mean({ compare: "50", values: "48 52 51 47 55 58" })` gives the value "33.043223478405437".
   */
  test_mean<S extends Show = "answer">(inputs: TestMeanInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do two separate groups have different averages, or could that be chance?
   * Tests. Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines standard error, t, degrees of freedom, critical value. With Welch the degrees of freedom are not rounded. For two measurements of the same things use test_mean with the differences.
   * Example: `finance.test_two_means({ spreads: "unequal", a: "48 52 51 47 55", b: "58 54 60 52 57 61" })` gives the value "1.147907204868701".
   */
  test_two_means<S extends Show = "answer">(inputs: TestTwoMeansInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Is the spread different from this one, or could that be chance?
   * Tests. Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines chi-square, which is (count - 1) x deviation^2 / compare^2, degrees of freedom, and critical value, or for two-sided `critical value, low` and `critical value, high`, each with half of the level beyond it. The two-sided p-value is twice the smaller side, and 100% at most.
   * Example: `finance.test_variance({ compare: "2", values: "48 52 51 47 55 49" })` gives the value "10.957296620477838".
   */
  test_variance<S extends Show = "answer">(inputs: TestVarianceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Are two groups spread differently, or could that be chance?
   * Tests. Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines F, which is the variance of the first group divided by that of the second and not the larger by the smaller, degrees of freedom 1, degrees of freedom 2, and critical value, or for two-sided `critical value, low` and `critical value, high`, each with half of the level beyond it. The two-sided p-value is twice the smaller side, and 100% at most.
   * Example: `finance.test_two_variances({ a: "48 52 51 47 55", b: "58 54 60 42 57 61" })` gives the value "15.762919867185308".
   */
  test_two_variances<S extends Show = "answer">(inputs?: TestTwoVariancesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do two things really move together, or could that be chance?
   * Tests. Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines correlation, t, which is r x (count - 2)^(1/2) / (1 - r^2)^(1/2), degrees of freedom (count - 2) and critical value. The test starts from a correlation of 0.
   * Example: `finance.test_correlation({ a: "2 -1 3 1 -2", b: "1 -1 2 2 -1" })` gives the value "4.286296967043814".
   */
  test_correlation<S extends Show = "answer">(inputs?: TestCorrelationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do two ways to sort people or things have to do with each other, or could that be chance?
   * Tests. Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines chi-square, degrees of freedom ((rows - 1) x (columns - 1)) and critical value. What is expected in a cell is total of its row x total of its column / total of all. A note says when fewer than 5 are expected somewhere, because the result is rough then.
   * Example: `finance.test_independence({ table: "30 10;20 40" })` gives the value "0.00445570906040562".
   */
  test_independence<S extends Show = "answer">(inputs: TestIndependenceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Is one group higher than the other, when only the order of the values counts?
   * Tests. Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines rank sum and U for apart (U = rank sum of a - n1 x (n1 + 1) / 2), and W for pairs (the ranks of the differences above 0 added), and with the normal distribution middle, standard deviation, z and critical value. Equal values share the average of their ranks. Exact: all orders are counted; two-sided it is twice the smaller side, where each side has the found number in it, and 100% at most. Normal: z = (U - n1 n2 / 2) / s with s^2 = n1 n2 / 12 x (N + 1 - T / (N (N - 1))), or z = (W - n (n + 1) / 4) / s with s^2 = n (n + 1) (2 n + 1) / 24 - T / 48; T is the sum of t^3 - t over every group of t equal values. Pairs whose difference is 0 are left out first, and do not count in n.
   * Example: `finance.test_ranks({ of: "apart", a: "48 52 51 47 55", b: "58 54 60 53 57 61" })` gives the value "1.731601731601732".
   */
  test_ranks<S extends Show = "answer">(inputs: TestRanksInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Are more values above this number than below it, or could that be chance?
   * Tests. Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines above, below. It is exact, from the binomial distribution with a chance of 50%: two-sided it is twice the smaller side, where each side has the found number in it, and 100% at most. Values equal to the number are left out. For two measurements of the same things give the differences.
   * Example: `finance.test_signs({ values: "3 -1 4 2 5 6 2 -2 3 1" })` gives the value "10.9375".
   */
  test_signs<S extends Show = "answer">(inputs: TestSignsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many do I need to see a difference, and how likely does a test see it?
   * Tests. Gives for size the count, rounded up, and for two averages it is the count in each group; for power the chance in percent that the test sees the difference. By the normal distribution: power = N(d x n^(1/2) / deviation - z), and for two averages d x (n / 2)^(1/2) / deviation. z has the level beyond it, or half of it when two-sided; the side away from the difference is left out.
   * Example: `finance.test_power({ of: "size", means: "two", difference: "5", deviation: "10", power: "80" })` gives the value "63".
   */
  test_power<S extends Show = "answer">(inputs: TestPowerInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Who owns how much of the company?
   * Startups. Gives all shares together.
   * Example: `finance.cap_table({ holders: "Asha=6000000;Ravi=4000000" })` gives the value "10000000".
   */
  cap_table<S extends Show = "answer">(inputs: CapTableInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does each owner have after a funding round, with SAFEs, notes and an option pool?
   * Startups. Gives the price of one new share.
   * Example: `finance.funding_round({ holders: "Asha=6000000;Ravi=4000000", pre_money: "40000000", investment: "10000000", convertibles: "Seed=2000000=20000000", pool: "10" })` gives the value "3.15".
   */
  funding_round<S extends Show = "answer">(inputs: FundingRoundInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is left of my share after more funding rounds?
   * Startups. Gives the share in percent.
   * Example: `finance.diluted_share({ percent: "60", sold: "20 15 10" })` gives the value "36.72".
   */
  diluted_share<S extends Show = "answer">(inputs: DilutedShareInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Who gets what when the company is sold?
   * Startups. Gives what one common share gets.
   * Example: `finance.exit_payout({ amount: "100000000", common: "Asha=6000000;Ravi=4000000", preferred: "Series A=2500000=20000000=1=plain" })` gives the value "8".
   */
  exit_payout<S extends Show = "answer">(inputs: ExitPayoutInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How long does the cash last?
   * Startups. Gives the full months before the cash is gone; no value when it never runs out.
   * Example: `finance.runway({ cash: "5000000", income: "200000", costs: "800000", income_growth: "10", cost_growth: "2" })` gives the value "8".
   */
  runway<S extends Show = "answer">(inputs: RunwayInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much money is burned for each 1 of new yearly revenue?
   * Startups. Gives the burn multiple.
   * Example: `finance.burn_multiple({ burned: "6000000", new_yearly_revenue: "4000000" })` gives the value "1.5".
   */
  burn_multiple<S extends Show = "answer">(inputs: BurnMultipleInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does it cost to win one customer (CAC)?
   * Startups. Gives the cost for one customer.
   * Example: `finance.acquisition_cost({ spent: "1000000", customers: "400" })` gives the value "2500.00".
   */
  acquisition_cost<S extends Show = "answer">(inputs: AcquisitionCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does one customer bring while they stay (LTV)?
   * Startups. Gives the lifetime value.
   * Example: `finance.lifetime_value({ revenue: "1000", margin_percent: "70", churn_percent: "5" })` gives the value "14000.00".
   */
  lifetime_value<S extends Show = "answer">(inputs: LifetimeValueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a customer bring for each 1 that it costs to win them?
   * Startups. Gives lifetime value divided by acquisition cost.
   * Example: `finance.value_to_cost({ lifetime_value: "14000", acquisition_cost: "2500" })` gives the value "5.6".
   */
  value_to_cost<S extends Show = "answer">(inputs: ValueToCostInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * After how many months has a customer earned back what they cost?
   * Startups. Gives the months.
   * Example: `finance.cost_back({ acquisition_cost: "2500", revenue: "1000", margin_percent: "70" })` gives the value "3.571428571428571".
   */
  cost_back<S extends Show = "answer">(inputs: CostBackInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of the revenue from the same customers is still there (net revenue retention)?
   * Startups. Gives the revenue kept in percent.
   * Example: `finance.revenue_kept({ start_revenue: "1000000", more: "150000", less: "30000", lost: "70000" })` gives the value "105".
   */
  revenue_kept<S extends Show = "answer">(inputs: RevenueKeptInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What growth a month leads from one number to another?
   * Startups. Gives the growth a month in percent.
   * Example: `finance.monthly_growth({ before: "100000", now: "200000", months: "12" })` gives the value "5.946309435929526".
   */
  monthly_growth<S extends Show = "answer">(inputs: MonthlyGrowthInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do growth and margin add up to (rule of 40)?
   * Startups. Gives growth plus margin, in percent.
   * Example: `finance.rule_of_40({ growth_percent: "30", margin_percent: "15" })` gives the value "45".
   */
  rule_of_40<S extends Show = "answer">(inputs: RuleOf40Inputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is an option worth (Black-Scholes-Merton)?
   * Options. Gives the price of an option that can be used on the last day only.
   * Example: `finance.option_price({ kind: "call", spot: "100", strike: "95", years: "0.5", percent: "5", volatility: "20" })` gives the value "9.87".
   */
  option_price<S extends Show = "answer">(inputs: OptionPriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How does an option price move (delta, gamma, vega, theta, rho)?
   * Options. Gives the delta; the text has all five.
   * Example: `finance.option_risks({ kind: "call", spot: "100", strike: "95", years: "0.5", percent: "5", volatility: "20" })` gives the value "0.729130611328804".
   */
  option_risks<S extends Show = "answer">(inputs: OptionRisksInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is an option worth by a tree, also when it can be used early?
   * Options. Gives the price of the option.
   * Example: `finance.option_tree({ kind: "put", spot: "100", strike: "105", years: "1", percent: "5", volatility: "20", early: "yes", count: "50" })` gives the value "8.74".
   */
  option_tree<S extends Show = "answer">(inputs: OptionTreeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which volatility does an option price stand for?
   * Options. Gives the volatility in percent a year.
   * Example: `finance.implied_volatility({ kind: "call", spot: "100", strike: "95", years: "0.5", price: "9.87", percent: "5" })` gives the value "19.988288247365884".
   */
  implied_volatility<S extends Show = "answer">(inputs: ImpliedVolatilityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do a call price and a put price fit each other (put-call parity)?
   * Options. Gives the gap; above 0 the call is too dear next to the put.
   * Example: `finance.parity({ call: "9.87", put_price: "2.52", spot: "100", strike: "95", years: "0.5", percent: "5" })` gives the value "0.004441642691604".
   */
  parity<S extends Show = "answer">(inputs: ParityInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the profit of a bought option when the share ends at this price?
   * Options. Gives the profit for one share.
   * Example: `finance.at_the_end({ kind: "call", strike: "95", paid: "9.87", later: "120" })` gives the value "15.13".
   */
  at_the_end<S extends Show = "answer">(inputs: AtTheEndInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which continuous rate gives the same growth as a yearly rate?
   * Options. Gives the continuous rate in percent a year.
   * Example: `finance.continuous_rate({ percent: "5" })` gives the value "4.8790164169432".
   */
  continuous_rate<S extends Show = "answer">(inputs: ContinuousRateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is an option on a foreign currency worth?
   * Options. Gives the price in the own currency of an option that can be used on the last day only, for amount units of the foreign currency, rounded (Garman and Kohlhagen). It is option_price with foreign_percent in the place of the dividend: S x e^(-f x T) x N(d1) - K x e^(-r x T) x N(d2) for a call and K x e^(-r x T) x N(-d2) - S x e^(-f x T) x N(-d1) for a put, d1 = (ln(S / K) + (r - f + s^2 / 2) x T) / (s x T^(1/2)), d2 = d1 - s x T^(1/2). Both rates are continuous, e^(rate x years); continuous_rate makes one from a yearly rate. Only the price for the whole amount is rounded.
   * Example: `finance.currency_option({ kind: "call", spot: "85", strike: "87", years: "0.5", percent: "6.5", foreign_percent: "4.5", volatility: "8", amount: "100000" })` gives the value "138486.94".
   */
  currency_option<S extends Show = "answer">(inputs: CurrencyOptionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * At which price is a later sale fair today (forward and futures price)?
   * Options. Gives the forward price, rounded: (spot - the worth today of all incomes) x growth / growth of the income rate. The growth is (1 + percent / 100 / n)^(n x years), where n is how often interest is added in a year, or e^(percent / 100 x years) with continuous, and the growth of the income rate is the same with income_percent. Each income is divided by the growth until its own time. The working has "worth of the incomes", "growth" and "forward price". No one earns without risk at this price; a real futures price can differ a little, because gains and losses are paid every day.
   * Example: `finance.forward_price({ spot: "1000", percent: "7", years: "0.5", compounding: "continuous", incomes: "0.25=15" })` gives the value "1020.35".
   */
  forward_price<S extends Show = "answer">(inputs: ForwardPriceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do I win or lose with a share that is protected by a put?
   * Options. Gives the profit on the last day for all shares; below 0 it is a loss: ((later - spot) + (the larger one of strike - later and 0) - paid) x shares. The working has "share", "put" and "profit for one", and "worst result" ((strike - spot - paid) x shares, when the share ends at the strike or below) and "break-even" (spot + paid when that is at the strike or above; when it lies below the strike there is none, because no loss is possible). Nothing is rounded, and no interest is counted.
   * Example: `finance.protective_put({ spot: "100", strike: "95", paid: "2.5", later: "80", shares: "200" })` gives the value "-1500".
   */
  protective_put<S extends Show = "answer">(inputs: ProtectivePutInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do I win or lose with a share, a bought put and a sold call (collar)?
   * Options. Gives the profit on the last day for all shares; below 0 it is a loss: ((later - spot) + (the larger one of put_strike - later and 0) - (the larger one of later - call_strike and 0) - put_paid + call_got) x shares. The working has "share", "put", "call", "cost of the options" (put_paid - call_got; below 0 money was left) and "profit for one", and "worst result" ((put_strike - spot - cost of the options) x shares) and "best result" ((call_strike - spot - cost of the options) x shares). Nothing is rounded, and no interest is counted.
   * Example: `finance.collar({ spot: "100", put_strike: "95", put_paid: "2.5", call_strike: "110", call_got: "2", later: "120", shares: "200" })` gives the value "1900".
   */
  collar<S extends Show = "answer">(inputs: CollarInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the GST on an amount without tax?
   * GST. Gives the total with tax.
   * Example: `finance.gst({ value: "10000", percent: "18", place: "same" })` gives the value "11800.00".
   */
  gst<S extends Show = "answer">(inputs: GstInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much GST is inside a price that already has it?
   * GST. Gives the tax that is inside.
   * Example: `finance.gst_inside({ total: "11800", percent: "18", place: "same" })` gives the value "1800.00".
   */
  gst_inside<S extends Show = "answer">(inputs: GstInsideInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does a bill come to with GST?
   * GST. Gives the grand total of the bill.
   * Example: `finance.gst_bill({ lines: "Chairs=10000=18;Books=500=0", place: "same" })` gives the value "12300".
   */
  gst_bill<S extends Show = "answer">(inputs: GstBillInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much income tax do I pay in India?
   * Income tax of India. Gives the tax to pay.
   * Example: `finance.income_tax({ year: "2026", normal: "1500000", regime: "new" })` gives the value "109200".
   */
  income_tax<S extends Show = "answer">(inputs: IncomeTaxInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which is cheaper for me, the new or the old tax regime?
   * Income tax of India. Gives what is saved with the cheaper one.
   * Example: `finance.both_regimes({ year: "2026", normal: "1500000", old_normal: "1200000" })` gives the value "70200".
   */
  both_regimes<S extends Show = "answer">(inputs: BothRegimesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is left of a salary after the standard deduction?
   * Income tax of India. Gives the salary after the deduction.
   * Example: `finance.salary_after_standard({ year: "2026", salary: "1500000", regime: "new" })` gives the value "1425000".
   */
  salary_after_standard<S extends Show = "answer">(inputs: SalaryAfterStandardInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the tax by slabs, for slabs that I give?
   * Income tax of India. Gives the tax.
   * Example: `finance.slab_tax({ income: "1500000", slabs: "0=0;400000=5;800000=10;1200000=15" })` gives the value "105000".
   */
  slab_tax<S extends Show = "answer">(inputs: SlabTaxInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the tax on selling land or a house bought before 23 July 2024?
   * Income tax of India. Gives the smaller tax of the two ways, without surcharge and cess.
   * Example: `finance.land_tax({ sold_for: "10000000", cost_of_sale: "100000", bought_for: "3000000", index_then: "200", index_now: "376" })` gives the value "852000".
   */
  land_tax<S extends Show = "answer">(inputs: LandTaxInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the cost of a share bought before 1 February 2018, for the tax on its sale?
   * Income tax of India. Gives the cost that counts.
   * Example: `finance.share_cost_2018({ bought_for: "100", price_2018: "250", sold_for: "400" })` gives the value "250".
   */
  share_cost_2018<S extends Show = "answer">(inputs: ShareCost2018Inputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the wage limit of the provident fund (EPF) on a day?
   * Provident funds of India. Gives the monthly wage limit.
   * Example: `finance.epf_limit({ on: "2026-10-01" })` gives the value "25000".
   */
  epf_limit<S extends Show = "answer">(inputs: EpfLimitInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What goes into my provident fund (EPF) in one month?
   * Provident funds of India. Gives what goes into the member's own account.
   * Example: `finance.epf_month({ wage: "40000", limit: "25000", paid_on: "up_to_limit", pension_member: "yes" })` gives the value "3917".
   */
  epf_month<S extends Show = "answer">(inputs: EpfMonthInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is in my provident fund (EPF) after a year?
   * Provident funds of India. Gives the balance at the end of the year.
   * Example: `finance.epf_year({ opening: "500000", paid: "5000 5000 5000 5000 5000 5000 5000 5000 5000 5000 5000 5000", percent: "8.25" })` gives the value "603519".
   */
  epf_year<S extends Show = "answer">(inputs: EpfYearInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is in my public provident fund (PPF) after a financial year?
   * Provident funds of India. Gives the balance at the end of the year.
   * Example: `finance.ppf_year({ opening: "100000", first_year: "2026", percent: "7.1", deposits: "2026-04-04=50000 2026-10-10=20000" })` gives the value "181242".
   */
  ppf_year<S extends Show = "answer">(inputs: PpfYearInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What does the same PPF deposit every year grow to?
   * Provident funds of India. Gives the balance at the end.
   * Example: `finance.ppf_plan({ yearly: "150000", years: "15", percent: "7.1" })` gives the value "4068208".
   */
  ppf_plan<S extends Show = "answer">(inputs: PpfPlanInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do these numbers give this total, or is it more than rounding?
   * Sums and reports. Gives the total less the sum of the parts.
   * Example: `finance.adds_up({ parts: "1250 3400 980", total: "4650", unit: "0" })` gives the value "-980".
   */
  adds_up<S extends Show = "answer">(inputs: AddsUpInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do these named parts give this total, or is it more than rounding?
   * Sums and reports. Gives the total less the sum of the parts.
   * Example: `finance.adds_up_named({ parts: "Cash=120=1;Stock=80=1", total: "201", total_unit: "1" })` gives the value "1".
   */
  adds_up_named<S extends Show = "answer">(inputs: AddsUpNamedInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do the sums of a company report in XBRL add up?
   * Sums and reports. Gives no single value.
   */
  check_report<S extends Show = "answer">(inputs: CheckReportInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * Do the sums that I write myself hold in a company report in XBRL?
   * Sums and reports. Gives no single value.
   */
  check_report_own<S extends Show = "answer">(inputs: CheckReportOwnInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * How is one sum of a report worked out?
   * Sums and reports. Gives no single value; the working of that sum.
   */
  report_sum<S extends Show = "answer">(inputs: ReportSumInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * What is the average of prices, speeds or ratios when the same amount goes into each (harmonic mean)?
   * Statistics. Gives the harmonic mean: the number of values divided by the sum of 1 / value; with weights, the sum of the weights divided by the sum of weight / value.
   * Example: `finance.harmonic_mean({ values: "60 40" })` gives the value "48".
   */
  harmonic_mean<S extends Show = "answer">(inputs: HarmonicMeanInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the average when some numbers count more than others?
   * Statistics. Gives the weighted average: the sum of value x weight, divided by the sum of the weights.
   * Example: `finance.weighted_mean({ values: "12 8 6", weights: "50000 30000 20000" })` gives the value "9.6".
   */
  weighted_mean<S extends Show = "answer">(inputs: WeightedMeanInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which number lies in the middle?
   * Statistics. Gives the median: the number in the middle of the sorted list, or the average of the two in the middle when there is an even number of them.
   * Example: `finance.median({ values: "12 7 30 9" })` gives the value "10.5".
   */
  median<S extends Show = "answer">(inputs: MedianInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which number is there most often?
   * Statistics. Gives the most common number. When several are equally common, it is the one that stands first in the list, and the working names all of them, in the order in which they first stand there. When no number is there twice, it says so and gives no result; a list of one number gives that number.
   * Example: `finance.mode({ values: "8 5 9 5 8 5" })` gives the value "5".
   */
  mode<S extends Show = "answer">(inputs: ModeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the average without the extreme numbers?
   * Statistics. Gives the average. From n numbers, k are taken at the lower end and k at the upper end, with k = n x percent / 200, cut off to a whole number.
   * Example: `finance.trimmed_mean({ values: "4 5 6 7 8 9 10 11 12 90", percent: "20" })` gives the value "8.5".
   */
  trimmed_mean<S extends Show = "answer">(inputs: TrimmedMeanInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Below which number lies this part of all numbers (percentile, quartile)?
   * Statistics. Gives the percentile.
   * Example: `finance.percentile({ values: "15 20 35 40 50", percent: "40" })` gives the value "29".
   */
  percentile<S extends Show = "answer">(inputs: PercentileInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How far do the numbers spread, in squares (variance)?
   * Statistics. Gives the variance: the squared distances from the average, added up and divided by n - 1 or n. The working also has its root, the "standard deviation".
   * Example: `finance.variance({ values: "2 4 4 4 5 5 7 9", spread: "population" })` gives the value "4".
   */
  variance<S extends Show = "answer">(inputs: VarianceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How far are the numbers from their middle on average (mean deviation)?
   * Statistics. Gives the average distance, always counted above 0 and divided by n.
   * Example: `finance.mean_deviation({ values: "4 7 8 9 12" })` gives the value "2".
   */
  mean_deviation<S extends Show = "answer">(inputs: MeanDeviationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How large is the spread against the average (coefficient of variation)?
   * Statistics. Gives the standard deviation in percent of the average. When the average is below 0, its size without the minus is used. An average of 0 is refused.
   * Example: `finance.variation({ values: "10 12 14", spread: "sample" })` gives the value "16.666666666666667".
   */
  variation<S extends Show = "answer">(inputs: VariationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How wide is half of the middle half of the numbers (quartile deviation)?
   * Statistics. Gives (quartile 3 - quartile 1) / 2. The working also has the "coefficient", (quartile 3 - quartile 1) / (quartile 3 + quartile 1), unless the two together are 0.
   * Example: `finance.quartile_deviation({ values: "20 28 40 12 30 15 50", rule: "exclusive" })` gives the value "12.5".
   */
  quartile_deviation<S extends Show = "answer">(inputs: QuartileDeviationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do the numbers lean to one side (skewness)?
   * Statistics. Gives the skewness: 0 when both sides are alike, above 0 with a long tail of high numbers, below 0 with a long tail of low ones. It is made from z = (value - average) / standard deviation.
   * Example: `finance.skewness({ values: "3 4 5 2 3 4 5 6 4 7", spread: "sample" })` gives the value "0.359543071406797".
   */
  skewness<S extends Show = "answer">(inputs: SkewnessInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do the numbers lean to one side, judged by their quartiles (Bowley)?
   * Statistics. Gives (quartile 3 + quartile 1 - 2 x median) / (quartile 3 - quartile 1), from -1 to 1. The median is quartile 2 by the same rule. Equal quartiles are refused.
   * Example: `finance.quartile_skewness({ values: "1 2 3 5 9" })` gives the value "0.333333333333333".
   */
  quartile_skewness<S extends Show = "answer">(inputs: QuartileSkewnessInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Are there more extreme numbers than in a normal distribution (kurtosis)?
   * Statistics. Gives the excess kurtosis: 0 for a normal distribution, above 0 with more extreme numbers, below 0 with fewer. 3 is already taken away; add 3 for the kurtosis itself. It is made from z = (value - average) / standard deviation.
   * Example: `finance.kurtosis({ values: "3 4 5 2 3 4 5 6 4 7", spread: "sample" })` gives the value "-0.151799637208414".
   */
  kurtosis<S extends Show = "answer">(inputs: KurtosisInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do two lists of numbers move together, in their own units (covariance)?
   * Statistics. Gives the covariance: the products of the distances from the two averages, added up and divided by n - 1 or n. The library has the correlation as a function of its own.
   * Example: `finance.covariance({ a: "3 2 4 5 6", b: "9 7 12 15 17", spread: "population" })` gives the value "5.2".
   */
  covariance<S extends Show = "answer">(inputs: CovarianceInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do two lists put things into the same order (rank correlation)?
   * Statistics. Gives the rank correlation, from -1 to 1.
   * Example: `finance.rank_correlation({ a: "86 97 99 100 101 103 106 110 112 113", b: "2 20 28 27 50 29 7 17 6 12" })` gives the value "-0.175757575757576".
   */
  rank_correlation<S extends Show = "answer">(inputs: RankCorrelationInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many standard deviations is a number away from the average (z-score)?
   * Statistics. Gives (value - mean) / deviation: above 0 when the number is above the average, below 0 when it is below.
   * Example: `finance.z_score({ value: "42", mean: "40", deviation: "1.5" })` gives the value "1.333333333333333".
   */
  z_score<S extends Show = "answer">(inputs: ZScoreInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which numbers do not fit in with the others?
   * Statistics. Gives how many outliers there are. The working has the lines "low limit" and "high limit", and a line "outlier" for each one, in the order of the list. A number that lies exactly on a limit is no outlier.
   * Example: `finance.outliers({ values: "10 12 11 13 12 11 48" })` gives the value "1".
   */
  outliers<S extends Show = "answer">(inputs: OutliersInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many numbers are in each group?
   * Statistics. Gives no single value; the table "Groups" with a row for each group from the first one to the one with the largest number, also for empty ones. Its columns are group (such as 10 to 20), from, to, count, percent (of all numbers), count so far and percent so far.
   */
  frequency_table<S extends Show = "answer">(inputs: FrequencyTableInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * Which straight line lies closest to the points (linear regression)?
   * Lines and forecasts. Gives the slope of the line y = intercept + slope x x, by least squares. The working has "slope", "intercept" and "R2" (the part of the movement of y that the line explains, from 0 to 1; 0 when y never changes). With 3 points or more it also has "standard error" (of the line: the root of the squared distances of the points from it, divided by n - 2), "standard error of the slope", "standard error of the intercept", and when the points do not all lie on the line, "t of the slope", "t of the intercept" (each number divided by its standard error), "p of the slope" and "p of the intercept" (the chance, as a number from 0 to 1, that a t with n - 2 degrees of freedom is at least as far from 0 on either side). From 2 to 10000 points.
   * Example: `finance.regression({ x: "1 2 3 4 5", y: "2 4 5 4 5" })` gives the value "0.6".
   */
  regression<S extends Show = "answer">(inputs: RegressionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do several causes together explain a number (multiple regression)?
   * Lines and forecasts. Gives R2, the part of the movement of y that all causes together explain. The equation is y = constant + b1 x cause 1 + b2 x cause 2 + ..., by least squares. The table "Causes" has the rows constant, cause 1, cause 2, ... with coefficient, standard error, t and p (two-sided, with n - k - 1 degrees of freedom for k causes). The table "Fit" has the rows R2, adjusted R2 (1 - (1 - R2)(n - 1) / (n - k - 1)), standard error (of the equation), F, p of F and observations, in the column value. Cells that have no meaning, such as t when every point fits exactly, are empty.
   * Example: `finance.multiple_regression({ y: "3 5 8 9 13 14", causes: "1 1;2 1;3 2;4 2;5 4;6 3" })` gives the value "0.996347402597403".
   */
  multiple_regression<S extends Show = "answer">(inputs: MultipleRegressionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Do groups really differ, or how good is the fit of a line (analysis of variance)?
   * Lines and forecasts. Gives F: the mean square between groups (or of the line) divided by the mean square within groups (or of the rest). The table "ANOVA" has the rows "between groups", "within groups" and "total", or "line", "rest" and "total", with sum of squares, degrees of freedom, mean square, F and p (the chance that an F is at least this large when there is no difference). The working also has "R2", the first sum of squares divided by the total. It is refused when nothing is left within the groups or beside the line, because F would have no end. 1000 rows at most; a line needs at least 2 rows more than causes, and 10 causes at most; of groups, at least one must have 2 numbers.
   * Example: `finance.anova({ rows: "6 8 4 5 3 4;8 12 9 11 6 8;13 9 11 8 7 12", of: "groups" })` gives the value "9.264705882352941".
   */
  anova<S extends Show = "answer">(inputs: AnovaInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * In which range will y lie for a new x?
   * Lines and forecasts. Gives the forecast, the y of the straight line at this x. The working has "low" and "high", the two ends of the range: forecast - t x error and forecast + t x error. t is the value of Student's t with n - 2 degrees of freedom that leaves half of (100 - confidence) percent on each side. error is s x (1 + 1/n + (at - average of x)^2 / sum of squares of x)^(1/2) for one new y, and the same without the first 1 for the average; s is the standard error of the line. From 3 to 10000 points.
   * Example: `finance.prediction_range({ x: "1 2 3 4 5", y: "2 4 5 4 5", at: "6" })` gives the value "5.8".
   */
  prediction_range<S extends Show = "answer">(inputs: PredictionRangeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which curved line lies closest to the points?
   * Lines and forecasts. Gives b, the number that says how the curve bends. The working also has "a", "b" and "R2", and "y at ..." when `at` is given. When `a` needs more than 28 digits, as with years as x, a note stands in its place, and a note also says how small an `a` close to 0 is. From 2 to 10000 points. The curve is a straight line by least squares through the logarithms, as a trendline in Excel, so R2 is that of the line through the logarithms (and not of the values themselves).
   * Example: `finance.curve_fit({ x: "1 2 3 4", y: "3 12 27 48", curve: "power" })` gives the value "2".
   */
  curve_fit<S extends Show = "answer">(inputs: CurveFitInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do numbers go on that rise or fall by about the same amount each time (straight trend)?
   * Lines and forecasts. Gives the forecast for the last period that is asked for. The straight line by least squares runs through the points (1, first value), (2, second value) and so on. The working has "slope" (the change each period) and "intercept" (the line at period 0). The table "Forecast" has the columns period and forecast, and goes on counting after the last period.
   * Example: `finance.trend({ values: "10 12 15 15 18" })` gives the value "19.7".
   */
  trend<S extends Show = "answer">(inputs: TrendInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How do numbers go on that grow by about the same percentage each time (growing trend)?
   * Lines and forecasts. Gives the forecast for the last period that is asked for. The straight line by least squares runs through (period, ln(value)), and its numbers become values again with e^. The working has "growth", the growth in percent each period, and "start", the curve at period 0. The table "Forecast" has the columns period and forecast.
   * Example: `finance.growth_trend({ values: "100 110 121 133.1" })` gives the value "146.41".
   */
  growth_trend<S extends Show = "answer">(inputs: GrowthTrendInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the average of the last few periods (moving average)?
   * Lines and forecasts. Gives the last moving average. The table "Averages" has the columns period, value and average; the average is empty where there are not enough periods for it.
   * Example: `finance.moving_average({ values: "10 12 14 16 18", periods: "3" })` gives the value "16".
   */
  moving_average<S extends Show = "answer">(inputs: MovingAverageInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What comes next when new numbers count more than old ones (exponential smoothing)?
   * Lines and forecasts. Gives the forecast for the last period that is asked for. The table "Past" has the columns period, value, forecast (made one period before), error (value - forecast), level, trend and season; the table "Forecast" has period and forecast. Nothing is rounded on the way. The kind multiplicative is refused when a level falls to 0 or below.
   * Example: `finance.smoothing({ values: "50 52 47 51 49", kind: "simple", alpha: "0.3" })` gives the value "49.6748".
   */
  smoothing<S extends Show = "answer">(inputs: SmoothingInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How strong is each season against the average (seasonal index)?
   * Lines and forecasts. Gives no single value; the table "Index" with the columns season, average (of the ratios in percent, or of the values) and index. An index of 110 is a season that lies 10% above the average. All averages are multiplied with one number so that the indices have 100 as their average. It is refused when all averages together are 0 or below.
   */
  seasonal_index<S extends Show = "answer">(inputs: SeasonalIndexInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * How do numbers with seasons go on?
   * Lines and forecasts. Gives the forecast for the last period that is asked for. Each value is divided by the index of its season (see seasonal_index) and multiplied with 100; the straight trend by least squares runs through these numbers and the periods 1, 2, 3, ...; and its value for a later period is multiplied with the index of that season / 100. The table "Forecast" has the columns period, season, trend, index and forecast.
   * Example: `finance.seasonal_forecast({ values: "10 20 30 40 12 22 33 45", season: "4", rule: "simple" })` gives the value "12.154861944777911".
   */
  seasonal_forecast<S extends Show = "answer">(inputs: SeasonalForecastInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What comes next when each number depends on the ones before it (autoregression, AR)?
   * Lines and forecasts. Gives the forecast for the last period that is asked for. The equation is y(t) = constant + b1 x y(t-1) + b2 x y(t-2) + ..., by least squares over all periods that have enough periods before them. Later forecasts are made from earlier ones. The table "Equation" has the columns part (constant, lag 1, lag 2, ...) and coefficient, and the table "Forecast" has period and forecast.
   * Example: `finance.autoregression({ values: "10 12 13 15 16 18", ahead: "1" })` gives the value "19.473684210526316".
   */
  autoregression<S extends Show = "answer">(inputs: AutoregressionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How wrong were my forecasts (RMSE, MAE, MAPE)?
   * Lines and forecasts. Gives the RMSE. An error is always actual - forecast. The table "Errors" has the columns measure and value with these rows: ME (average of the errors), MAE (average of their sizes), MSE (average of their squares, divided by n), RMSE (the root of MSE), MPE and MAPE (the average of error / actual, and of its size, in percent), U1 (RMSE divided by the sum of the root of the average squared actual and the root of the average squared forecast), U2 (the root of the sum of ((forecast - actual) / actual before)^2 over the root of the sum of ((actual - actual before) / actual before)^2, both from period 2 on; 1 is as good as saying that nothing changes) and tracking signal (the sum of the errors divided by MAE). A measure that would divide by 0 has an empty value.
   * Example: `finance.forecast_errors({ actual: "100 110 120 130", forecast: "98 112 119 135" })` gives the value "2.91547594742265".
   */
  forecast_errors<S extends Show = "answer">(inputs: ForecastErrorsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Can I have random numbers that come out the same every time?
   * Tools underneath. Gives no single value; the numbers, one draw for each. In the data they are the list `values`.
   */
  random_numbers<S extends Show = "answer">(inputs: RandomNumbersInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * What can come out when several things are uncertain (Monte Carlo)?
   * Tools underneath. Gives the average result. The table "Results" has the columns measure and value with the rows average, standard deviation (divided by runs - 1), standard error (of the average: standard deviation / runs^(1/2)), lowest, 5%, 10%, 25%, 50%, 75%, 90%, 95% (percentiles with the rule inclusive, see percentile), highest, "chance below 0" and "chance below the limit" (in percent of all runs; a result of exactly 0 or of the limit is not below). The table "Groups" shares the stretch from the lowest to the highest result into groups of equal width, with group (1, 2, ...), from, to, count and percent; the lower edge belongs to a group, and the highest result to the last one. When all results are equal there is one group. The noise of the last digits is taken off each result first, so that 4 / 3 x 3 is 4. The order of the draws: run after run, and in each run one draw u for every input that is not fixed, in the order of the inputs, also for an input that the formula does not use.
   * Example: `finance.simulate({ formula: "units x (price - cost) - rent", inputs: "units=normal=1000=150;price=fixed=50;cost=triangular=28=3...", runs: "1000", seed: "7", limit: "5000" })` gives the value "7997.353644409365498".
   */
  simulate<S extends Show = "answer">(inputs: SimulateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How sure is my average or my median (bootstrap)?
   * Tools underneath. Gives no single value; the range. In every run as many numbers are drawn from your own as there are, each one as likely as any other and put back after its draw (the one at the place 1 + the whole part of u x n), and their average or median is noted. The working has "from your numbers", "average of the runs", "standard error" (the standard deviation of the noted numbers, divided by runs - 1), "low" and "high": the percentiles of (100 - confidence) / 2 and of 100 less that, with the rule inclusive.
   */
  bootstrap<S extends Show = "answer">(inputs: BootstrapInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * Which input makes the result what I want (goal seek)?
   * Tools underneath. Gives the number for the name that is looked for, right to about 15 places. The result must go through the goal exactly once between low and high: the stretch is looked at in 200 equal steps, and the place is then found by halving. When the goal is reached at several places, or at none, it says so. A formula that only touches the goal, as (a - 3)^2 touches 0, does not go through it and is refused; at low and high themselves it is enough to reach the goal. Where the formula is very flat at the goal, as (a - 3)^5 + 1 is at 1, fewer places are right.
   * Example: `finance.goal_seek({ formula: "price x units - 20000", goal: "0", find: "units", low: "0", high: "10000", others: "price=50" })` gives the value "400".
   */
  goal_seek<S extends Show = "answer">(inputs: GoalSeekInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the value between two known points (interpolation)?
   * Tools underneath. Gives the value at this place. Only the two known points on both sides of it count, and a known point gives its own value. Outside of the known points it says no.
   * Example: `finance.interpolate({ x: "1 2 5", y: "6 6.5 7.1", at: "3" })` gives the value "6.7".
   */
  interpolate<S extends Show = "answer">(inputs: InterpolateInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What do numbers add up to that follow a rule (arithmetic or geometric series)?
   * Tools underneath. Gives the sum. The working also has the "last number".
   * Example: `finance.series_sum({ first: "100", rule: "multiply", by: "1.1", count: "3" })` gives the value "331".
   */
  series_sum<S extends Show = "answer">(inputs: SeriesSumInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which numbers fit several equations at once?
   * Tools underneath. Gives no single value; the table "Solution" with the columns unknown (1, 2, ...) and value. Equations that have no solution or more than one are refused.
   */
  solve_equations<S extends Show = "answer">(inputs: SolveEquationsInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * What is the product of two matrices?
   * Tools underneath. Gives no single value; the table "Product" with the columns row, 1, 2, ....
   */
  matrix_product<S extends Show = "answer">(inputs: MatrixProductInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * What is the inverse of a matrix?
   * Tools underneath. Gives no single value; the table "Inverse" with the columns row, 1, 2, ..., and the "determinant" in the working, or a note when it needs more than 28 digits. A matrix with a determinant of 0 is refused.
   */
  matrix_inverse<S extends Show = "answer">(inputs: MatrixInverseInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * How do I split an amount so that the rounded parts add up to it?
   * Tools underneath. Gives no single value; the table "Parts" with the columns part (1, 2, ...), exact and rounded, and a row total. Each part is cut off to its places, towards 0. What is left over goes out one smallest unit at a time, to the parts that lost most by the cut (largest remainder), and with equal losses to the one that stands first. An amount below 0 is split as the amount above 0, with a minus.
   */
  split_rounded<S extends Show = "answer">(inputs: SplitRoundedInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * How do I share out an amount in a ratio such as 3:2:1?
   * Tools underneath. Gives no single value; the table "Parts" with the columns part (1, 2, ...), exact and rounded, and a row total. The rounded parts add up to the amount exactly: see split_rounded, whose rule this is.
   */
  share_in_ratio<S extends Show = "answer">(inputs: ShareInRatioInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * How is this amount written in words?
   * Tools underneath. Gives the words, such as One lakh twenty-three thousand four hundred fifty-six rupees and seventy-eight paise. The first letter is a capital one, all others are small. An amount below 0 begins with Minus. Without a small part only the large unit is named; when there is only a small part, only that one is named; 0 is zero of the large unit.
   * Example: `finance.amount_in_words({ amount: "123456.78", system: "indian", currency: "rupee/rupees", small: "paisa/paise" })` gives the value "One lakh twenty-three thousand four hundred fifty-six rupees and seventy-eight paise".
   */
  amount_in_words<S extends Show = "answer">(inputs: AmountInWordsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What number is this text, as people write it?
   * Numbers and currencies. Gives the number without separators.
   * Example: `finance.number({ text: "10,00,000" })` gives the value "1000000".
   */
  number<S extends Show = "answer">(inputs: NumberInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How is an amount of money written in its currency?
   * Numbers and currencies. Gives the amount as text.
   * Example: `finance.amount({ x: "1234567.89", code: "INR" })` gives the value "₹12,34,567.89".
   */
  amount<S extends Show = "answer">(inputs: AmountInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How is an amount written after rounding it to the decimals of its currency?
   * Numbers and currencies. Gives the amount as text.
   * Example: `finance.rounded_amount({ x: "1234.5675", code: "KWD" })` gives the value "KWD 1,234.568".
   */
  rounded_amount<S extends Show = "answer">(inputs: RoundedAmountInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is e to this power?
   * Numbers and currencies. Gives e to the power of x.
   * Example: `finance.exp({ x: "1" })` gives the value "2.718281828459045235360287471".
   */
  exp<S extends Show = "answer">(inputs: ExpInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What is the natural logarithm?
   * Numbers and currencies. Gives the natural logarithm of x.
   * Example: `finance.ln({ x: "10" })` gives the value "2.3025850929940456840179914545".
   */
  ln<S extends Show = "answer">(inputs: LnInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which part of the normal distribution lies below this number?
   * Numbers and currencies. Gives a part from 0 to 1.
   * Example: `finance.normal({ x: "1.96" })` gives the value "0.9750021048517795658634157309".
   */
  normal<S extends Show = "answer">(inputs: NormalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which part of a total is an amount, in percent?
   * Numbers and currencies. Gives the part in percent: amount / total x 100, up to 15 decimals.
   * Example: `finance.percent_of_total({ amount: "45", total: "180" })` gives the value "25".
   */
  percent_of_total<S extends Show = "answer">(inputs: PercentOfTotalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * What are the price, the cost, the margin and the markup, when two of them are known?
   * Numbers and currencies. Gives the price when it is not given, otherwise the cost when it is not given, otherwise the margin in percent. The working has all four. margin = (price - cost) / price x 100, and markup = (price - cost) / cost x 100. A price or a cost that is worked out is rounded, and the percentages are not: they come from the numbers before the rounding.
   * Example: `finance.margin_markup({ cost: "800", margin_percent: "20" })` gives the value "1000.00".
   */
  margin_markup<S extends Show = "answer">(inputs?: MarginMarkupInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /** The same as `payment`. */
  pmt: Finance["payment"];
  /** The same as `effective`. */
  effect: Finance["effective"];
  /** The same as `year_fraction`. */
  yearfrac: Finance["year_fraction"];
  /** The same as `future_value_of_flows`. */
  nfv: Finance["future_value_of_flows"];
  /** The same as `holding_return`. */
  hpr: Finance["holding_return"];
  /** The same as `return_on_investment`. */
  roi: Finance["return_on_investment"];
  /** The same as `savings_plan`. */
  fv: Finance["savings_plan"];
  /** The same as `savings_plan`. */
  sip: Finance["savings_plan"];
  /** The same as `withdrawal`. */
  swp: Finance["withdrawal"];
  /** The same as `time_value`. */
  tvm: Finance["time_value"];
  /** The same as `time_value`. */
  pv: Finance["time_value"];
  /** The same as `time_value`. */
  nper: Finance["time_value"];
  /** The same as `rate_of_payments`. */
  rate: Finance["rate_of_payments"];
  /** The same as `time_to_reach`. */
  pduration: Finance["time_to_reach"];
  /** The same as `growth_by_rates`. */
  fvschedule: Finance["growth_by_rates"];
  /** The same as `price_from_fraction`. */
  dollarde: Finance["price_from_fraction"];
  /** The same as `price_to_fraction`. */
  dollarfr: Finance["price_to_fraction"];
  /** The same as `working_days`. */
  networkdays: Finance["working_days"];
  /** The same as `add_working_days`. */
  workday: Finance["add_working_days"];
  /** The same as `coupon_dates`. */
  coupncd: Finance["coupon_dates"];
  /** The same as `coupon_days`. */
  coupdaybs: Finance["coupon_days"];
  /** The same as `coupon_count`. */
  coupnum: Finance["coupon_count"];
  /** The same as `interest_at_maturity`. */
  accrintm: Finance["interest_at_maturity"];
  /** The same as `price_at_maturity`. */
  pricemat: Finance["price_at_maturity"];
  /** The same as `yield_at_maturity`. */
  yieldmat: Finance["yield_at_maturity"];
  /** The same as `odd_first_price`. */
  oddfprice: Finance["odd_first_price"];
  /** The same as `odd_first_yield`. */
  oddfyield: Finance["odd_first_yield"];
  /** The same as `odd_last_price`. */
  oddlprice: Finance["odd_last_price"];
  /** The same as `odd_last_yield`. */
  oddlyield: Finance["odd_last_yield"];
  /** The same as `bill_bond_yield`. */
  tbilleq: Finance["bill_bond_yield"];
  /** The same as `received_at_maturity`. */
  received: Finance["received_at_maturity"];
  /** The same as `invested_rate`. */
  intrate: Finance["invested_rate"];
  /** The same as `basis_point_value`. */
  dv01: Finance["basis_point_value"];
  /** The same as `basis_point_value`. */
  pvbp: Finance["basis_point_value"];
  /** The same as `yield_to_call`. */
  ytc: Finance["yield_to_call"];
  /** The same as `yield_to_worst`. */
  ytw: Finance["yield_to_worst"];
  /** The same as `rate_curve`. */
  zero_curve: Finance["rate_curve"];
  /** The same as `curve_spread`. */
  z_spread: Finance["curve_spread"];
  /** The same as `forward_rate_agreement`. */
  fra: Finance["forward_rate_agreement"];
  /** The same as `straight_line`. */
  sln: Finance["straight_line"];
  /** The same as `written_down`. */
  wdv: Finance["written_down"];
  /** The same as `journal_entry`. */
  journal: Finance["journal_entry"];
  /** The same as `petty_cash`. */
  imprest: Finance["petty_cash"];
  /** The same as `bank_reconciliation`. */
  brs: Finance["bank_reconciliation"];
  /** The same as `match_payments`. */
  fifo_match: Finance["match_payments"];
  /** The same as `fixed_declining`. */
  db: Finance["fixed_declining"];
  /** The same as `double_declining`. */
  ddb: Finance["double_declining"];
  /** The same as `variable_declining`. */
  vdb: Finance["variable_declining"];
  /** The same as `sum_of_years`. */
  syd: Finance["sum_of_years"];
  /** The same as `french_linear`. */
  amorlinc: Finance["french_linear"];
  /** The same as `french_declining`. */
  amordegrc: Finance["french_declining"];
  /** The same as `rights_issue`. */
  terp: Finance["rights_issue"];
  /** The same as `fair_value_allocation`. */
  ppa: Finance["fair_value_allocation"];
  /** The same as `minority_interest`. */
  nci: Finance["minority_interest"];
  /** The same as `reverse_acquisition`. */
  reverse_merger: Finance["reverse_acquisition"];
  /** The same as `group_accounts`. */
  consolidation: Finance["group_accounts"];
  /** The same as `hyperinflation`. */
  ias29: Finance["hyperinflation"];
  /** The same as `effective_interest`. */
  amortised_cost: Finance["effective_interest"];
  /** The same as `credit_loss_stages`. */
  ecl: Finance["credit_loss_stages"];
  /** The same as `income_statement`. */
  profit_and_loss: Finance["income_statement"];
  /** The same as `stock_fifo`. */
  fifo: Finance["stock_fifo"];
  /** The same as `stock_lifo`. */
  lifo: Finance["stock_lifo"];
  /** The same as `activity_costing`. */
  activity_based_costing: Finance["activity_costing"];
  /** The same as `batch_size`. */
  ebq: Finance["batch_size"];
  /** The same as `batch_size`. */
  economic_batch_quantity: Finance["batch_size"];
  /** The same as `financial_leverage`. */
  dfl: Finance["financial_leverage"];
  /** The same as `financial_leverage`. */
  degree_of_financial_leverage: Finance["financial_leverage"];
  /** The same as `total_leverage`. */
  dtl: Finance["total_leverage"];
  /** The same as `total_leverage`. */
  dcl: Finance["total_leverage"];
  /** The same as `total_leverage`. */
  degree_of_total_leverage: Finance["total_leverage"];
  /** The same as `return_on_equity`. */
  roe: Finance["return_on_equity"];
  /** The same as `return_on_assets`. */
  roa: Finance["return_on_assets"];
  /** The same as `return_on_capital`. */
  roce: Finance["return_on_capital"];
  /** The same as `return_on_invested_capital`. */
  roic: Finance["return_on_invested_capital"];
  /** The same as `interest_cover`. */
  icr: Finance["interest_cover"];
  /** The same as `debt_service_cover`. */
  dscr: Finance["debt_service_cover"];
  /** The same as `earnings_per_share`. */
  eps: Finance["earnings_per_share"];
  /** The same as `book_value_per_share`. */
  bvps: Finance["book_value_per_share"];
  /** The same as `price_to_earnings`. */
  pe: Finance["price_to_earnings"];
  /** The same as `price_to_book`. */
  pb: Finance["price_to_book"];
  /** The same as `price_to_sales`. */
  ps: Finance["price_to_sales"];
  /** The same as `enterprise_value`. */
  ev: Finance["enterprise_value"];
  /** The same as `cost_of_equity`. */
  capm: Finance["cost_of_equity"];
  /** The same as `cost_of_capital`. */
  wacc: Finance["cost_of_capital"];
  /** The same as `free_cash_flow`. */
  fcf: Finance["free_cash_flow"];
  /** The same as `dividend_value`. */
  ddm: Finance["dividend_value"];
  /** The same as `volatility`. */
  stdev: Finance["volatility"];
  /** The same as `correlation`. */
  correl: Finance["correlation"];
  /** The same as `market_risk`. */
  beta: Finance["market_risk"];
  /** The same as `time_weighted`. */
  twr: Finance["time_weighted"];
  /** The same as `drawdown`. */
  mdd: Finance["drawdown"];
  /** The same as `normal_inverse`. */
  normsinv: Finance["normal_inverse"];
  /** The same as `permutations`. */
  npr: Finance["permutations"];
  /** The same as `combinations`. */
  ncr: Finance["combinations"];
  /** The same as `test_mean`. */
  t_test: Finance["test_mean"];
  /** The same as `test_two_variances`. */
  f_test: Finance["test_two_variances"];
  /** The same as `test_independence`. */
  chi_square_test: Finance["test_independence"];
  /** The same as `test_ranks`. */
  mann_whitney: Finance["test_ranks"];
  /** The same as `test_ranks`. */
  wilcoxon: Finance["test_ranks"];
  /** The same as `test_signs`. */
  sign_test: Finance["test_signs"];
  /** The same as `acquisition_cost`. */
  cac: Finance["acquisition_cost"];
  /** The same as `lifetime_value`. */
  ltv: Finance["lifetime_value"];
  /** The same as `currency_option`. */
  garman_kohlhagen: Finance["currency_option"];
  /** The same as `epf_month`. */
  epf: Finance["epf_month"];
  /** The same as `ppf_plan`. */
  ppf: Finance["ppf_plan"];
  /** The same as `harmonic_mean`. */
  harmean: Finance["harmonic_mean"];
  /** The same as `trimmed_mean`. */
  trimmean: Finance["trimmed_mean"];
  /** The same as `variance`. */
  var: Finance["variance"];
  /** The same as `mean_deviation`. */
  avedev: Finance["mean_deviation"];
  /** The same as `variation`. */
  cv: Finance["variation"];
  /** The same as `skewness`. */
  skew: Finance["skewness"];
  /** The same as `kurtosis`. */
  kurt: Finance["kurtosis"];
  /** The same as `z_score`. */
  standardize: Finance["z_score"];
  /** The same as `regression`. */
  slope: Finance["regression"];
  /** The same as `regression`. */
  linest: Finance["regression"];
  /** The same as `forecast_errors`. */
  rmse: Finance["forecast_errors"];
  /** The same as `matrix_product`. */
  mmult: Finance["matrix_product"];
  /** The same as `matrix_inverse`. */
  minverse: Finance["matrix_inverse"];
  /** The same as `amount_in_words`. */
  spell_number: Finance["amount_in_words"];
}

export type FunctionName = keyof Finance;

/** Every function of the catalogue as a method. */
export const finance: Readonly<Finance>;

/** Works out one function by its name. Throws FinanceError when the calculation is refused. */
export function calculate<S extends Show = "answer">(name: FunctionName | (string & {}), inputs?: object | Positional, options?: Options<S>): Promise<Shown<S>>;

/** Sets what every call uses that says nothing else, such as { link: false }. */
export function configure(options: Options): void;

/** What each function asks, takes and gives, with an example. */
export function catalog(): Promise<CatalogFunction[]>;

/** One request of the protocol as JSON text, and the reply as JSON text. For your own transport, such as MCP. */
export function request(text: string): Promise<string>;

/** Gives the core yourself: the bytes of finance.wasm, a WebAssembly.Module, a Response or a URL. */
export function load(source?: BufferSource | WebAssembly.Module | Response | URL | string | PromiseLike<Response>): Promise<void>;

export const version: string;
