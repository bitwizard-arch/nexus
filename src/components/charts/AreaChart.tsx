import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Label,
} from 'recharts'
import { ReactNode } from 'react'
import { Card } from '../ui/Card'

export interface AreaChartDataPoint {
  [key: string]: string | number
}

export interface AreaChartSeries {
  dataKey: string
  name: string
  color?: string
  fillOpacity?: number
  strokeWidth?: number
}

export interface AreaChartProps {
  data: AreaChartDataPoint[]
  xKey: string
  series: AreaChartSeries[]
  height?: number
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

export function AreaChart({
  data,
  xKey,
  series,
  height = 300,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  tooltipFormatter,
  yAxisLabel,
  xAxisLabel,
  margin = { top: 10, right: 10, bottom: 40, left: 40 },
  className = '',
  stacked = false,
}: AreaChartProps) {
  return (
    <Card variant="glass" padding="none" className={className}>
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsAreaChart data={data} margin={margin}>
            {showGrid && (
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--nexus-border)"
                vertical={false}
              />
            )}
            <XAxis
              dataKey={xKey}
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
              <Area
                key={s.dataKey}
                type="monotone"
                dataKey={s.dataKey}
                name={s.name}
                stroke={s.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length]}
                fill={s.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length]}
                fillOpacity={s.fillOpacity || 0.3}
                strokeWidth={s.strokeWidth || 2}
              />
            ))}
          </RechartsAreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}