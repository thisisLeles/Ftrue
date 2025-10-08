
import type { Course } from '../types';

export const coursesData: Course[] = [
  {
    id: 1,
    title: 'Introduction to Ethical Hacking',
    description: 'Learn the fundamentals of ethical hacking and penetration testing in this beginner-friendly course.',
    longDescription: 'This course provides a comprehensive introduction to the principles and techniques of ethical hacking. Students will learn to think like an attacker to identify and exploit vulnerabilities in systems and networks, and how to properly document their findings. This is a hands-on course with labs designed to simulate real-world scenarios.',
    instructor: {
        name: 'Jane Doe',
        image: 'https://i.pravatar.cc/150?u=jane-doe',
        bio: 'Jane is a certified ethical hacker (CEH) with over 10 years of experience in penetration testing and security research. She has helped Fortune 500 companies secure their infrastructure and is a regular speaker at major cybersecurity conferences.'
    },
    duration: '8 Weeks',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
    price: 49.99,
    whatYoullLearn: [
        'The core concepts of ethical hacking and penetration testing.',
        'How to perform reconnaissance and gather intelligence on a target.',
        'Common web application vulnerabilities like SQL injection and XSS.',
        'Network scanning and enumeration techniques.',
        'How to use popular hacking tools like Metasploit and Nmap.',
        'The basics of writing a professional penetration testing report.'
    ],
    prerequisites: ['Basic understanding of networking (TCP/IP).', 'Familiarity with Windows and Linux operating systems.', 'No prior security experience required.'],
    curriculum: [
      { id: 'eth-hack-mod-1', title: 'Module 1: Introduction to Ethical Hacking', lessons: ['Defining Ethical Hacking', 'Hacking Methodologies', 'Legal and Ethical Considerations'] },
      { id: 'eth-hack-mod-2', title: 'Module 2: Reconnaissance and Footprinting', lessons: ['Passive vs. Active Reconnaissance', 'Using Google Hacking Database', 'Whois and DNS Enumeration'] },
      { id: 'eth-hack-mod-3', title: 'Module 3: Scanning Networks', lessons: ['Introduction to Nmap', 'Port Scanning Techniques', 'Vulnerability Scanning with Nessus'] },
      { id: 'eth-hack-mod-4', title: 'Module 4: Web Application Hacking', lessons: ['SQL Injection (SQLi)', 'Cross-Site Scripting (XSS)', 'File Inclusion Vulnerabilities'] },
      { id: 'eth-hack-mod-5', title: 'Module 5: System Hacking', lessons: ['Gaining Access with Metasploit', 'Password Cracking Techniques', 'Privilege Escalation'] },
    ]
  },
  {
    id: 2,
    title: 'Advanced Network Security',
    description: 'Dive deep into network security protocols, firewalls, and intrusion detection systems.',
    longDescription: 'Secure modern networks against sophisticated attacks. This course covers advanced topics including firewall configuration, intrusion detection and prevention systems (IDS/IPS), virtual private networks (VPNs), and wireless network security. Students will gain practical experience in designing and defending complex network architectures.',
    instructor: {
        name: 'John Smith',
        image: 'https://i.pravatar.cc/150?u=john-smith',
        bio: 'John is a network security architect with over 15 years of experience designing and managing secure enterprise networks. He holds CISSP and CCIE Security certifications and specializes in firewall and IDS/IPS technologies.'
    },
    duration: '12 Weeks',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
    price: 99.99,
    whatYoullLearn: [
        'Advanced TCP/IP concepts and protocol analysis.',
        'How to configure and manage next-generation firewalls (NGFW).',
        'Implementing and tuning Intrusion Detection/Prevention Systems.',
        'The differences between various VPN technologies (IPsec, SSL).',
        'Securing wireless networks with WPA3 and 802.1X.',
        'Principles of network segmentation and zero-trust architecture.'
    ],
    prerequisites: ['Solid understanding of networking fundamentals (CCNA level).', 'Experience with command-line interfaces.', 'Basic knowledge of cybersecurity concepts.'],
    curriculum: [
      { id: 'net-sec-mod-1', title: 'Module 1: Deep Dive into TCP/IP', lessons: ['Packet Analysis with Wireshark', 'Common Protocol Exploits', 'IPv6 Security'] },
      { id: 'net-sec-mod-2', title: 'Module 2: Next-Generation Firewalls', lessons: ['Stateful vs. Stateless Firewalls', 'Application Control and User ID', 'Policy Configuration Best Practices'] },
      { id: 'net-sec-mod-3', title: 'Module 3: Intrusion Detection and Prevention', lessons: ['Signature-based vs. Anomaly-based Detection', 'Tuning IDS/IPS for Low False Positives', 'Honeypots and Deception Technology'] },
      { id: 'net-sec-mod-4', title: 'Module 4: Virtual Private Networks (VPNs)', lessons: ['IPsec Tunnel and Transport Mode', 'SSL VPNs for Remote Access', 'Site-to-Site VPN Configuration'] },
      { id: 'net-sec-mod-5', title: 'Module 5: Wireless Network Security', lessons: ['WPA3 and Opportunistic Wireless Encryption', 'RADIUS and 802.1X Authentication', 'Wireless Intrusion Prevention Systems (WIPS)'] },
    ]
  },
  {
    id: 3,
    title: 'Cloud Security Fundamentals',
    description: 'Secure your cloud infrastructure on AWS, Azure, and GCP with industry best practices.',
    longDescription: 'As organizations move to the cloud, securing cloud environments has become a critical skill. This course covers the fundamentals of cloud security across the three major providers: AWS, Azure, and Google Cloud Platform. Topics include identity and access management (IAM), network security in the cloud, data protection, and serverless security.',
    instructor: {
        name: 'Alex Johnson',
        image: 'https://i.pravatar.cc/150?u=alex-johnson',
        bio: 'Alex is a certified cloud security professional with expertise in multi-cloud environments. Alex helps organizations migrate to the cloud securely and has designed security architectures for numerous large-scale cloud deployments.'
    },
    duration: '6 Weeks',
    imageUrl: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
    price: 79.99,
    whatYoullLearn: [
        'The Shared Responsibility Model in the cloud.',
        'Best practices for Identity and Access Management (IAM).',
        'How to configure Virtual Private Clouds (VPCs) and Network Security Groups (NSGs).',
        'Encrypting data at rest and in transit in the cloud.',
        'Understanding serverless security risks (e.g., AWS Lambda).',
        'Using cloud-native security monitoring and logging tools.'
    ],
    prerequisites: ['Basic understanding of cloud computing concepts.', 'Familiarity with at least one major cloud provider is helpful but not required.'],
    curriculum: [
      { id: 'cloud-sec-mod-1', title: 'Module 1: Cloud Security Concepts', lessons: ['Shared Responsibility Model', 'Cloud Service Models (IaaS, PaaS, SaaS)', 'Cloud Security Challenges'] },
      { id: 'cloud-sec-mod-2', title: 'Module 2: Identity and Access Management (IAM)', lessons: ['Users, Groups, Roles, and Policies', 'Multi-Factor Authentication (MFA)', 'Principle of Least Privilege'] },
      { id: 'cloud-sec-mod-3', title: 'Module 3: Cloud Network Security', lessons: ['Virtual Private Clouds (VPCs)', 'Security Groups and Network ACLs', 'Cloud Firewalls and WAFs'] },
      { id: 'cloud-sec-mod-4', title: 'Module 4: Data Protection in the Cloud', lessons: ['Encryption at Rest (S3, EBS)', 'Encryption in Transit (TLS)', 'Key Management Services (KMS)'] },
      { id: 'cloud-sec-mod-5', title: 'Module 5: Logging and Monitoring', lessons: ['AWS CloudTrail and CloudWatch', 'Azure Monitor', 'Google Cloud Logging'] },
    ]
  },
  {
    id: 4,
    title: 'Malware Analysis and Reverse Engineering',
    description: 'Understand how malware works and learn the techniques to analyze and reverse engineer it.',
    longDescription: 'Go behind the scenes of cyber attacks in this advanced course on malware analysis. You will learn how to safely analyze malicious software in a controlled lab environment. This course covers static and dynamic analysis techniques, code disassembly, and memory forensics to understand the behavior and purpose of malware samples like viruses, worms, and ransomware.',
    instructor: {
        name: 'Emily White',
        image: 'https://i.pravatar.cc/150?u=emily-white',
        bio: 'Emily is a malware researcher and reverse engineer who has spent her career dissecting the most sophisticated cyber threats. She works for a leading threat intelligence company and has contributed to the takedown of several major botnets.'
    },
    duration: '16 Weeks',
    imageUrl: 'https://images.unsplash.com/photo-1583569527289-67d0b13803a0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
    price: 129.99,
    whatYoullLearn: [
        'How to set up a safe and isolated lab environment for malware analysis.',
        'Techniques for static analysis without executing the malware.',
        'How to perform dynamic analysis to observe malware behavior.',
        'The basics of x86 assembly language for reverse engineering.',
        'Using a debugger to step through malicious code.',
        'How to unpack and deobfuscate malware samples.'
    ],
    prerequisites: ['Strong understanding of computer architecture and operating systems.', 'Proficiency in a scripting language like Python.', 'Experience with assembly language is recommended.'],
    curriculum: [
      { id: 'malware-mod-1', title: 'Module 1: Setting Up Your Analysis Lab', lessons: ['Virtualization with VMware/VirtualBox', 'Essential Analysis Tools', 'Network Isolation and Safety'] },
      { id: 'malware-mod-2', title: 'Module 2: Static Analysis', lessons: ['Analyzing PE Headers', 'Extracting Strings and Indicators', 'Introduction to Disassemblers (IDA Pro/Ghidra)'] },
      { id: 'malware-mod-3', title: 'Module 3: Dynamic Analysis', lessons: ['Monitoring with Process Monitor and Wireshark', 'Understanding API Calls', 'Behavioral Sandboxing'] },
      { id: 'malware-mod-4', title: 'Module 4: Introduction to Reverse Engineering', lessons: ['x86 Assembly Language Basics', 'Using a Debugger (x64dbg)', 'Stepping Through Code and Setting Breakpoints'] },
      // FIX: Corrected invalid property '_id:_id' to 'id' to match the Module type.
      { id: 'malware-mod-5', title: 'Module 5: Advanced Techniques', lessons: ['Unpacking Packed Executables', 'Deobfuscating Malicious Scripts', 'Writing Yara Rules for Detection'] },
    ]
  },
];