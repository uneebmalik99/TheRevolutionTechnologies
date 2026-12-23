// Client testimonials carried over word for word from the previous website and repository, as supplied by the business owner.
// Add `source: 'https://...'` to a testimonial to show a link to where the quote was published.
export interface Testimonial { quote: string; name: string; role: string; source?: string }
export const testimonials: Testimonial[] = [
  { quote: 'They feel less like a vendor and more like a strategic co-founder. Every sprint ends with something tangible and thoughtful.', name: 'Sarah Bennett', role: 'Chief Digital Officer, Beacon Logistics' },
  { quote: 'From discovery to launch, their team challenged assumptions and shipped an experience our customers genuinely love.', name: 'Rizwan Khalid', role: 'Founder, PayFloat' },
  { quote: 'Malik is a motivated, hard-working CEO with exceptional skills and integrity. His leadership inspires the team to excel daily.', name: 'Malik Noman', role: 'COO - Amsev' },
  { quote: 'Highly recommended! Uneeb is dedicated, reliable, and professional. He brings unique knowledge and patience to every project.', name: 'Matthias Madeja', role: 'CTO - SmileUnion' },
  { quote: "Uneeb has been an absolute treat to work with! He goes above and beyond to deliver exactly what's required.", name: 'John Galvagno', role: 'CTO - Rubicon Performance' },
  { quote: 'Perfect as always! Uneeb patiently incorporates new inputs and consistently brings better ideas to the table.', name: 'Waheed', role: 'CEO - MMW' },
  { quote: "Exceptional work! Uneeb's patience with project changes and his innovative ideas make him a valuable partner.", name: 'Charlie', role: 'CTO - XYZ' },
];
