
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { HeartPulse, Stethoscope } from 'lucide-react';

import { healthReportDiseasePrediction } from '@/ai/flows/health-report-disease-prediction';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  symptoms: z
    .string()
    .min(1, 'Please enter at least one symptom.')
    .transform((val) => val.split(',').map((s) => s.trim())),
});

type FormValues = z.infer<typeof formSchema>;

export function HealthReportForm() {
  const [prediction, setPrediction] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symptoms: [],
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    setPrediction(null);
    try {
      const result = await healthReportDiseasePrediction({
        symptoms: data.symptoms,
      });
      setPrediction(result.diseasePrediction);
    } catch (error) {
      console.error('Error getting disease prediction:', error);
      // You could use a toast notification here to show an error
      setPrediction('Could not get a prediction. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HeartPulse className="h-6 w-6 text-primary" />
          Health Report Submission
        </CardTitle>
        <CardDescription>
          Enter symptoms to get a potential disease prediction. This is not a
          medical diagnosis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="symptoms"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Symptoms</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., fever, headache, cough"
                      {...field}
                      // The form expects a string, so we join the array
                      value={Array.isArray(field.value) ? field.value.join(', ') : ''}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Predicting...' : 'Get Prediction'}
            </Button>
          </form>
        </Form>
        {prediction && (
          <div className="mt-6 rounded-lg border bg-background p-4">
            <h4 className="mb-2 font-semibold">Prediction Result</h4>
            <div className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-secondary" />
              <div className="text-sm">
                Predicted Condition:{' '}
                <Badge variant="secondary" className="text-base">
                  {prediction}
                </Badge>
              </div>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Disclaimer: This is an AI-based prediction and not a substitute for professional medical advice. Please consult a doctor.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
