//! The three jobs of speed.blood in Rust with rust_decimal, which has the same 96 bits for its digits.
use rust_decimal::{prelude::*, Decimal};
use std::time::Instant;

fn power(base: Decimal, mut times: u32) -> Decimal {
    let (mut result, mut square) = (Decimal::ONE, base);
    while times > 0 {
        if times & 1 == 1 {
            result *= square;
        }
        times >>= 1;
        if times > 0 {
            square *= square;
        }
    }
    result
}

fn paise(x: Decimal) -> Decimal {
    x.round_dp_with_strategy(2, RoundingStrategy::MidpointAwayFromZero)
}

fn emi(loan: Decimal, percent: Decimal, months: u32) -> Decimal {
    let rate = percent / Decimal::from(1200);
    let growth = power(Decimal::ONE + rate, months);
    paise(loan * rate * growth / (growth - Decimal::ONE))
}

fn payments() -> Decimal {
    (0..20_000u64).map(|i| emi(Decimal::from(100_000 + i * 37), Decimal::new(85, 1), 240)).sum()
}

fn plans() -> Decimal {
    let (percent, mut total) = (Decimal::new(85, 1), Decimal::ZERO);
    for i in 0..200u64 {
        let mut owed = Decimal::from(1_000_000 + i * 1000);
        let payment = emi(owed, percent, 360);
        for month in 1..=360 {
            let interest = paise(owed * percent / Decimal::from(1200));
            let due = owed + interest;
            owed = if month == 360 || due <= payment { Decimal::ZERO } else { due - payment };
            total += interest;
        }
    }
    total
}

fn rates() -> Decimal {
    let mut total = Decimal::ZERO;
    for i in 0..2_000i64 {
        let mut flows = vec![Decimal::from(-100_000)];
        flows.extend((0..10).map(|k| Decimal::from(11_000 + (i * 7 + k * 131) % 5_000)));
        let (mut low, mut high) = (Decimal::ZERO, Decimal::TWO);
        for _ in 0..94 {
            let v = (low + high) / Decimal::TWO;
            let worth = flows.iter().rev().fold(Decimal::ZERO, |sum, amount| sum * v + amount);
            if worth > Decimal::ZERO { high = v } else { low = v }
        }
        total += (Decimal::ONE / low - Decimal::ONE) * Decimal::ONE_HUNDRED;
    }
    total.round_dp(6)
}

fn measure(name: &str, job: fn() -> Decimal) {
    let mut best = u128::MAX;
    let mut answer = Decimal::ZERO;
    for _ in 0..5 {
        let begin = Instant::now();
        answer = job();
        best = best.min(begin.elapsed().as_micros());
    }
    println!("{name}|Rust, rust_decimal|{best}|{answer}");
}

fn main() {
    measure("20,000 payments", payments);
    measure("200 plans of 360 months", plans);
    measure("2,000 rates of return", rates);
}
