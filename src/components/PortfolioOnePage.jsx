import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Download,
    ExternalLink,
    Github,
    Linkedin,
    Mail,
    Phone,
    Check,
    ArrowRight,
    Terminal as TerminalIcon,
    Database,
    Cloud,
    Code2,
    Send
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
    neofetch,
    help,
    whoami,
    gitLog,
    kubectlSkills,
    rmanDemo,
    expdpDemo,
    getUptime,
    ls,
    readme,
    sudoRm,
    AUTOCOMPLETE
} from './terminal/commands';
import '../styles/onepage.css';

const FLAGSHIP = {
    id: 10,
    title: 'CloudOps Hub',
    subtitlePt: 'Plataforma Multi-Cloud de Observabilidade SRE & DBA',
    subtitleEn: 'Multi-Cloud SRE & DBA Observability Platform',
    descPt: 'Console único para operar VMs Oracle Cloud, nós Edge ARM64, containers Docker, backups RMAN/MySQL e telemetria histórica no Oracle ATP Always Free — com Zero Trust e consumo abaixo de 40 MB de RAM.',
    descEn: 'Single pane of glass to manage Oracle Cloud VMs, ARM64 Edge nodes, Docker containers, RMAN/MySQL backups, and historical telemetry on Oracle ATP Always Free — Zero Trust with under 40 MB RAM.',
    image: '/cloud_imgs/dashboard.png',
    stack: ['Next.js', 'Fastify', 'Oracle ATP', 'Docker', 'Cloudflare Tunnel', 'SSH2'],
    demoUrl: 'https://cloudopshub.com.br/landing',
    githubUrl: 'https://github.com/ViniScooper/CloudOps_Hub'
};

