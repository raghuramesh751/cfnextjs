import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    tools: [
      { label: 'Image Tools', href: '/tool-category-pages' },
      { label: 'PDF Tools', href: '/tool-category-pages' },
      { label: 'Document Tools', href: '/tool-category-pages' },
      { label: 'Batch Processing', href: '/batch-processing-center' },
    ],
    company: [
      { label: 'About Us', href: '/homepage' },
      { label: 'Privacy Policy', href: '/homepage' },
      { label: 'Terms of Service', href: '/homepage' },
      { label: 'Contact', href: '/homepage' },
    ],
    resources: [
      { label: 'Knowledge Base', href: '/homepage' },
      { label: 'API Documentation', href: '/homepage' },
      { label: 'Blog', href: '/homepage' },
      { label: 'Support', href: '/homepage' },
    ],
  };

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-red-500 rounded-lg">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  className="w-6 h-6"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    d="M12 2L2 7L12 12L22 7L12 2Z" 
                    fill="white" 
                    fillOpacity="0.9"
                  />
                  <path 
                    d="M2 17L12 22L22 17" 
                    stroke="white" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                  <path 
                    d="M2 12L12 17L22 12" 
                    stroke="white" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-xl font-bold">ConvertFreely</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Professional file conversion tools at zero cost. Transform, compress, and optimize your files with enterprise-grade quality.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Icon name="ShareIcon" size={20} variant="outline" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Icon name="ChatBubbleLeftIcon" size={20} variant="outline" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Icon name="LinkIcon" size={20} variant="outline" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Tools</h3>
            <ul className="space-y-2">
              {footerLinks?.tools?.map((link, index) => (
                <li key={index}>
                  <Link href={link?.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks?.company?.map((link, index) => (
                <li key={index}>
                  <Link href={link?.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks?.resources?.map((link, index) => (
                <li key={index}>
                  <Link href={link?.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} ConvertFreely. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/homepage" className="text-gray-400 hover:text-white transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link href="/homepage" className="text-gray-400 hover:text-white transition-colors text-sm">
              Terms of Service
            </Link>
            <Link href="/homepage" className="text-gray-400 hover:text-white transition-colors text-sm">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;