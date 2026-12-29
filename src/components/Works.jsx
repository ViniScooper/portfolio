import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';
import { 
  ExternalLink, 
  Github, 
  ChevronDown, 
  ChevronUp, 
  Zap, 
  Layers, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

const featuredHeroProject = {
    id: 10,
    title: "CloudOps Hub — Plataforma de Observabilidade & SRE",
    category: "CLOUD SRE / ORACLE ATP / DOCKER",
    image: "/Gemini_Generated_Image_m3mlltm3mlltm3ml.png",
    descPt: "Plataforma privada de observabilidade e confiabilidade de infraestrutura (SRE) com auto-healing ativo por sondas HTTP, streaming de Docker logs sem SSH e séries temporais no Oracle Autonomous Database (ATP Always Free) com praticamente zero impacto de RAM no servidor.",
    descEn: "Private cloud observability and SRE platform featuring active HTTP probing auto-healing, SSH-less live container logging, and historical time-series persisted in Oracle Autonomous Database (ATP Always Free) with under 10 MB RAM host overhead.",
    stack: ["Next.js 16", "React 19", "Fastify", "Docker", "Oracle ATP", "ORDS REST", "Cloudflare Tunnels", "SRE"],
    demoUrl: "https://cloudopshub.com.br/landing",
    githubUrl: "https://github.com/ViniScooper/CloudOps_Hub"
};

const otherProjects = [
    {
        id: 16,
        title: "LEGALHUB — Legal Operations SaaS",
        category: "LEGALTECH SAAS / ORACLE ATP / OCI BUCKET",
        image: "/projects/legalhub_landing.png",
        descPt: "Plataforma SaaS jurídica completa (12 módulos: Processos, CRM, GED/DocCollect, Prazos, Financeiro, Cálculos, Legal AI e Analytics) com RBAC, aprovação admin, Oracle ATP (13 tabelas LGH_*) e OCI Object Storage.",
        descEn: "Full Legal Operations SaaS platform (12 modules: Cases, CRM, DMS/DocCollect, Deadlines, Finance, Legal Calculations, Legal AI & Analytics) with RBAC, admin approval workflow, Oracle ATP (13 LGH_* tables) and OCI Object Storage.",
        stack: ["React 19", "Node.js", "Oracle ATP", "OCI Object Storage", "RBAC", "Cloudflare Tunnels"],
        demoUrl: "https://legalhub-phi.vercel.app/",
        githubUrl: "https://github.com/ViniScooper/LEGALHUB"
    },
    {
        id: 14,
        title: "Lottus Crochê — E-commerce & Migração Oracle ATP + OCI Bucket",
        category: "E-COMMERCE / ORACLE ATP / OCI BUCKET",
        image: "https://objectstorage.sa-saopaulo-1.oraclecloud.com/n/gr88wz9mdro0/b/lottus-fotos/o/1797867546190-332711.webp",
        descPt: "E-commerce artesanal em produção migrado com zero downtime de MongoDB/Prisma para Oracle ATP (ORDS REST) e OCI Object Storage Bucket em WebP — reduzindo latência de /config de 9s para 98ms e peso das fotos de 26,2 MB para 2,85 MB.",
        descEn: "Production artisanal e-commerce migrated with zero downtime from MongoDB/Prisma to Oracle ATP (ORDS REST) and OCI Object Storage Bucket in WebP — cutting /config latency from 9s to 98ms and media footprint from 26.2 MB to 2.85 MB.",
        stack: ["React", "Node.js", "Oracle ATP", "OCI Object Storage", "WebP", "ORDS REST"],
        demoUrl: "https://lottus-eight.vercel.app/",
        githubUrl: "https://github.com/ViniScooper/Lottus"
    },
    {
        id: 15,
        title: "WiseEnglish — Plataforma CEFR (A1–C2) em Oracle ATP",
        category: "EDTECH / ORACLE ATP / FULL STACK",
        image: "/projects/wiseenglish_preview.svg",
        descPt: "Plataforma completa de ensino de inglês padrão internacional CEFR (48 lições, 420 atividades, trilha em zigue-zague, Roleplay por voz e Certificação em PDF) com backend Zero-ORM em Oracle ATP via ORDS REST e Cloudflare Tunnels.",
        descEn: "Full CEFR-aligned English learning platform (48 lessons, 420 exercises, zigzag trail, voice Roleplay, and PDF certification) powered by a Zero-ORM Node.js backend on Oracle ATP via ORDS REST and Cloudflare Tunnels.",
        stack: ["React", "MUI", "Node.js", "Oracle ATP", "ORDS REST", "Cloudflare Tunnels"],
        demoUrl: "https://plataforma-ingles-nine.vercel.app/",
        githubUrl: "https://github.com/ViniScooper/plataforma_ingles"
    },
    {
        id: 11,
        title: "FinControl — Gestão Financeira Cloud",
        category: "FINTECH / ORACLE ATP / DOCKER",
        image: "/projects/fincontrol_live.png",
        descPt: "Controle financeiro corporativo desacoplado com API Node.js conteinerizada em Docker e banco transacional Oracle ATP via ORDS REST.",
        descEn: "Decoupled financial management system with Dockerized Node.js API and Oracle Autonomous Database (ATP) persistence via ORDS REST.",
        stack: ["Node.js", "Express", "Docker", "Oracle ATP", "ORDS REST", "Cloudflare Tunnels"],
        demoUrl: "https://controle-financeiro-mauve-two.vercel.app/",
        githubUrl: "https://github.com/ViniScooper/controle-financeiro"
    },
    {
        id: 13,
        title: "Furdunço Café & Cultura — Cardápio Digital & Delivery",
        category: "FULL STACK / MYSQL / DOCKER",
        image: "/projects/furdunco_live.png",
        descPt: "Plataforma completa de cardápio digital, pedidos delivery e gestão administrativa com API Node.js em Docker, banco relacional MySQL e monitoramento integrado ao CloudOps Hub.",
        descEn: "Full-stack digital menu, delivery ordering, and admin management platform with Dockerized Node.js API, MySQL relational database, and CloudOps Hub observability.",
        stack: ["React", "Vite", "Node.js", "MySQL", "Docker", "Cloudflare Tunnels"],
        demoUrl: "https://furdunco-cafe-cultura.vercel.app/",
        githubUrl: "https://github.com/ViniScooper/furdunco-cafe-cultura"
    },
    {
        id: 12,
        title: "Boteco do Sivirino — PDV & Gestão",
        category: "FULL STACK / MYSQL / DOCKER",
        image: "/projects/boteco_live.png",
        descPt: "Sistema comercial e PDV ágil para setor gastronômico com MySQL dedicado em Docker e pipeline de backup automatizado .sql.gz no CloudOps Hub.",
        descEn: "Commercial POS and inventory management system with dedicated MySQL in Docker and automated .sql.gz snapshot pipelines in CloudOps Hub.",
        stack: ["Node.js", "Express", "MySQL 8.0", "Docker", "Cloudflare Tunnels", "Bash"],
        demoUrl: "https://cardapiodigital-gamma.vercel.app/",
        githubUrl: "https://github.com/ViniScooper/cardapio_digital"
    },
    {
        id: 6,
        title: "ByteDataEngine Lakehouse",
        category: "DATA ENGINEERING / OCI",
        image: "/bytedata_dashboard.png",
        descPt: "Motor de abstração e governança de dados (Data Fabric) metadata-driven para orquestração de pipelines e analytics em OCI.",
        descEn: "Metadata-driven Data Fabric engine for pipeline orchestration and analytics governance in Oracle Cloud Infrastructure.",
        stack: ["Python", "FastAPI", "Oracle Cloud (OCI)", "SQL", "Data Pipelines"],
        githubUrl: "https://github.com/ViniScooper/bytedata-order-api"
    },
    {
        id: 7,
        title: "PDV Byte System",
        category: "FULL STACK / AZURE",
        image: "/Gemini_Generated_Image_uuie5duuie5duuie.png",
        descPt: "Sistema integrado de frente de caixa e retaguarda com suporte a alta concorrência e fechamento fiscal.",
        descEn: "Integrated point-of-sale and backoffice system built for high-concurrency retail operations.",
        stack: ["React", "Node.js", "Azure", "SQL Database"],
        githubUrl: "https://github.com/ViniScooper/pdv_byte"
    },
    {
        id: 9,
        title: "Career Management Hub (Job Tracker)",
        category: "FRONTEND / REACT",
        image: "/job_tracker1.png",
        descPt: "Hub de gestão de carreira com Kanban interativo drag-and-drop, métricas e integração de autenticação.",
        descEn: "Interactive career management platform with drag-and-drop kanban boards, metrics, and auth integration.",
        stack: ["React 19", "Vite", "dnd-kit", "Recharts", "Vercel"],
        demoUrl: "https://job-tracker-lac-five.vercel.app/login"
    }
];

const Works = () => {
    const { language } = useLanguage();
    const t = translations[language].works;
    const [showMore, setShowMore] = useState(false);

    return (
        <section id="works" className="works-section">
            <div className="container">
                <div className="section-title-wrapper">
                    <span className="section-eyebrow">
                        <Zap size={14} /> {language === 'pt' ? 'Portfólio & Engenharia' : 'Portfolio & Engineering'}
                    </span>
                    <h2 className="section-main-title">
                        {language === 'pt' ? 'Projetos em Destaque' : 'Featured Projects'}
                    </h2>
                    <p className="section-subtitle">
                        {language === 'pt' 
                            ? 'Sistemas reais em produção, arquitetados com alta disponibilidade, resiliência e foco em performance.'
                            : 'Real-world production systems built for high availability, resilience, and maximum performance.'}
                    </p>
                </div>

                {/* PROJETO ESTRELA: CLOUDOPS HUB (Card Grande em Destaque) */}
                <div className="flagship-project-card">
                    <div className="flagship-badge">
                        <ShieldCheck size={14} /> {language === 'pt' ? 'PROJETO PRINCIPAL (FLAGSHIP)' : 'FLAGSHIP PROJECT'}
                    </div>

                    <div className="flagship-grid">
                        <div className="flagship-image-wrapper">
                            <img 
                                src={featuredHeroProject.image} 
                                alt={featuredHeroProject.title} 
                                className="flagship-image" 
                            />
                            <div className="flagship-image-overlay">
                                <Link to={`/project/${featuredHeroProject.id}`} className="flagship-details-link">
                                    {t.details} <ArrowRight size={14} />
                                </Link>
                            </div>
                        </div>

                        <div className="flagship-content">
                            <span className="flagship-category">{featuredHeroProject.category}</span>
                            <h3 className="flagship-title">{featuredHeroProject.title}</h3>
                            <p className="flagship-desc">
                                {language === 'pt' ? featuredHeroProject.descPt : featuredHeroProject.descEn}
                            </p>

                            <div className="flagship-stack">
                                {featuredHeroProject.stack.map((tech, idx) => (
                                    <span key={idx} className="stack-pill">{tech}</span>
                                ))}
                            </div>

                            <div className="flagship-actions">
                                <a 
                                    href={featuredHeroProject.demoUrl} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="flagship-btn primary"
                                >
                                    <ExternalLink size={16} />
                                    {language === 'pt' ? 'Ver Demo no Ar' : 'Live Demo'}
                                </a>
                                <a 
                                    href={featuredHeroProject.githubUrl} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="flagship-btn secondary"
                                >
                                    <Github size={16} />
                                    {language === 'pt' ? 'Repositório GitHub' : 'GitHub Code'}
                                </a>
                                <Link 
                                    to={`/project/${featuredHeroProject.id}`} 
                                    className="flagship-btn tertiary"
                                >
                                    {language === 'pt' ? 'Arquitetura Completa' : 'Architecture Specs'} ➔
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* BOTÃO PARA EXPANDIR / OCULTAR OUTROS PROJETOS */}
                <div className="toggle-projects-wrapper">
                    <button 
                        className="toggle-projects-btn"
                        onClick={() => setShowMore(!showMore)}
                    >
                        <Layers size={18} />
                        {showMore 
                            ? (language === 'pt' ? 'Ocultar Outros Projetos' : 'Hide Other Projects')
                            : (language === 'pt' ? `Ver Mais Projetos (${otherProjects.length})` : `View More Projects (${otherProjects.length})`)}
                        {showMore ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                </div>

                {/* GRADE DE OUTROS PROJETOS (Expansível) */}
                {showMore && (
                    <div className="other-projects-grid fade-in">
                        {otherProjects.map((p) => (
                            <div key={p.id} className="sub-project-card">
                                <div className="sub-project-img-wrapper">
                                    <img src={p.image} alt={p.title} />
                                    <Link to={`/project/${p.id}`} className="sub-project-overlay">
                                        <span>{t.details} ➔</span>
                                    </Link>
                                </div>
                                <div className="sub-project-body">
                                    <span className="sub-project-cat">{p.category}</span>
                                    <h4 className="sub-project-title">{p.title}</h4>
                                    <p className="sub-project-desc">
                                        {language === 'pt' ? p.descPt : p.descEn}
                                    </p>
                                    <div className="sub-project-stack">
                                        {p.stack.slice(0, 3).map((tech, idx) => (
                                            <span key={idx} className="sub-stack-pill">{tech}</span>
                                        ))}
                                    </div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginTop: '8px' }}>
                                        <Link to={`/project/${p.id}`} className="sub-project-link">
                                            {language === 'pt' ? 'Detalhes' : 'Details'} ➔
                                        </Link>
                                        {p.demoUrl && (
                                            <a
                                                href={p.demoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="sub-project-link"
                                                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                            >
                                                <ExternalLink size={13} /> Demo
                                            </a>
                                        )}
                                        {p.githubUrl && (
                                            <a
                                                href={p.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="sub-project-link"
                                                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                            >
                                                <Github size={13} /> GitHub
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Works;
