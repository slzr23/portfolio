// Personal facts, from Jules' CV.

export const email = 'jules.guillaume@etu.imt-nord-europe.fr';

// Set to '/img/portrait.webp' once the photo is added to public/img.
export const portrait: string | null = null;

export const about: { label: string; value: string }[] = [
  { label: 'Now', value: 'Systems architect apprentice at Airbus Defence and Space, since September 2025.' },
  {
    label: 'Studying',
    value: 'Master of Engineering in computer science, networks and telecom at IMT Nord Europe, until 2028. Ranked 1st of my class in first year, GPA 3.83/4.',
  },
  { label: 'Looking for', value: 'A 10 to 15 week AI or data internship outside France, summer 2027.' },
  { label: 'Languages', value: 'French (native), English (B2, TOEIC 895), Spanish (B2), Japanese (beginner).' },
  { label: 'Certificates', value: 'AWS Cloud Technical Essentials. Stanford Machine Learning: regression and classification.' },
  {
    label: 'Off screen',
    value: 'Vice-president of the IMT student union, founder of the sports office at La Prépa des INP. Half-marathon in 1:34, basketball, padel.',
  },
];

export const path: { when: string; where: string; what: string }[] = [
  { when: '2025 – now', where: 'Airbus Defence and Space', what: 'Systems architect apprentice, Public Safety and Security, Élancourt' },
  { when: '2025 – 2028', where: 'IMT Nord Europe', what: 'Master of Engineering, work-study, Lille' },
  { when: '2025', where: 'Schneider Electric', what: 'Cloud security intern: AWS, Terraform, Palo Alto firewalls, Grenoble' },
  { when: '2023 – 2025', where: 'La Prépa des INP', what: 'Integrated engineering preparatory cycle, maths and science, Grenoble' },
  { when: '2023', where: 'Académie des sciences', what: 'High-school scientific project prize for Bacterix, Paris' },
];

export const capabilities: { name: string; line: string; tags: string[] }[] = [
  {
    name: 'AI and data',
    line: 'Agents grounded in real documents, and the maths underneath: I have written neural networks without a framework.',
    tags: ['RAG', 'Agentic workflows', 'Prompt engineering', 'Chunking & ingestion', 'PyTorch', 'scikit-learn', 'NumPy', 'SQL'],
  },
  {
    name: 'Systems and telecom',
    line: 'At Airbus I work straight from the 3GPP standards and turn them into specifications, demonstrators and test tools.',
    tags: ['3GPP MCX / MCPTT', 'SIP', 'PJSIP', 'SIPp', 'Technical specifications'],
  },
  {
    name: 'Product engineering',
    line: 'I ship things people use, from a loyalty app on both stores to a game backend split into five services.',
    tags: ['React Native', 'React', 'Node.js', 'Firebase', 'Java', 'Spring Boot', 'Python', 'C++'],
  },
  {
    name: 'Cloud and DevOps',
    line: 'Infrastructure as code, containers and monitoring, with a security internship behind it.',
    tags: ['AWS', 'Terraform', 'Docker', 'Prometheus', 'Grafana', 'Palo Alto'],
  },
];
