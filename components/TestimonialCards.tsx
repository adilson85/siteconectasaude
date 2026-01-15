import { Quote } from 'lucide-react';

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  institution: string;
}

interface TestimonialCardsProps {
  testimonials: Testimonial[];
}

export default function TestimonialCards({ testimonials }: TestimonialCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((testimonial, index) => (
        <div key={index} className="card">
          <Quote className="h-8 w-8 text-primary-600 mb-4" />
          <p className="text-gray-700 leading-relaxed mb-6 italic">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
          <div className="border-t border-gray-200 pt-4">
            <p className="font-semibold text-gray-900">{testimonial.author}</p>
            <p className="text-sm text-gray-600">{testimonial.role}</p>
            <p className="text-sm text-primary-600">{testimonial.institution}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
