import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/income-statement")({
  head: () => ({ meta: [{ title: "Income Statement 20X5 | Kissena Baked Goods" }] }),
  component: IncomeStatement,
})

function IncomeStatement() {
  return (
    <div>
      <p className="text-ink-soft">Kissena Baked Goods Inc.</p>
      <h1 className="font-display text-4xl leading-tight">Income Statement</h1>
      <p className="mt-2 text-lg text-ink-soft">For the year ended December 31, 20X5</p>
      <p className="mt-4 text-ink-soft">Amounts are whole US dollars. Expenses are deductions shown in parentheses. This example assumes no other income, expenses, or interest.</p>
      <div className="max-w-2xl mx-auto mt-10 border border-edge rounded-md bg-surface overflow-x-auto">
        <table className="w-full">
          <caption className="text-left font-semibold px-5 py-3">Results of operations</caption>
          <thead><tr>
            <th scope="col" className="text-left px-5 py-3 bg-raised">Account</th>
            <th scope="col" className="text-right px-5 py-3 bg-raised whitespace-nowrap">Amount (USD)</th>
          </tr></thead>
          <tbody>
            <tr>
              <th scope="row" className="text-left px-5 py-3 border-t border-edge font-normal">Revenue</th>
              <td id="is-revenue" className="text-right px-5 py-3 border-t border-edge tabular-nums whitespace-nowrap">1,250,000</td>
            </tr>
            <tr>
              <th scope="row" className="text-left px-5 py-3 border-t border-edge font-normal">Cost of goods sold</th>
              <td id="is-cogs" className="text-right px-5 py-3 border-t border-edge tabular-nums whitespace-nowrap">(520,000)</td>
            </tr>
            <tr>
              <th scope="row" className="text-left px-5 py-3 border-t border-edge font-normal font-semibold">Gross profit</th>
              <td id="is-gross-profit" className="text-right px-5 py-3 border-t border-edge tabular-nums whitespace-nowrap font-semibold">730,000</td>
            </tr>
            <tr>
              <th scope="row" className="text-left px-5 py-3 border-t border-edge font-normal">Operating expenses</th>
              <td id="is-operating-expenses" className="text-right px-5 py-3 border-t border-edge tabular-nums whitespace-nowrap">(480,000)</td>
            </tr>
            <tr>
              <th scope="row" className="text-left px-5 py-3 border-t border-edge font-normal font-semibold">Income before taxes</th>
              <td id="is-income-before-taxes" className="text-right px-5 py-3 border-t border-edge tabular-nums whitespace-nowrap font-semibold">250,000</td>
            </tr>
            <tr>
              <th scope="row" className="text-left px-5 py-3 border-t border-edge font-normal">Income tax expense</th>
              <td id="is-income-tax" className="text-right px-5 py-3 border-t border-edge tabular-nums whitespace-nowrap">(50,000)</td>
            </tr>
            <tr>
              <th scope="row" className="text-left px-5 py-3 border-t-4 border-double border-edge font-normal font-semibold bg-raised">Net income</th>
              <td id="is-net-income" className="text-right px-5 py-3 border-t-4 border-double border-edge tabular-nums whitespace-nowrap font-semibold bg-raised">200,000</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
