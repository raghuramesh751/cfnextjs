import Icon from '@/components/ui/AppIcon';

interface PrivacyFeature {
  icon: string;
  title: string;
  description: string;
}

interface PrivacyAssuranceProps {
  features: PrivacyFeature[];
}

const PrivacyAssurance = ({ features }: PrivacyAssuranceProps) => {
  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl border border-green-200 p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
          <Icon name="ShieldCheckIcon" size={24} variant="solid" className="text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Your Privacy is Our Priority
          </h2>
          <p className="text-gray-600">
            100% secure, client-side processing
          </p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="flex gap-4 bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Icon name={feature.icon as any} size={20} variant="outline" className="text-green-600" />
              </div>
            </div>
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrivacyAssurance;