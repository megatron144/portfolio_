import { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useGitHub } from '../../hooks/useGitHub';
import styles from './Projects.module.css';

const LANG_COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  'C++': '#f34b7d',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
};

const PROJECTS = [
  {
    emoji: '/traceops-logo.svg',
    gradient: 'linear-gradient(135deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.04))',
    title: 'TraceOps',
    subtitle: 'Hybrid Agentic RAG & Incident Triage Copilot',
    desc: 'Self-corrective agentic RAG pipeline combining MongoDB Atlas vector + BM25 search with Reciprocal Rank Fusion (RRF), LangGraph grading/routing, and Tavily web search fallback. Streams step-by-step trace events via SSE, handles async ingestion and caching with Redis/arq, and automates multi-service testing and containerized deployments via GitHub Actions CI/CD workflows.',
    tech: ['FastAPI', 'LangGraph', 'MongoDB Atlas', 'Redis', 'React', 'TypeScript', 'Docker', 'CI/CD', 'GitHub Actions', 'SSE', 'arq', 'Tavily'],
    live: 'https://trace-ops-mu.vercel.app',
    code: 'https://github.com/megatron144/TraceOps',
  },
  {
    emoji: '/codeaudit-logo.svg',
    gradient: 'linear-gradient(135deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.04))',
    title: 'CodeAudit',
    subtitle: 'Real-Time AI-Powered Code Review & Repository Analysis Platform',
    desc: 'Stateless, real-time GitHub repository analysis platform combining Google Gemini code reviews with CWE detection, WebSocket streaming, and an asynchronous BullMQ + Redis pipeline with isolated Docker sandboxes for secure code execution.',
    tech: ['React', 'Node.js', 'Express', 'Gemini', 'Docker', 'Redis', 'MongoDB', 'BullMQ', 'WebSockets'],
    live: 'https://code-audit-megatron144s-projects.vercel.app',
    code: 'https://github.com/megatron144/CodeAudit',
  },
  {
    emoji: '/cptracker-logo.svg',
    gradient: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.04))',
    title: 'CP-Tracker',
    subtitle: 'Unified Competitive Programming Stats Dashboard & Public Profile Platform',
    desc: 'Full-stack dashboard aggregating competitive programming stats across LeetCode, Codeforces, CodeChef, AtCoder, and GeeksforGeeks into a single unified view. Features zero-OAuth handle verification and a 6-hour cron sync service with anomaly detection.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Cheerio', 'REST APIs', 'WebSockets'],
    live: 'https://cp-tracker-indol.vercel.app',
    code: 'https://github.com/megatron144/CP-Tracker',
  },
  {
    emoji: '/aitask-logo.svg',
    gradient: 'linear-gradient(135deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.03))',
    title: 'AI Task Manager',
    subtitle: 'Full-Stack Intelligent Autonomous Task & Project Management Application',
    desc: 'Autonomous goal decomposition into structured milestones and subtasks. Features an NLP-driven Command Palette (Cmd+K), drag-and-drop Kanban board, 4-quadrant Eisenhower Matrix, and Pomodoro focus engine with Web Audio API sound synthesis.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'NLP', 'Kanban', 'Web Audio API'],
    live: 'https://ai-task-manager-kappa-two.vercel.app',
    code: 'https://github.com/Megatron144/AI-Task-Manager',
  },
  {
    emoji: '/algoviz-logo.svg',
    gradient: 'linear-gradient(135deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.04))',
    title: 'Algorithm Visualizer',
    subtitle: 'Interactive DSA & Algorithm Visualizer',
    desc: 'Interactive visualizations for sorting, graph traversal, and dynamic programming algorithms with real-time speed controls and step execution built with HTML Canvas.',
    tech: ['JavaScript', 'HTML5 Canvas', 'CSS3', 'Algorithms', 'Data Structures'],
    live: 'https://algo-viz-interactive-dsa-visualizer.vercel.app',
    code: 'https://github.com/Megatron144/AlgoViz-Interactive-DSA-Visualizer',
  },
];

