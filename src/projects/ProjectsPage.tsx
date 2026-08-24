import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

interface Project {
  id: string
  title: string
  tag: string
  description: string
  tech: string[]
  stat: { value: string; label: string }
  caseStudy: {
    problem: string
    build: string
    result: string
  }
}

// Tire-compound color map — category-based, not per-tech
const COMPOUND_COLORS: Record<string, string> = {
  'Next.js':      '#F4F2EC', // hard / white
  'React':        '#E0A33C', // soft / amber
  'Python':       '#9A9BAA', // medium / gray
  'Pyodide / WASM': '#6E7080', // intermediate / slate
  'AWS Bedrock':  '#F4F2EC',
  'DynamoDB':     '#7EC8A0', // wet / green
  'FastAPI':      '#E0A33C',
  'Supabase':     '#7EC8A0',
  'Gemini':       '#9A9BAA',
  'Node.js':      '#E0A33C',
  'Docker':       '#8BB8E8', // blue / wet
  'Netlify':      '#9A9BAA',
}

const PROJECTS: Project[] = [
  {
    id: 'code-bhasha',
    title: 'Code-Bhasha',
    tag: 'AI for Bharat Hackathon — Powered by AWS',
    description:
      'A multilingual coding education platform designed for learners across India — teaching programming concepts in regional languages with an AI tutor backed by AWS Bedrock. Built to eliminate the English-language barrier in technical education.',
    tech: ['Next.js', 'React', 'Python', 'Pyodide / WASM', 'AWS Bedrock', 'DynamoDB'],
    stat: { value: '< 2s', label: 'AI response in-browser' },
    caseStudy: {
      problem:
        'Over 800 million Indians speak no English, yet nearly all technical learning resources assume it as a baseline. First-generation developers in tier-2 and tier-3 cities face a compounded challenge: learning to code while also learning a foreign language.',
      build:
        "The core of Code-Bhasha is a Python interpreter running entirely in the browser via Pyodide and WebAssembly — no server round-trips for code execution. AWS Bedrock powers the AI tutor, which explains errors, hints at solutions, and walks through concepts in the user's chosen regional language. DynamoDB stores user progress and session history.",
      result:
        'Submitted at AI for Bharat Hackathon (AWS-powered track). Demonstrated live code execution with Hindi-language AI explanations in under 2s on a standard mobile connection.',
    },
  },
  {
    id: 'ai-stack-auditor',
    title: 'AI Stack Auditor',
    tag: 'Kaggle AI Agents Capstone',
    description:
      "An autonomous agent that audits a developer's technology stack — scanning dependencies, architecture patterns, and deployment configs — then produces a structured report with risk scores, upgrade paths, and AI-generated remediation steps.",
    tech: ['React', 'FastAPI', 'Supabase', 'Gemini'],
    stat: { value: '90s', label: 'full repo audit time' },
    caseStudy: {
      problem:
        "Most developers inherit codebases they didn't design, running on dependency versions they haven't audited in months. Security CVEs, deprecated APIs, and architectural drift accumulate silently until they become incidents.",
      build:
        'A FastAPI backend orchestrates the audit pipeline: it ingests a repo URL or a manually submitted manifest, fans out to multiple Gemini-powered agents that each evaluate a different dimension (security, performance, maintainability, cost), then aggregates findings into a structured JSON report. React renders the report as an interactive dashboard. Supabase stores historical audits so teams can track improvement over time.',
      result:
        'Completed as the Kaggle AI Agents Capstone submission. The multi-agent architecture reduced audit time from manual days to under 90 seconds on mid-sized repositories.',
    },
  },
  {
    id: 'future-forge',
    title: 'Future.Forge',
    tag: 'AI Career Simulation Platform',
    description:
      'A career simulation environment where users navigate realistic job scenarios — interviews, performance reviews, workplace conflicts — with an AI cast of characters. Designed to build professional intuition before the real-world stakes.',
    tech: ['Next.js', 'Node.js', 'Docker', 'Netlify'],
    stat: { value: '200+', label: 'unique scenario paths' },
    caseStudy: {
      problem:
        "Career coaching is expensive and hard to access. Most people learn professional soft skills through costly real-world mistakes — a failed negotiation, a misread room, a missed promotion cycle. There's no safe environment to practice.",
      build:
        "Future.Forge runs branching scenario trees built on a Node.js backend, containerized with Docker for consistent behavior across environments. Each scenario is a directed graph of choices; the AI evaluates user decisions against professional frameworks and generates contextual feedback. Next.js handles the UI with per-scenario dynamic routes. Deployed to Netlify with edge caching for fast scenario loads.",
      result:
        "Early testers reported higher confidence going into real interviews after three simulation sessions. The platform's branching engine supports over 200 unique paths per scenario.",
    },
  },
]

