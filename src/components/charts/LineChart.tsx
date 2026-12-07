import {
  LineChart as RechartsLineChart,
  Line,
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

export interface ChartDataPoint {
  [key: string]: string | number
}

export interface LineChartSeries {
  dataKey: string
  name: string
  color?: string
  strokeWidth?: number
  dot?: boolean
  type?: 'natural' | 'monotone' | 'step' | 'stepBefore' | 'stepAfter' | 'basis' | 'basisClosed' | 'basisOpen' | 'linear'
}

export interface LineChartProps {
  data: ChartDataPoint[]
  xKey: string
  series: LineChartSeries[]
  height?: number
  showGrid?: boolean
  showLegend?: boolean
  showTooltip?: boolean
  tooltipFormatter?: (value: number | string, name: string) => ReactNode
  yAxisLabel?: string
  xAxisLabel?: string
  margin?: { top?: number; right?: number; bottom?: number; left?: number }
  className?: string
}

const DEFAULT_COLORS = [
  'var(--nexus-primary)',
  'var(--nexus-secondary)',
  'var(--nexus-accent)',
  '#a855f7',
  '#f59e0b',
  '#22c55e',
]

export function LineChart({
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
}: LineChartProps) {
  return (
    <Card variant="glass" padding="none" className={className}>
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart data={data} margin={margin}>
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
                iconType="line"
                wrapperStyle={{ paddingTop: 10 }}
                formatter={(value) => value}
              />
            )}
            {series.map((s, i) => (
              <Line
                key={s.dataKey}
                type={s.type || 'natural'}
                dataKey={s.dataKey}
                name={s.name}
                stroke={s.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length]}
                strokeWidth={s.strokeWidth || 2}
                dot={s.dot ? { r: 4, strokeWidth: 2 } : false}
                activeDot={{ r: 6, strokeWidth: 2 }}
                isAnimationActive={true}
              />
            ))}
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

// Sparkline - tiny inline chart
export interface SparklineProps {
  data: number[]
  color?: string
  width?: number
  height?: number
  showArea?: boolean
}

export function Sparkline({
  data,
  color = 'var(--nexus-primary)',
  width = 120,
  height = 40,
  showArea = true,
}: SparklineProps) {
  if (!data.length) return null

  const points = data.map((value, index) => ({ value, index }))

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {showArea && (
        <path
          d={getAreaPath(points, width, height)}
          fill={color}
          fillOpacity={0.15}
        />
      )}
      <path
        d={getLinePath(points, width, height)}
        stroke={color}
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function getLinePath(points: { value: number; index: number }[], width: number, height: number): string {
  if (points.length < 2) return ''

  const max = Math.max(...points.map(p => p.value))
  const min = Math.min(...points.map(p => p.value))
  const range = max - min || 1

  return points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width
      const y = height - ((p.value - min) / range) * height * 0.8 - height * 0.1
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')
}

function getAreaPath(points: { value: number; index: number }[], width: number, height: number): string {
  if (points.length < 2) return ''

  const max = Math.max(...points.map(p => p.value))
  const min = Math.min(...points.map(p => p.value))
  const range = max - min || 1

  const linePath = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width
      const y = height - ((p.value - min) / range) * height * 0.8 - height * 0.1
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')

  return `${linePath} L ${width} ${height} L 0 ${height} Z`
}