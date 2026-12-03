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
    <div className="ats-sheet">
      <style>{`
        .ats-sheet {
          max-width: 800px;
          margin: 0 auto;
          background: #ffffff;
          color: #000000;
          padding: 18px 24px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
          font-size: 7.9pt;
          line-height: 1.18;
          box-sizing: border-box;
        }
        .ats-sheet * {
          box-sizing: border-box;
          font-family: inherit;
        }
        .ats-sheet .ats-header {
          text-align: center;
          border-bottom: 1.5px solid #000000;
          padding: 0 0 3px 0;
          margin: 0 0 4px 0;
        }
        .ats-sheet .ats-name {
          font-size: 14.5pt;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: -0.01em;
          line-height: 1.1;
          margin: 0 0 2px 0;
          padding: 0;
          color: #000000;
        }
        .ats-sheet .ats-role {
          font-size: 8.6pt;
          font-weight: 700;
          color: #111827;
          margin: 0 0 2px 0;
          padding: 0;
        }
        .ats-sheet .ats-contact {
          font-size: 7.6pt;
          color: #1f2937;
          margin: 0;
          padding: 0;
        }
        .ats-sheet .ats-contact a {
          color: #000000;
          text-decoration: underline;
        }
        .ats-sheet .ats-sec {
          padding: 0 !important;
          margin: 0 0 4px 0 !important;
        }
        .ats-sheet .ats-sec-title {
          font-size: 8.6pt;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          border-bottom: 1px solid #000000;
          padding: 0 0 1px 0;
          margin: 0 0 2.5px 0;
          color: #000000;
          line-height: 1.15;
        }
        .ats-sheet .ats-p {
          font-size: 7.9pt;
          line-height: 1.2;
          margin: 0;
          padding: 0;
          color: #000000;
        }
        .ats-sheet .ats-exp-item {
          margin: 0 0 3px 0;
          padding: 0;
        }
        .ats-sheet .ats-exp-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          font-size: 8.3pt;
          font-weight: 700;
          margin: 0;
          padding: 0;
        }
        .ats-sheet .ats-exp-period {
          font-weight: 600;
          font-size: 7.7pt;
          white-space: nowrap;
        }
        .ats-sheet .ats-ul {
          list-style-type: disc !important;
          margin: 1.5px 0 0 14px !important;
          padding: 0 !important;
        }
        .ats-sheet .ats-ul li {
          font-size: 7.8pt;
          line-height: 1.18;
          margin: 0 0 1px 0 !important;
          padding: 0 !important;
          color: #000000;
        }
        @media print {
          html, body { background: #ffffff !important; margin: 0 !important; padding: 0 !important; }
          .no-print { display: none !important; }
          .print-wrapper { background: #ffffff !important; padding: 0 !important; min-height: auto !important; }
          .ats-sheet { box-shadow: none !important; margin: 0 !important; padding: 0 !important; max-width: 100% !important; width: 100% !important; }
          @page { size: letter; margin: 5mm 8mm; }
        }
      `}</style>

      <div className="ats-header">
        <h1 className="ats-name">{resume.name}</h1>
        <div className="ats-role">{resume.role || resume.title}</div>
        <div className="ats-contact">
          {typeof resume.contact === 'object' && resume.contact ? (
            <>
              {resume.contact.email && <span>{resume.contact.email}</span>}
              {resume.contact.phone && <span> • {resume.contact.phone}</span>}
              {resume.contact.location && <span> • {resume.contact.location}</span>}
              {resume.contact.linkedin && <span> • <a href={resume.contact.linkedin}>LinkedIn</a></span>}
              {resume.contact.github && <span> • <a href={resume.contact.github}>GitHub</a></span>}
              {resume.contact.portfolio && <span> • <a href={resume.contact.portfolio}>Portfolio</a></span>}
            </>
          ) : (
            <span>{contact}</span>
          )}
        </div>
      </div>

      {resume.summary && (
        <div className="ats-sec">
          <h2 className="ats-sec-title">{isEn ? 'Professional Summary' : 'Resumo Profissional'}</h2>
          <p className="ats-p">{resume.summary}</p>
        </div>
      )}

      {skillsList.length > 0 && (
        <div className="ats-sec">
          <h2 className="ats-sec-title">{isEn ? 'Technical Skills' : 'Habilidades Técnicas'}</h2>
          <p className="ats-p">{skillsList.join(' • ')}</p>
        </div>
      )}

      {expList.length > 0 && (
        <div className="ats-sec">
          <h2 className="ats-sec-title">{isEn ? 'Professional Experience' : 'Experiência Profissional'}</h2>
          {expList.map((exp, idx) => (
            <div key={idx} className="ats-exp-item">
              <div className="ats-exp-head">
                <span>{exp.role} — <span style={{ fontWeight: 600 }}>{exp.company}</span></span>
                <span className="ats-exp-period">
                  {[exp.period, exp.location].filter(Boolean).join(' | ')}
                </span>
              </div>
              <ul className="ats-ul">
                {(exp.bullets || []).map((b, bIdx) => (
                  <li key={bIdx}>{typeof b === 'string' ? b : b.text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {projList.length > 0 && (
        <div className="ats-sec">
          <h2 className="ats-sec-title">{isEn ? 'Technical Projects & Highlights' : 'Projetos Técnicos & Destaques'}</h2>
          {projList.map((proj, idx) => (
            <div key={idx} className="ats-exp-item">
              <div className="ats-exp-head">
                <span>{proj.name || proj.title}</span>
                <span className="ats-exp-period">
                  {Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.stack}
                </span>
              </div>
              <p className="ats-p" style={{ marginLeft: '10px' }}>• {proj.description || proj.desc}</p>
            </div>
          ))}
        </div>
      )}

      {(eduList.length > 0 || certList.length > 0) && (
        <div className="ats-sec" style={{ marginBottom: 0 }}>
          <h2 className="ats-sec-title">{isEn ? 'Education, Certifications & Languages' : 'Formação Acadêmica, Certificações & Idiomas'}</h2>
          {eduList.map((ed, idx) => (
            <p key={idx} className="ats-p" style={{ marginBottom: '1px' }}>
              {typeof ed === 'string'
                ? ed
                : `${ed.degree} — ${ed.institution}${ed.period ? ` (${ed.period})` : ''}`}
            </p>
          ))}
          {certList.length > 0 && (
            <p className="ats-p" style={{ marginTop: '1px' }}>
              <strong>{isEn ? 'Certifications & Languages:' : 'Certificações & Idiomas:'}</strong> {certList.join(' • ')}
            </p>
          )}
        </div>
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
      <div className="no-print" style={{ maxWidth: '800px', margin: '0 auto 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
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
