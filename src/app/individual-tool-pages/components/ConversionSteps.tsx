import Icon from '@/components/ui/AppIcon';

interface Step {
  number: number;
  title: string;
  description: string;
  icon: string;
}

interface ConversionStepsProps {
  steps: Step[];
}

const ConversionSteps = ({ steps }: ConversionStepsProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        How to Convert Your Files
      </h2>
      <div className="space-y-6">
        {steps.map((step, index) => (
          <div key={step.number} className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                {step.number}
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Icon name={step.icon as any} size={20} variant="outline" className="text-red-500" />
                <h3 className="text-lg font-semibold text-gray-900">
                  {step.title}
                </h3>
              </div>
              <p className="text-gray-600">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConversionSteps;