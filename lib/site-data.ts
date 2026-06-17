export const resumeHref = '/resume.pdf'

export const personalInfo = {
  name: 'Pappu Sreeraaz',
  firstName: 'Pappu',
  lastName: 'Sreeraaz',
  role:
    'AI/ML Developer | Full Stack Developer | Computer Science Engineering Student',
  tagline: 'Architecting the Future of Intelligence',
  location: 'Madanapalle, Annamayya District, Andhra Pradesh',
  email: 'sreeraaz712@gmail.com',
  collegeEmail: '23691A31G5@mits.ac.in',
  phone: '8919171164',
  phoneHref: 'tel:+918919171164',
  linkedin: 'https://linkedin.com/in/sreeraaz-pappu',
  github: 'https://github.com/sreeraaz-Pappu',
  linkedinLabel: 'linkedin.com/in/sreeraaz-pappu',
  githubLabel: 'github.com/sreeraaz-Pappu',
  intro:
    'Computer Science Engineering student focused on AI/ML, computer vision, full-stack development, and human-AI interface design.',
  about:
    'Computer Science Engineering student with practical experience in software development and project-based learning. Skilled in building web applications and working on innovative technology solutions. Eager to learn, contribute, and grow in a professional environment.',
}

export const heroMetrics = [
  { value: '87.85%', label: 'Model Accuracy' },
  { value: '250', label: 'Sign Classes' },
  { value: '3+', label: 'Real-World Projects' },
]

export const education = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    school: 'Madanapalle Institute of Technology & Science',
    score: 'CGPA: 7.97',
    period: '2023 - 2027',
  },
  {
    degree: 'Intermediate (MPC)',
    school: 'Venkat Reddy Siddhartha Junior College',
    score: 'Percentage: 90.3%',
    period: '2021 - 2023',
  },
  {
    degree: 'Matriculation',
    school: 'Sri Chaitanya Techno School',
    score: 'Percentage: 100%',
    period: '2020 - 2021',
  },
]

export const skills = [
  {
    title: 'Programming Languages',
    skills: ['C', 'Java', 'Python', 'JavaScript'],
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    title: 'Web Technologies',
    skills: ['HTML', 'CSS', 'Node.js', 'Express.js'],
  },
  {
    title: 'Machine Learning & AI',
    skills: [
      'TensorFlow',
      'Keras',
      'OpenCV',
      'MediaPipe',
      'Scikit-learn',
      'NumPy',
      'Pandas',
    ],
  },
]

export type Project = {
  title: string
  role: string
  duration: string
  description: string
  badges: string[]
  category: 'AI/ML' | 'Full Stack' | 'Web'
  image: string
  sourceUrl: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    title: 'Real-Time ASL Sign Language Recognition',
    role: 'AI/ML Developer',
    duration: '05/2026 - 06/2026',
    description:
      'Recruiter-ready computer vision project for real-time American Sign Language recognition using MediaPipe and deep learning trained on 250 sign classes. Achieved 87.85% test accuracy with CNN-BiGRU and LSTM-Transformer architectures, plus integrated Text-to-Speech and Speech-to-Text for two-way communication.',
    badges: ['Python', 'TensorFlow', 'OpenCV', 'MediaPipe', 'CNN-BiGRU'],
    category: 'AI/ML',
    image: '/projects/asl-recognition.png',
    sourceUrl: 'https://github.com/sreeraaz-Pappu',
  },
  {
    title: 'Online Examination Platform',
    role: 'Full Stack Developer',
    duration: '01/2026 - 02/2026',
    description:
      'Secure online examination platform built with Node.js, Express.js, and MongoDB. Implemented anti-cheat monitoring, auto-submission, and an admin dashboard. Deployed on Render with candidate monitoring and result analytics.',
    badges: ['Node.js', 'Express.js', 'MongoDB', 'Render'],
    category: 'Full Stack',
    image: '/projects/exam-platform.png',
    sourceUrl: 'https://github.com/sreeraaz-Pappu',
  },
  {
    title: 'Water Intake Predictor',
    role: 'Developer',
    duration: '07/2025 - 08/2025',
    description:
      'Web application that generates personalized daily water intake recommendations based on user inputs. Built during an AI/ML Internship at Saredufy Web Plus Academy.',
    badges: ['Python', 'HTML', 'CSS', 'JavaScript'],
    category: 'Web',
    image: '/projects/water-predictor.png',
    sourceUrl: 'https://github.com/sreeraaz-Pappu',
  },
]

export const certificates = [
  {
    title: 'Data Science for Beginners',
    description:
      'Fundamental accreditation in statistical analysis and data modeling structures.',
    icon: 'graduation',
  },
  {
    title: 'Google Cloud Skill Badge - NLP',
    description:
      "Validated competency in Google Cloud's Natural Language Processing for sentiment analysis.",
    icon: 'cloud',
  },
  {
    title: 'AI/ML Intern - Saredufy Web Plus',
    description:
      'Practical experience implementing production-ready ML modules during internship.',
    icon: 'badge',
  },
]

export const achievements = [
  {
    title: 'Team Lead - AURA 2K26',
    description:
      'Team Lead & Event Coordinator overseeing complex logistical frameworks for a National Level Technical Symposium.',
    icon: 'users',
  },
  {
    title: 'Event Operations',
    description:
      'Conducted examination activities and coordinated participant management across technical events.',
    icon: 'clipboard',
  },
  {
    title: 'National Hackathon 2025',
    description:
      'Participant in the 2025 National-Level Hackathon, delivering innovative software solutions under strict deadlines.',
    icon: 'rocket',
  },
  {
    title: 'National Conference 2025',
    description:
      'Participated in the 2025 National-Level Conference discussing emerging AI trends and future directions.',
    icon: 'presentation',
  },
]
