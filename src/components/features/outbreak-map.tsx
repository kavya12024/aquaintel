import Image from 'next/image';
import { Map, AlertTriangle, ShieldCheck } from 'lucide-react';

import { detectOutbreak } from '@/ai/flows/outbreak-detection-and-mapping';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export async function OutbreakMap() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'outbreak-map');

  // Hardcoded sample data for demonstration
  const sampleInput = {
    symptoms: ['fever', 'vomiting', 'diarrhea'],
    waterQualityData: {
      pH: 6.2,
      TDS: 800,
      turbidity: 6,
      location: 'Village Well, Sector 5',
    },
    location: 'Northern District',
  };

  let outbreakData;
  try {
    outbreakData = await detectOutbreak(sampleInput);
  } catch (error) {
    console.error('Failed to fetch outbreak data:', error);
    // Render a fallback or error state
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Map className="h-6 w-6 text-primary" />
            Outbreak Detection & Map
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-destructive">
            Could not load outbreak detection data.
          </p>
        </CardContent>
      </Card>
    );
  }

  const severityMap = {
    low: {
      variant: 'secondary',
      icon: <ShieldCheck className="h-4 w-4 text-secondary" />,
      text: 'Low',
    },
    medium: {
      variant: 'default',
      icon: <AlertTriangle className="h-4 w-4 text-accent" />,
      text: 'Medium',
    },
    high: {
      variant: 'destructive',
      icon: <AlertTriangle className="h-4 w-4 text-destructive-foreground" />,
      text: 'High',
    },
  };
  
  const currentSeverity = severityMap[outbreakData.severity.toLowerCase() as keyof typeof severityMap] || severityMap.low;


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Map className="h-6 w-6 text-primary" />
          Outbreak Detection & Map
        </CardTitle>
        <CardDescription>
          AI-powered analysis of potential outbreaks in the region.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h4 className="font-semibold">Current Analysis</h4>
          <div className="space-y-3 rounded-lg border p-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <Badge variant={outbreakData.outbreakDetected ? 'destructive' : 'secondary'}>
                {outbreakData.outbreakDetected ? 'Outbreak Detected' : 'No Outbreak'}
              </Badge>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Disease:</span>
              <span className="font-medium">{outbreakData.disease}</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Severity:</span>
              <Badge variant={currentSeverity.variant} className='gap-1.5'>
                {currentSeverity.icon}
                {currentSeverity.text}
              </Badge>
            </div>
            <Separator />
             <div className="flex flex-col space-y-1">
                <span className="text-muted-foreground">Affected Areas:</span>
                <div className="flex flex-wrap gap-1 pt-1">
                    {outbreakData.affectedAreas.map((area) => (
                        <Badge key={area} variant="outline">{area}</Badge>
                    ))}
                </div>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold">Recommendations</h4>
            <p className="text-sm text-muted-foreground">
              {outbreakData.recommendations}
            </p>
          </div>
        </div>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg">
          {mapImage && (
            <Image
              src={mapImage.imageUrl}
              alt="Outbreak Map"
              fill
              className="object-cover"
              data-ai-hint={mapImage.imageHint}
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          <div className="absolute bottom-2 left-2 rounded-md bg-background/80 px-2 py-1 text-xs backdrop-blur-sm">
            Heatmap of Affected Areas
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
