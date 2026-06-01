import { Card, Title } from '@mantine/core';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

export default function PriceChart({ series = [] }) {
  return (
    <Card withBorder radius="sm" p="lg" className="chartCard">
      <Title order={3} mb="md">45-Day Price Signal</Title>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={series}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e8ecef" />
          <XAxis dataKey="day" tickLine={false} />
          <YAxis domain={['dataMin - 5', 'dataMax + 5']} tickLine={false} width={56} />
          <Tooltip formatter={(value) => [`$${value}`, 'Price']} />
          <Line type="monotone" dataKey="price" stroke="#1971c2" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
