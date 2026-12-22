import { useState } from 'react'

// Largest 3D error in cm across the two direction-change layouts at each
// commanded waypoint. The 2 cm test applies only at these four samples.
const checkpoints = ['Start', 'Turn 1', 'Turn 2', 'Finish']
const errorBySpeed = {
  1: { steps: [0.2768, 0.4842, 0.4088, 1.8922], spline: [0.3087, 0.3596, 0.2355, 1.1671] },
  2: { steps: [0.2768, 0.9506, 0.8918, 3.5285], spline: [0.3081, 0.5746, 0.4605, 1.9308] },
}

export function SplineFigure() {
  const [speed, setSpeed] = useState<1 | 2>(2)
  const { steps, spline } = errorBySpeed[speed]
  const methods = [
    { name: 'Step commands', values: steps, style: 'steps' },
    { name: 'B-spline', values: spline, style: 'spline' },
  ]
  return <figure className="experiment spline-figure">
    <figcaption>
      <strong>Largest error (cm)</strong>
      <div className="speed-options" role="group" aria-label="Arm speed">
        {([1, 2] as const).map(rate => <button key={rate} type="button" aria-pressed={speed === rate}
          onClick={() => setSpeed(rate)}>{rate}×</button>)}
      </div>
    </figcaption>
    <div className="error-plot" aria-hidden="true">
      <div className="cutoff">2 cm limit</div>
      {checkpoints.map((label, index) => <div className="checkpoint" key={label}>
        {methods.map(({values, style}) => <div key={style} className={style}
          style={{height: values[index] / 4 * 100 + '%'}}>
          {index === 3 && <b>{values[index].toFixed(2)}</b>}
        </div>)}
        <span>{label}</span>
      </div>)}
    </div>
    <div className="plot-key">{methods.map(m => <span key={m.style}><i className={m.style} />{m.name}</span>)}</div>
    <p aria-live="polite">Across two paths at {speed}× speed, the largest miss was <b>{steps[3].toFixed(2)} cm</b> with step commands and <b>{spline[3].toFixed(2)} cm</b> with the spline. {speed === 2 ? 'Only the spline passed all four checkpoints.' : 'Both stayed within 2 cm.'}</p>
    <table className="sr-only">
      <caption>Largest error across two layouts in centimeters at {speed}× speed</caption>
      <thead><tr><th>Method</th>{checkpoints.map(label => <th key={label}>{label}</th>)}</tr></thead>
      <tbody>{methods.map(m => <tr key={m.style}><th>{m.name}</th>{m.values.map((v,i) => <td key={i}>{v.toFixed(2)}</td>)}</tr>)}</tbody>
    </table>
  </figure>
}

const cases = [
  ['Axios', 1, 'Failed', 'Passed'],
  ['Zod', 4, 'Failed', 'Passed'],
  ['Click', 1, 'Passed', 'Passed'],
  ['pytest', 1, 'Passed', 'Passed'],
] as const

export function PatchFigure() {
  return <figure className="experiment patch-figure">
    <figcaption><strong>Regression tests on historical fixes</strong></figcaption>
    <table>
      <thead><tr><th>Repo</th><th>Tests</th><th>Before fix</th><th>After fix</th></tr></thead>
      <tbody>{cases.map(([repo, count, before, after]) => <tr key={repo}>
        <th scope="row">{repo}</th><td>{count}</td>
        <td className={before === 'Failed' ? 'caught' : ''}>{before}</td>
        <td className={before === 'Failed' ? 'fixed' : ''}>{after}</td>
      </tr>)}</tbody>
    </table>
    <p><b>Five tests caught bugs</b> across Axios and Zod. The tests in Click and pytest passed on both versions. Targeted checks in the <a href="https://github.com/JayadityaVetsa/PatchProof/blob/main/docs/benchmarks/index.md" target="_blank" rel="noreferrer">other six repositories</a> were inconclusive.</p>
  </figure>
}

// Mirrors the simulator's three-level market-buy test (10 units per ask,
// $0.01 tick). Prices below are in thousandths of a dollar to keep fills exact.
const asks = [100005, 100015, 100025]
const depth = 10
function MarketBuy() {
  const [volume, setVolume] = useState(12)
  const fills = asks.map((price, level) => ({
    price, size: Math.min(depth, Math.max(0, volume - level * depth)),
  }))
  const total = fills.reduce((sum, fill) => sum + fill.size * fill.price, 0)
  const ticks = Math.floor(volume / depth)
  const remaining = depth - (volume % depth)
  const units = volume === 1 ? '1 unit' : volume + ' units'
  return <div className="book-figure">
    <div className="buy-size">
      <label htmlFor="order-size"><strong>Buy order size</strong></label>
      <output htmlFor="order-size">{units}</output>
    </div>
    <input id="order-size" type="range" min="1" max={asks.length * depth - 1} value={volume}
      aria-valuetext={units} onChange={event => setVolume(event.currentTarget.valueAsNumber)} />
    <div className="book-row book-label"><span>Ask price</span><span>10 units per level</span><span>Filled</span></div>
    {fills.map(({price, size}) => <div key={price} className="book-row">
      <span>${(price / 1000).toFixed(3)}</span>
      <div aria-hidden="true">{Array.from({length: depth}, (_, index) => <i key={index} className={index < size ? 'filled' : ''} />)}</div>
      <b>{size} / {depth}</b>
    </div>)}
    <p aria-live="polite">
      The buyer pays <b>${(total / volume / 1000).toFixed(4)}</b> per unit on average.{' '}
      {ticks === 0 ? 'The midpoint stays at $100.00.' : <>The midpoint rises {ticks}¢ to ${(100 + ticks / 100).toFixed(2)}.</>}{' '}
      The lowest ask now has {remaining} {remaining === 1 ? 'unit' : 'units'} left at ${(asks[ticks] / 1000).toFixed(3)}.
    </p>
    <p>I checked my C++ queue against Python in 10,000 randomized comparisons. Both versions also produced identical results in 320 market-making runs.</p>
  </div>
}

// reports/alpha/REPORT.md — 50 held-out seeds per scenario, 4,000 events each.
const scenarios = [
  ['Quiet', 46], ['Uptrend', 45], ['Downtrend', 45], ['Volatility shift', 47],
  ['Informed flow', 44], ['Added delay', 24], ['Higher fees', 39], ['Combined stress', 2],
] as const

export function OrderBookFigure() {
  const [showFills, setShowFills] = useState(false)
  return <figure className="experiment">
    <figcaption className="book-switch">
      <button type="button" aria-pressed={!showFills} onClick={() => setShowFills(false)}>Strategy results</button>
      <button type="button" aria-pressed={showFills} onClick={() => setShowFills(true)}>Try a market buy</button>
    </figcaption>
    {showFills ? <MarketBuy /> : <div className="scenarios">
      <strong>Profitable runs per scenario (out of 50)</strong>
      {scenarios.map(([name, wins]) => <div className="scenario" key={name}>
        <span>{name}</span><div><i style={{width: wins * 2 + '%'}} /></div><b>{wins}</b>
      </div>)}
      <p>With informed traders, the strategy finished ahead in <b>44 of 50</b> runs. Delaying orders by eight events cut that to <b>24</b>. These synthetic markets make queue depth predictive by design.</p>
    </div>}
  </figure>
}
