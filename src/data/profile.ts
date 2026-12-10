// Personal facts, from Jules' CV.

export const email = 'jules.guillaume.pro@gmail.com';

// Set to '/img/portrait.webp' once the photo is added to public/img.
export const portrait: string | null = null;

export const about: { label: string; value: string }[] = [
  {
    label: 'Studying',
    value: 'Master of Engineering in computer science, networks and telecom at École Mines-Télécom (IMT Nord Europe), until 2028. Ranked 1st of my class in first year, GPA 3.83/4.',
  },
  { label: 'AI and data', value: 'RAG, agentic workflows, PyTorch, scikit-learn, NumPy, SQL' },
  { label: 'Telecom', value: '3GPP MCX / MCPTT, SIP, PJSIP, SIPp' },
  { label: 'Product', value: 'React Native, React, Node.js, Firebase, Java, Spring Boot, Python, C++' },
  { label: 'Cloud', value: 'AWS, Terraform, Docker, Prometheus, Grafana, Palo Alto' },
  { label: 'Languages', value: 'French (native), English (B2, TOEIC 895), Spanish (B2), Japanese (beginner).' },
  { label: 'Certificates', value: 'AWS Cloud Technical Essentials. Stanford Machine Learning: regression and classification.' },
  {
    label: 'Off screen',
    value: 'Vice-president of the IMT student union, founder of the sports office at La Prépa des INP. Half-marathon in 1:34, basketball, padel.',
  },
];

// Education and work only, most recent first. Drop a logo file at the given path to show it;
// rows without a file simply show no logo.
export const path: { when: string; where: string; what: string; logo: string }[] = [
  { when: '2025 – now', where: 'Airbus Defence and Space', what: 'Systems architect and AI apprentice, Public Safety and Security, Élancourt', logo: '/img/logos/airbus.png' },
  { when: '2025 – 2028', where: 'École Mines-Télécom', what: 'IMT Nord Europe. Master of Engineering in computer science, networks and telecom, work-study, Lille', logo: '/img/logos/imt.png' },
  { when: '2025', where: 'Schneider Electric', what: 'Cloud security intern: AWS, Terraform, Palo Alto firewalls, Grenoble', logo: '/img/logos/schneider.png' },
  { when: '2023 – 2025', where: 'La Prépa des INP', what: 'Integrated engineering preparatory cycle, maths and science, Grenoble', logo: '/img/logos/inp.png' },
];
