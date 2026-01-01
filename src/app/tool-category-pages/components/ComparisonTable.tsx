import Icon from '@/components/ui/AppIcon';

interface ComparisonTableProps {
  categoryName: string;
  tools: Array<{
    name: string;
    inputFormats: string[];
    outputFormats: string[];
    batchSupport: boolean;
    maxFileSize: string;
    speed: 'Fast' | 'Very Fast' | 'Ultra Fast';
  }>;
}

const ComparisonTable = ({ categoryName, tools }: ComparisonTableProps) => {
  return (
    <div className="bg-card rounded-xl shadow-card overflow-hidden border border-border">
      <div className="p-6 bg-muted border-b border-border">
        <h2 className="text-2xl font-heading font-bold text-text-primary flex items-center gap-3">
          <Icon name="TableCellsIcon" size={28} variant="outline" className="text-primary" />
          {categoryName} Tools Comparison
        </h2>
        <p className="text-text-secondary mt-2">
          Compare features and capabilities across all {categoryName.toLowerCase()} tools
        </p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-heading font-semibold text-text-primary">
                Tool Name
              </th>
              <th className="px-6 py-4 text-left text-sm font-heading font-semibold text-text-primary">
                Input Formats
              </th>
              <th className="px-6 py-4 text-left text-sm font-heading font-semibold text-text-primary">
                Output Formats
              </th>
              <th className="px-6 py-4 text-center text-sm font-heading font-semibold text-text-primary">
                Batch Support
              </th>
              <th className="px-6 py-4 text-center text-sm font-heading font-semibold text-text-primary">
                Max File Size
              </th>
              <th className="px-6 py-4 text-center text-sm font-heading font-semibold text-text-primary">
                Speed
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {tools.map((tool, index) => (
              <tr key={index} className="hover:bg-muted/30 transition-smooth">
                <td className="px-6 py-4">
                  <span className="font-semibold text-text-primary">{tool.name}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {tool.inputFormats.map((format, idx) => (
                      <span key={idx} className="px-2 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded">
                        {format}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {tool.outputFormats.map((format, idx) => (
                      <span key={idx} className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded">
                        {format}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  {tool.batchSupport ? (
                    <Icon name="CheckCircleIcon" size={24} variant="solid" className="text-success mx-auto" />
                  ) : (
                    <Icon name="XCircleIcon" size={24} variant="solid" className="text-text-secondary mx-auto" />
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="text-sm font-medium text-text-primary">{tool.maxFileSize}</span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    tool.speed === 'Ultra Fast' ?'bg-success/10 text-success'
                      : tool.speed === 'Very Fast' ?'bg-secondary/10 text-secondary' :'bg-warning/10 text-warning'
                  }`}>
                    {tool.speed}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComparisonTable;