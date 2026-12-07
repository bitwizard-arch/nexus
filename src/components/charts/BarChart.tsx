import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
  Label,
} from 'recharts'
import { ReactNode } from 'react'
import { Card } from '../ui/Card'

export interface BarChartDataPoint {
  [key: string]: string | number
}

export interface BarChartSeries {
  dataKey: string
  name: string
  color?: string
  radius?: [number, number, number, number]
}

export interface BarChartProps {
  data: BarChartDataPoint[]
  xKey: string
  series: BarChartSeries[]
  height?: number
  layout?: 'vertical' | 'horizontal'
  showGrid?: boolean
  showLegend?: boolean
  showTooltip?: boolean
  tooltipFormatter?: (value: number | string, name: string) => ReactNode
  yAxisLabel?: string
  xAxisLabel?: string
  margin?: { top?: number; right?: number; bottom?: number; left?: number }
  className?: string
  stacked?: boolean
}

const DEFAULT_COLORS = [
  'var(--nexus-primary)',
  'var(--nexus-secondary)',
  'var(--nexus-accent)',
  '#a855f7',
  '#f59e0b',
  '#22c55e',
]

export function BarChart({
  data,
  xKey,
  series,
  height = 300,
  layout = 'vertical',
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  tooltipFormatter,
  yAxisLabel,
  xAxisLabel,
  margin = { top: 10, right: 10, bottom: 40, left: 40 },
  className = '',
  stacked = false,
}: BarChartProps) {
  return (
    <Card variant="glass" padding="none" className={className}>
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart
            data={data}
            layout={layout}
            margin={margin}
          >
            {showGrid && (
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--nexus-border)"
                vertical={layout === 'horizontal'}
                horizontal={layout === 'vertical'}
              />
            )}
            <XAxis
              dataKey={xKey}
              type="category"
              tick={{ fill: 'var(--nexus-muted)', fontSize: 11 }}
              axisLine={{ stroke: 'var(--nexus-border)' }}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fill: 'var(--nexus-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            {xAxisLabel && (
              <Label
                value={xAxisLabel}
                position="insideBottomRight"
                offset={-10}
                fill="var(--nexus-muted)"
                fontSize={11}
              />
            )}
            {yAxisLabel && (
              <Label
                angle={-90}
                position="insideTopLeft"
                offset={20}
                fill="var(--nexus-muted)"
                fontSize={11}
                value={yAxisLabel}
              />
            )}
            {showTooltip && (
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--nexus-surface)',
                  border: '1px solid var(--nexus-border)',
                  borderRadius: '8px',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.3)',
                }}
                labelStyle={{ color: 'var(--nexus-text)', fontWeight: 500 }}
                itemStyle={{ fontWeight: 500 }}
                formatter={tooltipFormatter}
              />
            )}
            {showLegend && (
              <Legend
                layout="horizontal"
                align="center"
                verticalAlign="bottom"
                wrapperStyle={{ paddingTop: 10 }}
              />
            )}
            {series.map((s, i) => (
              <Bar
                key={s.dataKey}
                dataKey={s.dataKey}
                name={s.name}
                fill={s.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length]}
                radius={s.radius || [4, 4, 0, 0] as [number, number, number, number]}
                maxBarSize={40}
                stackId={stacked ? 'stack' : undefined}
              >
                {data.map((_, _index) => (
                  <Cell key={`cell-${_index}`} fill={s.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length]} />
                ))}
              </Bar>
            ))}
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

// Horizontal Bar Chart for rankings
export interface HorizontalBarChartProps {
  data: { name: string; value: number; color?: string }[]
  height?: number
  showValue?: boolean
  maxBars?: number
  className?: string
}

export function HorizontalBarChart({
  data,
  height,
  showValue = true,
  maxBars = 10,
  className = '',
}: HorizontalBarChartProps) {
  const displayData = data.slice(0, maxBars)
  const maxValue = Math.max(...displayData.map(d => d.value))

  const calculatedHeight = height || Math.max(200, displayData.length * 36)

  return (
    <Card variant="glass" padding="md" className={className}>
      <div style={{ height: calculatedHeight }}>
        {displayData.map((item, _index) => (
          <div key={item.name} className="mb-3 last:mb-0">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-nexus-text truncate pr-2">
                {item.name}
              </span>
              {showValue && (
                <span className="text-sm font-mono text-nexus-primary tabular-nums">
                  {item.value.toLocaleString()}
                </span>
              )}
            </div>
            <div className="h-2 bg-nexus-border rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${(item.value / maxValue) * 100}%`,
                  backgroundColor: item.color || 'var(--nexus-primary)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}