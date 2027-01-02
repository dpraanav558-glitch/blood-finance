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
  /** the return of the whole time, in percent */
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
  /** the day on which the bond is paid back; all coupon dates are counted back from it */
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
   * - `last`: always the last day of the month, as spreadsheets do it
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
  /** the day on which the bond is paid back; all coupon dates are counted back from it */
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
   * - `last`: always the last day of the month, as spreadsheets do it
   * Left out: `same`.
   */
  day?: "same" | "last";
}

export interface CouponCountInputs {
  /** the day on which the bond is bought; it must be before the maturity */
  settle: string;
  /** the day on which the bond is paid back; all coupon dates are counted back from it */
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
   * - `last`: always the last day of the month, as spreadsheets do it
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
  /** how far the answer may be off on each side: in the unit of the number for an average, and in percentage points for a share, such as 5 */
  margin: Num;
  /** only for a mean: the standard deviation of the number */
  deviation?: Num;
  /** only for a share: what the share is likely to be, in percent; 50 is the careful choice, because it gives the largest sample */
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
  /** instead of the values: their standard deviation, divided by n - 1 */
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
  /** instead of the values: their standard deviation, divided by n - 1 */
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
   * - `whole`: whole numbers from low to high, both included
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
  /** a formula with names and numbers, such as price x units - rent. It has + - x (or *) / ^ and brackets. ^ comes first, then x and /, then + and -, each from left to right; a minus in front counts after ^, so -2^2 is -4, and a ^ b ^ c needs brackets. A name begins with a letter and has letters, digits and _; x alone is always the sign. Numbers have no commas. A power with a whole number from -1000 to 1000 is multiplied out; for any other one the number below must be above 0 */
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
  /** a formula with names and numbers, such as price x units - rent. It has + - x (or *) / ^ and brackets. ^ comes first, then x and /, then + and -, each from left to right; a minus in front counts after ^, so -2^2 is -4, and a ^ b ^ c needs brackets. A name begins with a letter and has letters, digits and _; x alone is always the sign. Numbers have no commas. A power with a whole number from -1000 to 1000 is multiplied out; for any other one the number below must be above 0 */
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
   * Time value of money. Gives the one that is left out. Money that you get is above 0 and money that you pay is below 0, so with g = 1 + percent_period / 100 this is 0: value_now x g^count + payment x (g^count - 1) / (g - 1) + value_later; with when=beginning the part with the payment is multiplied by g once more, and at a rate of 0 it is payment x count. A rate is in percent for one period, and there is no value when several rates fit or none does. A number of periods can have a part, such as 22.57. Rates and numbers of periods have up to 15 decimals and are not rounded with round.
   * Example: `finance.time_value({ value_now: "100000", value_later: "0", percent_period: "1", count: "12" })` gives the value "-8884.88".
   */
  time_value<S extends Show = "answer">(inputs?: TimeValueInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which rate is behind the payments of a loan or of a saving plan?
   * Time value of money. Gives the rate in percent for one period, up to 15 decimals; no value when several rates fit or none does. The working also has the rate for a year in two ways: the rate of a period times the number of periods in a year, and with interest on interest.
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
   * Working days and coupon dates. Gives the date. The first day itself never counts, so 1 is the next working day after it. With 0 it is the first day itself, whatever day that is.
   * Example: `finance.add_working_days({ from: "2026-01-23", count: "5", weekend: "saturday sunday", holidays: "2026-01-26" })` gives the value "2026-02-02".
   */
  add_working_days<S extends Show = "answer">(inputs: AddWorkingDaysInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * On which working day is something due when its date is a holiday?
   * Working days and coupon dates. Gives the date. A date that is a working day stays as it is.
   * Example: `finance.business_day({ on: "2026-01-31", roll: "modified-following", weekend: "saturday sunday" })` gives the value "2026-01-30".
   */
  business_day<S extends Show = "answer">(inputs: BusinessDayInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which date is so many days, weeks, months or years later, or earlier?
   * Working days and coupon dates. Gives the date. The first day does not count, so 1 day after 31 January is 1 February.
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
   * Working days and coupon dates. Gives the first day of the financial year, as a date. The working has its last day, its number of days, and which quarter, month and day of the year it is. A month of the year begins on the day of the month on which the year begins.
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
   * Working days and coupon dates. Gives the date of the next coupon after the day settle (COUPNCD), or with which=last the one on or before it (COUPPCD). The text has both, and all that are still to come.
   * Example: `finance.coupon_dates({ settle: "2026-02-10", maturity: "2030-06-15", every: "half-year" })` gives the value "2026-06-15".
   */
  coupon_dates<S extends Show = "answer">(inputs: CouponDatesInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How many days of this coupon period are over, and how many are left?
   * Working days and coupon dates. Gives the number of days that which asks for. gone: from the last coupon to the day settle (COUPDAYBS). whole: the whole coupon period (COUPDAYS). left: from the day settle to the next coupon (COUPDAYSNC). With the three rules of 30-day months left is never below 0. The working has all three.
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
   * Taxes without any country. Gives the income of the year after the losses. Together the losses take away most_percent of the income at most, and that limit is rounded. A loss counts up to and including its last year: one whose last year is before this year is lost and not used. What is left is carried to the next year, unless this year is the last one; then it is lost too. The table has each loss.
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
   * Taxes without any country. Gives the tax to pay: the larger one of the normal tax and profit x percent / 100; the second one is rounded. The working also says how much more than the normal tax it is, which many laws give back as a credit in later years.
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
   * Taxes without any country. Gives the tax that is held back, rounded, and never more than the payment. Nothing is held back as long as the sum is not above the limit; at exactly the limit nothing is held back either. The sum is the payment, or with by=year the payments of the year so far and this one. Above the limit: on=all takes the percentage of the whole sum less held_before, on=this that of this payment only, and on=above that of the part of the sum above the limit less held_before. Never below 0. The working also has what is paid out.
   * Example: `finance.tax_withheld({ amount: "40000", percent: "10", limit: "50000", by: "year", paid_before: "30000" })` gives the value "7000.00".
   */
  tax_withheld<S extends Show = "answer">(inputs: TaxWithheldInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How much of the tax paid abroad counts against the tax at home?
   * Taxes without any country. Gives the credit, rounded: the smaller one of the tax paid abroad and the tax at home on that income, which is tax x foreign_income / income. The working also has the tax that is left to pay at home and the foreign tax that gives no credit.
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
   * Taxes without any country. Gives no single value; the table of the years. Each year is cost x percentage / 100, rounded. When the percentages add up to 100, the last year takes what is left, so that nothing of the cost stays.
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
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.
   * Example: `finance.lognormal({ mean_log: "0", deviation_log: "0.25", of: "below", x: "1.5" })` gives the value "94.758338235719833".
   */
  lognormal<S extends Show = "answer">(inputs: LognormalInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is a number of the Student t distribution?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.
   * Example: `finance.student_t({ degrees: "9", of: "value", chance: "97.5" })` gives the value "2.262157162798206".
   */
  student_t<S extends Show = "answer">(inputs: StudentTInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is a number of the chi-square distribution?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.
   * Example: `finance.chi_square({ degrees: "5", of: "above", x: "11.07" })` gives the value "5.000961862240549".
   */
  chi_square<S extends Show = "answer">(inputs: ChiSquareInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is a number of the F distribution?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.
   * Example: `finance.f_distribution({ degrees_1: "3", degrees_2: "20", of: "value", chance: "95" })` gives the value "3.09839121214078".
   */
  f_distribution<S extends Show = "answer">(inputs: FDistributionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely are so many successes in a number of trials?
   * Chance. Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution.
   * Example: `finance.binomial({ trials: "10", chance: "20", of: "exactly", count: "3" })` gives the value "20.1326592".
   */
  binomial<S extends Show = "answer">(inputs: BinomialInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely are so many events, when only their average number is known?
   * Chance. Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution.
   * Example: `finance.poisson({ mean: "2.5", of: "at-most", count: "4" })` gives the value "89.117801891415124".
   */
  poisson<S extends Show = "answer">(inputs: PoissonInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How long does it take until there are so many successes?
   * Chance. Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution.
   * Example: `finance.negative_binomial({ successes: "3", chance: "40", counts: "failures", of: "exactly", count: "4" })` gives the value "12.4416".
   */
  negative_binomial<S extends Show = "answer">(inputs: NegativeBinomialInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How long does it take until the first success?
   * Chance. Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution.
   * Example: `finance.geometric({ chance: "20", counts: "trials", of: "at-most", count: "3" })` gives the value "48.8".
   */
  geometric<S extends Show = "answer">(inputs: GeometricInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is such a wait until the next event?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.
   * Example: `finance.exponential({ mean: "10", of: "below", x: "5" })` gives the value "39.346934028736658".
   */
  exponential<S extends Show = "answer">(inputs: ExponentialInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is a number of the gamma distribution, such as the wait for several events?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.
   * Example: `finance.gamma_distribution({ shape: "3", scale: "2", of: "below", x: "5" })` gives the value "45.618688411667048".
   */
  gamma_distribution<S extends Show = "answer">(inputs: GammaDistributionInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely is a very large number, such as a large loss or income (Pareto)?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.
   * Example: `finance.pareto({ shape: "2", least: "1000", of: "above", x: "5000" })` gives the value "4".
   */
  pareto<S extends Show = "answer">(inputs: ParetoInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How likely does something last for less than this time (Weibull)?
   * Chance. Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.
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
   * Chance. Gives the expected value when every end has a value, and otherwise no single value. The table has the chance of every end in percent: all chances on its way multiplied.
   * Example: `finance.chance_tree({ branches: "up=60;down=40;up > up=70=144;up > down=30=108;down > up=5..." })` gives the value "117.72".
   */
  chance_tree<S extends Show = "answer">(inputs: ChanceTreeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * In how many orders can things be taken?
   * Chance. Gives the number of ways, exact; the order counts, so first A and then B is another way than first B and then A.
   * Example: `finance.permutations({ things: "10", taken: "3" })` gives the value "720".
   */
  permutations<S extends Show = "answer">(inputs: PermutationsInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * In how many ways can things be chosen, whatever the order?
   * Chance. Gives the number of ways, exact; the order does not count.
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
   * Statistics. Gives how many outliers there are. The working has both limits, and a line "outlier" for each one, in the order of the list. A number that lies exactly on a limit is no outlier.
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
   * Lines and forecasts. Gives the slope of the line y = intercept + slope x x, by least squares. The working has "slope", "intercept" and "R2" (the part of the movement of y that the line explains, from 0 to 1; 0 when y never changes). With 3 points or more it also has "standard error" (of the line: the root of the squared distances of the points from it, divided by n - 2), "standard error of the slope", "standard error of the intercept", and when the points do not all lie on the line, "t of the slope", "t of the intercept" (each number divided by its standard error), "p of the slope" and "p of the intercept" (the chance, as a number from 0 to 1, that a t with n - 2 degrees of freedom is at least as far from 0 on either side).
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
   * Lines and forecasts. Gives F: the mean square between groups (or of the line) divided by the mean square within groups (or of the rest). The table "ANOVA" has the rows "between groups", "within groups" and "total", or "line", "rest" and "total", with sum of squares, degrees of freedom, mean square, F and p (the chance that an F is at least this large when there is no difference). The working also has "R2", the first sum of squares divided by the total.
   * Example: `finance.anova({ rows: "6 8 4 5 3 4;8 12 9 11 6 8;13 9 11 8 7 12", of: "groups" })` gives the value "9.264705882352941".
   */
  anova<S extends Show = "answer">(inputs: AnovaInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * In which range will y lie for a new x?
   * Lines and forecasts. Gives the forecast, the y of the straight line at this x. The working has "low" and "high", the two ends of the range: forecast - t x error and forecast + t x error. t is the value of Student's t with n - 2 degrees of freedom that leaves half of (100 - confidence) percent on each side. error is s x (1 + 1/n + (at - average of x)^2 / sum of squares of x)^(1/2) for one new y, and the same without the first 1 for the average; s is the standard error of the line.
   * Example: `finance.prediction_range({ x: "1 2 3 4 5", y: "2 4 5 4 5", at: "6" })` gives the value "5.8".
   */
  prediction_range<S extends Show = "answer">(inputs: PredictionRangeInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * Which curved line lies closest to the points?
   * Lines and forecasts. Gives b, the number that says how the curve bends. The working also has "a", "b" and "R2", and "y at ..." when `at` is given. The curve is a straight line by least squares through the logarithms, as a trendline in Excel, so R2 is that of the line through the logarithms (and not of the values themselves).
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
   * Lines and forecasts. Gives the forecast for the last period that is asked for. The table "Past" has the columns period, value, forecast (made one period before), error (value - forecast), level, trend and season; the table "Forecast" has period and forecast. Nothing is rounded on the way.
   * Example: `finance.smoothing({ values: "50 52 47 51 49", kind: "simple", alpha: "0.3" })` gives the value "49.6748".
   */
  smoothing<S extends Show = "answer">(inputs: SmoothingInputs | Positional, options?: Options<S>): Promise<Shown<S, string>>;

  /**
   * How strong is each season against the average (seasonal index)?
   * Lines and forecasts. Gives no single value; the table "Index" with the columns season, average (of the ratios in percent, or of the values) and index. An index of 110 is a season that lies 10% above the average. All averages are multiplied with one number so that the indices have 100 as their average.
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
   * Lines and forecasts. Gives the forecast for the last period that is asked for. The equation is y(t) = constant + b1 x y(t-1) + b2 x y(t-2) + ..., by least squares over all periods that have enough periods before them. Later forecasts are made from earlier ones. The table "Equation" has the rows constant, lag 1, lag 2, ... with the column coefficient, and the table "Forecast" has period and forecast.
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
   * Tools underneath. Gives no single value; the numbers, one draw for each.
   */
  random_numbers<S extends Show = "answer">(inputs: RandomNumbersInputs | Positional, options?: Options<S>): Promise<Shown<S, any>>;

  /**
   * What can come out when several things are uncertain (Monte Carlo)?
   * Tools underneath. Gives the average result. The table "Results" has the columns measure and value with the rows average, standard deviation (divided by runs - 1), standard error (of the average: standard deviation / runs^(1/2)), lowest, 5%, 10%, 25%, 50%, 75%, 90%, 95% (percentiles with the rule inclusive, see percentile), highest, "chance below 0" and "chance below the limit" (in percent of all runs; a result of exactly 0 or of the limit is not below). The table "Groups" shares the stretch from the lowest to the highest result into groups of equal width, with group (1, 2, ...), from, to, count and percent; the lower edge belongs to a group, and the highest result to the last one. The order of the draws: run after run, and in each run one draw u for every input that is not fixed, in the order of the inputs, also for an input that the formula does not use.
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
   * Tools underneath. Gives the number for the name that is looked for, right to about 15 places. The result must go through the goal exactly once between low and high: the stretch is looked at in 200 equal steps, and the place is then found by halving. When the goal is reached at several places, or at none, it says so.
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
   * Tools underneath. Gives no single value; the table "Inverse" with the columns row, 1, 2, ..., and the "determinant" in the working. A matrix with a determinant of 0 is refused.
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
  /** The same as `straight_line`. */
  sln: Finance["straight_line"];
  /** The same as `written_down`. */
  wdv: Finance["written_down"];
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
  /** The same as `growth_trend`. */
  logest: Finance["growth_trend"];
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
