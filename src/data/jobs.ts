export interface Job { id: string; title: string; location: string; type: string; department: string; summary: string; description: string; requirements: string[]; open: boolean }
/** Every role we hire for. All are closed for now: set `open: true` on one to show it on the Careers page again. */
const roles: Job[] = [
  { id: 'web-developer', title: 'Web Developer', location: 'Rawalpindi', type: 'Full-time', open: false, department: 'Development',
    summary: 'Full Stack Developer for React and Node.js products.',
    description: 'We are looking for a Full Stack Developer skilled in React, Node.js and modern frameworks. You will collaborate with designers and developers to build high-quality web applications.',
    requirements: ['3+ years of experience in web development', 'Proficiency in React, Node.js and modern JavaScript', 'Experience with databases (MongoDB, PostgreSQL)', 'Strong problem-solving skills', 'Excellent communication skills'] },
  { id: 'mobile-app-developer', title: 'Mobile App Developer', location: 'Rawalpindi', type: 'Full-time', open: false, department: 'Development',
    summary: 'Flutter or React Native developer for Android and iOS apps.',
    description: "You should have experience in Flutter or React Native. You'll work on apps that deliver exceptional user experiences across Android and iOS.",
    requirements: ['2+ years of mobile app development experience', 'Proficiency in Flutter or React Native', 'Experience with native iOS/Android development', 'Understanding of mobile UI/UX principles', 'Portfolio of published apps'] },
  { id: 'ui-ux-designer', title: 'UI/UX Designer', location: 'Rawalpindi', type: 'Full-time', open: false, department: 'Design',
    summary: 'Product designer creating engaging, user-friendly interfaces.',
    description: 'Your role will focus on creating engaging, user-friendly interfaces. Experience with Figma, Adobe XD and modern design trends is a plus.',
    requirements: ['2+ years of UI/UX design experience', 'Proficiency in Figma, Adobe XD or Sketch', 'Strong portfolio showcasing design skills', 'Understanding of user-centered design principles', 'Experience with prototyping tools'] },
];
export const jobs = roles.filter((r) => r.open);
export const benefits = [
  { icon: 'trending', title: 'Career growth', text: 'Continuous learning and clear progression paths.' },
  { icon: 'zap', title: 'Innovative projects', text: 'Work on cutting-edge technologies.' },
  { icon: 'users', title: 'Great team', text: 'Collaborate with talented professionals.' },
  { icon: 'heart', title: 'Work-life balance', text: 'Flexible hours and a supportive environment.' },
  { icon: 'book', title: 'Learning budget', text: 'Invest in your professional development.' },
  { icon: 'award', title: 'Recognition', text: 'Your contributions are valued.' },
];
