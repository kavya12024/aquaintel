'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { HealthReportForm } from '@/components/features/health-report-form';
import { WaterQualityMonitoring } from '@/components/features/water-quality-monitoring';
import { OutbreakMap } from '@/components/features/outbreak-map';
import { FakeNewsDetector } from '@/components/features/fake-news-detector';
import { Chatbot } from '@/components/features/chatbot';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function DashboardPage() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return <div>Loading...</div>; // Or a proper loading spinner
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <Header />
          <SidebarInset>
            <main className="flex-1 p-4 md:p-6 lg:p-8">
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-7">
                  <HealthReportForm />
                </div>

                <div className="col-span-12 lg:col-span-5">
                  <WaterQualityMonitoring />
                </div>

                <div className="col-span-12 lg:col-span-8">
                  <OutbreakMap />
                </div>

                <div className="col-span-12 lg:col-span-4 space-y-6">
                  <FakeNewsDetector />
                  <Chatbot />
                </div>
              </div>
            </main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
