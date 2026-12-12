import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface QualifiedBetAccuracyChartProps {
  sport: string;
}

export const QualifiedBetAccuracyChart = ({ sport }: QualifiedBetAccuracyChartProps) => (
  <Card>
    <CardHeader>
      <CardTitle>{sport} Model Performance</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">See every graded pick and how we measure results.</p>
      <Link className="mt-4 inline-block text-primary underline" to="/track-record">Track record and methodology</Link>
    </CardContent>
  </Card>
);
