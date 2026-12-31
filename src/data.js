export const data = {
  name: "Iskandar Nuhu",
  title: "DevOps Engineer",
  location: "United Kingdom",
  email: "nuhu.iskandar1@gmail.com",
  phone: "+44(0) 7939-653-621",
  linkedin: "https://www.linkedin.com/in/iskandar-nuhu-66497b290/",
  github: "https://github.com/iskandar172nuhu",
  summary:
    "DevOps Engineer with experience designing, automating and supporting secure cloud infrastructure across AWS and Azure. Skilled in Infrastructure as Code, CI/CD, Kubernetes, Docker and cloud security, with hands-on experience delivering scalable, resilient and highly available platforms using Terraform, GitHub Actions and modern DevOps practices.",

  skills: [
    { category: "Cloud Platforms", items: ["AWS", "Azure"] },
    { category: "Infrastructure as Code", items: ["Terraform", "CloudFormation", "Bicep"] },
    { category: "Containers & Orchestration", items: ["Docker", "Kubernetes", "EKS", "AKS", "ECS", "Helm"] },
    { category: "CI/CD & Automation", items: ["GitHub Actions", "GitLab CI/CD", "Jenkins", "Argo CD", "Bash", "Python"] },
    { category: "Monitoring & Observability", items: ["CloudWatch", "Azure Monitor", "Grafana", "Prometheus"] },
    { category: "Networking", items: ["VPC", "Route 53", "Load Balancers", "Security Groups", "NACLs", "VPN", "DNS"] },
    { category: "Security", items: ["IAM", "RBAC", "MFA", "GitHub OIDC", "Least Privilege", "Secrets Management"] },
    { category: "Operating Systems", items: ["Linux (Ubuntu/RHEL)", "Windows Server"] },
  ],

  experience: [
    {
      role: "DevOps Engineer",
      company: "JOMACS IT",
      period: "February 2023 – Present",
      bullets: [
        "Designed and deployed AWS and Azure infrastructure using reusable Terraform modules, reducing configuration drift and enabling consistent, repeatable cloud deployments.",
        "Automated infrastructure provisioning and application delivery using GitHub Actions, Docker and Kubernetes, accelerating release cycles while reducing manual deployment effort.",
        "Strengthened cloud security by implementing IAM, RBAC, GitHub OIDC authentication and least-privilege access controls, reducing reliance on long-lived credentials.",
        "Deployed and managed containerised workloads on Amazon ECS, EKS and Azure Kubernetes Service (AKS), improving platform scalability, resilience and service availability.",
        "Built and maintained CI/CD pipelines that automated testing, infrastructure provisioning and application deployments, increasing delivery reliability.",
        "Implemented monitoring and observability using Amazon CloudWatch, Azure Monitor and Grafana, enabling proactive alerting and faster incident detection.",
        "Investigated production incidents, performed root cause analysis and implemented preventative improvements, increasing platform stability.",
      ],
    },
    {
      role: "Infrastructure Engineer",
      company: "Ghana National Fire Service",
      period: "March 2020 – February 2023",
      bullets: [
        "Managed Windows, Linux and Azure infrastructure supporting business-critical services, maintaining high availability and reliable system performance.",
        "Administered Azure resources, Active Directory, RBAC and networking services, strengthening identity management and secure access.",
        "Automated infrastructure provisioning and routine administration using Terraform and PowerShell/Bash scripting, reducing manual effort.",
        "Implemented monitoring, backup and disaster recovery processes, improving operational resilience and ensuring faster service recovery.",
        "Acted as the technical escalation point for complex infrastructure issues, performing root cause analysis and implementing long-term solutions.",
      ],
    },
    {
      role: "System Administrator",
      company: "University of Cape Coast",
      period: "April 2019 – March 2020",
      bullets: [
        "Administered Windows Server, Active Directory and Linux environments, ensuring stable and secure operation of business-critical systems.",
        "Managed user provisioning, Group Policy, permissions and endpoint security, improving identity management and compliance.",
        "Performed server patching, system hardening and preventative maintenance, reducing security vulnerabilities.",
        "Investigated and resolved infrastructure, server and desktop incidents, minimising downtime and improving end-user experience.",
      ],
    },
  ],

  certifications: [
    { name: "AWS Certified Solutions Architect – Associate", icon: "☁️" },
    { name: "Certified Kubernetes Administrator (CKA)", icon: "⎈" },
    { name: "Microsoft Azure Fundamentals (AZ-900)", icon: "🔷" },
  ],
};