const SECONDARY_PROJECTS = [
    {
        id: 16,
        title: 'LEGALHUB — Legal Operations SaaS',
        badgePt: 'Em produção · 12 módulos',
        badgeEn: 'Live in production · 12 modules',
        descPt: 'Plataforma SaaS jurídica completa (12 módulos: Processos, CRM, GED/DocCollect, Prazos, Financeiro, Cálculos, Legal AI e Analytics) com RBAC, aprovação admin, Oracle ATP (13 tabelas LGH_*) e OCI Object Storage.',
        descEn: 'Full Legal Operations SaaS platform (12 modules: Cases, CRM, DMS/DocCollect, Deadlines, Finance, Legal Calculations, Legal AI & Analytics) with RBAC, admin approval workflow, Oracle ATP (13 LGH_* tables) and OCI Object Storage.',
        image: '/projects/legalhub_landing.png',
        stack: ['React 19', 'Node.js', 'Oracle ATP', 'OCI Bucket'],
        demoUrl: 'https://legalhub-phi.vercel.app/',
        githubUrl: 'https://github.com/ViniScooper/LEGALHUB'
    },
    {
        id: 14,
        title: 'Lottus Crochê — E-commerce Cloud',
        badgePt: 'Em produção · Cliente ativo',
        badgeEn: 'Live in production · Active client',
        descPt: 'Loja em operação migrada com zero downtime para Oracle ATP (ORDS REST) e OCI Object Storage Bucket em WebP — latência de 9s → 98ms e mídia 89% mais leve.',
        descEn: 'Live e-commerce migrated with zero downtime to Oracle ATP (ORDS REST) and OCI Object Storage Bucket in WebP — latency cut from 9s → 98ms and 89% lighter media.',
        image: 'https://objectstorage.sa-saopaulo-1.oraclecloud.com/n/gr88wz9mdro0/b/lottus-fotos/o/1797867546190-332711.webp',
        stack: ['Oracle ATP', 'OCI Bucket', 'Node.js', 'WebP'],
        demoUrl: 'https://lottus-eight.vercel.app/',
        githubUrl: 'https://github.com/ViniScooper/Lottus'
    },
    {
        id: 15,
        title: 'WiseEnglish — Plataforma CEFR (A1–C2)',
        badgePt: 'Em produção · Alunos ativos',
        badgeEn: 'Live in production · Active students',
        descPt: 'Plataforma EdTech completa (48 lições, 420 atividades, trilha em zigue-zague, Roleplay por voz e Certificação PDF) com backend Zero-ORM em Oracle ATP via ORDS REST.',
        descEn: 'Full CEFR EdTech platform (48 lessons, 420 exercises, zigzag trail, voice Roleplay, and PDF certification) powered by a Zero-ORM Node.js backend on Oracle ATP via ORDS REST.',
        image: '/projects/wiseenglish_preview.svg',
        stack: ['React', 'Oracle ATP', 'ORDS REST', 'Cloudflare'],
        demoUrl: 'https://plataforma-ingles-nine.vercel.app/',
        githubUrl: 'https://github.com/ViniScooper/plataforma_ingles'
    },
    {
        id: 6,
        title: 'ByteDataEngine Lakehouse',
        descPt: 'Motor metadata-driven (Data Fabric) para orquestração de pipelines e governança de dados em OCI.',
        descEn: 'Metadata-driven Data Fabric engine for pipeline orchestration and analytics governance on OCI.',
        image: '/bytedata_dashboard.png',
        stack: ['Python', 'FastAPI', 'OCI', 'SQL'],
        githubUrl: 'https://github.com/ViniScooper/bytedata-order-api'
    },
    {
        id: 11,
        title: 'FinControl Cloud',
        descPt: 'Gestão financeira desacoplada com API Node.js em Docker e persistência no Oracle Autonomous Database via ORDS REST.',
        descEn: 'Decoupled financial platform with Dockerized Node.js API and Oracle Autonomous Database persistence via ORDS REST.',
        image: '/projects/fincontrol_live.png',
        stack: ['Node.js', 'Oracle ATP', 'ORDS REST', 'Docker'],
        demoUrl: 'https://controle-financeiro-mauve-two.vercel.app/',
        githubUrl: 'https://github.com/ViniScooper/controle-financeiro'
    },
    {
        id: 13,
        title: 'Furdunço Café & Cultura',
        badgePt: 'Em produção · Cliente ativo',
        badgeEn: 'Live in production · Active client',
        descPt: 'Em operação real com cliente: cardápio digital, pedidos delivery e painel administrativo com API Node.js, MySQL 8 em Docker e monitoramento SRE.',
        descEn: 'Used in production by a real client: digital menu, delivery ordering, and admin console backed by Node.js API, Dockerized MySQL 8, and SRE monitoring.',
        image: '/projects/furdunco_live.png',
        stack: ['React', 'Node.js', 'MySQL 8', 'Docker'],
        demoUrl: 'https://furdunco-cafe-cultura.vercel.app/',
        githubUrl: 'https://github.com/ViniScooper/furdunco-cafe-cultura'
    },
    {
        id: 12,
        title: 'Boteco do Sivirino',
        badgePt: 'Em produção · Cliente ativo',
        badgeEn: 'Live in production · Active client',
        descPt: 'Em operação real com cliente: PDV e cardápio comercial com MySQL 8.0 dedicado em Docker e rotina automática de backups .sql.gz.',
        descEn: 'Used in production by a real client: commercial POS & digital menu backed by dedicated MySQL 8.0 in Docker and automated .sql.gz backups.',
        image: '/projects/boteco_live.png',
        stack: ['Node.js', 'MySQL 8', 'Docker', 'Bash'],
        demoUrl: 'https://cardapiodigital-gamma.vercel.app/',
        githubUrl: 'https://github.com/ViniScooper/cardapio_digital'
    }
];

const STACK_GROUPS = [
    {
        id: 'db',
        icon: Database,
        titlePt: 'Bancos de Dados',
        titleEn: 'Databases',
        items: [
            'Oracle 19c / 21c / 23ai',
            'Oracle RMAN (PITR)',
            'Data Pump (expdp/impdp)',
            'PostgreSQL (RDS / Aurora)',
            'SQL Server',
            'MongoDB',
            'MySQL 8.0'
        ]
    },
    {
        id: 'cloud',
        icon: Cloud,
        titlePt: 'Cloud & DevOps',
        titleEn: 'Cloud & DevOps',
        items: [
            'Oracle Cloud (OCI)',
            'AWS (RDS / DMS / EC2)',
            'Terraform (IaC)',
            'Docker',
            'Linux SRE (Ubuntu / OL)',
            'Flyway (CI/CD)',
            'Cloudflare Zero Trust'
        ]
    },
    {
        id: 'dev',
        icon: Code2,
        titlePt: 'Desenvolvimento',
        titleEn: 'Development',
        items: [
            'Node.js (Fastify / Express)',
            'React / Next.js',
            'Python',
            'Bash / Shell Scripting',
            'FastAPI',
            'GitHub Actions'
        ]
    }
];

