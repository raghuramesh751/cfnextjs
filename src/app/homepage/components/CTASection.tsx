import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface CTASectionProps {
  className?: string;
}

const CTASection = ({ className = '' }: CTASectionProps) => {
  return (
    <section className={`py-20 px-6 bg-gradient-to-br from-primary to-primary/80 ${className}`}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
          Ready to Transform Your Files?
        </h2>
        <p className="text-xl text-white/90 mb-8 leading-relaxed">
          Join thousands of professionals who trust ConvertFreely for their file conversion needs. Start converting now—no signup required.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/batch-processing-center"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-white text-primary rounded-lg font-heading font-semibold text-lg shadow-card transition-smooth hover:shadow-card-hover hover:scale-105"
          >
            <Icon name="ArrowUpTrayIcon" size={24} variant="outline" />
            <span>Start Converting Free</span>
          </Link>
          <Link
            href="/tool-category-pages"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white rounded-lg font-heading font-semibold text-lg transition-smooth hover:bg-white/20"
          >
            <Icon name="FolderIcon" size={24} variant="outline" />
            <span>Browse All Tools</span>
          </Link>
        </div>
        <p className="text-sm text-white/80 mt-6">
          No credit card required • No signup needed • 100% free forever
        </p>
      </div>
    </section>
  );
};

export default CTASection;