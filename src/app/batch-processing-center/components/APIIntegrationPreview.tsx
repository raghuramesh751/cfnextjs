import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const APIIntegrationPreview = () => {
  return (
    <div className="bg-gradient-to-br from-[#007BFF]/5 to-[#28A745]/5 rounded-lg p-8 border border-[#007BFF]/20">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-lg bg-[#007BFF] flex items-center justify-center">
              <Icon name="CodeBracketIcon" size={24} variant="outline" className="text-white" />
            </div>
            <div>
              <h3 className="text-xl font-heading font-bold text-text-primary">
                Need API Integration?
              </h3>
              <p className="text-sm text-text-secondary">
                Automate your workflow with our developer API
              </p>
            </div>
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-text-primary">
              <Icon name="CheckCircleIcon" size={16} variant="solid" className="text-[#28A745]" />
              <span>RESTful API with comprehensive documentation</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-text-primary">
              <Icon name="CheckCircleIcon" size={16} variant="solid" className="text-[#28A745]" />
              <span>Batch processing endpoints for bulk operations</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-text-primary">
              <Icon name="CheckCircleIcon" size={16} variant="solid" className="text-[#28A745]" />
              <span>Webhook support for async processing notifications</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-text-primary">
              <Icon name="CheckCircleIcon" size={16} variant="solid" className="text-[#28A745]" />
              <span>SDKs available for popular programming languages</span>
            </div>
          </div>

          <div className="bg-card/50 rounded-lg p-4 border border-border">
            <code className="text-xs text-text-primary font-mono">
              POST /api/v1/batch/convert<br />
              Content-Type: application/json<br />
              Authorization: Bearer YOUR_API_KEY
            </code>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full lg:w-auto">
          <Link
            href="/api-documentation"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#007BFF] text-white rounded-lg font-heading font-semibold transition-smooth hover:shadow-card-hover hover:scale-105 whitespace-nowrap"
          >
            <Icon name="BookOpenIcon" size={20} variant="outline" />
            <span>View API Docs</span>
          </Link>
          <Link
            href="/api-documentation"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-card text-text-primary border-2 border-border rounded-lg font-medium transition-smooth hover:border-primary/50 whitespace-nowrap"
          >
            <Icon name="KeyIcon" size={20} variant="outline" />
            <span>Get API Key</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default APIIntegrationPreview;