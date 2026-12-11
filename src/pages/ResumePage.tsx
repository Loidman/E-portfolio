import { motion } from 'framer-motion';
import {
  Download,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Code,
  FolderGit2,
  Award,
  Github,
  Linkedin,
  ExternalLink,
} from 'lucide-react';

const BASE = import.meta.env.BASE_URL;

export function ResumePage() {
  const contactItems = [
    {
      icon: Mail,
      text: 'lukejoaquin.bernardo00@gmail.com',
      href: 'mailto:lukejoaquin.bernardo00@gmail.com',
    },
    {
      icon: Phone,
      text: '09267054651',
      href: 'tel:09267054651',
    },
    {
      icon: Linkedin,
      text: 'linkedin.com/in/luke-joaquin-bernardo',
      href: 'https://www.linkedin.com/in/luke-joaquin-bernardo',
      external: true,
    },
    {
      icon: Github,
      text: 'github.com/Loidman',
      href: 'https://github.com/Loidman',
      external: true,
    },
    {
      icon: MapPin,
      text: 'Taguig, Metro Manila, Philippines',
      span: 'md:col-span-2',
    },
  ];

  const projects = [
    {
      title: 'DecisionThree - RAG Chatbot for JRU CSE Program and Curriculum Inquiries',
      subtitle: 'ITC-C508 Deep Learning and NLP | Group project',
      year: '2026',
      bullets: [
        'Implemented and troubleshot a Python notebook integrating PDF loading, text chunking, MiniLM embeddings, Chroma retrieval, and Qwen2.5-1.5B-Instruct generation.',
        'Tested five chunk/overlap/top-k configurations using 12 benchmark questions and benchmarked matched CPU versus Tesla T4 GPU response times.',
        'Deployed the chatbot on Hugging Face Spaces and verified hosted execution and downloadable response records.',
      ],
      demoUrl: 'https://huggingface.co/spaces/loid00/decisionthree-final-project',
      demoLabel: 'huggingface.co/spaces/loid00/decisionthree-final-project',
    },
    {
      title: 'GCC Oil Database (JODI) - Crude Oil Production Monitoring',
      subtitle: 'Foundations of Business Analytics | Group project',
      year: '2026',
      bullets: [
        'Analyzed monthly crude oil production across six GCC countries in a two-member team using Python, pandas, NumPy, and Matplotlib.',
        'Evaluated reporting coverage for fair country comparisons and analyzed six- and twelve-month forecast results for dashboard reporting.',
      ],
    },
    {
      title: 'JRU ATLAS - NLP for PACUCOA Accreditation Preparedness',
      subtitle: 'Data Analyst | Capstone Thesis Project',
      year: '2026',
      bullets: [
        'Implemented and evaluated NLP-assisted evidence matching using Python, MiniLM embeddings, and cosine similarity to support PACUCOA gap analysis.',
        'Created interactive dashboards showing evidence coverage, accreditation readiness, priority gaps, and remediation-task progress.',
      ],
    },
  ];

  const skillGroups = [
    {
      category: 'Programming',
      skills: ['Python', 'JavaScript fundamentals'],
    },
    {
      category: 'Web Technologies',
      skills: ['HTML', 'CSS'],
    },
    {
      category: 'Databases',
      skills: ['SQL fundamentals', 'Oracle database tools', 'Microsoft SQL Server'],
    },
    {
      category: 'Development Tools',
      skills: ['Git', 'GitHub', 'Google Colab', 'Hugging Face Spaces'],
    },
    {
      category: 'Application Troubleshooting and Testing',
      skills: [
        'Python notebook troubleshooting',
        'Configuration testing',
        'Response-time benchmarking',
        'Deployment verification',
      ],
      span: 'md:col-span-2',
    },
    {
      category: 'Additional Project Technologies',
      skills: ['pandas', 'NumPy', 'Matplotlib', 'RAG pipelines', 'Embeddings', 'Chroma'],
      span: 'md:col-span-2',
    },
  ];

  const certifications = [
    {
      title: 'IT Specialist - Data Analytics',
      issuer: 'Certiport',
      status: 'Completion',
    },
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'AWS',
      status: 'Course completion',
    },
    {
      title: 'JavaScript Essentials 1',
      issuer: 'Cisco Networking Academy',
      status: 'Course completion',
    },
  ];

  const additionalTraining = [
    'ASEAN AI Career Readiness',
    'Wadhwani Skilling Program',
    'Cognizant GEN-AI Prompt Engineering Workshop',
    'SAP Analytics Cloud enablement session',
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            My <span className="gradient-text">Resume</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-8 leading-relaxed">
            Fourth-year IT student seeking a software development or application support internship,
            with academic experience in Python, SQL, troubleshooting, and web application deployment.
          </p>

          {/* Download Button */}
          <motion.a
            href={`${BASE}Luke_Joaquin_Bernardo_CV.pdf`}
            download="Luke_Joaquin_Bernardo_CV.pdf"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download CV
          </motion.a>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="glass-card p-8 mb-8"
        >
          <h2 className="text-2xl font-bold mb-6 text-slate-100">Contact Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {contactItems.map((item, i) => {
              const content = (
                <>
                  <item.icon className="w-5 h-5 text-sky-400 flex-shrink-0" />
                  <span className="text-slate-300 break-all">{item.text}</span>
                </>
              );

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.08 }}
                  className={item.span || ''}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-3 p-4 bg-slate-800/30 hover:bg-slate-800/50 rounded-lg border border-slate-700/30 hover:border-sky-500/50 transition-colors"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 p-4 bg-slate-800/30 rounded-lg border border-slate-700/30">
                      {content}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-sky-500/10 rounded-lg">
              <GraduationCap className="w-6 h-6 text-sky-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-100">Education</h2>
          </div>
          <div className="border-l-2 border-sky-500/30 pl-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
              <h3 className="text-xl font-bold text-slate-100">Jose Rizal University</h3>
              <span className="text-sm text-slate-400">Mandaluyong City, Metro Manila</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
              <p className="text-sky-400 font-semibold">
                Bachelor of Science in Information Technology
              </p>
              <span className="text-sm text-slate-400">Expected: 2027</span>
            </div>
            <ul className="space-y-1.5 text-slate-300 text-sm md:text-base list-disc list-inside">
              <li>
                <span className="font-semibold text-slate-200">GPA:</span> 1.7
              </li>
              <li>
                <span className="font-semibold text-slate-200">Relevant Coursework:</span> Deep
                Learning and NLP; Foundations of Business Analytics
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Academic Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-sky-500/10 rounded-lg">
              <FolderGit2 className="w-6 h-6 text-sky-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-100">Academic Projects</h2>
          </div>

          <div className="space-y-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="border-l-2 border-sky-500/30 pl-6"
              >
                <h3 className="text-lg md:text-xl font-bold text-slate-100 mb-1">
                  {project.title}
                </h3>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                  <p className="text-sky-400 text-sm font-medium">{project.subtitle}</p>
                  <span className="text-slate-400 text-sm font-mono">{project.year}</span>
                </div>
                <ul className="space-y-2 text-slate-300 text-sm md:text-base list-disc list-outside ml-4 leading-relaxed">
                  {project.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
                {project.demoUrl && (
                  <div className="mt-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-sky-400 hover:text-sky-300 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Demo: {project.demoLabel}</span>
                    </a>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-emerald-500/10 rounded-lg">
              <Code className="w-6 h-6 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-100">Technical Skills</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {skillGroups.map((group, index) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className={group.span || ''}
              >
                <h3 className="font-semibold text-slate-200 mb-3">{group.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-slate-800/50 text-slate-300 rounded-md text-sm border border-slate-700/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications and Training */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-emerald-500/10 rounded-lg">
              <Award className="w-6 h-6 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-100">Certifications and Training</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/40"
              >
                <h3 className="font-semibold text-slate-100 text-sm mb-1">{cert.title}</h3>
                <p className="text-sky-400 text-xs font-medium">{cert.issuer}</p>
                <p className="text-slate-400 text-xs mt-1">{cert.status}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-semibold text-slate-200 mb-3">Additional Training</h3>
            <div className="flex flex-wrap gap-2">
              {additionalTraining.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 bg-slate-800/50 text-slate-300 rounded-md text-sm border border-slate-700/50"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
