import Icon from '@/components/ui/AppIcon';

interface FormatSpec {
  title: string;
  items: string[];
}

interface FormatSpecificationsProps {
  inputFormats: FormatSpec;
  outputFormats: FormatSpec;
  limitations: string[];
}

const FormatSpecifications = ({ inputFormats, outputFormats, limitations }: FormatSpecificationsProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Format Specifications
      </h2>
      
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Icon name="ArrowDownTrayIcon" size={20} variant="outline" className="text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              {inputFormats.title}
            </h3>
          </div>
          <ul className="space-y-2">
            {inputFormats.items.map((format, index) => (
              <li key={index} className="flex items-center gap-2 text-gray-700">
                <Icon name="CheckCircleIcon" size={16} variant="solid" className="text-green-600" />
                <span>{format}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Icon name="ArrowUpTrayIcon" size={20} variant="outline" className="text-green-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              {outputFormats.title}
            </h3>
          </div>
          <ul className="space-y-2">
            {outputFormats.items.map((format, index) => (
              <li key={index} className="flex items-center gap-2 text-gray-700">
                <Icon name="CheckCircleIcon" size={16} variant="solid" className="text-green-600" />
                <span>{format}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-200 pt-6">
        <div className="flex items-center gap-2 mb-4">
          <Icon name="InformationCircleIcon" size={20} variant="outline" className="text-orange-500" />
          <h3 className="text-lg font-semibold text-gray-900">
            File Size Limitations
          </h3>
        </div>
        <ul className="space-y-2">
          {limitations.map((limitation, index) => (
            <li key={index} className="flex items-start gap-2 text-gray-700">
              <Icon name="ExclamationTriangleIcon" size={16} variant="solid" className="text-orange-500 mt-0.5" />
              <span>{limitation}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FormatSpecifications;