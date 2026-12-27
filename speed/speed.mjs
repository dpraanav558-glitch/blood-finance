// The three jobs of speed.blood in JavaScript with decimal.js and 28 digits.
import Decimal from "decimal.js";
Decimal.set({ precision: 28, rounding: Decimal.ROUND_HALF_EVEN });
const HALF_UP = Decimal.ROUND_HALF_UP;

const emi = (loan, percent, months) => {
  const rate = new Decimal(percent).div(1200), growth = rate.plus(1).pow(months);
  return new Decimal(loan).times(rate).times(growth).div(growth.minus(1)).toDecimalPlaces(2, HALF_UP);
};

function payments() {
  let sum = new Decimal(0);
  for (let i = 0; i < 20000; i += 1) sum = sum.plus(emi(100000 + i * 37, "8.5", 240));
  return sum.toFixed(2);
}

function plans() {
  let total = new Decimal(0);
  for (let i = 0; i < 200; i += 1) {
    let owed = new Decimal(1000000 + i * 1000);
    const payment = emi(owed, "8.5", 360);
    for (let month = 1; month <= 360; month += 1) {
      const interest = owed.times("8.5").div(1200).toDecimalPlaces(2, HALF_UP);
      const due = owed.plus(interest);
      owed = month === 360 || due.lte(payment) ? new Decimal(0) : due.minus(payment);
      total = total.plus(interest);
    }
  }
  return total.toFixed(2);
}

function rates() {
  let total = new Decimal(0);
  for (let i = 0; i < 2000; i += 1) {
    const flows = [-100000];
    for (let k = 0; k < 10; k += 1) flows.push(11000 + ((i * 7 + k * 131) % 5000));
    let low = new Decimal(0), high = new Decimal(2);
    for (let n = 0; n < 94; n += 1) {
      const v = low.plus(high).div(2);
      const worth = flows.reduceRight((sum, amount) => sum.times(v).plus(amount), new Decimal(0));
      if (worth.gt(0)) high = v; else low = v;
    }
    total = total.plus(new Decimal(1).div(low).minus(1).times(100));
  }
  return total.toFixed(6);
}

for (const [name, job] of [["20,000 payments", payments], ["200 plans of 360 months", plans], ["2,000 rates of return", rates]]) {
  let best = Infinity, answer;
  for (let n = 0; n < 5; n += 1) {
    const begin = process.hrtime.bigint();
    answer = job();
    best = Math.min(best, Number(process.hrtime.bigint() - begin));
  }
  console.log(`${name}|JavaScript, decimal.js|${Math.round(best / 1000)}|${answer}`);
}
