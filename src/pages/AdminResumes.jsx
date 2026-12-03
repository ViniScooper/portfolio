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
  Target
} from 'lucide-react';
import { DEFAULT_RESUMES } from '../data/defaultResumes';
import { AtsResumeSheet } from './ResumePrintView';

const TOKEN_KEY = 'vini_admin_jwt';

const AdminResumes = () => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [resumes, setResumes] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [draft, setDraft] = useState(null);
  const [jsonText, setJsonText] = useState('');
  const [jsonError, setJsonError] = useState('');
  const [viewMode, setViewMode] = useState('split'); // 'split' | 'json' | 'preview'
  const [jobText, setJobText] = useState('');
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

  const loadResumes = async (jwt) => {
    try {
      const res = await fetch('/api/resumes', {
        headers: { Authorization: `Bearer ${jwt}` }
      });
      if (res.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
        setToken('');
        return;
      }
      const data = await res.json();
      const list = Array.isArray(data.resumes) && data.resumes.length > 0 ? data.resumes : DEFAULT_RESUMES;
      setResumes(list);
      setSelectedId(list[0].id);
      syncDraft(structuredClone(list[0]));
    } catch {
      setResumes(DEFAULT_RESUMES);
      setSelectedId(DEFAULT_RESUMES[0].id);
      syncDraft(structuredClone(DEFAULT_RESUMES[0]));
      setStatusMsg('Modo offline local (API indisponível no momento).');
    }
  };

  useEffect(() => {
    if (token) loadResumes(token);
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

  const handleDuplicate = () => {
    if (!draft) return;
    const uid = `vaga-${Date.now().toString(36)}`;
    const clone = {
      ...structuredClone(draft),
      id: uid,
      slug: uid,
      targetRole: `${draft.targetRole || draft.role} (Nova Vaga)`
    };
    setResumes((prev) => [clone, ...prev]);
    setSelectedId(clone.id);
    syncDraft(clone);
    setStatusMsg('Novo JSON criado! Cole/edite para a vaga e clique em Salvar na VM.');
  };

  const handleSave = async () => {
    if (!draft || jsonError) {
      setStatusMsg('Corrija o JSON antes de salvar.');
      return;
    }
    setStatusMsg('Salvando na VM...');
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

  const handleDelete = async (id) => {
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

  // Análise ATS simples (estilo matcherService do job-tracker)
  const atsAnalysis = useMemo(() => {
    if (!draft || !jobText.trim()) return null;
    const rawTokens = jobText
      .toLowerCase()
      .split(/[\s,;|/()•\n]+/)
      .map((w) => w.trim())
      .filter((w) => w.length >= 3);
    const uniqueKeywords = [...new Set(rawTokens)].filter((w) =>
      ['oracle', 'sql', 'server', 'postgresql', 'postgres', 'mysql', 'mongodb', 'rman', 'pitr', 'datapump', 'linux', 'python', 'bash', 'terraform', 'docker', 'aws', 'azure', 'oci', 'cloud', 'flyway', 'tuning', 'awr', 'backup', 'restore', 'sre', 'kubernetes', 'react', 'node', 'api', 'rest', 'git', 'ci/cd', 'grafana', 't-sql', 'pl/sql', 'dms', 'cdc'].includes(w)
    );
    if (uniqueKeywords.length === 0) return null;
    const fullResumeText = JSON.stringify(draft).toLowerCase();
    const matched = uniqueKeywords.filter((k) => fullResumeText.includes(k));
    const missing = uniqueKeywords.filter((k) => !fullResumeText.includes(k));
    const score = Math.round((matched.length / uniqueKeywords.length) * 100);
    return { score, matched, missing };
  }, [draft, jobText]);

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
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Admin — JSON &amp; ATS Resume</h2>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: '1rem' }}>
            Entre para copiar o JSON padrão, adaptar currículos por vaga, analisar aderência ATS e salvar na sua VM.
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

  return (
    <section style={{ minHeight: '100vh', background: '#090d16', color: '#e2e8f0', padding: '1rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '0.9rem', paddingBottom: '0.7rem', borderBottom: '1px solid #1e293b' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link to="/" className="terminal-btn-sm secondary"><ArrowLeft size={14} /> Portfólio</Link>
            <h1 style={{ fontSize: '1.1rem', margin: 0, color: '#20d6c7' }}>Estúdio JSON / ATS de Currículos</h1>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="terminal-btn-sm secondary" onClick={() => setShowPassBox(!showPassBox)}>
              <KeyRound size={14} /> Alterar Senha
            </button>
            <button type="button" className="terminal-btn-sm secondary" onClick={handleLogout}>
              <LogOut size={14} /> Sair
            </button>
          </div>
        </header>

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
          <div style={{ marginBottom: '0.8rem', padding: '0.55rem 0.85rem', borderRadius: '8px', background: 'rgba(32,214,199,0.12)', border: '1px solid rgba(32,214,199,0.35)', color: '#20d6c7', fontSize: '0.83rem' }}>
            {statusMsg}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '1rem', alignItems: 'start' }}>
          {/* Sidebar de Currículos Salvos */}
          <aside style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '10px', padding: '0.85rem' }}>
            <button
              type="button"
              onClick={handleDuplicate}
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '0.6rem', borderRadius: '8px', border: 'none', background: '#20d6c7', color: '#090d16', fontWeight: 700, cursor: 'pointer', marginBottom: '0.8rem' }}
            >
              <Plus size={16} /> Nova Vaga (Duplicar JSON)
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
                        onClick={(e) => { e.stopPropagation(); handleDelete(r.id); }}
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

          {/* Área Principal: Barra de Ações + Analisador ATS + JSON + Preview HTML */}
          {draft && (
            <main style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {/* Barra Superior */}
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
                    <Printer size={14} /> Imprimir PDF (ATS)
                  </Link>
                  <button type="button" className="terminal-btn-sm primary" onClick={handleSave}>
                    <Save size={14} /> Salvar na VM
                  </button>
                </div>
              </div>

              {/* Analisador ATS (cole a descrição da vaga) */}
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

              {/* Editor JSON + Preview HTML ATS */}
              <div style={{ display: 'grid', gridTemplateColumns: viewMode === 'split' ? '1fr 1fr' : '1fr', gap: '1rem', alignItems: 'start' }}>
                {viewMode !== 'preview' && (
                  <div style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '10px', padding: '0.8rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.8rem' }}>
                      <span style={{ color: '#94a3b8' }}>JSON Padrão do Currículo (edite ou cole o JSON adaptado aqui):</span>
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
      </div>
    </section>
  );
};

export default AdminResumes;
