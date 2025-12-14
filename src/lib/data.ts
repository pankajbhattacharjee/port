import { Github, Globe, Linkedin, Award, Briefcase, GraduationCap, MapPin } from 'lucide-react';

export const personalData = {
  name: 'Pankaj Bhattacharjee',
  title: 'CSE Student @Brainware University',
  subtitle: 'Intern @ Infosys Springboard | Intern @ Samsung | Ex-Intern @Unified Mentor | Ex-Intern @InnoByte Service | Python, AI/ML',
  location: 'Kolkata, West Bengal, India',
  summary: `I am currently pursuing a Bachelor’s degree in Computer Science Engineering, where I have honed my skills in software development, algorithms, and data structures. My academic journey has been complemented by hands-on experience in various programming languages, including Python, Java, and C++, along with exposure to web development, databases, and cloud computing.
My passion for technology drives me to continually learn and adapt to new trends and tools in the industry. I thrive on challenges and enjoy working on projects that require creative problem-solving and innovative thinking.
During my studies, I have been involved in multiple projects, ranging from developing small-scale applications to collaborating on larger team-based projects. These experiences have not only strengthened my technical skills but also my ability to work effectively in a team, communicate complex ideas clearly, and manage time efficiently.
I am particularly interested in areas such as artificial intelligence, machine learning, and cybersecurity, and I am eager to further explore these fields through internships, research opportunities, and real-world applications.
As I continue to grow in my field, I am excited to contribute to cutting-edge projects, learn from industry professionals, and make a meaningful impact in the world of technology.`,
  keyQualifications: 'With a foundation in Computer Science Engineering, I have cultivated a strong skill set in software development, algorithms, and data structures. My experience spans multiple programming languages including Python, Java, and C++, and extends to practical applications in web development, databases, and cloud computing. I am passionate about technology and have a keen interest in artificial intelligence, machine learning, and cybersecurity.',
  contact: {
    location: 'Kolkata',
    links: [
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/pankajbhattacharjee-475b86325',
        icon: Linkedin,
      },
      {
        name: 'GitHub',
        url: 'https://github.com/pankajbhattacharjee',
        icon: Github,
      },
      {
        name: 'Portfolio',
        url: 'https://pankajbhattacharjee.github.io/portfolio/',
        icon: Globe,
      },
    ],
  },
};

export const skills = {
  top: ['Artificial Intelligence (AI)', 'Machine Learning', 'Data Preprocessing'],
  other: ['Python', 'Java', 'C++', 'Web Development', 'Databases', 'Cloud Computing', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
};

export const certifications = [
  {
    name: 'Artifical Intelligence Primer',
    issuer: 'Infosys',
  },
  {
    name: 'Introduction to Artificial Intelligence',
    issuer: 'Infosys',
  },
  {
    name: 'Computer Vision 101',
    issuer: 'Infosys',
  },
  {
    name: 'Introduction to Open AI GPT Models',
    issuer: 'Infosys',
  },
  {
    name: 'Introduction to Natural Language Processing',
    issuer: 'Infosys',
  },
];

export const experience = [
    {
        role: 'Artificial Intelligence Intern',
        company: 'Infosys Springboard',
        period: 'September 2025 - Present',
        duration: '3 months',
        description: 'Participating in industry-level training and real-world projects. Learning advanced AI/ML tools and software development practices.',
    },
    {
        role: 'Artificial Intelligence Intern',
        company: 'Samsung Innovation Campus',
        period: 'September 2025 - November 2025',
        duration: '3 months',
        description: 'Gained expertise in AI through hands-on projects and advanced training modules provided by Samsung.',
    },
    {
        role: 'Python Developer Intern',
        company: 'InnoByte Services',
        period: 'July 2025 - August 2025',
        duration: '2 months',
        description: 'During my internship at InnoByte Services, I had the opportunity to work on Python development projects that helped me strengthen my problem-solving, coding, and collaboration skills. This experience has boosted my confidence to take on new challenges in the field of software development.',
    },
    {
        role: 'Machine Learning Intern',
        company: 'Unified Mentor Private Limited',
        period: 'April 2025 - May 2025',
        duration: '2 months',
        description: 'Worked as a Machine Learning Intern, where I gained hands-on experience with Python-based ML models. My responsibilities included data preprocessing, model training and evaluation using libraries such as Pandas, NumPy, Scikit-learn, and Matplotlib. Successfully completed assigned projects and demonstrated consistency and dedication throughout the internship.',
    },
];

export const education = [
    {
        institution: 'Brainware University',
        degree: 'Bachelor’s degree in Computer Science Engineering',
        period: '2023 - Present',
    },
    {
        institution: 'Kashiram das institute',
        degree: 'High school/Higher secondary certificate programs',
        period: 'Completed',
    },
];

export const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#certifications', label: 'Certifications' },
    { href: '#education', label: 'Education' },
];