const EXPERIENCE = [
    {
        rolePt: 'Database Administrator Pleno (Oracle)',
        roleEn: 'Mid-Level Database Administrator (Oracle)',
        company: 'In Forma Software',
        periodPt: 'Jul 2024 – Dez 2026',
        periodEn: 'Jul 2024 – Dec 2026',
        durationPt: '2 anos e 5 meses',
        durationEn: '2 yrs 5 mos',
        bulletsPt: [
            'Sustentação de bancos Oracle 19c/21c (Multitenant CDB/PDB e Data Guard) mantendo SLA de 99.98%.',
            'Disaster Recovery com Oracle RMAN (Full/Incremental, Archivelogs, PITR de PDB, RESTORE VALIDATE) e migrações com Data Pump (expdp/impdp).',
            'Tuning via AWR/ASH e automação Linux em Bash/Python, reduzindo tarefas operacionais manuais em mais de 50%.'
        ],
        bulletsEn: [
            'Operated mission-critical Oracle 19c/21c databases (Multitenant CDB/PDB, Data Guard) sustaining 99.98% uptime SLA.',
            'Led Disaster Recovery with Oracle RMAN (Full/Incremental, Archivelogs, PDB PITR, RESTORE VALIDATE) and Data Pump migrations.',
            'Performance tuning via AWR/ASH and Linux automation in Bash/Python, cutting manual toil by over 50%.'
        ]
    },
    {
        rolePt: 'Estágio em DevOps',
        roleEn: 'DevOps Intern (Remote — Portugal)',
        company: 'VANACI (Portugal)',
        periodPt: 'Jan 2024 – Jun 2024',
        periodEn: 'Jan 2024 – Jun 2024',
        durationPt: '6 meses',
        durationEn: '6 mos',
        bulletsPt: [
            'Sustentação e disponibilidade de aplicações em nuvem, atuando na configuração de ambientes, deploys e estabilidade dos serviços em produção.',
            'Gestão de fluxo Git, controle de branches, revisões e integração contínua entre ambientes (dev, homologação e produção).',
            'Coordenação de equipe de 3 integrantes e mentoria técnica em fundamentos de Cloud, configurações de infraestrutura e boas práticas de DevOps.'
        ],
        bulletsEn: [
            'Maintained cloud application availability, environment configurations, and production deployments.',
            'Managed Git workflows, branch governance, code reviews, and release coordination across environments.',
            'Coordinated a team of 3 members and mentored junior teammates on cloud fundamentals, infrastructure configuration, and DevOps best practices.'
        ]
    },
    {
        rolePt: 'Database Engineer & Software Developer',
        roleEn: 'Database Engineer & Software Developer',
        company: 'Cod.ERP Tecnologia',
        periodPt: 'Mai 2023 – Mai 2024',
        periodEn: 'May 2023 – May 2024',
        durationPt: '1 ano',
        durationEn: '1 yr',
        bulletsPt: [
            'Administração e tuning de SQL Server e PostgreSQL (AWS RDS) para ERPs corporativos de alta concorrência.',
            'Migrações heterogêneas com AWS DMS/CDC, versionamento de schema com Flyway e infraestrutura via Terraform.'
        ],
        bulletsEn: [
            'Administered and tuned SQL Server & PostgreSQL (AWS RDS) supporting high-concurrency enterprise ERPs.',
            'Built heterogeneous migrations with AWS DMS/CDC, schema CI/CD with Flyway, and IaC with Terraform.'
        ]
    },
    {
        rolePt: 'Estágio em Desenvolvimento (SAP ABAP)',
        roleEn: 'Software Development Intern (SAP ABAP)',
        company: 'KarneKeijo Logística',
        periodPt: 'Jan 2022 – Mar 2023',
        periodEn: 'Jan 2022 – Mar 2023',
        durationPt: '1 ano e 2 meses',
        durationEn: '1 yr 2 mos',
        bulletsPt: [
            'Desenvolvimento de rotinas e relatórios em SAP ABAP integrados a bases relacionais corporativas de logística.'
        ],
        bulletsEn: [
            'Developed custom SAP ABAP reports and business routines integrated with corporate relational databases.'
        ]
    }
];

