import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Printer, ArrowLeft } from 'lucide-react';
import { DEFAULT_RESUMES } from '../data/defaultResumes';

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

  if (!resume) {
    return <div style={{ padding: '3rem', textAlign: 'center', fontFamily: 'sans-serif' }}>Currículo não encontrado.</div>;
  }

  const isEn = resume.lang === 'en';

  return (
    <div style={{ background: '#f1f5f9', minHeight: '100vh', padding: '16px' }}>
      <style>{`
        @media print {
          body { background: #fff !important; margin: 0 !important; }
          .no-print { display: none !important; }
          .ats-sheet { box-shadow: none !important; margin: 0 !important; padding: 0 !important; max-width: 100% !important; }
          @page { size: letter; margin: 7mm 10mm; }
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
          <Printer size={15} /> {isEn ? 'Save / Print PDF (ATS)' : 'Salvar / Imprimir PDF (ATS)'}
        </button>
      </div>

      <div
        className="ats-sheet"
        style={{
          maxWidth: '820px',
          margin: '0 auto',
          background: '#ffffff',
          color: '#000000',
          padding: '24px 30px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
          fontSize: '8.5pt',
          lineHeight: 1.28
        }}
      >
        <header style={{ textAlign: 'center', borderBottom: '1.5px solid #000', paddingBottom: '5px', marginBottom: '7px' }}>
          <h1 style={{ fontSize: '15pt', fontWeight: 800, textTransform: 'uppercase', margin: 0 }}>{resume.name}</h1>
          <div style={{ fontSize: '8.8pt', fontWeight: 700, margin: '2px 0' }}>{resume.title}</div>
          <div style={{ fontSize: '7.8pt', color: '#1f2937' }}>{resume.contact}</div>
        </header>

        {resume.summary && (
          <section style={{ marginBottom: '7px' }}>
            <h2 style={{ fontSize: '8.8pt', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '3px' }}>
              {isEn ? 'Professional Summary' : 'Resumo Profissional'}
            </h2>
            <p style={{ margin: 0 }}>{resume.summary}</p>
          </section>
        )}

        {resume.skills?.some((s) => s.enabled) && (
          <section style={{ marginBottom: '7px' }}>
            <h2 style={{ fontSize: '8.8pt', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '3px' }}>
              {isEn ? 'Technical Skills' : 'Habilidades Técnicas'}
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '8.2pt' }}>
              <tbody>
                {resume.skills.filter((s) => s.enabled).map((s) => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 700, whiteSpace: 'nowrap', width: '165px', verticalAlign: 'top', paddingBottom: '2px' }}>{s.category}</td>
                    <td style={{ verticalAlign: 'top', paddingBottom: '2px' }}>{s.items}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {resume.experiences?.some((e) => e.enabled) && (
          <section style={{ marginBottom: '7px' }}>
            <h2 style={{ fontSize: '8.8pt', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '4px' }}>
              {isEn ? 'Professional Experience' : 'Experiência Profissional'}
            </h2>
            {resume.experiences.filter((e) => e.enabled).map((exp) => (
              <div key={exp.id} style={{ marginBottom: '5px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '8.6pt' }}>
                  <span>{exp.role} — <span style={{ fontWeight: 600 }}>{exp.company}</span></span>
                  <span style={{ fontWeight: 600, fontSize: '8pt' }}>{exp.period}</span>
                </div>
                <ul style={{ margin: '2px 0 0 15px', padding: 0 }}>
                  {(exp.bullets || []).filter((b) => b.enabled).map((b) => (
                    <li key={b.id} style={{ marginBottom: '1.5px' }}>{b.text}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {resume.projects?.some((p) => p.enabled) && (
          <section style={{ marginBottom: '7px' }}>
            <h2 style={{ fontSize: '8.8pt', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '3px' }}>
              {isEn ? 'Technical Projects & Highlights' : 'Projetos Técnicos & Destaques'}
            </h2>
            {resume.projects.filter((p) => p.enabled).map((proj) => (
              <div key={proj.id} style={{ marginBottom: '3px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '8.4pt' }}>
                  <span>{proj.title}</span>
                  <span style={{ fontWeight: 600, fontSize: '7.8pt' }}>{proj.stack}</span>
                </div>
                <div style={{ marginLeft: '10px' }}>• {proj.desc}</div>
              </div>
            ))}
          </section>
        )}

        <section>
          <h2 style={{ fontSize: '8.8pt', fontWeight: 800, textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: '3px' }}>
            {isEn ? 'Education, Certifications & Languages' : 'Formação Acadêmica, Certificações & Idiomas'}
          </h2>
          {(resume.education || []).filter((ed) => ed.enabled).map((ed) => (
            <div key={ed.id} style={{ marginBottom: '1.5px' }}>{ed.text}</div>
          ))}
          {resume.certsAndLangs && <div style={{ marginTop: '2px' }}>{resume.certsAndLangs}</div>}
        </section>
      </div>
    </div>
  );
};

export default ResumePrintView;
