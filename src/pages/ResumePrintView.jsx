import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Printer, ArrowLeft } from 'lucide-react';
import { DEFAULT_RESUMES } from '../data/defaultResumes';

export const AtsResumeSheet = ({ resume }) => {
  if (!resume) return null;
  const isEn = resume.lang === 'en';
  const contact = typeof resume.contact === 'string'
    ? resume.contact
    : [
        resume.contact?.email,
        resume.contact?.phone,
        resume.contact?.location,
        resume.contact?.linkedin ? 'LinkedIn' : null,
        resume.contact?.github ? 'GitHub' : null,
        resume.contact?.portfolio ? 'Portfolio' : null
      ].filter(Boolean).join(' • ');

  const skillsList = Array.isArray(resume.skills)
    ? resume.skills.map((s) => (typeof s === 'string' ? s : `${s.category} ${s.items}`)).filter(Boolean)
    : [];

  const expList = resume.experience || resume.experiences || [];
  const projList = resume.projects || [];
  const eduList = resume.education || [];
  const certList = resume.certifications || (resume.certsAndLangs ? [resume.certsAndLangs] : []);

  return (
    <div
      className="ats-sheet"
      style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: '#ffffff',
        color: '#000000',
        padding: '18px 24px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
        fontSize: '7.8pt',
        lineHeight: 1.18
      }}
    >
      <header style={{ textAlign: 'center', borderBottom: '1.5px solid #000', paddingBottom: '3px', marginBottom: '4px' }}>
        <h1 style={{ fontSize: '13.5pt', fontWeight: 800, textTransform: 'uppercase', margin: 0, lineHeight: 1.1 }}>{resume.name}</h1>
        <div style={{ fontSize: '8.3pt', fontWeight: 700, margin: '1px 0' }}>{resume.role || resume.title}</div>
        <div style={{ fontSize: '7.4pt', color: '#1f2937' }}>
          {typeof resume.contact === 'object' && resume.contact ? (
            <>
              {resume.contact.email && <span>{resume.contact.email}</span>}
              {resume.contact.phone && <span> • {resume.contact.phone}</span>}
              {resume.contact.location && <span> • {resume.contact.location}</span>}
              {resume.contact.linkedin && <span> • <a href={resume.contact.linkedin} style={{ color: '#000' }}>LinkedIn</a></span>}
              {resume.contact.github && <span> • <a href={resume.contact.github} style={{ color: '#000' }}>GitHub</a></span>}
              {resume.contact.portfolio && <span> • <a href={resume.contact.portfolio} style={{ color: '#000' }}>Portfolio</a></span>}
            </>
          ) : (
            <span>{contact}</span>
          )}
        </div>
      </header>

      {resume.summary && (
        <section style={{ marginBottom: '4px' }}>
          <h2 style={{ fontSize: '8.3pt', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '2px' }}>
            {isEn ? 'Professional Summary' : 'Resumo Profissional'}
          </h2>
          <p style={{ margin: 0 }}>{resume.summary}</p>
        </section>
      )}

      {skillsList.length > 0 && (
        <section style={{ marginBottom: '4px' }}>
          <h2 style={{ fontSize: '8.3pt', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '2px' }}>
            {isEn ? 'Technical Skills' : 'Habilidades Técnicas'}
          </h2>
          <div style={{ fontSize: '7.7pt', lineHeight: 1.2 }}>
            {skillsList.join(' • ')}
          </div>
        </section>
      )}

      {expList.length > 0 && (
        <section style={{ marginBottom: '4px' }}>
          <h2 style={{ fontSize: '8.3pt', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '2px' }}>
            {isEn ? 'Professional Experience' : 'Experiência Profissional'}
          </h2>
          {expList.map((exp, idx) => (
            <div key={idx} style={{ marginBottom: '3px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '8.1pt' }}>
                <span>{exp.role} — <span style={{ fontWeight: 600 }}>{exp.company}</span></span>
                <span style={{ fontWeight: 600, fontSize: '7.5pt' }}>
                  {[exp.period, exp.location].filter(Boolean).join(' | ')}
                </span>
              </div>
              <ul style={{ margin: '1px 0 0 14px', padding: 0 }}>
                {(exp.bullets || []).map((b, bIdx) => (
                  <li key={bIdx} style={{ marginBottom: '0.8px' }}>{typeof b === 'string' ? b : b.text}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {projList.length > 0 && (
        <section style={{ marginBottom: '4px' }}>
          <h2 style={{ fontSize: '8.3pt', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '2px' }}>
            {isEn ? 'Technical Projects & Highlights' : 'Projetos Técnicos & Destaques'}
          </h2>
          {projList.map((proj, idx) => (
            <div key={idx} style={{ marginBottom: '2px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '8pt' }}>
                <span>{proj.name || proj.title}</span>
                <span style={{ fontWeight: 600, fontSize: '7.4pt' }}>
                  {Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.stack}
                </span>
              </div>
              <div style={{ marginLeft: '10px' }}>• {proj.description || proj.desc}</div>
            </div>
          ))}
        </section>
      )}

      {(eduList.length > 0 || certList.length > 0) && (
        <section>
          <h2 style={{ fontSize: '8.3pt', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '2px' }}>
            {isEn ? 'Education, Certifications & Languages' : 'Formação Acadêmica, Certificações & Idiomas'}
          </h2>
          {eduList.map((ed, idx) => (
            <div key={idx} style={{ marginBottom: '1px' }}>
              {typeof ed === 'string'
                ? ed
                : `${ed.degree} — ${ed.institution}${ed.period ? ` (${ed.period})` : ''}`}
            </div>
          ))}
          {certList.length > 0 && (
            <div style={{ marginTop: '1px' }}>
              <strong>{isEn ? 'Certifications & Languages:' : 'Certificações & Idiomas:'}</strong> {certList.join(' • ')}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

const ResumePrintView = () => {
  const { slug } = useParams();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch(`/api/resumes/public/${encodeURIComponent(slug)}`);
        if (res.ok) {
          const data = await res.json();
          if (active && data.resume) {
            setResume(data.resume);
            setLoading(false);
            return;
          }
        }
      } catch {}
      const fallback = DEFAULT_RESUMES.find((r) => r.slug === slug) || DEFAULT_RESUMES[0];
      if (active) {
        setResume(fallback);
        setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [slug]);

  if (loading) {
    return <div style={{ padding: '3rem', textAlign: 'center', fontFamily: 'sans-serif' }}>Carregando currículo...</div>;
  }

  return (
    <div className="print-wrapper" style={{ background: '#f1f5f9', minHeight: '100vh', padding: '16px' }}>
      <style>{`
        @media print {
          html, body { background: #fff !important; margin: 0 !important; padding: 0 !important; }
          .no-print { display: none !important; }
          .print-wrapper { background: #fff !important; padding: 0 !important; min-height: auto !important; }
          .ats-sheet { box-shadow: none !important; margin: 0 !important; padding: 0 !important; max-width: 100% !important; font-size: 7.7pt !important; line-height: 1.16 !important; }
          @page { size: A4; margin: 5mm 8mm; }
        }
      `}</style>

      <div className="no-print" style={{ maxWidth: '820px', margin: '0 auto 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0f172a', textDecoration: 'none', fontSize: '13px', fontWeight: 600 }}>
          <ArrowLeft size={15} /> Voltar ao Painel Admin
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: '#0f172a',
            color: '#fff',
            border: 'none',
            padding: '8px 14px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '13px'
          }}
        >
          <Printer size={15} /> Salvar / Imprimir PDF (ATS)
        </button>
      </div>

      <AtsResumeSheet resume={resume} />
    </div>
  );
};

export default ResumePrintView;
