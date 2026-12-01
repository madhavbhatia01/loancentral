"use client";

import React, { useState, useMemo } from "react";
import { Calculator } from "lucide-react";
import { calculateEmi, formatIndianCurrency } from "@/src/lib/emi";

export default function CityEmiCalculator() {
  const [amountInput, setAmountInput] = useState("");
  const [rateInput, setRateInput] = useState("");
  const [tenureInput, setTenureInput] = useState("");

  const parsedAmount = Number(amountInput);
  const parsedRate = Number(rateInput);
  const tenureMonths = Number(tenureInput);

  const result = useMemo(() => {
    if (!amountInput.trim() || !rateInput.trim() || !tenureInput.trim()) {
      return null;
    }
    return calculateEmi({
      principal: parsedAmount,
      annualRatePercent: parsedRate,
      tenureMonths,
    });
  }, [amountInput, rateInput, tenureInput, parsedAmount, parsedRate, tenureMonths]);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const interestDash = result
    ? (result.interestPercent / 100) * circumference
    : 0;

  return (
    <section
      id="emi-calculator"
      aria-labelledby="emi-calc-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h2
            id="emi-calc-heading"
            className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
          >
            EMI Loan Calculator
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <label htmlFor="emi-amount" className="block text-sm font-bold text-slate-800 mb-2">
              Loan Amount (₹)
            </label>
            <input
              id="emi-amount"
              type="number"
              inputMode="decimal"
              min={1}
              value={amountInput}
              placeholder="Enter loan amount"
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="emi-rate" className="block text-sm font-bold text-slate-800 mb-2">
              Annual Interest Rate (%)
            </label>
            <input
              id="emi-rate"
              type="number"
              inputMode="decimal"
              min={0.1}
              max={100}
              step={0.1}
              value={rateInput}
              placeholder="Enter annual interest rate"
              onChange={(e) => setRateInput(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="emi-tenure" className="block text-sm font-bold text-slate-800 mb-2">
              Loan Tenure (Months)
            </label>
            <input
              id="emi-tenure"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              value={tenureInput}
              placeholder="Enter tenure in months"
              onChange={(e) => setTenureInput(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          {!result ? (
            <div className="py-6 text-center text-sm text-slate-600">
              Enter loan amount, interest rate, and tenure to calculate an estimate.
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                    Estimated Monthly EMI
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">
                    {formatIndianCurrency(result.monthlyEmi)}
                  </span>
                </div>

                <svg
                  width="104"
                  height="104"
                  viewBox="0 0 104 104"
                  aria-label="Principal and interest breakdown chart"
                  className="flex-shrink-0 -rotate-90"
                >
                  <circle
                    cx="52"
                    cy="52"
                    r={radius}
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="12"
                  />
                  <circle
                    cx="52"
                    cy="52"
                    r={radius}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="12"
                    strokeDasharray={`${interestDash} ${circumference}`}
                  />
                </svg>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-slate-200 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                    Principal Amount
                  </span>
                  <span className="font-bold text-slate-900">
                    {formatIndianCurrency(parsedAmount)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    Total Interest
                  </span>
                  <span className="font-bold text-slate-900">
                    {formatIndianCurrency(result.totalInterest)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <span className="font-bold text-slate-800">Total Payment</span>
                  <span className="font-black text-slate-900">
                    {formatIndianCurrency(result.totalPayment)}
                  </span>
                </div>
              </div>
            </div>
          )}

          <p className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 leading-relaxed">
            Estimate only. Final rates, fees, and approval depend on the lender.
          </p>
        </div>
      </div>
    </section>
  );
}