function ProjectCard({ emoji, gradient, title, subtitle, desc, tech, live, code, delay }) {
  const ref = useScrollReveal();
  const isImage = typeof emoji === 'string' && (emoji.startsWith('/') || emoji.endsWith('.svg') || emoji.endsWith('.png'));

  return (
    <article className={`${styles.card} reveal reveal-delay-${delay}`} ref={ref}>
      <div className={styles.cardHeader} style={{ background: gradient }}>
        {isImage ? (
          <img src={emoji} alt={title} className={styles.cardHeaderImg} />
        ) : (
          emoji
        )}
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        {subtitle && <div className={styles.projectSubtitle}>{subtitle}</div>}
        <p className={styles.desc}>{desc}</p>
        <div className={styles.tech}>
          {tech.map(t => <span key={t} className={styles.pill}>{t}</span>)}
        </div>
        <div className={styles.links}>
          {live && live !== '#' && (
            <a href={live} target="_blank" rel="noopener noreferrer" className={`${styles.link} ${styles.primary}`}>Live Demo</a>
          )}
          <a href={code} target="_blank" rel="noopener noreferrer" className={`${styles.link} ${styles.secondary}`}>GitHub</a>
        </div>
      </div>
    </article>
  );
}

function RepoCard({ repo, delay }) {
  const ref = useScrollReveal();
  const langColor = LANG_COLORS[repo.language] || 'var(--accent-cyan)';

  return (
    <article className={`${styles.card} reveal reveal-delay-${delay}`} ref={ref}>
      <div className={styles.body}>
        <div className={styles.repoTop}>
          <span className={styles.repoIcon}>📁</span>
          <span className={styles.pill}>{repo.language || 'Code'}</span>
        </div>
        <h3 className={styles.title}>{repo.name}</h3>
        <p className={styles.desc}>
          {repo.description || 'Public repository by Aditya Raj on GitHub.'}
        </p>

        <div className={styles.repoMeta}>
          {repo.language && (
            <span className={styles.langPill}>
              <span className={styles.langDot} style={{ background: langColor }} />
              {repo.language}
            </span>
          )}
          <span>⭐ {repo.stargazers_count}</span>
          <span>⑂ {repo.forks_count}</span>
        </div>

        <div className={styles.links}>
          {repo.homepage && (
            <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className={`${styles.link} ${styles.primary}`}>
              Live Demo
            </a>
          )}
          <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className={`${styles.link} ${styles.secondary}`}>
            View Repo
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState('featured');
  const { repos } = useGitHub('Megatron144');

  return (
    <section id="projects" className={styles.section} aria-label="Projects">
      <div className="container">
        <p className="section-tag">Projects &amp; Code</p>
        <h2 className="section-title">What I've <span className="gradient-text">Built</span></h2>
        <p className="section-subtitle">A selection of projects and open-source code showcasing end-to-end engineering.</p>

        {/* Tab Controls */}
        <div className={styles.tabs} role="tablist">
          <button
            className={`${styles.tabBtn} ${activeTab === 'featured' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('featured')}
            role="tab"
            aria-selected={activeTab === 'featured'}
          >
            ⭐ Featured Projects ({PROJECTS.length})
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === 'github' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('github')}
            role="tab"
            aria-selected={activeTab === 'github'}
          >
            ⚡ Live GitHub Repos ({repos.length})
          </button>
        </div>

        {/* Grid Display */}
        {activeTab === 'featured' ? (
          <div className={styles.grid} role="list">
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.title} {...p} delay={(i % 3) + 1} />
            ))}
          </div>
        ) : (
          <div className={styles.grid} role="list">
            {repos.map((repo, i) => (
              <RepoCard key={repo.id} repo={repo} delay={(i % 3) + 1} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

