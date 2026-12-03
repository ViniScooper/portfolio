import React, { useState, useEffect } from 'react';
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
  FileText
} from 'lucide-react';
import { DEFAULT_RESUMES } from '../data/defaultResumes';

const TOKEN_KEY = 'vini_admin_jwt';

const AdminResumes = () => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [resumes, setResumes] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [draft, setDraft] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [newPass, setNewPass] = useState('');
  const [showPassBox, setShowPassBox] = useState(false);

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
      setDraft(structuredClone(list[0]));
    } catch {
      setResumes(DEFAULT_RESUMES);
      setSelectedId(DEFAULT_RESUMES[0].id);
      setDraft(structuredClone(DEFAULT_RESUMES[0]));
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

  const selectResume = (item) => {
    setSelectedId(item.id);
    setDraft(structuredClone(item));
    setStatusMsg('');
  };

  const handleDuplicate = () => {
    if (!draft) return;
    const uid = `vaga-${Date.now().toString(36)}`;
    const clone = {
      ...structuredClone(draft),
      id: uid,
      slug: uid,
      targetRole: `${draft.targetRole} (Cópia)`
    };
    setResumes((prev) => [clone, ...prev]);
    setSelectedId(clone.id);
    setDraft(clone);
    setStatusMsg('Cópia criada — ajuste para a vaga e clique em Salvar.');
  };

  const handleSave = async () => {
    if (!draft) return;
    setStatusMsg('Salvando na VM / Oracle...');
    try {
      const res = await fetch('/api/resumes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(draft)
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
      setDraft(structuredClone(saved));
      setSelectedId(saved.id);
      setStatusMsg('Salvo com sucesso na VM Oracle!');
    } catch {
      setStatusMsg('Erro de rede ao salvar.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Excluir este perfil de currículo?')) return;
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
    setDraft(structuredClone(nextList[0]));
    setStatusMsg('Perfil removido.');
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

  const copyPublicLink = () => {
    if (!draft) return;
    const url = `${window.location.origin}/cv/${draft.slug}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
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
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Admin — Currículos por Vaga</h2>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: '1rem' }}>
            Entre com sua senha de administrador para editar, adaptar e gerar PDFs dos seus currículos.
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
          <button
            type="submit"
            style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: 'none', background: '#20d6c7', color: '#090d16', fontWeight: 700, cursor: 'pointer' }}
          >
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
    <section style={{ minHeight: '100vh', background: '#090d16', color: '#e2e8f0', padding: '1.25rem' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid #1e293b' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link to="/" className="terminal-btn-sm secondary"><ArrowLeft size={14} /> Portfólio</Link>
            <h1 style={{ fontSize: '1.15rem', margin: 0, color: '#20d6c7' }}>Estúdio de Currículos por Vaga</h1>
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
          <form onSubmit={handleChangePassword} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1rem', padding: '0.75rem', background: '#111827', borderRadius: '8px', border: '1px solid #334155' }}>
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
          <div style={{ marginBottom: '0.9rem', padding: '0.6rem 0.9rem', borderRadius: '8px', background: 'rgba(32,214,199,0.12)', border: '1px solid rgba(32,214,199,0.35)', color: '#20d6c7', fontSize: '0.84rem' }}>
            {statusMsg}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '1rem', alignItems: 'start' }}>
          {/* Sidebar */}
          <aside style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '10px', padding: '0.9rem' }}>
            <button
              type="button"
              onClick={handleDuplicate}
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '0.6rem', borderRadius: '8px', border: 'none', background: '#20d6c7', color: '#090d16', fontWeight: 700, cursor: 'pointer', marginBottom: '0.85rem' }}
            >
              <Plus size={16} /> Nova Vaga (Duplicar)
            </button>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {resumes.map((r) => (
                <div
                  key={r.id}
                  onClick={() => selectResume(r)}
                  style={{
                    padding: '0.65rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    background: selectedId === r.id ? 'rgba(32,214,199,0.14)' : '#0f172a',
                    border: selectedId === r.id ? '1px solid #20d6c7' : '1px solid #1e293b'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#f8fafc' }}>
                      <FileText size={13} style={{ display: 'inline', marginRight: '5px', verticalAlign: '-2px' }} />
                      {r.targetRole}
                    </span>
                    {resumes.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); handleDelete(r.id); }}
                        style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                        title="Excluir"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '3px' }}>
                    {r.lang?.toUpperCase()} · /cv/{r.slug}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Editor */}
          {draft && (
            <main style={{ background: '#111827', border: '1px solid #1e293b', borderRadius: '10px', padding: '1.1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>Marque ou desmarque blocos para adaptar em segundos:</span>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button type="button" className="terminal-btn-sm secondary" onClick={copyPublicLink}>
                    {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Link Copiado!' : 'Copiar Link /cv'}
                  </button>
                  <Link to={`/cv/${draft.slug}`} target="_blank" className="terminal-btn-sm secondary">
                    <Printer size={14} /> Abrir / Gerar PDF
                  </Link>
                  <button type="button" className="terminal-btn-sm primary" onClick={handleSave}>
                    <Save size={14} /> Salvar na VM
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 100px', gap: '8px' }}>
                <label style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                  Nome da Vaga / Perfil
                  <input
                    value={draft.targetRole || ''}
                    onChange={(e) => setDraft({ ...draft, targetRole: e.target.value })}
                    style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                  />
                </label>
                <label style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                  Slug da URL (/cv/...)
                  <input
                    value={draft.slug || ''}
                    onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                    style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                  />
                </label>
                <label style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                  Idioma
                  <select
                    value={draft.lang || 'pt'}
                    onChange={(e) => setDraft({ ...draft, lang: e.target.value })}
                    style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                  >
                    <option value="pt">PT</option>
                    <option value="en">EN</option>
                  </select>
                </label>
              </div>

              <label style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                Título Profissional (cabeçalho do CV)
                <input
                  value={draft.title || ''}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                />
              </label>

              <label style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                Resumo Profissional (3–4 linhas)
                <textarea
                  rows={3}
                  value={draft.summary || ''}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                  style={{ width: '100%', marginTop: '4px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
                />
              </label>

              <div>
                <h3 style={{ fontSize: '0.88rem', color: '#20d6c7', marginBottom: '0.5rem' }}>Habilidades Técnicas (marque para incluir)</h3>
                {(draft.skills || []).map((sk, idx) => (
                  <div key={sk.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <input
                      type="checkbox"
                      checked={sk.enabled}
                      onChange={(e) => {
                        const skills = [...draft.skills];
                        skills[idx] = { ...sk, enabled: e.target.checked };
                        setDraft({ ...draft, skills });
                      }}
                    />
                    <input
                      value={sk.category}
                      onChange={(e) => {
                        const skills = [...draft.skills];
                        skills[idx] = { ...sk, category: e.target.value };
                        setDraft({ ...draft, skills });
                      }}
                      style={{ width: '180px', padding: '0.4rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff', fontSize: '0.8rem' }}
                    />
                    <input
                      value={sk.items}
                      onChange={(e) => {
                        const skills = [...draft.skills];
                        skills[idx] = { ...sk, items: e.target.value };
                        setDraft({ ...draft, skills });
                      }}
                      style={{ flex: 1, padding: '0.4rem', borderRadius: '6px', border: '1px solid #334155', background: '#0f172a', color: '#fff', fontSize: '0.8rem' }}
                    />
                  </div>
                ))}
              </div>

              <div>
                <h3 style={{ fontSize: '0.88rem', color: '#20d6c7', marginBottom: '0.5rem' }}>Experiências & Bullets</h3>
                {(draft.experiences || []).map((exp, eIdx) => (
                  <div key={exp.id} style={{ padding: '0.7rem', borderRadius: '8px', background: '#0f172a', border: '1px solid #1e293b', marginBottom: '0.6rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>
                      <input
                        type="checkbox"
                        checked={exp.enabled}
                        onChange={(e) => {
                          const experiences = [...draft.experiences];
                          experiences[eIdx] = { ...exp, enabled: e.target.checked };
                          setDraft({ ...draft, experiences });
                        }}
                      />
                      {exp.role} — {exp.company} ({exp.period})
                    </label>
                    {(exp.bullets || []).map((b, bIdx) => (
                      <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '18px', marginBottom: '4px' }}>
                        <input
                          type="checkbox"
                          checked={b.enabled}
                          onChange={(e) => {
                            const experiences = [...draft.experiences];
                            const bullets = [...exp.bullets];
                            bullets[bIdx] = { ...b, enabled: e.target.checked };
                            experiences[eIdx] = { ...exp, bullets };
                            setDraft({ ...draft, experiences });
                          }}
                        />
                        <input
                          value={b.text}
                          onChange={(e) => {
                            const experiences = [...draft.experiences];
                            const bullets = [...exp.bullets];
                            bullets[bIdx] = { ...b, text: e.target.value };
                            experiences[eIdx] = { ...exp, bullets };
                            setDraft({ ...draft, experiences });
                          }}
                          style={{ flex: 1, padding: '0.35rem 0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#111827', color: '#e2e8f0', fontSize: '0.78rem' }}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </main>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminResumes;
