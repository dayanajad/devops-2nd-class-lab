// Everything the page says lives here, so you can edit words without touching
// components. Projects come from the API (backend/data/projects.json), with
// src/data/projects.fallback.json as the copy used when the API is asleep.

export const profile = {
  name: 'Dayana Jad',
  role: 'Junior Cloud & DevOps engineer',
  pitch: 'I learn fast, and I build things to prove it.',
  availability: 'Available from January 2027 · Malaysia, open to relocate',
  email: 'dayanajad97@gmail.com',
  github: 'https://github.com/dayanajad',
  linkedin: 'https://www.linkedin.com/in/dayanajad',
  credly: 'https://www.credly.com/badges/47df5fcb-bf78-4962-b256-2509eccc923c/public_url',
  // Optional: put your resume PDF in frontend/public/ and set its path here,
  // e.g. '/Dayana_Jad_Resume.pdf'. Left empty, the resume link is hidden.
  resume: '',
  // Optional: a song you have on repeat, e.g. { title: 'Song', artist: 'Artist' }.
  onRepeat: null,
};

export const featured = {
  id: 'ha-wordpress',
  name: 'Highly available WordPress on AWS',
  repo: 'https://github.com/dayanajad/highly-available-wordpress-aws',
  screenshots: 'https://github.com/dayanajad/highly-available-wordpress-aws/tree/main/deploy-screenshots',
  label: ['Terraform', 'Nov – Dec 2026', 'Personal project', 'Deployed, tested, destroyed'],
  lead:
    'A production-style website for a made-up freight company, written as modular Terraform. Peak shipping seasons bring traffic spikes, and every hour offline means lost quote requests, so it runs across two Availability Zones with autoscaling servers and a standby database.',
  numbers: [
    { value: '7', label: 'Terraform modules' },
    { value: '74', label: 'AWS resources' },
    { value: '2', label: 'Availability Zones' },
    { value: '2', label: 'deploy bugs found and fixed' },
  ],
  decisions: [
    {
      title: 'Only CloudFront can reach the load balancer',
      body: 'The ALB accepts traffic from CloudFront’s IP list only, and returns 403 unless a secret header that only CloudFront sends is present.',
    },
    {
      title: 'No SSH, no port 22',
      body: 'Servers are reached through Session Manager. IMDSv2 is required and disks are encrypted.',
    },
    {
      title: 'No passwords in the code',
      body: 'RDS creates and stores the database password in Secrets Manager. The servers’ role can read exactly two secrets.',
    },
  ],
  broke: [
    {
      title: 'The Auto Scaling group failed to create',
      body: 'Its service-linked role had not finished propagating in IAM yet: a timing problem, not a config one.',
    },
    {
      title: 'Servers never became healthy',
      body: 'I connected with Session Manager, read the cloud-init log, and found the boot script was missing php-cli. Fixed in the launch template.',
    },
  ],
  // Transcribed from my AWS console screenshots on 16 Dec 2026.
  tests: {
    web: {
      title: 'I terminated a web server',
      note: 'Auto Scaling launched a replacement and the site kept loading. Target group afterwards:',
      rows: [
        ['ap-southeast-1a', 'port 80', 'healthy'],
        ['ap-southeast-1b', 'port 80', 'healthy'],
      ],
    },
    db: {
      title: 'I forced a database failover',
      note: 'Rebooted RDS with failover. Event log:',
      rows: [
        ['20:39', 'Multi-AZ instance failover started'],
        ['20:39', 'DB instance restarted'],
        ['20:40', 'The user requested a failover of the DB instance'],
        ['20:40', 'Multi-AZ instance failover completed'],
      ],
    },
  },
  next: ['Remote Terraform state in S3 with locking', 'Make Terraform wait for healthy servers', 'A dedicated app database user and deletion protection'],
};

// Newest first. `n` is the order it happened (1 = first), used for the landing animation.
export const journey = [
  {
    n: 8,
    when: 'Dec 2026',
    title: 'Built my first CI/CD pipeline',
    body: 'GitLab CI with build, test and deploy stages. Broke a commit on purpose to watch the failing test block the deploy, then reverted it.',
  },
  {
    n: 7,
    when: 'Dec 2026',
    title: 'Deployed my Terraform stack and broke it on purpose',
    body: 'Terminated a server and failed over the database. The site stayed up both times. Then I destroyed everything the same day.',
  },
  {
    n: 6,
    when: 'Dec 2026',
    title: 'First DevOps class',
    body: 'Launched EC2 with the AWS CLI, SSH with a key pair, Nginx and systemd. Lesson: if the browser times out, check the security group before the code.',
  },
  {
    n: 5,
    when: 'Oct 2026',
    title: 'AWS Certified Solutions Architect – Associate',
    body: 'SAA-C03.',
    link: { label: 'Verify on Credly', href: profile.credly },
  },
  {
    n: 4,
    when: '2025 – 2026',
    title: 'The 42 KL core curriculum',
    body: 'A shell, threads and mutexes, signals, subnetting by hand and a hardened Debian server. Peer-reviewed, no teachers, no lectures.',
  },
  {
    n: 3,
    when: 'May 2025',
    title: 'Opened a terminal for the first time',
    body: 'Joined 42 Kuala Lumpur, knowing nothing about the command line.',
  },
  {
    n: 2,
    when: 'Jan 2025',
    title: 'Microsoft Power BI Data Analyst certificate',
    body: 'Coursera.',
  },
  {
    n: 1,
    when: '2021 – 2024',
    title: 'Academic coordinator and teacher',
    body: 'SK Likas, Kota Kinabalu. I ran assessment data and deadlines, and did technical troubleshooting for staff.',
  },
];

// Grouped by how I've actually used each thing, so nobody has to guess.
export const toolbox = [
  {
    key: 'deployed',
    title: 'Deployed with',
    items: ['Terraform', 'AWS: VPC, EC2, ALB, Auto Scaling, RDS, CloudFront, Route 53, ACM, IAM, Secrets Manager, CloudWatch', 'Linux', 'Bash', 'Git'],
  },
  {
    key: 'labs',
    title: 'Practised in labs',
    items: ['Docker & Compose', 'GitLab CI', 'Nginx', 'systemd', 'Node.js', 'pytest'],
  },
  {
    key: 'school',
    title: 'Built at 42 KL',
    items: ['C', 'C++', 'Processes & signals', 'Threads', 'TCP/IP & subnetting', 'Debian hardening'],
  },
  {
    key: 'next',
    title: 'Learning next',
    items: ['Terraform remote state', 'GitHub Actions', 'Python for automation', 'Azure'],
  },
];
