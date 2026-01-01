import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import BatchProcessingInteractive from './components/BatchProcessingInteractive';

export const metadata: Metadata = {
  title: 'Batch Processing Center - ConvertFreely',
  description: 'Process multiple files simultaneously with professional-grade conversion tools. Upload up to 50 files at once and convert them efficiently with our advanced batch processing system.',
};

export default function BatchProcessingCenterPage() {
  return (
    <>
      <Header />
      <BatchProcessingInteractive />
    </>
  );
}