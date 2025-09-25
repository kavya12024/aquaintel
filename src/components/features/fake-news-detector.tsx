'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { Newspaper } from 'lucide-react';

import { detectFakeNews } from '@/ai/flows/detect-fake-news';
import type { DetectFakeNewsOutput } from '@/ai/flows/detect-fake-news';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

export function FakeNewsDetector() {
  const [content, setContent] = useState('');
  const [result, setResult] = useState<DetectFakeNewsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsLoading(true);
    setResult(null);
    try {
      const analysis = await detectFakeNews({ content });
      setResult(analysis);
    } catch (error) {
      console.error('Error detecting fake news:', error);
      // Handle error state in UI if necessary
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Newspaper className="h-5 w-5 text-primary" />
          News Verifier
        </CardTitle>
        <CardDescription>
          Analyze news content to detect potential misinformation.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent>
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste news article content here..."
            className="min-h-[120px] resize-none"
            disabled={isLoading}
          />
        </CardContent>
        <CardFooter className="flex-col items-start gap-4">
          <Button type="submit" disabled={isLoading || !content.trim()}>
            {isLoading ? 'Analyzing...' : 'Analyze Content'}
          </Button>
          {result && (
            <div className="w-full space-y-2 rounded-lg border bg-background p-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">Analysis Result</h4>
                <Badge variant={result.isFake ? 'destructive' : 'secondary'}>
                  {result.isFake ? 'Likely Fake' : 'Likely Genuine'}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Confidence Score: {Math.round(result.confidenceScore * 100)}%
              </p>
              <Progress
                value={result.confidenceScore * 100}
                className={
                  result.isFake ? '[&>div]:bg-destructive' : '[&>div]:bg-secondary'
                }
              />
            </div>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
