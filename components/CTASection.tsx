import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  title: string;
  description?: string;
  primaryButton: {
    text: string;
    href: string;
  };
  secondaryButton?: {
    text: string;
    href: string;
  };
  bgColor?: 'primary' | 'secondary' | 'gray';
}

export default function CTASection({
  title,
  description,
  primaryButton,
  secondaryButton,
  bgColor = 'primary',
}: CTASectionProps) {
  const bgColorClasses = {
    primary: 'bg-gradient-to-r from-primary-600 to-primary-700',
    secondary: 'bg-gradient-to-r from-secondary-600 to-secondary-700',
    gray: 'bg-gray-100',
  };

  const textColorClasses = {
    primary: 'text-white',
    secondary: 'text-white',
    gray: 'text-gray-900',
  };

  return (
    <section className={`${bgColorClasses[bgColor]} section-padding`}>
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className={`text-3xl font-bold sm:text-4xl lg:text-5xl ${textColorClasses[bgColor]}`}>
            {title}
          </h2>
          {description && (
            <p className={`mt-4 text-lg ${bgColor === 'gray' ? 'text-gray-600' : 'text-white/90'}`}>
              {description}
            </p>
          )}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={primaryButton.href}
              className={`inline-flex items-center justify-center rounded-lg px-8 py-4 text-base font-semibold shadow-lg transition-all duration-200 ${
                bgColor === 'gray'
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-white text-primary-600 hover:bg-gray-50'
              }`}
            >
              {primaryButton.text}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            {secondaryButton && (
              <Link
                href={secondaryButton.href}
                className={`inline-flex items-center justify-center rounded-lg border-2 px-8 py-4 text-base font-semibold transition-all duration-200 ${
                  bgColor === 'gray'
                    ? 'border-primary-600 text-primary-600 hover:bg-primary-50'
                    : 'border-white text-white hover:bg-white/10'
                }`}
              >
                {secondaryButton.text}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