const getInitialTerminalOutput = (lang) =>
    lang === 'pt'
        ? `role    : DBA Oracle & PostgreSQL · Cloud/DevOps\nexp     : 5+ anos em produção (SLA 99.98%)\nfocus   : RMAN PITR · Data Pump · OCI · AWS · Linux\nstatus  : pronto — clique num comando abaixo ou digite "help"`
        : `role    : Oracle & PostgreSQL DBA · Cloud/DevOps\nexp     : 5+ years in production (99.98% SLA)\nfocus   : RMAN PITR · Data Pump · OCI · AWS · Linux\nstatus  : ready — click a command below or type "help"`;

const PortfolioOnePage = () => {
    const { language, toggleLanguage } = useLanguage();
    const isPt = language === 'pt';

    const [copiedEmail, setCopiedEmail] = useState(false);
    const [cliInput, setCliInput] = useState('');
    const [cmdHistory, setCmdHistory] = useState([]);
    const [historyIdx, setHistoryIdx] = useState(-1);
    const [cliLog, setCliLog] = useState(() => [
        { cmd: 'status --brief', out: getInitialTerminalOutput(language) }
    ]);
    const cliLogRef = useRef(null);

    useEffect(() => {
        if (cliLogRef.current) {
            cliLogRef.current.scrollTop = cliLogRef.current.scrollHeight;
        }
    }, [cliLog]);

    useEffect(() => {
        const reRender = (raw) => {
            const c = (raw || '').trim().toLowerCase();
            if (c === 'status --brief') return getInitialTerminalOutput(language);
            if (c === 'neofetch') return neofetch(language);
            if (c === 'help') return help(language);
            if (c === 'whoami') return whoami(language);
            if (c === 'git log') return gitLog(language);
            if (c === 'kubectl get skills') return kubectlSkills();
            if (c === 'rman') return rmanDemo(language);
            if (c === 'expdp') return expdpDemo(language);
            if (c === 'uptime') return getUptime(language);
            if (c === 'ls') return ls();
            if (c === 'cat readme.md' || c === 'readme') return readme(language);
            if (c === 'sudo rm -rf /') return sudoRm(language);
            return null;
        };
        setCliLog((prev) =>
            prev.map((entry) => {
                const updated = reRender(entry.cmd);
                return updated ? { ...entry, out: updated } : entry;
            })
        );
    }, [language]);

    const handleCopyEmail = () => {
        navigator.clipboard?.writeText('vviniciuslourenco@gmail.com');
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2200);
    };

    const executeCliCommand = (cmdStr) => {
        const raw = cmdStr.trim();
        const c = raw.toLowerCase();
        if (!c) return;

        setCmdHistory((prev) => [raw, ...prev.filter((item) => item !== raw)]);
        setHistoryIdx(-1);
        setCliInput('');

        if (c === 'clear' || c === 'cls') {
            setCliLog([]);
            return;
        }

        let out = '';
        if (c === 'help') out = help(language);
        else if (c === 'whoami') out = whoami(language);
        else if (c === 'neofetch') out = neofetch(language);
        else if (c === 'git log') out = gitLog(language);
        else if (c === 'kubectl get skills' || c === 'skills') out = kubectlSkills();
        else if (c === 'rman') out = rmanDemo(language);
        else if (c === 'expdp') out = expdpDemo(language);
        else if (c === 'uptime') out = getUptime(language);
        else if (c === 'ls') out = ls();
        else if (c === 'cat readme.md' || c === 'readme') out = readme(language);
        else if (c === 'sudo rm -rf /') out = sudoRm(language);
        else if (c === 'cv pt') {
            window.open('/curriculo_pt.pdf', '_blank', 'noopener,noreferrer');
            out = isPt ? 'Abrindo currículo PT-BR (PDF)...' : 'Opening PT-BR resume (PDF)...';
        } else if (c === 'cv en') {
            window.open('/curriculo_en.pdf', '_blank', 'noopener,noreferrer');
            out = isPt ? 'Abrindo currículo EN (PDF)...' : 'Opening EN resume (PDF)...';
        } else if (c === 'projects' || c === 'projetos') {
            document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' });
            out = isPt ? 'Navegando para #projetos...' : 'Scrolling to #projects...';
        } else if (c === 'about' || c === 'sobre') {
            document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' });
            out = isPt ? 'Navegando para #sobre...' : 'Scrolling to #about...';
        } else if (c === 'contact' || c === 'contato') {
            document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
            out = isPt ? 'Navegando para #contato...' : 'Scrolling to #contact...';
        } else if (c === 'copy email') {
            handleCopyEmail();
            out = isPt ? 'E-mail copiado: vviniciuslourenco@gmail.com' : 'Copied: vviniciuslourenco@gmail.com';
        } else {
            out = isPt
                ? `bash: ${raw}: comando não encontrado. Tente "help", "rman", "git log" ou "expdp".`
                : `bash: ${raw}: command not found. Try "help", "rman", "git log" or "expdp".`;
        }

        setCliLog((prev) => [...prev.slice(-8), { cmd: raw, out }]);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        executeCliCommand(cliInput);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (cmdHistory.length > 0) {
                const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
                setHistoryIdx(next);
                setCliInput(cmdHistory[next]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIdx > 0) {
                const next = historyIdx - 1;
                setHistoryIdx(next);
                setCliInput(cmdHistory[next]);
            } else {
                setHistoryIdx(-1);
                setCliInput('');
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            const val = cliInput.trim().toLowerCase();
            if (!val) return;
            const match = AUTOCOMPLETE.find((cmd) => cmd.startsWith(val));
            if (match) setCliInput(match);
        }
    };

    return (
        <div className="op-page">
            {/* Topbar limpa */}
            <header className="op-nav">
                <div className="op-container op-nav-inner">
                    <a href="#topo" className="op-brand">
                        <span className="op-flash-logo" aria-hidden="true">
                            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="16" cy="16" r="14" fill="#05070a" stroke="#38bdf8" strokeWidth="2" />
                                <circle cx="16" cy="16" r="10.5" fill="#0ea5e9" fillOpacity="0.12" />
                                <path d="M18.8 5.2L9.5 17.2H15.6L13.1 26.8L22.5 14.8H16.4L18.8 5.2Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="0.7" strokeLinejoin="round" />
                            </svg>
                        </span>
                        <span>viniscooper</span>
                    </a>

                    <nav className="op-nav-links" aria-label="Navegação principal">
                        <a href="#sobre">{isPt ? 'Sobre' : 'About'}</a>
                        <a href="#projetos">{isPt ? 'Projetos' : 'Projects'}</a>
                        <a href="#stack">Stack</a>
                        <a href="#experiencia">{isPt ? 'Experiência' : 'Experience'}</a>
                        <a href="#contato">{isPt ? 'Contato' : 'Contact'}</a>
                    </nav>

                    <div className="op-lang-toggle" role="group" aria-label="Language">
                        <button
                            type="button"
                            className={isPt ? 'active' : ''}
                            onClick={() => !isPt && toggleLanguage()}
                        >
                            PT
                        </button>
                        <button
                            type="button"
                            className={!isPt ? 'active' : ''}
                            onClick={() => isPt && toggleLanguage()}
                        >
                            EN
                        </button>
                    </div>
                </div>
            </header>

            {/* HERO — Primeira tela sem precisar clicar */}
            <section id="topo" className="op-hero">
                <div className="op-container op-hero-grid">
                    <div className="op-hero-left">
                        <div className="op-identity-row">
                            <div className="op-avatar op-avatar-flash" aria-hidden="true">
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M19.2 4.5L9.2 17.4H15.6L12.8 27.5L22.8 14.6H16.4L19.2 4.5Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="0.9" strokeLinejoin="round" />
                                </svg>
                                <span className="op-avatar-status" title="Online" />
                            </div>
                            <span className="op-availability">
                                {isPt ? 'Disponível · Remoto Global' : 'Available · Global Remote'}
                            </span>
                        </div>

                        <h1 className="op-name">José Vinícius Lourenço</h1>
                        <p className="op-headline">
                            {isPt
                                ? 'DBA Oracle & PostgreSQL · DevOps · Recife, remoto global'
                                : 'Oracle & PostgreSQL DBA · DevOps · Recife, global remote'}
                        </p>

                        <p className="op-hero-summary">
                            {isPt
                                ? '5+ anos mantendo bancos OLTP de missão crítica no ar (SLA 99.98%), Disaster Recovery com RMAN, migrações Data Pump e automação em OCI & AWS.'
                                : '5+ years keeping mission-critical OLTP databases online (99.98% SLA), RMAN Disaster Recovery, Data Pump migrations, and OCI & AWS automation.'}
                        </p>

                        <div className="op-hero-actions">
                            <a
                                href={isPt ? '/curriculo_pt.pdf' : '/curriculo_en.pdf'}
                                download={isPt ? 'Jose_Vinicius_Lourenco_Curriculo.pdf' : 'Jose_Vinicius_Lourenco_Resume.pdf'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="op-btn op-btn-primary"
                            >
                                <Download size={16} />
                                {isPt ? 'Baixar CV' : 'Download Resume'}
                            </a>

                            <a
                                href="https://cloudopshub.com.br/landing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="op-btn op-btn-secondary"
                            >
                                <span>CloudOps Hub</span>
                                <ExternalLink size={15} />
                            </a>

                            <a
                                href={isPt ? '/curriculo_en.pdf' : '/curriculo_pt.pdf'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="op-btn-ghost"
                            >
                                {isPt ? 'Resume (EN)' : 'Currículo (PT)'}
                            </a>
                        </div>
                    </div>

                    {/* Terminal lateral interativo (elemento visual + comandos reais) */}
                    <div className="op-terminal" aria-label="Terminal interativo DBA">
                        <div className="op-terminal-bar">
                            <div className="op-terminal-dots">
                                <span />
                                <span />
                                <span />
                            </div>
                            <span className="op-terminal-title">
                                <TerminalIcon size={12} /> vini@dba-node-01:~
                            </span>
                        </div>

                        <div className="op-terminal-output" ref={cliLogRef}>
                            {cliLog.map((entry, idx) => (
                                <div key={idx} className="op-term-entry">
                                    <div className="op-term-cmd">
                                        <span className="op-t-green">vini@dba</span>:
                                        <span className="op-t-blue">~</span>$ {entry.cmd}
                                    </div>
                                    <pre className="op-term-pre">{entry.out}</pre>
                                </div>
                            ))}
                        </div>

                        <div className="op-terminal-chips">
                            <button type="button" onClick={() => executeCliCommand('rman')}>rman</button>
                            <button type="button" onClick={() => executeCliCommand('expdp')}>expdp</button>
                            <button type="button" onClick={() => executeCliCommand('git log')}>git log</button>
                            <button type="button" onClick={() => executeCliCommand('kubectl get skills')}>skills</button>
                            <button type="button" onClick={() => executeCliCommand('clear')}>clear</button>
                        </div>

                        <form onSubmit={handleFormSubmit} className="op-terminal-form">
                            <span className="op-t-green">$</span>
                            <input
                                type="text"
                                value={cliInput}
                                onChange={(e) => {
                                    setCliInput(e.target.value);
                                    if (historyIdx !== -1) setHistoryIdx(-1);
                                }}
                                onKeyDown={handleKeyDown}
                                placeholder={isPt ? 'help · rman · git log (Tab)' : 'help · rman · git log (Tab)'}
                                aria-label="Comando do terminal"
                            />
                            <button type="submit" aria-label="Executar comando">
                                <Send size={13} />
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* SOBRE */}
            <section id="sobre" className="op-section">
                <div className="op-container">
                    <div className="op-section-head">
                        <span className="op-eyebrow">{isPt ? 'Sobre' : 'About'}</span>
                        <h2>{isPt ? 'Banco de dados que não cai e backup que restaura.' : 'Databases that stay up and backups that restore.'}</h2>
                    </div>

                    <div className="op-about-grid">
                        <p className="op-about-text">
                            {isPt
                                ? 'Atuo há 5+ anos na administração de bancos de missão crítica (Oracle 19c/21c/23ai, PostgreSQL AWS RDS/Aurora e SQL Server), com foco em alta disponibilidade (SLA 99.98%), Disaster Recovery com RMAN (PITR de PDB, Archivelogs e RESTORE VALIDATE) e migrações com Data Pump. Trabalho diariamente com infraestrutura OCI e AWS, automação Linux em Bash/Python, Terraform e Docker — com inglês fluente para times globais.'
                                : '5+ years operating mission-critical databases (Oracle 19c/21c/23ai, PostgreSQL AWS RDS/Aurora, and SQL Server), focused on high availability (99.98% SLA), Oracle RMAN Disaster Recovery (PDB PITR, Archivelogs, RESTORE VALIDATE), and Data Pump migrations. Hands-on across OCI and AWS infrastructure, Linux automation in Bash/Python, Terraform, and Docker — with fluent English for global engineering teams.'}
                        </p>

                        <div className="op-stats">
                            <div className="op-stat">
                                <strong>5+</strong>
                                <span>{isPt ? 'Anos em produção' : 'Years in prod'}</span>
                            </div>
                            <div className="op-stat">
                                <strong>99.98%</strong>
                                <span>{isPt ? 'SLA sustentado' : 'Uptime SLA'}</span>
                            </div>
                            <div className="op-stat">
                                <strong>-50%</strong>
                                <span>{isPt ? 'Tarefas manuais' : 'Manual toil'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROJETOS */}
            <section id="projetos" className="op-section">
                <div className="op-container">
                    <div className="op-section-head">
                        <span className="op-eyebrow">{isPt ? 'Projetos' : 'Projects'}</span>
                        <h2>{isPt ? 'Sistemas reais em produção' : 'Real systems in production'}</h2>
                    </div>

                    {/* Projeto em destaque: CloudOps Hub */}
                    <article className="op-flagship">
                        <div className="op-flagship-media">
                            <img src={FLAGSHIP.image} alt={FLAGSHIP.title} loading="lazy" />
                        </div>
                        <div className="op-flagship-body">
                            <span className="op-flagship-tag">{isPt ? 'Destaque' : 'Featured'}</span>
                            <h3>{FLAGSHIP.title}</h3>
                            <p className="op-flagship-sub">{isPt ? FLAGSHIP.subtitlePt : FLAGSHIP.subtitleEn}</p>
                            <p className="op-flagship-desc">{isPt ? FLAGSHIP.descPt : FLAGSHIP.descEn}</p>

                            <div className="op-chips">
                                {FLAGSHIP.stack.map((tech) => (
                                    <span key={tech} className="op-chip">{tech}</span>
                                ))}
                            </div>

                            <div className="op-card-links">
                                <a href={FLAGSHIP.demoUrl} target="_blank" rel="noopener noreferrer" className="op-link-primary">
                                    {isPt ? 'Ver Landing & Prints' : 'Live Showcase'} <ExternalLink size={14} />
                                </a>
                                <a href={FLAGSHIP.githubUrl} target="_blank" rel="noopener noreferrer" className="op-link">
                                    <Github size={14} /> GitHub
                                </a>
                                <Link to={`/project/${FLAGSHIP.id}`} className="op-link">
                                    {isPt ? 'Arquitetura' : 'Architecture'} <ArrowRight size={14} />
                                </Link>
                            </div>
                        </div>
                    </article>

                    {/* Demais projetos */}
                    <div className="op-projects-grid">
                        {SECONDARY_PROJECTS.map((proj) => (
                            <article key={proj.id} className="op-project-card">
                                <div className="op-project-media">
                                    <img src={proj.image} alt={proj.title} loading="lazy" />
                                </div>
                                <div className="op-project-body">
                                    <div className="op-project-title-row">
                                        <h4>{proj.title}</h4>
                                        {(proj.badgePt || proj.badgeEn) && (
                                            <span className="op-live-badge">
                                                <span className="op-live-dot" />
                                                {isPt ? proj.badgePt : proj.badgeEn}
                                            </span>
                                        )}
                                    </div>
                                    <p>{isPt ? proj.descPt : proj.descEn}</p>
                                    <div className="op-chips">
                                        {proj.stack.map((tech) => (
                                            <span key={tech} className="op-chip">{tech}</span>
                                        ))}
                                    </div>
                                    <div className="op-card-links">
                                        {proj.demoUrl && (
                                            <a href={proj.demoUrl} target="_blank" rel="noopener noreferrer" className="op-link-primary">
                                                Demo <ExternalLink size={13} />
                                            </a>
                                        )}
                                        {proj.githubUrl && (
                                            <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="op-link">
                                                <Github size={13} /> GitHub
                                            </a>
                                        )}
                                        <Link to={`/project/${proj.id}`} className="op-link">
                                            {isPt ? 'Detalhes' : 'Details'} <ArrowRight size={13} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* STACK */}
            <section id="stack" className="op-section">
                <div className="op-container">
                    <div className="op-section-head">
                        <span className="op-eyebrow">Stack</span>
                        <h2>{isPt ? 'Tecnologias do dia a dia' : 'Core technical stack'}</h2>
                    </div>

                    <div className="op-stack-grid">
                        {STACK_GROUPS.map((group) => {
                            const Icon = group.icon;
                            return (
                                <div key={group.id} className="op-stack-card">
                                    <div className="op-stack-title">
                                        <Icon size={16} />
                                        <h3>{isPt ? group.titlePt : group.titleEn}</h3>
                                    </div>
                                    <div className="op-chips">
                                        {group.items.map((item) => (
                                            <span key={item} className="op-chip">{item}</span>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* EXPERIÊNCIA */}
            <section id="experiencia" className="op-section">
                <div className="op-container">
                    <div className="op-section-head">
                        <span className="op-eyebrow">{isPt ? 'Experiência' : 'Experience'}</span>
                        <h2>{isPt ? 'Trajetória profissional' : 'Career timeline'}</h2>
                    </div>

                    <div className="op-timeline">
                        {EXPERIENCE.map((exp) => (
                            <div key={exp.company} className="op-timeline-item">
                                <div className="op-timeline-meta">
                                    <span className="op-timeline-period">{isPt ? exp.periodPt : exp.periodEn}</span>
                                    <span className="op-timeline-dur">{isPt ? exp.durationPt : exp.durationEn}</span>
                                </div>
                                <div className="op-timeline-content">
                                    <h3>{isPt ? exp.rolePt : exp.roleEn}</h3>
                                    <span className="op-timeline-company">{exp.company}</span>
                                    <ul>
                                        {(isPt ? exp.bulletsPt : exp.bulletsEn).map((b, i) => (
                                            <li key={i}>{b}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CONTATO */}
            <section id="contato" className="op-section op-contact-section">
                <div className="op-container">
                    <div className="op-contact-box">
                        <div>
                            <span className="op-eyebrow">{isPt ? 'Contato' : 'Contact'}</span>
                            <h2>{isPt ? 'Vamos conversar sobre sua vaga ou projeto?' : 'Looking for a DBA or Cloud SRE?'}</h2>
                            <p className="op-contact-sub">
                                {isPt
                                    ? 'Disponível para posições de DBA Oracle/PostgreSQL, Cloud Engineer ou SRE — Brasil ou remoto internacional.'
                                    : 'Available for Oracle/PostgreSQL DBA, Cloud Engineer, or SRE roles — Brazil or global remote.'}
                            </p>
                        </div>

                        <div className="op-contact-links">
                            <button type="button" onClick={handleCopyEmail} className="op-contact-card">
                                {copiedEmail ? <Check size={16} /> : <Mail size={16} />}
                                <div>
                                    <strong>{copiedEmail ? (isPt ? 'E-mail copiado!' : 'Copied!') : 'E-mail'}</strong>
                                    <span>vviniciuslourenco@gmail.com</span>
                                </div>
                            </button>

                            <a
                                href="https://linkedin.com/in/jose-vinicius-louren%C3%A7o-1a6b9014a/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="op-contact-card"
                            >
                                <Linkedin size={16} />
                                <div>
                                    <strong>LinkedIn</strong>
                                    <span>/in/jose-vinicius-lourenco</span>
                                </div>
                            </a>

                            <a
                                href="https://github.com/ViniScooper"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="op-contact-card"
                            >
                                <Github size={16} />
                                <div>
                                    <strong>GitHub</strong>
                                    <span>@ViniScooper</span>
                                </div>
                            </a>

                            <a
                                href="https://wa.me/5581995126839"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="op-contact-card"
                            >
                                <Phone size={16} />
                                <div>
                                    <strong>WhatsApp</strong>
                                    <span>(81) 99512-6839</span>
                                </div>
                            </a>
                        </div>
                    </div>

                    <footer className="op-footer">
                        <span>© 2026 José Vinícius Lourenço</span>
                        <span>viniscooper.com.br</span>
                    </footer>
                </div>
            </section>
        </div>
    );
};

export default PortfolioOnePage;
