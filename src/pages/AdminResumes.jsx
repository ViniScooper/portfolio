import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  LogOut,
  Plus,
  Save,
  Trash2,
  Printer,
  Copy,
  Check,
  ArrowLeft,
  KeyRound,
  FileText,
  Code2,
  Eye,
  Target,
  Briefcase,
  ExternalLink,
  Sparkles,
  Edit3
} from 'lucide-react';
import { DEFAULT_RESUMES } from '../data/defaultResumes';
import { AtsResumeSheet } from './ResumePrintView';

const TOKEN_KEY = 'vini_admin_jwt';

const STATUS_OPTIONS = [
  'Para Aplicar',
  'Aplicada',
  'Em Análise',
  'Entrevista',
  'Aprovada',
  'Encerrada'
];

const STATUS_COLORS = {
  'Para Aplicar': { bg: 'rgba(148,163,184,0.16)', border: '#64748b', text: '#cbd5e1' },
  'Aplicada': { bg: 'rgba(56,189,248,0.14)', border: '#38bdf8', text: '#7dd3fc' },
  'Em Análise': { bg: 'rgba(250,204,21,0.14)', border: '#eab308', text: '#fde047' },
  'Entrevista': { bg: 'rgba(32,214,199,0.16)', border: '#20d6c7', text: '#20d6c7' },
  'Aprovada': { bg: 'rgba(34,197,94,0.16)', border: '#22c55e', text: '#4ade80' },
  'Encerrada': { bg: 'rgba(248,113,113,0.14)', border: '#ef4444', text: '#fca5a5' }
};

const ATS_KEYWORDS = [
  'oracle', 'sql', 'server', 'postgresql', 'postgres', 'mysql', 'mongodb',
  'rman', 'pitr', 'datapump', 'linux', 'python', 'bash', 'terraform',
  'docker', 'aws', 'azure', 'oci', 'cloud', 'flyway', 'tuning', 'awr',
  'backup', 'restore', 'sre', 'kubernetes', 'react', 'node', 'api',
  'rest', 'git', 'ci/cd', 'grafana', 't-sql', 'pl/sql', 'dms', 'cdc', 'sap', 'protheus'
];

function computeAtsMatch(resumeObj, text) {
  if (!resumeObj || !text || !text.trim()) return null;
  const rawTokens = text
    .toLowerCase()
    .split(/[\s,;|/()•\n]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 3);
  const uniqueKeywords = [...new Set(rawTokens)].filter((w) => ATS_KEYWORDS.includes(w));
  if (uniqueKeywords.length === 0) return null;
  const fullResumeText = JSON.stringify(resumeObj).toLowerCase();
  const matched = uniqueKeywords.filter((k) => fullResumeText.includes(k));
  const missing = uniqueKeywords.filter((k) => !fullResumeText.includes(k));
  return {
    score: Math.round((matched.length / uniqueKeywords.length) * 100),
    matched,
    missing
  };
}

const EMPTY_JOB = {
  id: '',
  company: '',
  title: '',
  url: '',
  status: 'Para Aplicar',
  notes: '',
  description: '',
  resumeSlug: 'dba-oracle-pt'
};

