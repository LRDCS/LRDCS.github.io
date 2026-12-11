// Edit this file to personalise the site. Content is plain text, not HTML.
window.portfolio = {
  name: 'Louis', // Add the name you want visitors to see.
  contactEmail: 'lrdcs.contactme@gmail.com',
  introduction: `I am a second-year sixth form student who is interested in taking up cyber security as a career. With the introduction of AI into both offensive and defensive cyber security, the field is changing fundamentally and very quickly, and many companies and defence organisations will have to adapt to the capabilities of these technologies.

On the 27th of November, there was a confirmed cyber attack on the Department for Work and Pensions (DWP) which was confirmed to have been facilitated using AI – this attack was deemed enough of a threat that the DWP quickly shut off platforms like Universal Credit and online services relating to State Pension. While they weren't completely put out of use, they were still unavailable for a day, and the fact that the attack was threatening enough to get a government-provided website taken offline is concerning. Everybody relies so heavily on online services and so it is desperately important to keep them safe and working. A good example of an online service that people rely on is Microsoft, which went down due to its own failure on the 12th–14th of November; this caused almost all workplaces and educational environments to struggle, and some to even halt for a day. This was estimated to have resulted in billions of pounds' worth of lost economic activity purely because of disruption to communication. I want to work somewhere where I can contribute towards preventing these types of problems from happening.`,
  aboutDescription: 'This website is a space to hold together all of my projects and learning notes, so that I can share them with anyone who needs them – either for help with their own learning or to get an idea of the things I am personally interested in. Thank you for reading.',
  cvUrl: '', // Example: 'assets/cv.pdf' — add the actual file before setting this.
  links: [], // Example: { label: 'GitHub', url: 'https://github.com/YOUR_USERNAME' }
  certificates: [],
  // Add actual certificates only. Example structure:
  // { title: 'Course name', issuer: 'Awarding organisation', date: 'Date awarded', image: 'assets/certificates/example.png', url: '' }
  projects: [
    { title: 'Depthrend', category: 'Games', description: 'My independently developed computer science game project, built in Godot using GDScript. Its documentation follows analysis, design, the written solution, testing and evaluation. As of 10 December 2026, it contains 52,856 words and is still in progress.', url: 'request_depthrend/index.html', linkLabel: 'Request via contact', actionStyle: 'button' }
  ],
  securityNotes: [
    { title: 'Understanding Nmap', description: 'My notes on networks, hosts, IP addresses, ports and the foundations of network mapping.', url: 'learning/nmap.html', linkLabel: 'Read guide' }
  ],
  // Project example (replace with your real details):
  // { title: 'Project name', category: 'Programming', description: 'What you built and why.', url: 'https://...' }
  notes: [
    { title: 'Understanding Nmap', description: 'Networks, ports, protocols and why Nmap is useful in cybersecurity.', url: 'learning/nmap.html', linkLabel: 'Read guide' },
    { title: 'Learning Git', description: 'This guide is being rewritten in my own words. The notes are temporarily unavailable.', url: 'learning/git.html', linkLabel: 'View status', status: 'IN MAINTENANCE' }
  ],
  // Note example: { title: 'Note title', description: 'A short summary.', url: 'https://...' }
  current: []
  // Current item example: { title: 'What you are working on', description: 'An honest progress update.' }
};