export default function ProjectsPage() {
  return (
    <div style={{ paddingTop: '52px', minHeight: '100vh', backgroundColor: '#0A0B10' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '5rem 2rem 6rem' }}>
        <header style={{ marginBottom: '4rem' }}>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#E0A33C', marginBottom: '1rem' }}>
            Selected work
          </p>
          <h1 style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 300, color: '#F4F2EC', letterSpacing: '-0.02em', lineHeight: 1.1, margin: 0 }}>
            Projects
          </h1>
          <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ height: '1px', flex: 1, backgroundColor: 'rgba(224, 163, 60, 0.15)' }} />
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#6E7080' }}>
              {PROJECTS.length} entries
            </span>
          </div>
        </header>

        <ol role="list" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column' }}>
          {PROJECTS.map((project, i) => (
            <li key={project.id}>
              <ProjectEntry project={project} index={i} total={PROJECTS.length} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function ProjectEntry({ project, index, total }: { project: Project; index: number; total: number }) {
  const [expanded, setExpanded] = useState(false)
  const [hovered, setHovered] = useState(false)

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderTop: `1px solid ${hovered || expanded ? 'rgba(224, 163, 60, 0.3)' : 'rgba(244, 242, 236, 0.08)'}`,
        borderBottom: index === total - 1
          ? `1px solid ${hovered || expanded ? 'rgba(224, 163, 60, 0.3)' : 'rgba(244, 242, 236, 0.08)'}`
          : 'none',
        padding: '2.5rem 0',
        transition: 'border-color 200ms ease',
        cursor: 'default',
      }}
    >
      {/* Title row */}
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <h2 style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 400, color: hovered || expanded ? '#F4F2EC' : '#D8D5CE', letterSpacing: '-0.01em', margin: 0, transition: 'color 200ms ease' }}>
          {project.title}
        </h2>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6E7080', whiteSpace: 'nowrap' }}>
          {project.tag}
        </span>
      </div>

      {/* Description + stat readout side by side */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2.5rem', alignItems: 'start', marginBottom: '1.5rem' }}>
        <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '13px', lineHeight: 1.75, color: '#9A9BAA', margin: 0, maxWidth: '560px' }}>
          {project.description}
        </p>

        {/* Pit-board stat — mirrors Work page treatment */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.3rem', paddingLeft: '1.5rem', borderLeft: '1px solid rgba(224, 163, 60, 0.15)', minWidth: '80px' }}>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 500, color: '#E0A33C', letterSpacing: '-0.02em', lineHeight: 1, whiteSpace: 'nowrap', textShadow: '0 0 20px rgba(224,163,60,0.22)' }}>
            {project.stat.value}
          </span>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#6E7080', whiteSpace: 'nowrap', textAlign: 'right' }}>
            {project.stat.label}
          </span>
        </div>
      </div>

      {/* Tire-compound badges */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.75rem' }}>
        {project.tech.map((t) => (
          <TireBadge key={t} label={t} color={COMPOUND_COLORS[t] ?? '#6E7080'} />
        ))}
      </div>

      {/* Action */}
      <button
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls={`case-study-${project.id}`}
        style={{ background: 'none', border: 'none', padding: '4px 0', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: expanded ? '#E0A33C' : '#7B7D8F', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'color 150ms ease' }}
        onMouseEnter={(e) => { if (!expanded) (e.currentTarget as HTMLButtonElement).style.color = '#F4F2EC' }}
        onMouseLeave={(e) => { if (!expanded) (e.currentTarget as HTMLButtonElement).style.color = '#7B7D8F' }}
      >
        <span aria-hidden="true" style={{ display: 'inline-block', width: '12px', height: '1px', backgroundColor: 'currentColor' }} />
        {expanded ? 'Close case study' : 'View case study'}
        <span aria-hidden="true" style={{ transition: 'transform 200ms ease', transform: expanded ? 'rotate(45deg)' : 'none', lineHeight: 1 }}>+</span>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            id={`case-study-${project.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1, transition: { height: { duration: 0.28, ease: [0.4, 0, 0.2, 1] }, opacity: { duration: 0.2, delay: 0.06 } } }}
            exit={{ height: 0, opacity: 0, transition: { height: { duration: 0.2, ease: [0.4, 0, 1, 1] }, opacity: { duration: 0.12 } } }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(224, 163, 60, 0.1)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', paddingBottom: '0.25rem' }}>
              <CaseStudySection label="Problem" body={project.caseStudy.problem} />
              <CaseStudySection label="Build" body={project.caseStudy.build} />
              <CaseStudySection label="Result" body={project.caseStudy.result} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}

// Tire-compound badge: colored square marker + label on dark fill — no border
function TireBadge({ label, color }: { label: string; color: string }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        backgroundColor: 'rgba(19, 26, 43, 0.7)',
        padding: '3px 7px 3px 5px',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          display: 'inline-block',
          width: '6px',
          height: '6px',
          backgroundColor: color,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '10px',
          letterSpacing: '0.08em',
          color: '#9A9BAA',
          lineHeight: 1,
        }}
      >
        {label}
      </span>
    </span>
  )
}

function CaseStudySection({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <h3 style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#E0A33C', marginBottom: '0.75rem', fontWeight: 400 }}>
        {label}
      </h3>
      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '12px', lineHeight: 1.8, color: '#8A8B9A', margin: 0 }}>
        {body}
      </p>
    </div>
  )
}