const AdminResumes = () => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeSection, setActiveSection] = useState('jobs'); // 'jobs' | 'resumes'
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [draft, setDraft] = useState(null);
  const [jsonText, setJsonText] = useState('');
  const [jsonError, setJsonError] = useState('');
  const [viewMode, setViewMode] = useState('split');
  const [jobText, setJobText] = useState('');

  const [jobForm, setJobForm] = useState(EMPTY_JOB);
  const [showJobForm, setShowJobForm] = useState(false);
  const [statusFilter, setStatusFilter] = useState('Todas');

  const [statusMsg, setStatusMsg] = useState('');
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [newPass, setNewPass] = useState('');
  const [showPassBox, setShowPassBox] = useState(false);

  const syncDraft = (obj) => {
    setDraft(obj);
    setJsonText(JSON.stringify(obj, null, 2));
    setJsonError('');
  };

  const loadWorkspace = async (jwt) => {
    try {
      const [resR, resJ] = await Promise.all([
        fetch('/api/resumes', { headers: { Authorization: `Bearer ${jwt}` } }),
        fetch('/api/jobs', { headers: { Authorization: `Bearer ${jwt}` } })
      ]);
      if (resR.status === 401 || resJ.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
        setToken('');
        return;
      }
      const dataR = await resR.json();
      const dataJ = await resJ.json();
      const listR = Array.isArray(dataR.resumes) && dataR.resumes.length > 0 ? dataR.resumes : DEFAULT_RESUMES;
      setResumes(listR);
      setSelectedId(listR[0].id);
      syncDraft(structuredClone(listR[0]));
      setJobs(Array.isArray(dataJ.jobs) ? dataJ.jobs : []);
    } catch {
      setResumes(DEFAULT_RESUMES);
      setSelectedId(DEFAULT_RESUMES[0].id);
      syncDraft(structuredClone(DEFAULT_RESUMES[0]));
      setStatusMsg('Modo offline local (API indisponível no momento).');
    }
  };

  useEffect(() => {
    if (token) loadWorkspace(token);
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Senha inválida');
        return;
      }
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setPassword('');
    } catch {
      setAuthError('Erro ao conectar com o servidor na VM.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setDraft(null);
  };

  const handleJsonChange = (val) => {
    setJsonText(val);
    try {
      const parsed = JSON.parse(val);
      setDraft(parsed);
      setJsonError('');
    } catch (err) {
      setJsonError(`JSON inválido: ${err.message}`);
    }
  };

  const handleDuplicateResume = (customLabel, customSlug, baseResume) => {
    const source = baseResume || draft || resumes[0];
    if (!source) return null;
    const slug = (customSlug || `vaga-${Date.now().toString(36)}`)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, '-');
    const clone = {
      ...structuredClone(source),
      id: slug,
      slug,
      targetRole: customLabel || `${source.targetRole || source.role} (Nova Vaga)`
    };
    setResumes((prev) => [clone, ...prev]);
    setSelectedId(clone.id);
    syncDraft(clone);
    setStatusMsg('Novo JSON criado! Ajuste e clique em Salvar na VM.');
    return clone;
  };

  const handleSaveResume = async () => {
    if (!draft || jsonError) {
      setStatusMsg('Corrija o JSON antes de salvar.');
      return;
    }
    setStatusMsg('Salvando currículo na VM...');
    try {
      const payloadToSave = {
        ...draft,
        title: draft.role || draft.title || draft.targetRole || 'Currículo',
        targetRole: draft.targetRole || draft.role || 'Vaga Customizada'
      };
      const res = await fetch('/api/resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payloadToSave)
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg(`Erro ao salvar: ${data.error || res.status}`);
        return;
      }
      const saved = data.resume;
      setResumes((prev) => {
        const exists = prev.some((r) => r.id === saved.id);
        return exists ? prev.map((r) => (r.id === saved.id ? saved : r)) : [saved, ...prev];
      });
      setSelectedId(saved.id);
      syncDraft(structuredClone(saved));
      setStatusMsg('Currículo salvo na VM com sucesso!');
    } catch {
      setStatusMsg('Erro de rede ao salvar.');
    }
  };

  const handleDeleteResume = async (id) => {
    if (!window.confirm('Excluir este currículo?')) return;
    try {
      await fetch(`/api/resumes/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch {}
    const remaining = resumes.filter((r) => r.id !== id);
    const nextList = remaining.length > 0 ? remaining : DEFAULT_RESUMES;
    setResumes(nextList);
    setSelectedId(nextList[0].id);
    syncDraft(structuredClone(nextList[0]));
    setStatusMsg('Currículo removido.');
  };

  const handleSaveJob = async (e) => {
    e.preventDefault();
    setStatusMsg('Salvando vaga na VM...');
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(jobForm)
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg(`Erro ao salvar vaga: ${data.error || res.status}`);
        return;
      }
      const saved = data.job;
      setJobs((prev) => {
        const exists = prev.some((j) => j.id === saved.id);
        return exists ? prev.map((j) => (j.id === saved.id ? saved : j)) : [saved, ...prev];
      });
      setJobForm(EMPTY_JOB);
      setShowJobForm(false);
      setStatusMsg(`Vaga "${saved.title} - ${saved.company}" salva na VM!`);
    } catch {
      setStatusMsg('Erro de rede ao salvar vaga.');
    }
  };

  const handleQuickStatus = async (job, nextStatus) => {
    const updated = { ...job, status: nextStatus };
    setJobs((prev) => prev.map((j) => (j.id === job.id ? updated : j)));
    try {
      await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(updated)
      });
    } catch {}
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm('Excluir esta vaga?')) return;
    setJobs((prev) => prev.filter((j) => j.id !== id));
    try {
      await fetch(`/api/jobs/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch {}
    setStatusMsg('Vaga removida.');
  };

  const handleCreateResumeForJob = async (job) => {
    const slug = `${job.company}-${job.title}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48);
    const created = handleDuplicateResume(`${job.company} — ${job.title}`, slug, resumes.find((r) => r.slug === job.resumeSlug) || resumes[0]);
    if (created) {
      const updatedJob = { ...job, resumeSlug: created.slug };
      setJobs((prev) => prev.map((j) => (j.id === job.id ? updatedJob : j)));
      try {
        await fetch('/api/jobs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(updatedJob)
        });
      } catch {}
      setJobText(job.description || '');
      setActiveSection('resumes');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPass.length < 8) {
      setStatusMsg('A nova senha precisa ter pelo menos 8 caracteres.');
      return;
    }
    const res = await fetch('/api/auth/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ newPassword: newPass })
    });
    if (res.ok) {
      setNewPass('');
      setShowPassBox(false);
      setStatusMsg('Senha do Admin atualizada com sucesso!');
    } else {
      setStatusMsg('Não foi possível alterar a senha.');
    }
  };

  const atsAnalysis = useMemo(() => computeAtsMatch(draft, jobText), [draft, jobText]);

  const filteredJobs = useMemo(() => {
    if (statusFilter === 'Todas') return jobs;
    return jobs.filter((j) => j.status === statusFilter);
  }, [jobs, statusFilter]);

  const copyJsonTemplate = () => {
    navigator.clipboard.writeText(jsonText);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 1800);
  };

  const copyPublicLink = () => {
    if (!draft) return;
    navigator.clipboard.writeText(`${window.location.origin}/cv/${draft.slug}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  if (!token) {
    return (
      <section style={{ minHeight: '100vh', background: '#090d16', color: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
        <form
          onSubmit={handleLogin}
          style={{ width: '100%', maxWidth: '380px', background: '#111827', border: '1px solid rgba(32,214,199,0.28)', borderRadius: '12px', padding: '1.75rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#20d6c7', marginBottom: '0.75rem' }}>
            <Lock size={18} />
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Admin — Vagas &amp; Currículos</h2>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: '1rem' }}>
            Gerencie suas vagas, adapte currículos em JSON padrão ATS e gere PDFs de 1 página direto da sua VM Oracle.
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Senha de administrador"
            required
            style={{ width: '100%', padding: '0.65rem 0.8rem', borderRadius: '8px', border: '1px solid #334155', background: '#0f172a', color: '#fff', marginBottom: '0.75rem' }}
          />
          {authError && <div style={{ color: '#f87171', fontSize: '0.8rem', marginBottom: '0.75rem' }}>{authError}</div>}
          <button type="submit" style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: 'none', background: '#20d6c7', color: '#090d16', fontWeight: 700, cursor: 'pointer' }}>
            Entrar
          </button>
          <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <Link to="/" style={{ color: '#94a3b8', fontSize: '0.8rem', textDecoration: 'none' }}>← Voltar ao Portfólio</Link>
          </div>
        </form>
      </section>
    );
  }

  const interviewCount = jobs.filter((j) => j.status === 'Entrevista').length;
  const appliedCount = jobs.filter((j) => j.status === 'Aplicada' || j.status === 'Em Análise').length;

  return (
    <section style={{ minHeight: '100vh', background: '#090d16', color: '#e2e8f0', padding: '1rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '0.9rem', paddingBottom: '0.75rem', borderBottom: '1px solid #1e293b' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <Link to="/" className="terminal-btn-sm secondary"><ArrowLeft size={14} /> Portfólio</Link>
            <h1 style={{ fontSize: '1.15rem', margin: 0, color: '#20d6c7' }}>Central de Carreira — Vagas &amp; Currículos ATS</h1>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`terminal-btn-sm ${activeSection === 'jobs' ? 'primary' : 'secondary'}`}
              onClick={() => setActiveSection('jobs')}
            >
              <Briefcase size={14} /> Minhas Vagas ({jobs.length})
            </button>
            <button
              type="button"
              className={`terminal-btn-sm ${activeSection === 'resumes' ? 'primary' : 'secondary'}`}
              onClick={() => setActiveSection('resumes')}
            >
              <FileText size={14} /> Estúdio de Currículos ({resumes.length})
            </button>
            <button type="button" className="terminal-btn-sm secondary" onClick={() => setShowPassBox(!showPassBox)}>
              <KeyRound size={14} /> Senha
            </button>
            <button type="button" className="terminal-btn-sm secondary" onClick={handleLogout}>
              <LogOut size={14} /> Sair
            </button>
          </div>
        </header>

        {/* KPI Bar */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.75rem', marginBottom: '0.9rem' }}>
          {[
            { label: 'Total de Vagas', value: jobs.length, color: '#f8fafc' },
            { label: 'Aplicadas / Análise', value: appliedCount, color: '#38bdf8' },
            { label: 'Em Entrevista', value: interviewCount, color: '#20d6c7' },
            { label: 'Currículos Salvos', value: resumes.length, color: '#a78bfa' }
          ].map((kpi) => (
            <div key={kpi.label} style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '10px', padding: '0.7rem 0.9rem' }}>
              <div style={{ fontSize: '0.73rem', color: '#94a3b8' }}>{kpi.label}</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: kpi.color, marginTop: '2px' }}>{kpi.value}</div>
            </div>
          ))}
        </div>

        {showPassBox && (
          <form onSubmit={handleChangePassword} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.9rem', padding: '0.75rem', background: '#111827', borderRadius: '8px', border: '1px solid #334155' }}>
            <input
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="Nova senha (mín. 8 caracteres)"
              style={{ flex: 1, minWidth: '220px', padding: '0.5rem 0.7rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
            />
            <button type="submit" className="terminal-btn-sm primary">Salvar Nova Senha</button>
          </form>
        )}

        {statusMsg && (
          <div style={{ marginBottom: '0.85rem', padding: '0.55rem 0.85rem', borderRadius: '8px', background: 'rgba(32,214,199,0.12)', border: '1px solid rgba(32,214,199,0.35)', color: '#20d6c7', fontSize: '0.83rem' }}>
            {statusMsg}
          </div>
        )}

        {/* =====================================================
            ABA 1: MINHAS VAGAS (Cadastro + Currículo por Vaga)
           ===================================================== */}
        {activeSection === 'jobs' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {['Todas', ...STATUS_OPTIONS].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`terminal-btn-sm ${statusFilter === st ? 'primary' : 'secondary'}`}
                    onClick={() => setStatusFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="terminal-btn-sm primary"
                onClick={() => {
                  setJobForm({ ...EMPTY_JOB, resumeSlug: resumes[0]?.slug || 'dba-oracle-pt' });
                  setShowJobForm(!showJobForm);
                }}
              >
                <Plus size={15} /> {showJobForm ? 'Fechar Formulário' : 'Cadastrar Nova Vaga'}
              </button>
            </div>

            {showJobForm && (
              <form onSubmit={handleSaveJob} style={{ background: '#111827', border: '1px solid rgba(32,214,199,0.35)', borderRadius: '10px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#20d6c7' }}>
                  {jobForm.id ? 'Editar Vaga' : 'Nova Vaga + Currículo Vinculado'}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
                  <label style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                    Empresa *
                    <input
                      required
                      value={jobForm.company}
                      onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
                      placeholder="Ex: CI&T, V8.Tech, TOTVS..."
                      style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                    />
                  </label>
                  <label style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                    Cargo *
                    <input
                      required
                      value={jobForm.title}
                      onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                      placeholder="Ex: DBA Oracle Júnior, Data Developer..."
                      style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                    />
                  </label>
                  <label style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                    Status
                    <select
                      value={jobForm.status}
                      onChange={(e) => setJobForm({ ...jobForm, status: e.target.value })}
                      style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                    >
                      {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </label>
                  <label style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                    Currículo Vinculado
                    <select
                      value={jobForm.resumeSlug}
                      onChange={(e) => setJobForm({ ...jobForm, resumeSlug: e.target.value })}
                      style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                    >
                      {resumes.map((r) => (
                        <option key={r.id} value={r.slug}>{r.targetRole || r.role} (/cv/{r.slug})</option>
                      ))}
                    </select>
                  </label>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <label style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                    Link da Vaga (Gupy / LinkedIn / InHire)
                    <input
                      value={jobForm.url}
                      onChange={(e) => setJobForm({ ...jobForm, url: e.target.value })}
                      placeholder="https://..."
                      style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                    />
                  </label>
                  <label style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                    Anotações / Recrutador / InMail
                    <input
                      value={jobForm.notes}
                      onChange={(e) => setJobForm({ ...jobForm, notes: e.target.value })}
                      placeholder="Ex: Enviei InMail para Isabella em 03/12"
                      style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                    />
                  </label>
                </div>

                <label style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                  Descrição / Requisitos da Vaga (para calcular o Match ATS automaticamente)
                  <textarea
                    rows={3}
                    value={jobForm.description}
                    onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                    placeholder="Cole aqui os requisitos da vaga..."
                    style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                  />
                </label>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                  <button type="button" className="terminal-btn-sm secondary" onClick={() => setShowJobForm(false)}>Cancelar</button>
                  <button type="submit" className="terminal-btn-sm primary"><Save size={14} /> Salvar Vaga na VM</button>
                </div>
              </form>
            )}

            {filteredJobs.length === 0 ? (
              <div style={{ background: '#111827', border: '1px dashed #334155', borderRadius: '10px', padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
                Nenhuma vaga cadastrada neste filtro. Clique em <strong>Cadastrar Nova Vaga</strong> para organizar suas candidaturas e vincular um currículo exclusivo para cada uma!
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '0.9rem' }}>
                {filteredJobs.map((job) => {
                  const linkedResume = resumes.find((r) => r.slug === job.resumeSlug) || resumes[0];
                  const match = computeAtsMatch(linkedResume, job.description);
                  const stStyle = STATUS_COLORS[job.status] || STATUS_COLORS['Para Aplicar'];
                  return (
                    <div key={job.id} style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '10px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <div>
                          <div style={{ fontSize: '0.76rem', color: '#94a3b8', fontWeight: 600 }}>{job.company}</div>
                          <h3 style={{ margin: '2px 0 0', fontSize: '1rem', color: '#f8fafc' }}>{job.title}</h3>
                        </div>
                        <select
                          value={job.status}
                          onChange={(e) => handleQuickStatus(job, e.target.value)}
                          style={{
                            background: stStyle.bg,
                            color: stStyle.text,
                            border: `1px solid ${stStyle.border}`,
                            borderRadius: '999px',
                            padding: '3px 8px',
                            fontSize: '0.73rem',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          {STATUS_OPTIONS.map((s) => <option key={s} value={s} style={{ background: '#0f172a', color: '#fff' }}>{s}</option>)}
                        </select>
                      </div>

                      {job.notes && <div style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>📝 {job.notes}</div>}

                      <div style={{ fontSize: '0.76rem', color: '#94a3b8', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                        <span>📄 CV: <strong style={{ color: '#e2e8f0' }}>{linkedResume?.targetRole || job.resumeSlug}</strong></span>
                        {match && (
                          <span style={{ fontWeight: 700, color: match.score >= 70 ? '#4ade80' : '#fbbf24' }}>
                            ATS Match: {match.score}%
                          </span>
                        )}
                      </div>

                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '0.4rem', borderTop: '1px solid #1e293b' }}>
                        {job.url && (
                          <a href={job.url} target="_blank" rel="noopener noreferrer" className="terminal-btn-sm secondary">
                            <ExternalLink size={13} /> Vaga
                          </a>
                        )}
                        <Link to={`/cv/${job.resumeSlug || linkedResume?.slug}`} target="_blank" className="terminal-btn-sm secondary">
                          <Printer size={13} /> PDF 1 Pág
                        </Link>
                        <button type="button" className="terminal-btn-sm primary" onClick={() => handleCreateResumeForJob(job)} title="Criar ou adaptar um JSON exclusivo para esta vaga">
                          <Sparkles size={13} /> Adaptar CV
                        </button>
                        <button
                          type="button"
                          className="terminal-btn-sm secondary"
                          onClick={() => { setJobForm(job); setShowJobForm(true); }}
                          title="Editar vaga"
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          type="button"
                          className="terminal-btn-sm secondary"
                          onClick={() => handleDeleteJob(job.id)}
                          title="Excluir vaga"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* =====================================================
            ABA 2: ESTÚDIO DE CURRÍCULOS (JSON + HTML ATS)
           ===================================================== */}
        {activeSection === 'resumes' && (
          <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '1rem', alignItems: 'start' }}>
            <aside style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '10px', padding: '0.85rem' }}>
              <button
                type="button"
                onClick={() => handleDuplicateResume()}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '0.6rem', borderRadius: '8px', border: 'none', background: '#20d6c7', color: '#090d16', fontWeight: 700, cursor: 'pointer', marginBottom: '0.8rem' }}
              >
                <Plus size={16} /> Novo JSON (Duplicar)
              </button>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {resumes.map((r) => (
                  <div
                    key={r.id}
                    onClick={() => { setSelectedId(r.id); syncDraft(structuredClone(r)); setStatusMsg(''); }}
                    style={{
                      padding: '0.6rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      background: selectedId === r.id ? 'rgba(32,214,199,0.14)' : '#0f172a',
                      border: selectedId === r.id ? '1px solid #20d6c7' : '1px solid #1e293b'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#f8fafc' }}>
                        <FileText size={12} style={{ display: 'inline', marginRight: '5px', verticalAlign: '-2px' }} />
                        {r.targetRole || r.role}
                      </span>
                      {resumes.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); handleDeleteResume(r.id); }}
                          style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                          title="Excluir"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                    <div style={{ fontSize: '0.71rem', color: '#94a3b8', marginTop: '2px' }}>
                      {(r.lang || 'pt').toUpperCase()} · /cv/{r.slug}
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            {draft && (
              <main style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '10px', padding: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button type="button" className={`terminal-btn-sm ${viewMode === 'split' ? 'primary' : 'secondary'}`} onClick={() => setViewMode('split')}>
                      JSON + HTML Lado a Lado
                    </button>
                    <button type="button" className={`terminal-btn-sm ${viewMode === 'json' ? 'primary' : 'secondary'}`} onClick={() => setViewMode('json')}>
                      <Code2 size={14} /> Só JSON
                    </button>
                    <button type="button" className={`terminal-btn-sm ${viewMode === 'preview' ? 'primary' : 'secondary'}`} onClick={() => setViewMode('preview')}>
                      <Eye size={14} /> Só Preview ATS
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button type="button" className="terminal-btn-sm secondary" onClick={copyJsonTemplate}>
                      {copiedJson ? <Check size={14} /> : <Copy size={14} />} {copiedJson ? 'JSON Copiado!' : 'Copiar JSON Padrão'}
                    </button>
                    <button type="button" className="terminal-btn-sm secondary" onClick={copyPublicLink}>
                      {copiedLink ? <Check size={14} /> : <Copy size={14} />} {copiedLink ? 'Link Copiado!' : 'Link /cv'}
                    </button>
                    <Link to={`/cv/${draft.slug}`} target="_blank" className="terminal-btn-sm secondary">
                      <Printer size={14} /> PDF (1 Pág)
                    </Link>
                    <button type="button" className="terminal-btn-sm primary" onClick={handleSaveResume}>
                      <Save size={14} /> Salvar na VM
                    </button>
                  </div>
                </div>

                <div style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '10px', padding: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                    <span style={{ fontSize: '0.83rem', fontWeight: 600, color: '#20d6c7', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Target size={15} /> Análise Padrão ATS (cole a descrição da vaga para checar Match &amp; Gaps)
                    </span>
                    {atsAnalysis && (
                      <span style={{ fontSize: '0.84rem', fontWeight: 700, color: atsAnalysis.score >= 70 ? '#22c55e' : '#f59e0b' }}>
                        Match: {atsAnalysis.score}%
                      </span>
                    )}
                  </div>
                  <textarea
                    rows={2}
                    value={jobText}
                    onChange={(e) => setJobText(e.target.value)}
                    placeholder="Cole aqui o texto da vaga (ex: SQL Server, Oracle, RMAN, Linux, Python, Terraform, AWS...)"
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#e2e8f0', fontSize: '0.8rem' }}
                  />
                  {atsAnalysis && (
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '6px', fontSize: '0.76rem' }}>
                      <span style={{ color: '#4ade80' }}>✅ No seu JSON ({atsAnalysis.matched.length}): {atsAnalysis.matched.join(', ') || 'nenhum'}</span>
                      {atsAnalysis.missing.length > 0 && (
                        <span style={{ color: '#fbbf24' }}>⚠️ Faltando ({atsAnalysis.missing.length}): {atsAnalysis.missing.join(', ')}</span>
                      )}
                    </div>
                  )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: viewMode === 'split' ? '1fr 1fr' : '1fr', gap: '1rem', alignItems: 'start' }}>
                  {viewMode !== 'preview' && (
                    <div style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '10px', padding: '0.8rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.8rem' }}>
                        <span style={{ color: '#94a3b8' }}>JSON Padrão do Currículo:</span>
                        {jsonError && <span style={{ color: '#f87171' }}>{jsonError}</span>}
                      </div>
                      <textarea
                        value={jsonText}
                        onChange={(e) => handleJsonChange(e.target.value)}
                        spellCheck={false}
                        style={{
                          width: '100%',
                          minHeight: '640px',
                          padding: '0.75rem',
                          borderRadius: '8px',
                          border: jsonError ? '1px solid #ef4444' : '1px solid #334155',
                          background: '#0b1120',
                          color: '#a5f3fc',
                          fontFamily: 'Consolas, Monaco, monospace',
                          fontSize: '0.77rem',
                          lineHeight: 1.45
                        }}
                      />
                    </div>
                  )}

                  {viewMode !== 'json' && (
                    <div style={{ background: '#e2e8f0', borderRadius: '10px', padding: '0.75rem', overflowX: 'auto' }}>
                      <AtsResumeSheet resume={draft} />
                    </div>
                  )}
                </div>
              </main>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminResumes;
