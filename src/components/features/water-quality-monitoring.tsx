'use client';

import { Droplets, Shield, ShieldAlert, Thermometer, Waves, Zap } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type WaterMetricProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  status: 'good' | 'moderate' | 'poor';
};

const statusColors = {
  good: 'bg-secondary text-secondary-foreground',
  moderate: 'bg-accent text-accent-foreground',
  poor: 'bg-destructive text-destructive-foreground',
};

function WaterMetric({ icon, label, value, unit, status }: WaterMetricProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full ${statusColors[status]}`}
        >
          {icon}
        </div>
        <span className="font-medium">{label}</span>
      </div>
      <div className="text-right">
        <span className="text-lg font-bold">{value}</span>
        <span className="ml-1 text-sm text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function WaterQualityMonitoring() {
  // Sample data
  const waterData = {
    ph: { value: 6.8, status: 'good' as const },
    tds: { value: 250, status: 'good' as const },
    turbidity: { value: 4.5, status: 'moderate' as const },
  };

  const isSafe =
    waterData.ph.status === 'good' &&
    waterData.tds.status === 'good' &&
    waterData.turbidity.status === 'good';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Droplets className="h-6 w-6 text-primary" />
          Water Quality
        </CardTitle>
        <CardDescription>
          Live metrics from the main water source.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4 rounded-lg border p-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Overall Status</h4>
            <Badge variant={isSafe ? 'secondary' : 'destructive'} className="gap-1.5">
              {isSafe ? <Shield size={16}/> : <ShieldAlert size={16}/>}
              {isSafe ? 'Safe' : 'Unsafe'}
            </Badge>
          </div>
          <Separator />
          <div className="space-y-4">
            <WaterMetric
              icon={<Thermometer size={16} />}
              label="pH Level"
              value={waterData.ph.value.toFixed(1)}
              unit=""
              status={waterData.ph.status}
            />
            <WaterMetric
              icon={<Zap size={16} />}
              label="TDS"
              value={String(waterData.tds.value)}
              unit="ppm"
              status={waterData.tds.status}
            />
            <WaterMetric
              icon={<Waves size={16} />}
              label="Turbidity"
              value={waterData.turbidity.value.toFixed(1)}
              unit="NTU"
              status={waterData.turbidity.status}
            />
          </div>
        </div>
        
        <div>
          <h4 className="mb-2 font-semibold">Submit New Reading</h4>
          <div className="flex items-center gap-2">
            <Input placeholder="Sample ID" className="flex-1" />
            <Button>Upload</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
