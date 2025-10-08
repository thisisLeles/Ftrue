import type { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 1,
    title: 'Comprehensive Security for FinTech',
    description: 'Developed a multi-layered security architecture for a rising FinTech platform, ensuring compliance and customer trust.',
    imageUrl: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
    wide: false,
    overview: 'A fast-growing FinTech startup needed to build a robust security foundation to protect sensitive financial data, meet stringent regulatory requirements (like PCI DSS), and build trust with its user base. We were tasked with designing and implementing a comprehensive security strategy from the ground up.',
    challenge: 'The primary challenge was to create a security infrastructure that was both highly secure and scalable, without hindering the rapid development and deployment cycles essential for a startup. The platform handled thousands of transactions daily, making it a high-value target for attackers.',
    solution: 'Our solution involved a multi-faceted approach. We conducted a thorough risk assessment, implemented a secure software development lifecycle (SSDLC), deployed advanced network security controls including WAF and IDS/IPS, and enforced strict access control policies. We also performed regular penetration testing to identify and remediate vulnerabilities proactively.',
    results: [
      'Achieved 100% PCI DSS compliance within 6 months.',
      'Reduced critical vulnerabilities by 95% in the first year.',
      'Zero security incidents reported since implementation.',
      'Increased customer trust, contributing to a 40% growth in user acquisition.'
    ],
    technologies: ['AWS Security Hub', 'WAF', 'IAM', 'Penetration Testing', 'SAST/DAST', 'PCI DSS']
  },
  {
    id: 2,
    title: 'Threat Detection & Response',
    description: 'Implemented a 24/7 Security Operations Center (SOC) with real-time threat detection for a major e-commerce platform.',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
    wide: true,
    overview: 'A leading e-commerce retailer with millions of daily visitors was facing an increasing number of sophisticated cyber threats, including DDoS attacks and credential stuffing. Their existing security measures were reactive and unable to provide the real-time visibility needed to effectively counter these threats.',
    challenge: 'The challenge was to build and integrate a Security Operations Center (SOC) that could provide 24/7 monitoring, real-time threat detection, and rapid incident response without impacting the performance and availability of the high-traffic e-commerce site.',
    solution: 'We deployed a state-of-the-art SIEM solution, integrating log data from across their entire infrastructure. Our team of security analysts provided round-the-clock monitoring, developing custom detection rules and automated response playbooks. We established a clear incident response plan and conducted regular drills to ensure readiness.',
    results: [
      'Reduced mean time to detect (MTTD) threats from hours to minutes.',
      'Successfully mitigated over 15 major DDoS attacks with zero downtime.',
      'Automated response actions handled 80% of common security alerts, freeing up analyst time.',
      'Provided actionable intelligence that led to the discovery of a major fraud ring.'
    ],
    technologies: ['SIEM', 'SOAR', 'DDoS Mitigation', 'Endpoint Detection & Response (EDR)', 'Threat Intelligence Feeds']
  },
  {
    id: 3,
    title: 'Data Loss Prevention',
    description: 'Designed and deployed a comprehensive Data Loss Prevention (DLP) strategy for a large healthcare provider.',
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80',
    wide: true,
    overview: 'A multi-hospital healthcare provider needed to protect sensitive patient data (ePHI) and ensure HIPAA compliance. They were concerned about accidental data leaks through email, cloud storage, and removable media, as well as intentional data theft.',
    challenge: 'The main hurdle was to implement a DLP solution that could accurately identify and protect ePHI across a complex network of endpoints, servers, and cloud applications, without disrupting the critical workflows of doctors and hospital staff.',
    solution: 'We performed a thorough data discovery and classification project to identify where sensitive data resided. We then deployed a network, endpoint, and cloud DLP solution with policies tailored to HIPAA requirements. This included monitoring and blocking unauthorized data transfers, encrypting sensitive files, and providing user-friendly alerts and training.',
    results: [
      'Blocked over 10,000 potential HIPAA policy violations in the first quarter.',
      'Provided full visibility into how sensitive data was being used and transferred.',
      'Passed a HIPAA compliance audit with no findings related to data security.',
      'Increased employee awareness of data handling policies through targeted training.'
    ],
    technologies: ['Data Loss Prevention (DLP)', 'Data Classification', 'Endpoint Security', 'Cloud Access Security Broker (CASB)', 'HIPAA Compliance']
  },
   {
    id: 4,
    title: 'Data Privacy & Compliance',
    description: 'Guided a multinational corporation through the complex process of achieving GDPR and CCPA compliance.',
    imageUrl: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1032&q=80',
    wide: false,
    overview: 'A global B2C company with customers in Europe and California needed to ensure its data handling practices were compliant with both GDPR and CCPA. They lacked the internal expertise to navigate the legal and technical complexities of these regulations.',
    challenge: 'The project required a coordinated effort across legal, IT, and marketing departments to map all personal data flows, revise privacy policies, implement technical controls for data subject rights (like the right to erasure), and train employees on the new requirements.',
    solution: 'Our team of privacy experts and security engineers conducted a comprehensive data protection impact assessment (DPIA). We helped them rewrite their privacy notices, implement a consent management platform, and develop a process for handling data subject access requests (DSARs). We also configured their systems to support data minimization and purpose limitation principles.',
    results: [
      'Achieved full GDPR and CCPA compliance, avoiding potentially massive fines.',
      'Streamlined the process for handling over 500 DSARs per month.',
      'Enhanced transparency and trust with customers, leading to higher brand loyalty.',
      'Embedded a "privacy by design" culture within the organization.'
    ],
    technologies: ['GDPR', 'CCPA', 'Data Mapping', 'Consent Management Platform (CMP)', 'Data Subject Access Request (DSAR) Automation']
  },
];
