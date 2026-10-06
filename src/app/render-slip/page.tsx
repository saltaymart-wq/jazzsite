"use client";
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { SlipRenderer } from '../../components/slips/SlipRenderer';
import { SlipData } from '../../types/slip';

function RenderSlipContent() {
  const searchParams = useSearchParams();
  const dataParam = searchParams.get('data');

  if (!dataParam) return <div className="p-10 text-red-500">No slip data provided</div>;

  try {
    const slipData: SlipData = JSON.parse(Buffer.from(dataParam, 'base64').toString('utf-8'));
    
    return (
      <div className="bg-transparent flex items-start justify-center min-h-screen p-4">
        {/* We give it an ID so Puppeteer can target it exactly */}
        <div id="slip-render-container" className="inline-block">
          <SlipRenderer data={slipData} />
        </div>
      </div>
    );
  } catch (err) {
    return <div className="p-10 text-red-500">Invalid slip data</div>;
  }
}

export default function RenderSlipPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RenderSlipContent />
    </Suspense>
  );
}
