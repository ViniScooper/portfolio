export const DEFAULT_RESUMES = [
  {
    id: 'dba-oracle-pt',
    slug: 'dba-oracle-pt',
    targetRole: 'DBA Oracle & PostgreSQL / Cloud SRE (PT)',
    lang: 'pt',
    name: 'José Vinícius Lourenço',
    role: 'Database Administrator & Cloud Engineer | Oracle DBA (RMAN & Data Pump), PostgreSQL (AWS RDS), Linux SRE & Terraform',
    contact: {
      email: 'vviniciuslourenco@gmail.com',
      phone: '+55 81 99512-6839',
      location: 'Recife, PE (Híbrido SP / Remoto Global)',
      linkedin: 'https://www.linkedin.com/in/jose-vinicius-louren%C3%A7o-1a6b9014a/',
      github: 'https://github.com/ViniScooper',
      portfolio: 'https://portfolio-dusky-phi-38.vercel.app/'
    },
    summary:
      'Database Administrator (Oracle & PostgreSQL) e Cloud/Linux SRE com 5+ anos de experiência em ambientes OLTP de missão crítica (99.98% SLA) na AWS e OCI. Especialista em Oracle RMAN (PITR de PDB, RESTORE VALIDATE), Data Pump (expdp/impdp), tuning de queries/AWR, PostgreSQL (RDS/Aurora) e migrações heterogêneas com AWS DMS/CDC. Forte atuação em automação com Linux (Bash), Python, Terraform (IaC), Flyway (CI/CD) e Docker.',
    skills: [
      'Oracle Database (19c / 21c / 23ai / ATP)',
      'Oracle RMAN (PITR, Archivelogs, RESTORE VALIDATE, RESETLOGS)',
      'Oracle Data Pump (expdp / impdp, REMAP_SCHEMA)',
      'Multitenant (CDB / PDB) & Data Guard',
      'Performance Tuning (AWR, ASH, ADDM, Execution Plans)',
      'PostgreSQL (AWS RDS / Aurora Multi-AZ)',
      'EXPLAIN ANALYZE, pg_stat_statements & Autovacuum',
      'Microsoft SQL Server (T-SQL, Stored Procedures, Locks)',
      'MySQL 8.0 & MongoDB',
      'AWS DMS, AWS SCT & CDC',
      'Linux (Ubuntu, Oracle Linux, RHEL) & Bash',
      'Python, Docker, Terraform (IaC) & Flyway CI/CD'
    ],
    experience: [
      {
        role: 'Database Administrator Pleno (DBA Pleno)',
        company: 'In Forma Software',
        location: 'Recife, Brasil',
        period: 'Jul 2024 – Nov 2026',
        bullets: [
          'Administração de bancos OLTP de missão crítica (Oracle 19c/21c, Multitenant CDB/PDB e Data Guard), sustentando SLA de 99.98% de disponibilidade.',
          'Disaster Recovery com Oracle RMAN: rotinas automatizadas (Full, Incremental, Archivelogs), restaurações em modo Mount, RESTORE/RECOVER VALIDATE e Point-in-Time Recovery (PITR) com RESETLOGS.',
          'Planejamento e execução de migrações via Oracle Data Pump (expdp/impdp) com REMAP_SCHEMA, compactação e paralelismo.',
          'Administração de servidores Linux e automação operacional em Bash e Python, reduzindo tarefas manuais em mais de 50%.',
          'Performance Tuning via AWR/ADDM/ASH, análise de Planos de Execução, rebuild de índices e eliminação de locks.'
        ]
      },
      {
        role: 'Estágio em DevOps',
        company: 'VANACI',
        location: 'Portugal (Remoto)',
        period: 'Jan 2024 – Jun 2024',
        bullets: [
          'Sustentação e disponibilidade de aplicações em nuvem, atuando na configuração de ambientes, deploys e estabilidade dos serviços.',
          'Gestão de fluxo Git, controle de branches, revisões e integração entre ambientes de desenvolvimento e produção.',
          'Coordenação de equipe de 3 integrantes e mentoria técnica em nuvem, configurações de infraestrutura e boas práticas de DevOps.'
        ]
      },
      {
        role: 'Desenvolvedor de Software & Database Engineer',
        company: 'Cod.ERP Tecnologia LTDA',
        location: 'Recife, Brasil',
        period: 'Mai 2023 – Mai 2024',
        bullets: [
          'Modernização de bancos de dados para ERPs corporativos com foco em PostgreSQL na AWS (RDS Multi-AZ) e SQL Server.',
          'Migrações heterogêneas (SQL Server/Oracle -> PostgreSQL) via AWS DMS e CDC.',
          'Tuning em PostgreSQL (EXPLAIN ANALYZE, pg_stat_statements, autovacuum, PgBouncer) e resolução de locks.',
          'Provisionamento com Terraform (IaC) e versionamento de schema com Flyway em CI/CD (GitHub Actions).'
        ]
      },
      {
        role: 'Estagiário de Desenvolvimento de Software',
        company: 'KarneKeijo Logística',
        location: 'Recife, Brasil',
        period: 'Jan 2022 – Mar 2023',
        bullets: [
          'Desenvolvimento de rotinas e integrações com sistemas ERP (SAP) e bancos relacionais corporativos em ambiente logístico.',
          'Validação de consistência transacional e modelagem de tabelas para relatórios operacionais.'
        ]
      }
    ],
    projects: [
      {
        name: 'CloudOps Hub — Plataforma Multi-Cloud & SRE',
        description: 'Console de observabilidade e automação SRE com streaming de logs Docker sem SSH, auto-healing e persistência no Oracle Autonomous Database.',
        technologies: ['Next.js', 'Fastify', 'Docker', 'Oracle ATP', 'Terraform']
      },
      {
        name: 'Furdunço Café & Cultura / Boteco do Severino',
        description: 'Aplicações web em produção na OCI com containers Docker isolados, banco MySQL 8.0 e backups automatizados (.sql.gz).',
        technologies: ['React', 'Node.js', 'MySQL 8.0', 'Docker', 'Cloudflare Tunnel']
      }
    ],
    education: [
      { degree: 'Pós-Graduação em Projetos de Cloud Computing', institution: 'Faculdade Descomplica Digital', period: 'Em Andamento' },
      { degree: 'Graduação Tecnológica em Análise e Desenvolvimento de Sistemas', institution: 'Faculdade Descomplica Digital', period: 'Concluído' }
    ],
    certifications: [
      'AWS Cloud & Architecture Fundamentals',
      'Google IT Support Professional',
      'Oracle Cloud Infrastructure (OCI) Foundations',
      'Inglês (Avançado / Técnico) • Português (Nativo)'
    ]
  },
  {
    id: 'dba-oracle-en',
    slug: 'dba-oracle-en',
    targetRole: 'Database Administrator & Cloud SRE (EN)',
    lang: 'en',
    name: 'José Vinícius Lourenço',
    role: 'Database Administrator & Cloud Engineer | Oracle DBA (RMAN & Data Pump), PostgreSQL (AWS RDS), Linux SRE & Terraform',
    contact: {
      email: 'vviniciuslourenco@gmail.com',
      phone: '+55 81 99512-6839',
      location: 'Recife, Brazil (Global Remote)',
      linkedin: 'https://www.linkedin.com/in/jose-vinicius-louren%C3%A7o-1a6b9014a/',
      github: 'https://github.com/ViniScooper',
      portfolio: 'https://portfolio-dusky-phi-38.vercel.app/'
    },
    summary:
      'Database Administrator (Oracle & PostgreSQL) and Cloud/Linux SRE with 5+ years of experience operating mission-critical OLTP workloads (99.98% SLA) across AWS and OCI. Specialist in Oracle RMAN (PDB-level PITR, RESTORE VALIDATE), Data Pump (expdp/impdp), AWR/SQL performance tuning, PostgreSQL (RDS/Aurora), and heterogeneous migrations via AWS DMS/CDC. Strong automation background in Linux (Bash), Python, Terraform (IaC), Flyway (CI/CD), and Docker.',
    skills: [
      'Oracle Database (19c / 21c / 23ai / ATP)',
      'Oracle RMAN (PITR, Archivelogs, RESTORE VALIDATE, RESETLOGS)',
      'Oracle Data Pump (expdp / impdp, REMAP_SCHEMA)',
      'Multitenant (CDB / PDB) & Data Guard',
      'Performance Tuning (AWR, ASH, ADDM, Execution Plans)',
      'PostgreSQL (AWS RDS / Aurora Multi-AZ)',
      'EXPLAIN ANALYZE, pg_stat_statements & Autovacuum',
      'Microsoft SQL Server (T-SQL, Stored Procedures, Locks)',
      'MySQL 8.0 & MongoDB',
      'AWS DMS, AWS SCT & CDC',
      'Linux (Ubuntu, Oracle Linux, RHEL) & Bash',
      'Python, Docker, Terraform (IaC) & Flyway CI/CD'
    ],
    experience: [
      {
        role: 'Database Administrator (DBA)',
        company: 'In Forma Software',
        location: 'Recife, Brazil',
        period: 'Jul 2024 – Nov 2026',
        bullets: [
          'Administer mission-critical OLTP databases (Oracle 19c/21c, Multitenant CDB/PDB, Data Guard), sustaining 99.98% uptime SLA.',
          'Execute Disaster Recovery with Oracle RMAN: automated backups, Mount-state simulations, RESTORE/RECOVER VALIDATE, and Point-in-Time Recovery (PITR) with RESETLOGS.',
          'Plan and execute enterprise data migrations via Oracle Data Pump (expdp/impdp) with REMAP_SCHEMA, compression, and parallelism.',
          'Manage Linux servers (Ubuntu, Oracle Linux, RHEL) and operational automation in Bash and Python, reducing manual tasks by over 50%.',
          'Conduct Performance Tuning via AWR/ADDM/ASH, Execution Plans, index rebuilds, and lock contention elimination.'
        ]
      },
      {
        role: 'DevOps Intern',
        company: 'VANACI',
        location: 'Portugal (Remote)',
        period: 'Jan 2024 – Jun 2024',
        bullets: [
          'Maintained cloud application availability, environment configurations, and production deployments.',
          'Managed Git workflows, branch governance, and release coordination across dev/staging/production environments.',
          'Coordinated a team of 3 members and mentored junior teammates on cloud fundamentals, infrastructure configuration, and DevOps best practices.'
        ]
      },
      {
        role: 'Software Developer & Database Engineer',
        company: 'Cod.ERP Tecnologia LTDA',
        location: 'Recife, Brazil',
        period: 'May 2023 – May 2024',
        bullets: [
          'Modernized cloud database infrastructure for multi-tenant ERPs using PostgreSQL on AWS (RDS Multi-AZ) and SQL Server.',
          'Executed heterogeneous database migrations (SQL Server/Oracle -> PostgreSQL) via AWS DMS and CDC.',
          'Tuned PostgreSQL workloads (EXPLAIN ANALYZE, pg_stat_statements, autovacuum, PgBouncer) and resolved concurrent locks.',
          'Implemented Terraform (IaC) for RDS provisioning and Flyway schema versioning in GitHub Actions CI/CD.'
        ]
      }
    ],
    projects: [
      {
        name: 'CloudOps Hub — Multi-Cloud & SRE Platform',
        description: 'Multi-cloud observability console featuring SSH-less Docker log streaming, auto-healing probes, and Oracle Autonomous DB persistence.',
        technologies: ['Next.js', 'Fastify', 'Docker', 'Oracle ATP', 'Terraform']
      }
    ],
    education: [
      { degree: 'Postgraduate Degree in Cloud Computing Projects', institution: 'Faculdade Descomplica Digital', period: 'In Progress' },
      { degree: 'Associate Degree in Systems Analysis & Development', institution: 'Faculdade Descomplica Digital', period: 'Completed' }
    ],
    certifications: [
      'AWS Cloud & Architecture Fundamentals',
      'Google IT Support Professional',
      'Oracle Cloud Infrastructure (OCI) Foundations',
      'English (Advanced / Professional) • Portuguese (Native)'
    ]
  }
];
