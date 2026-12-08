// Everything sitewide lives here. Edit text, not components.
export const site = {
  name: '@dxxidlee',
  fullName: 'David (Seungmin) Lee',
  short: 'David Lee',
  tagline: 'Designer working across brand, product and motion. Currently at McCann New York, BFA at Parsons.',
  bio: 'David (Seungmin) Lee is a designer in New York working across identity systems, interfaces, and motion. He designs and codes his own websites and tools.',
  recognition: [{ role: 'Dean\u2019s List', org: 'Parsons School of Design', dates: '' }],
  description: 'Designer building identity systems, interfaces, and motion, from concept to code.',
  positioning: 'designer building identity systems, interfaces, and motion, from concept to code.',
  status: ['Freelance Designer, McCANN New York', 'BFA Communication Design, Parsons School of Design'],
  email: 'dxxidlee@gmail.com',
  resume: '/resume.pdf',       // drop your PDF at public/resume.pdf
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dxxidlee' },
    { label: 'Instagram', href: 'https://www.instagram.com/dxxidlee/' },
  ],
  location: 'New York',
  // Source: resume. `url` links the org in the Info lists.
  experience: [
    { org: 'McCANN New York', url: 'https://mccann.com/', role: 'Freelance Designer', dates: 'Present',
      note: 'Continuing at McCANN New York to work on brand systems and build the tools behind them.' },
    { org: 'McCANN New York', url: 'https://mccann.com/', role: 'Design Intern', dates: '2026',
      note: 'Built and shipped an internal toolkit that sped up production across the design department, from a gradient generator to logo variation and After Effects automation, bringing AI into daily workflow. Designed for Ralph Lauren, Chick-fil-A, Lysol, State Street, and K-Y; art directed the agency\u2019s Summer Party.' },
    { org: 'Studio Betty Wang', url: 'https://bettywang.studio/', role: 'Design Intern', dates: '2025',
      note: 'Developed client-ready concepts through prototyping, visual research, and sketching for Midjourney, Aspen Art Museum, Arsham Studio, and Fig Mother.' },
    { org: 'Hard Sun', url: 'https://www.hardsun.com/', role: 'Design Intern', dates: '2025',
      note: 'Built brand systems for a sunscreen brand through launch, contributing design research, brand-adjacent objects, and external work spanning book covers, billboards, and podcast visuals.' },
    { org: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/departments/the-costume-institute', role: 'Intern, The Costume Institute', dates: '2022',
      note: 'Designed exhibition labels for gallery installation, conserved garments using microscopy, and led exhibition-related design projects while managing the department\u2019s social media account.' },
  ],
  education: [
    { org: 'Parsons School of Design', url: 'https://bfacd.parsons.edu/', role: 'BFA Communication Design', dates: '2027',
      note: 'Dean\u2019s List' },
  ],
  skills: [
    { label: 'Design and prototyping', items: 'Figma, Illustrator, Photoshop, InDesign, After Effects, Premiere Pro, Glyphs, and TouchDesigner' },
    { label: 'Technical', items: 'HTML/CSS, JavaScript, React, Three.js, ExtendScript/JSX, Git' },
    { label: 'Languages', items: 'Korean and English, native proficiency' },
  ],
};
