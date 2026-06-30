/* ─────────────────────────────────────────────────────────────
   data.js — All portfolio content lives here.
   Edit this file to update projects, certs, and skills.
   ───────────────────────────────────────────────────────────── */

const DATA = {

  projects: [
    {
      num: '01',
      tag: 'Machine Learning · Cybersecurity',
      title: 'QR Phishing Detector',
      desc: 'Heuristic-based + ML model that detects malicious QR codes in real time. Presented at the Malaysia Cyberpsychology Symposium 2026 (APU).',
      linkText: 'View Project',
      link: 'https://quishing-detector-mu.vercel.app',
      img: 'previews/QuishingDetector.png',          // paste a screenshot filename or URL here, e.g. 'previews/qr-detector.png'
      featured: true
    },
    {
      num: '02',
      tag: 'Cloud · AI · AWS',
      title: 'AWS CendekiAwan 2026',
      desc: 'Native AI cloud application built for the AWS CendekiAwan 2026 competition. Achieved Top 20 Finalist out of national entries.',
      linkText: 'View Project',
      link: 'https://my-wealth-v2.vercel.app',
      img: 'previews/MyWealth.png'           // paste a screenshot filename or URL here
    },
    {
      num: '03',
      tag: 'Hackathon · AI · GCP',
      title: 'Build-With-AI Powered by Google 24 Hackathon Challenge',
      desc: 'Participated in the Build With AI 2026 Hackathon hosted by Google, building an AI-powered solution on Google Cloud Platform.',
      linkText: 'View Project',
      link: 'https://crative-lime.vercel.app',
      img: 'previews/Crative.png'           // paste a screenshot filename or URL here
    },
    {
      num: '04',
      tag: 'Hackathon · Front-End',
      title: "Innocation's Tech For All",
      desc: 'Honorable Mention (Top 5 Finalist) at Innocation\'s Tech For All hackathon on Devpost. Delivered a front-end solution with strong UX.',
      linkText: 'View on Devpost',
      link: 'https://spaceyapp.vercel.app/',
      img: 'previews/Spacey.png'           // paste a screenshot filename or URL here
    }
  ],

  skills: [
    {
      group: 'Cloud &amp; DevOps',
      tags: ['AWS EC2', 'Amazon S3', 'Amazon RDS', 'DynamoDB', 'Amazon VPC', 'Google Cloud Platform', 'Cloud-Native Architecture']
    },
    {
      group: 'Networking',
      tags: ['VLAN', 'OSPF', 'Spanning Tree Protocol', 'EtherChannel', 'DHCP Snooping', 'FHRP', 'WLANs', 'IPv4 / IPv6', 'VLSM', 'TCP/IP']
    },
    {
      group: 'Web Development',
      tags: ['Responsive Web Design', 'WordPress', 'Web Analytics', 'Web Content Writing', 'Front-End Design', 'System Testing', 'MessageBird']
    },
    {
      group: 'AI &amp; Security',
      tags: ['Machine Learning', 'Heuristic Analysis', 'AI Application Development', 'Cyber Forensics', 'QR Phishing Detection']
    }
  ],

  certifications: [
    {
      num: '01',
      title: 'AWS CendekiAwan 2026 — Top 20 Finalist',
      issuer: 'AWS Student Builder Group at APU',
      date: 'Jun 2026',
      skills: ['Project Planning', 'Vibe Coding', 'Cloud Computing', 'Presentation Skills', 'Project Management', 'System Development', 'Amazon Web Services'],
      link: 'images/CendekiAwan - Competition (Finalist Round) - Achievement - 014.png',
      img:  'images/CendekiAwan - Competition (Finalist Round) - Achievement - 014.png'
    },
    {
      num: '02',
      title: 'AI Marathon 2026 Hackathon — Participant',
      issuer: 'Asia Pacific University (APU/APIIT)',
      date: 'Jun 2026',
      skills: ['Project Planning', 'Vibe Coding', 'Artificial Intelligence', 'Google Cloud Platform'],
      link: 'AIC.jpeg',
      img:  'images/AIC.jpeg'
    },
    {
      num: '03',
      title: 'Malaysia Cyberpsychology Symposium — Presenter',
      issuer: 'Asia Pacific University (APU/APIIT)',
      date: 'Jun 2026',
      skills: ['Client Presentation', 'Machine Learning', 'Heuristic Analysis', 'Poster Design', 'Web Hosting', 'Interactive Presentation'],
      link: 'images/CyberPsychology.jpg',
      img:  'images/CyberPsychology.jpg'
    },
    {
      num: '04',
      title: 'AWS Cloud Architecture (Trained)',
      issuer: 'Amazon Web Services Training and Certification',
      date: 'May 2026',
      skills: ['Amazon EC2', 'Amazon S3', 'Cloud-Native Architecture', 'Amazon RDS', 'Amazon DynamoDB', 'Amazon VPC'],
      link: 'images/aws-academy-graduate-cloud-architecting-training-ba.png',
      img:  'images/aws-academy-graduate-cloud-architecting-training-ba.png'
    },
    {
      num: '05',
      title: 'CCNA: Switching, Routing & Wireless Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'Jan 2025',
      skills: ['VLAN', 'Spanning Tree Protocol', 'EtherChannel', 'OSPF', 'Network Topology Design', 'DHCP Snooping', 'FHRP', 'WLANs'],
      link: 'images/ccna-switching-routing-and-wireless-essentials.1.png',
      img:  'images/ccna-switching-routing-and-wireless-essentials.1.png'
    },
    {
      num: '06',
      title: 'CCNA: Introduction to Networks',
      issuer: 'Cisco Networking Academy',
      date: 'Feb 2024',
      skills: ['IPv4 & IPv6 Addressing', 'Routing', 'OSI Model', 'TCP/IP', 'Subnetting (VLSM)'],
      link: 'images/ccna-introduction-to-networks.png',
      img:  'images/ccna-introduction-to-networks.png'
    },
    {
      num: '07',
      title: "Honorable Mention — Innocation's Tech For All (Top 5 Finalist)",
      issuer: 'Devpost',
      date: 'May 2024',
      skills: ['Project Planning', 'Presentation Skills', 'Front-End Design'],
      link: 'images/Devpost.png',
      img:  'images/Devpost.png'
    }
  ],

  contact: [
    { label: 'Email',    value: 'lee.wj041018@gmail.com', href: 'mailto:lee.wj041018@gmail.com' },
    { label: 'LinkedIn', value: 'linkedin.com/in/lwj0410', href: 'https://www.linkedin.com/in/lwj0410/', target: '_blank' },
    { label: 'Phone',    value: '011-12171018', href: 'tel:01112171018' },
    { label: 'GitHub',   value: 'weijielee04', href: 'https://github.com/weijielee04', target: '_blank' }
  ]

};
