// Client reviews copied word for word from the platforms where they were left (screenshots supplied by the owner, 2026-12-29).
// Fikre's and Matthias's quotes are excerpts: whole sentences only, nothing reworded.
import type { ImageMetadata } from 'astro';
import { upwork } from './work';
import brittany from '../assets/reviews/brittany-smith.webp';
import fikre from '../assets/reviews/fikre-tekietewe.webp';
import john from '../assets/reviews/john-galvagno.webp';
import matthias from '../assets/reviews/matthias-madeja.webp';

/** Where a review was left. The "Read on ..." button shows only when `url` is set, so there is never a dead button. */
interface Platform { name: string; url?: string }
const UPWORK: Platform = { name: 'Upwork', url: upwork };
const LINKEDIN: Platform = { name: 'LinkedIn' };

/** People without a photo show their initials. */
export interface Testimonial { quote: string; name: string; role: string; photo?: ImageMetadata; platform?: Platform }
export const testimonials: Testimonial[] = [
  { quote: 'Uneeb has been an incredible support throughout the development of my app. He has demonstrated strong technical knowledge, professionalism and a genuine commitment to helping bring my vision to life. He has assisted with complex technical challenges, problem-solving and ongoing improvements, always working towards finding solutions. I appreciate his dedication, patience and willingness to work through challenges to achieve the best possible outcome. I would happily recommend Uneeb to anyone.', name: 'Brittany Smith', role: 'Founder, The Strong Women Co', photo: brittany },
  { quote: 'Uneeb has been one of the most dependable and talented developers we’ve had at From The Culture. As our lead developer on a contract basis, he consistently delivers clean, scalable react native solutions in expo/cli that match both the technical requirements and the bigger vision. He has a rare ability to turn complex ideas into functional, high-quality products while keeping projects on schedule. If the timing was right, I would bring him on full time without hesitation. Might happen in the near future, until then I highly recommend! He delivers 10/10 every time.', name: 'Mark M.', role: 'Managing Partner, From The Culture', platform: UPWORK },
  { quote: 'He is a highly skilled, hardworking, humble, and friendly developer who genuinely dedicates himself to the success of the project. He always goes the extra mile, gives his best effort, and is consistently available whenever I need to reach him. His commitment, professionalism, patience, and positive attitude make working with him a pleasure.', name: 'Fikre Tekietewe', role: 'Client, Mesob Store', photo: fikre },
  { quote: 'Uneeb has been an absolute treat to work with! He has helped us build some of our lead forms and has gone above and beyond to make sure he’s built exactly what is required. Couldn’t be more happy to be working with him', name: 'John Galvagno', role: 'CTO, Rubicon Performance', photo: john, platform: LINKEDIN },
  { quote: 'Working with Uneeb is highly recommended! He is a very dedicated and reliable person. A professional in what he does. He helped us to program our app.', name: 'Matthias Madeja', role: 'Technical specialist', photo: matthias, platform: LINKEDIN },
];
