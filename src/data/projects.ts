// All project content lives here. Every fact comes from Jules' CV, repos or reports.
// Media `src` paths are relative to /public. `diagram` names map to components in src/components/diagrams.

export type Media =
  | { kind: 'img'; src: string; alt: string; caption?: string; fit?: 'cover' | 'contain'; tone?: 'paper' | 'dark' | 'none' }
  | { kind: 'diagram'; name: DiagramName; caption?: string };

export type DiagramName = 'rag' | 'floor' | 'eldoria' | 'brain';

export interface Section {
  heading: string;
  body: string[]; // paragraphs (plain text, may contain <strong>/<em>)
  media?: Media[];
  layout?: 'stack' | 'pair' | 'trio' | 'strip';
  table?: { head: string[]; rows: (string | number)[][]; highlight?: number };
}

export interface Project {
  slug: string;
  title: string;
  kind: string; // what it is, in a few words
  year: string;
  role: string;
  context: string; // where / for whom
  team?: string;
  stack: string[];
  summary: string;
  metric?: { value: string; label: string };
  cover: Media;
  coverPanel?: 'paper' | 'ink' | 'signal' | 'none';
  links?: { label: string; href: string }[];
  note?: string;
  featured: boolean;
  sections: Section[];
}

export const projects: Project[] = [
  {
    slug: 'architect-agents',
    title: 'Architect agents',
    kind: 'LLM agents grounded in 3GPP specifications',
    year: '2025 – now',
    role: 'Co-developer of the agents, reviewer of the RAG pipeline',
    context: 'Airbus Defence and Space, Public Safety and Security',
    team: 'Systems architecture team',
    stack: ['LLM agents', 'RAG', 'Chunking & indexing', 'Retrieval evaluation', 'Regression testing'],
    summary:
      'Task-specific agents that draft technical specifications and answer engineering questions, grounded in a retrieval pipeline over the 3GPP specification corpus.',
    cover: { kind: 'diagram', name: 'rag' },
    coverPanel: 'paper',
    note: 'This is an internal tool, so the visuals here are schematic and the details stay in the building. I am happy to walk through the approach in an interview.',
    featured: true,
    sections: [
      {
        heading: 'The problem',
        body: [
          'Systems architects working on mission-critical communications write specifications that have to follow the 3GPP standards to the letter. Those standards are long, heavily cross-referenced PDF documents, and finding the right clause takes time.',
          'The goal: let architects ask questions about the standards and get first drafts of their own technical specifications, with every answer traceable to the source text.',
        ],
      },
      {
        heading: 'What I work on',
        body: [
          'I co-develop task-specific <strong>system architect agents</strong>: each one handles a precise job, such as drafting a section of a technical specification that an architect then completes, or answering an engineering question.',
          'I also reviewed the <strong>retrieval-augmented generation pipeline</strong> end to end, from document chunking to indexing and retrieval, assessing the design choices, the retrieval quality trade-offs and the quality of the code.',
        ],
      },
      {
        heading: 'Keeping agents honest',
        body: [
          'An agent that answered well last week can quietly get worse when its prompt or tools change. The team measures the quality of the answers and runs regression tests, so a new version of an agent never loses a capability the previous one had.',
        ],
      },
    ],
  },
  {
    slug: 'pacte',
    title: 'PACTE',
    kind: 'Local loyalty app, live on both stores',
    year: '2025 – now',
    role: 'Co-founder and CTO',
    context: 'PACTE SAS, my own company',
    team: 'Three associates',
    stack: ['React Native', 'Firebase Authentication', 'Cloud Firestore'],
    summary:
      'A mobile app that connects a town’s shops and residents through a points-based rewards system, with news and alerts from the town hall in the same place.',
    metric: { value: '500+', label: 'downloads on the App Store and Google Play' },
    cover: { kind: 'img', src: '/img/pacte/home-page-tel-face.webp', alt: 'PACTE app home screen showing a map of local shops', fit: 'contain', tone: 'none' },
    coverPanel: 'paper',
    links: [{ label: 'pacte-communes.fr', href: 'https://pacte-communes.fr' }],
    featured: true,
    sections: [
      {
        heading: 'The idea',
        body: [
          'Residents scan a code at local shops to collect points and unlock rewards. Shops get a direct line to their customers, and the town hall uses the same app to publish news, events and alerts.',
        ],
        media: [
          { kind: 'img', src: '/img/pacte/schema-system-pacte.webp', alt: 'How PACTE links the town hall, residents and shops', caption: 'The loop PACTE builds between the town hall, residents and shops.', fit: 'contain', tone: 'paper' },
        ],
      },
      {
        heading: 'What I built',
        body: [
          'I co-built and shipped the mobile app with React Native, using Firebase Authentication and Cloud Firestore, and published it on the App Store and Google Play.',
          'I redesigned the reward delivery system, and set up three isolated Firebase environments so that development work can never touch production data.',
        ],
        layout: 'trio',
        media: [
          { kind: 'img', src: '/img/pacte/mockup-commerce-droite.webp', alt: 'Shop page with a digital loyalty card', caption: 'Shop page and loyalty card.', fit: 'contain', tone: 'paper' },
          { kind: 'img', src: '/img/pacte/mockup-mairiepage.webp', alt: 'Town hall page with articles', caption: 'Town hall news.', fit: 'contain', tone: 'paper' },
          { kind: 'img', src: '/img/pacte/tel-commerce.webp', alt: 'Shop details page', caption: 'Shop details and directions.', fit: 'contain', tone: 'paper' },
        ],
      },
      {
        heading: 'Talking to residents',
        body: ['Shops and town halls send offers and alerts straight to residents’ phones.'],
        layout: 'pair',
        media: [
          { kind: 'img', src: '/img/pacte/phone-notif.webp', alt: 'Push notification for a shop offer', fit: 'contain', tone: 'paper' },
          { kind: 'img', src: '/img/pacte/promotion-claix-notification.webp', alt: 'Shop owner publishing an offer', fit: 'contain', tone: 'paper' },
        ],
      },
    ],
  },
  {
    slug: 'neural-networks',
    title: 'Neural networks from scratch',
    kind: 'Dense networks and image filters in NumPy',
    year: '2025',
    role: 'Co-author, with Collin Sourrouille',
    context: 'La Prépa des INP, second-year computing project',
    stack: ['Python', 'NumPy', 'Matplotlib'],
    summary:
      'A general dense neural network written by hand, then pushed through eight architectures, three classification problems and a set of image filters to see what actually changes the results.',
    metric: { value: '95.3%', label: 'test accuracy, best of eight architectures' },
    cover: { kind: 'img', src: '/img/neural/cover.webp', alt: 'Two-class dataset shaped like an infinity sign, drawn as a grid of points', fit: 'cover', tone: 'none' },
    coverPanel: 'none',
    featured: true,
    sections: [
      {
        heading: 'Building the network',
        body: [
          'No framework: we generalised the one- and two-layer networks seen in class to any number of hidden layers. Weights and biases start from a uniform random draw, the forward pass produces a prediction, and back-propagation updates every layer against a cross-entropy error.',
          'To help convergence, the learning rate adapts itself during training: it moves by ±5% depending on how the error evolved over the last iterations.',
        ],
        layout: 'pair',
        media: [
          { kind: 'img', src: '/img/neural/ground-truth.webp', alt: 'Ground truth classes', caption: 'The test set: two classes in an infinity shape.', fit: 'contain', tone: 'paper' },
          { kind: 'img', src: '/img/neural/net-2-20-20-1.webp', alt: 'Prediction of the [2,20,20,1] network', caption: 'What the [2, 20, 20, 1] network predicts after training.', fit: 'contain', tone: 'paper' },
        ],
      },
      {
        heading: 'Eight architectures, measured',
        body: ['Same data, same code, different shapes. The parameter count is the number of weights across all layers.'],
        table: {
          head: ['Architecture', 'Parameters', 'Test accuracy'],
          rows: [
            ['[2, 3, 3, 3, 1]', 27, '89.9%'],
            ['[2, 7, 7, 7, 1]', 119, '94.2%'],
            ['[2, 15, 15, 1]', 270, '93.1%'],
            ['[2, 3, 15, 15, 1]', 291, '87.0%'],
            ['[2, 15, 15, 3, 1]', 303, '93.3%'],
            ['[2, 40, 1]', 120, '89.6%'],
            ['[2, 20, 20, 1]', 460, '95.3%'],
            ['[2, 5, 4, 4, 4, 4, 1]', 82, '82.6%'],
          ],
          highlight: 6,
        },
      },
      {
        heading: 'What changes the results',
        body: [
          '<strong>Width.</strong> More neurons per layer lowers the error, with diminishing returns: going from 3 to 30 neurons per layer cut the final error by hundreds, from 30 to 70 only by tens, while a [2, 100, 100, 100, 1] network took fifteen minutes to train against one minute for [2, 3, 3, 3, 1].',
          '<strong>Depth.</strong> With the same 40 hidden neurons, two layers of 20 reached 95.3% against 89.6% for a single layer of 40: four times as many parameters to reshape the data before separating it.',
          '<strong>Order.</strong> Averaged over ten runs, [2, 8, 5, 1] reached 90.16% and [2, 5, 8, 1] only 86.47%. A narrow first layer limits everything after it.',
          '<strong>Learning rate.</strong> Sweeping 100 values between 10⁻⁹ and 1 showed a sweet spot between 10⁻⁴ and 10⁻³: below, training stalls; above, the error explodes.',
        ],
        layout: 'pair',
        media: [
          { kind: 'img', src: '/img/neural/width-curves.webp', alt: 'Error curves for networks of increasing width', caption: 'Error over training for [2, N, N, N, 1] networks with growing N.', fit: 'contain', tone: 'paper' },
          { kind: 'img', src: '/img/neural/lr-sweep-error.webp', alt: 'Final error as a function of learning rate', caption: 'Final error against learning rate (log scales).', fit: 'contain', tone: 'paper' },
        ],
      },
      {
        heading: 'More than two classes',
        body: [
          'With a softmax output, logistic regression alone reached 100% on the four- and five-class problems, whose clusters are linearly separable. The six-class problem, made of concentric rings, needed hidden layers: our dense network reached 93%.',
        ],
        layout: 'trio',
        media: [
          { kind: 'img', src: '/img/neural/separation-lines.webp', alt: 'Separation lines learned for five classes', caption: 'One line per class, learned by logistic regression.', fit: 'contain', tone: 'paper' },
          { kind: 'img', src: '/img/neural/six-classes-data.webp', alt: 'Six-class concentric dataset', caption: 'The six-class dataset.', fit: 'contain', tone: 'paper' },
          { kind: 'img', src: '/img/neural/six-classes-prediction.webp', alt: 'Predicted classes for the six-class dataset', caption: 'Predicted classes: 93% accuracy.', fit: 'contain', tone: 'paper' },
        ],
      },
      {
        heading: 'Convolution, by hand',
        body: [
          'The last part builds the operations behind convolutional networks: max, mean and median pooling, 1D and 2D convolution and cross-correlation, then a set of filters applied to a photo of a cathedral. Depending on the kernel, the same operation blurs the image, sharpens it, or keeps only its horizontal or vertical edges.',
        ],
        layout: 'pair',
        media: [
          { kind: 'img', src: '/img/neural/filter-edges-h.webp', alt: 'Horizontal edge filter applied to a cathedral photo', caption: 'A kernel that keeps horizontal edges.', fit: 'contain', tone: 'paper' },
          { kind: 'img', src: '/img/neural/filter-edges-v.webp', alt: 'Vertical edge filter applied to a cathedral photo', caption: 'Its rotated twin keeps vertical edges.', fit: 'contain', tone: 'paper' },
        ],
      },
    ],
  },
  {
    slug: 'ray-tracer',
    title: 'Ray tracer',
    kind: '3D rendering engine in Java',
    year: '2025',
    role: 'Developer',
    context: 'IMT Nord Europe, object-oriented design course',
    stack: ['Java', 'Maven', 'Multithreading', 'BVH', 'JavaDoc'],
    summary:
      'A rendering engine that turns text scene files into images: spheres, triangle meshes and planes, lit with shadows and recursive reflections, and sped up with a bounding volume hierarchy and multithreading.',
    metric: { value: '100,000', label: 'triangles in the dragon scene' },
    cover: { kind: 'img', src: '/img/raytracer/final.webp', alt: 'Hundreds of coloured spheres casting shadows on a pink plane', fit: 'cover', tone: 'none' },
    coverPanel: 'none',
    links: [{ label: 'Source on GitHub', href: 'https://github.com/slzr23/Ray_Tracer' }],
    featured: true,
    sections: [
      {
        heading: 'One ray per pixel',
        body: [
          'For every pixel, the engine casts a ray from a virtual camera, finds the closest object it hits, and computes the colour at that point from the lights in the scene. Scenes are plain text files describing the image size, the camera, the lights, the materials and the geometry.',
          'The code is split into packages for the renderer, the geometry, the scene parser and colour handling, and documented with JavaDoc.',
        ],
        media: [{ kind: 'img', src: '/img/raytracer/dragon3.webp', alt: 'Red dragon made of triangles', caption: 'The dragon scene: 100,000 triangles, which is where the BVH earns its keep.', fit: 'cover', tone: 'none' }],
      },
      {
        heading: 'From a flat disc to reflections',
        body: [
          'The project was built in milestones, each checked against a reference image with a small comparison tool that reports the pixel differences.',
        ],
        layout: 'strip',
        media: [
          { kind: 'img', src: '/img/raytracer/tp31.webp', alt: 'Flat red sphere', caption: 'Intersections', fit: 'cover', tone: 'none' },
          { kind: 'img', src: '/img/raytracer/tp45.webp', alt: 'Diffuse spheres', caption: 'Lambert lighting', fit: 'cover', tone: 'none' },
          { kind: 'img', src: '/img/raytracer/tp51-diffuse.webp', alt: 'Coloured spheres', caption: 'Point lights', fit: 'cover', tone: 'none' },
          { kind: 'img', src: '/img/raytracer/tp55.webp', alt: 'Sphere and triangles with shadows', caption: 'Shadows', fit: 'cover', tone: 'none' },
          { kind: 'img', src: '/img/raytracer/tp61-dir.webp', alt: 'Reflective sphere on a mirror plane', caption: 'Reflections', fit: 'cover', tone: 'none' },
        ],
      },
      {
        heading: 'Light and speed',
        body: [
          'Lighting combines an ambient term, directional and point lights, Lambert diffuse reflection and Blinn-Phong specular highlights. Shadow rays decide what each light can reach, and reflections recurse up to a configurable depth.',
          'Large meshes are only practical with acceleration: a bounding volume hierarchy skips most triangles for each ray, and the image is rendered on several threads at once.',
        ],
        layout: 'pair',
        media: [
          { kind: 'img', src: '/img/raytracer/tp64.webp', alt: 'Glass-like spheres with reflections and shadows', fit: 'cover', tone: 'none' },
          { kind: 'img', src: '/img/raytracer/tp63.webp', alt: 'Cyan sphere and magenta square on a yellow plane', fit: 'cover', tone: 'none' },
        ],
      },
    ],
  },
  {
    slug: 'realm-of-eldoria',
    title: 'Realm of Eldoria',
    kind: 'Gacha game on five microservices',
    year: '2026',
    role: 'Built the fight service, co-built summoning',
    context: 'IMT Nord Europe, Web API & data course',
    team: 'Team of students',
    stack: ['Java 21', 'Spring Boot', 'MongoDB', 'Docker Compose', 'Prometheus', 'Grafana', 'React 19', 'Vite', 'Zustand'],
    summary:
      'A browser game where players summon monsters and fight each other in turn-based PvP. Five Spring Boot services, one MongoDB database each, the whole stack up with a single command.',
    metric: { value: '5', label: 'independent services, each with its own database' },
    cover: { kind: 'diagram', name: 'eldoria' },
    coverPanel: 'paper',
    links: [{ label: 'Source on GitHub', href: 'https://github.com/adrienfrsn/gatcha' }],
    featured: true,
    sections: [
      {
        heading: 'The game',
        body: [
          'Players spend summons to get monsters of varying rarity, from Common to Legendary. Each monster has hit points, attack, defence, speed and skills that grow as it levels up. Once a team is built, a player can challenge another player’s monster.',
        ],
      },
      {
        heading: 'Architecture',
        body: [
          'Authentication, players, monsters, summoning and fights each live in their own service with their own database, and talk to each other over HTTP. Docker Compose starts everything, including a seeder for the monster templates and Prometheus with Grafana for monitoring.',
        ],
      },
      {
        heading: 'My part',
        body: [
          'I built the <strong>fight service</strong>: a turn-based engine computed on the server, where the fastest monster acts first and damage depends on its attack against the opponent’s defence. The front end then replays the fight turn by turn.',
          'I co-built the <strong>summoning service</strong>, which draws monsters from rarity-weighted templates, and contributed to the monster and player services and to the React pages. Overall I authored about half of the project’s commits.',
        ],
      },
    ],
  },
  {
    slug: 'second-brain',
    title: 'Second brain',
    kind: 'Personal app with Claude as a coach',
    year: '2026',
    role: 'Solo project',
    context: 'Personal',
    stack: ['React', 'Vite', 'PWA', 'Firebase', 'Cloud Functions', 'Zod', 'Strava API', 'Claude API'],
    summary:
      'One app for my training, my thoughts and my spending. Claude reads the data and tells me what to change, instead of showing me more charts.',
    cover: { kind: 'img', src: '/img/second-brain/tabs.webp', alt: 'The three tabs of the app: sport, thoughts and finance', fit: 'contain', tone: 'none' },
    coverPanel: 'paper',
    links: [
      { label: 'Live demo', href: 'https://slzr23.github.io/second-brain/' },
      { label: 'Source on GitHub', href: 'https://github.com/slzr23/second-brain' },
    ],
    featured: true,
    sections: [
      {
        heading: 'Why',
        body: [
          'My running stats were in Garmin and Strava, my dreams in my phone’s notes, my spending nowhere. Every tool shows everything and none says what to do with it. This app brings the three together with one rule: few numbers, the useful ones, and a clear opinion when something should change.',
        ],
      },
      {
        heading: 'How data gets in',
        body: [
          'Everything from the phone goes through a single endpoint. The iPhone Action Button captures a dream or an expense in two seconds, an automation forwards every Apple Pay payment, and each request is validated with Zod before it reaches Firestore.',
          'New Strava runs arrive every evening, and bank accounts sync every day. Next step: a short report from Claude after each run, which adjusts the sessions planned in my calendar.',
        ],
        media: [{ kind: 'diagram', name: 'brain', caption: 'Phone shortcuts, Strava and the bank feed one Firebase backend; the React PWA reads from it.' }],
      },
    ],
  },
  {
    slug: 'mcx-demonstrator',
    title: 'MCX demonstrator',
    kind: 'Mission-critical push-to-talk test tooling',
    year: '2025 – now',
    role: 'Developer',
    context: 'Airbus Defence and Space, Public Safety and Security',
    stack: ['SIP', 'PJSIP', 'SIPp', '3GPP MCPTT', 'HTTP/REST', 'MCP'],
    summary:
      'Interactive demonstrators and test tools for a 3GPP mission-critical communications platform, covering its HTTP/REST and SIP/MCPTT interfaces, used in customer presentations.',
    cover: { kind: 'diagram', name: 'floor' },
    coverPanel: 'paper',
    note: 'Internal work: the diagram shows the public 3GPP floor control mechanism, not Airbus code.',
    featured: false,
    sections: [
      {
        heading: 'Speaking the protocol',
        body: [
          'Mission-critical push-to-talk is what police officers and firefighters use instead of walkie-talkies, over 4G and 5G networks. Only one person can talk at a time in a group, so a floor control server grants and releases the right to speak.',
          'I build tools that exercise these interfaces, working directly from the 3GPP specifications on floor control and configuration management, and test them with SIPp and PJSIP.',
        ],
      },
      {
        heading: 'Choosing the engine',
        body: [
          'Before writing the demonstrator, I compared SIP stacks, wrote the comparison matrices and the proposal, and PJSIP was selected as its core engine. I also started turning a TETRA/MCX comparison module into an MCP server, so AI agents can query it directly.',
        ],
      },
    ],
  },
  {
    slug: 'bacterix',
    title: 'Bacterix',
    kind: 'Bacterial growth simulator, award-winning',
    year: '2023',
    role: 'Developer, in a team of high-school students',
    context: 'Lycée Sainte-Marie, Caen',
    stack: ['JavaScript', 'Chart.js', 'HTML', 'CSS'],
    summary:
      'A simulator that helps high-school students see how a bacterial culture evolves over time, with antibiotics and mutations they can add as it runs.',
    metric: { value: 'Prize', label: 'Académie des sciences, Paris, 2023' },
    cover: { kind: 'img', src: '/img/bacterix/interface.webp', alt: 'Bacterix interface with growth curves and controls', fit: 'contain', tone: 'none' },
    coverPanel: 'paper',
    links: [{ label: 'Source on GitHub', href: 'https://github.com/StMa-Info-Tech/BACTERIX' }],
    featured: false,
    sections: [
      {
        heading: 'The simulator',
        body: [
          'Students set up bacterial strains with their own reproduction rate and resistance, then watch the population curves change in real time as they add an antibiotic or trigger a mutation.',
        ],
        media: [{ kind: 'img', src: '/img/bacterix/interface.webp', alt: 'Bacterix interface', fit: 'contain', tone: 'paper' }],
      },
      {
        heading: 'The prize',
        body: [
          'The project received the 2023 high-school scientific project prize from the Académie des sciences, awarded at the Institut de France in Paris.',
        ],
        media: [{ kind: 'img', src: '/img/bacterix/prize.webp', alt: 'Prize certificate from the Académie des sciences', fit: 'contain', tone: 'paper' }],
      },
    ],
  },
  {
    slug: 'greenledger',
    title: 'GreenLedger',
    kind: 'Carbon credits on Ethereum',
    year: '2026',
    role: 'Sole author',
    context: 'IMT Nord Europe, blockchain course',
    stack: ['Solidity', 'OpenZeppelin', 'Ethers.js', 'MetaMask'],
    summary:
      'A company DAO where employees submit green actions, vote on each other’s proofs, and earn ECO tokens that the company buys back and burns to offset its footprint.',
    cover: { kind: 'img', src: '/img/greenledger/credit.webp', alt: 'Green ECO token', fit: 'contain', tone: 'none' },
    coverPanel: 'ink',
    links: [{ label: 'Source on GitHub', href: 'https://github.com/slzr23/GreenLedger' }],
    featured: false,
    sections: [
      {
        heading: 'How it works',
        body: [
          'Only whitelisted employees can take part. An action is validated after three favourable votes and its author receives 10 ECO. When the company exceeds its yearly quota, it buys credits back from employees and burns them.',
          'The contract builds on OpenZeppelin’s ERC-20 and Ownable, and the three front ends (landing page, employee portal, admin dashboard) talk to it through Ethers.js and MetaMask.',
        ],
      },
      {
        heading: 'Thinking about attacks',
        body: [
          'Each employee can vote once per action and a validated action is locked, so rewards cannot be minted twice. Payouts follow the checks-effects-interactions pattern. The write-up also lists what a mainnet version would need: a multisig admin, a quorum that scales with headcount, and an explicit re-entrancy guard.',
        ],
      },
    ],
  },
  {
    slug: 'seismograph',
    title: 'Seismograph',
    kind: 'Sensor, Arduino and signal processing',
    year: '2025',
    role: 'Team member',
    context: 'La Prépa des INP, team project',
    team: 'Five students',
    stack: ['Arduino', 'Hall-effect sensor', 'Python', 'Signal processing'],
    summary:
      'A working seismograph built from a mass on a spring, damped by eddy currents in a copper tube, read by a Hall-effect sensor and an Arduino.',
    metric: { value: 'Q ≈ 0.707', label: 'target quality factor for a flat response' },
    cover: { kind: 'img', src: '/img/seismograph/detail.webp', alt: 'Magnet and copper tube damping inside a Lego frame', fit: 'cover', tone: 'none' },
    coverPanel: 'none',
    links: [{ label: 'Source on GitHub', href: 'https://github.com/slzr23/CPP_SISMOGRAPHE' }],
    featured: false,
    sections: [
      {
        heading: 'From model to measurement',
        body: [
          'We modelled the damped oscillator, derived its transfer function and aimed for a quality factor near 0.707, then measured the friction coefficient in the copper tube to choose the spring stiffness and the mass.',
          'The Python side reads the sensor through the Arduino, converts voltage to distance using our calibration, detects oscillations, computes frequency and period, and plots everything live.',
        ],
        layout: 'pair',
        media: [
          { kind: 'img', src: '/img/seismograph/oscillations_final.webp', alt: 'Damped oscillations over time', caption: 'Magnet-to-sensor distance over time.', fit: 'contain', tone: 'paper' },
          { kind: 'img', src: '/img/seismograph/comparaison.webp', alt: 'Comparison between the seismograph and a phone accelerometer', caption: 'Our measurements against Phyphox.', fit: 'contain', tone: 'paper' },
        ],
      },
      {
        heading: 'The rig',
        body: ['A vibrating plate simulates the ground; most of the materials were recovered or recyclable.'],
        layout: 'pair',
        media: [
          { kind: 'img', src: '/img/seismograph/rig.webp', alt: 'Seismograph on its vibrating plate', fit: 'cover', tone: 'none' },
          { kind: 'img', src: '/img/seismograph/bode32.webp', alt: 'Bode diagram', caption: 'Gain of the designed system.', fit: 'contain', tone: 'paper' },
        ],
      },
    ],
  },
];

export const featured = projects.filter((p) => p.featured);
export const archive = projects.filter((p) => !p.featured);
