export const DEFAULT_RESUMES = [
  {
    id: 'base-dba-pt',
    slug: 'dba-oracle-postgresql',
    lang: 'pt',
    targetRole: 'DBA Oracle & PostgreSQL / Cloud SRE (Padrão PT)',
    name: 'José Vinícius Lourenço',
    title: 'Database Administrator & Cloud Engineer | Oracle DBA (RMAN & Data Pump), PostgreSQL (AWS RDS), Linux SRE & Terraform',
    contact: 'vviniciuslourenco@gmail.com • +55 81 99512-6839 • Recife, PE (Híbrido SP / Remoto) • linkedin.com/in/jose-vinicius-lourenço • github.com/ViniScooper • portfolio-dusky-phi-38.vercel.app',
    summary:
      'Database Administrator (Oracle & PostgreSQL) e Cloud/Linux SRE com 5+ anos de experiência em ambientes OLTP de missão crítica (99.98% SLA) na AWS e OCI. Especialista em Oracle RMAN (PITR de PDB, RESTORE VALIDATE), Data Pump (expdp/impdp), tuning de queries/AWR, PostgreSQL (RDS/Aurora) e migrações heterogêneas com AWS DMS/CDC. Forte atuação em automação com Linux (Bash), Python, Terraform (IaC), Flyway (CI/CD) e Docker.',
    skills: [
      { id: 'sk1', enabled: true, category: 'Oracle DBA & Resiliência:', items: 'Oracle Database (19c/21c/ATP/23ai), CDB/PDB, Oracle RMAN (PITR, Archivelogs, RESTORE VALIDATE, RESETLOGS), Data Pump (expdp/impdp), AWR/ASH/ADDM, Data Guard, Tuning' },
      { id: 'sk2', enabled: true, category: 'PostgreSQL & SQL Server:', items: 'PostgreSQL (AWS RDS / Aurora Multi-AZ), EXPLAIN ANALYZE, pg_stat_statements, Autovacuum, Locks & Deadlocks, PgBouncer, Microsoft SQL Server (T-SQL), MySQL, MongoDB' },
      { id: 'sk3', enabled: true, category: 'Migrações & CDC:', items: 'Migrações Heterogêneas (Oracle/SQL Server -> PostgreSQL), AWS DMS, AWS SCT, Change Data Capture (CDC), Debezium' },
      { id: 'sk4', enabled: true, category: 'Linux SRE & Automação:', items: 'Linux Avançado (Ubuntu, Oracle Linux, RHEL), Shell Scripting (Bash), Python, Diagnóstico de I/O, Memória e Swap, Docker' },
      { id: 'sk5', enabled: true, category: 'IaC, CI/CD & Cloud:', items: 'Terraform (RDS, VPC, Cloud), Flyway (Schema as Code), GitHub Actions, AWS (RDS, EC2, S3), Oracle Cloud (OCI), REST APIs, GitFlow' }
    ],
    experiences: [
      {
        id: 'exp1',
        enabled: true,
        role: 'Database Administrator Pleno (DBA Pleno)',
        company: 'In Forma Software',
        period: 'Jul 2024 – Nov 2026 | Recife, Brasil',
        bullets: [
          { id: 'b1', enabled: true, text: 'Administração de bancos OLTP de missão crítica (Oracle 19c/21c, Multitenant CDB/PDB e Data Guard), sustentando SLA de 99.98% de disponibilidade.' },
          { id: 'b2', enabled: true, text: 'Disaster Recovery com Oracle RMAN: rotinas automatizadas (Full, Incremental, Archivelogs), restaurações em modo Mount, RESTORE/RECOVER VALIDATE e Point-in-Time Recovery (PITR) com RESETLOGS.' },
          { id: 'b3', enabled: true, text: 'Migrações e movimentações em massa via Oracle Data Pump (expdp/impdp) com REMAP_SCHEMA, compactação e paralelismo.' },
          { id: 'b4', enabled: true, text: 'Administração Linux (Ubuntu, Oracle Linux, RHEL) e automação operacional em Bash e Python, reduzindo tarefas manuais em mais de 50%.' },
          { id: 'b5', enabled: true, text: 'Performance Tuning via AWR/ADDM/ASH, análise de Planos de Execução, rebuild de índices e eliminação de locks.' }
        ]
      },
      {
        id: 'exp2',
        enabled: true,
        role: 'Desenvolvedor de Software & Database Engineer',
        company: 'Cod.ERP Tecnologia LTDA',
        period: 'Mai 2023 – Mai 2024 | Recife, Brasil',
        bullets: [
          { id: 'b6', enabled: true, text: 'Modernização de bancos de dados para ERPs corporativos com foco em PostgreSQL na AWS (RDS Multi-AZ) e SQL Server.' },
          { id: 'b7', enabled: true, text: 'Migrações heterogêneas (SQL Server/Oracle -> PostgreSQL) via AWS DMS e CDC.' },
          { id: 'b8', enabled: true, text: 'Tuning em PostgreSQL (EXPLAIN ANALYZE, pg_stat_statements, autovacuum, PgBouncer) e resolução de locks.' },
          { id: 'b9', enabled: true, text: 'Provisionamento com Terraform (IaC) e versionamento de schema com Flyway em CI/CD (GitHub Actions).' }
        ]
      },
      {
        id: 'exp3',
        enabled: true,
        role: 'Estagiário de Desenvolvimento de Software',
        company: 'KarneKeijo Logística',
        period: 'Jan 2022 – Mar 2023 | Recife, Brasil',
        bullets: [
          { id: 'b10', enabled: true, text: 'Desenvolvimento de rotinas e integrações com sistemas ERP (SAP) e bancos relacionais corporativos em ambiente logístico.' },
          { id: 'b11', enabled: true, text: 'Validação de consistência transacional e modelagem de tabelas para relatórios operacionais.' }
        ]
      }
    ],
    projects: [
      { id: 'p1', enabled: true, title: 'CloudOps Hub — Plataforma Multi-Cloud & SRE', stack: 'Next.js, Fastify, Docker, Oracle ATP, Terraform', desc: 'Console de observabilidade e automação SRE com streaming de logs Docker sem SSH, auto-healing e persistência no Oracle Autonomous Database.' },
      { id: 'p2', enabled: true, title: 'Furdunço Café & Cultura / Boteco do Severino', stack: 'React, Node.js, MySQL 8, Docker, Cloudflare Tunnel', desc: 'Aplicações web em produção na OCI com containers Docker isolados, banco MySQL e backups automatizados.' }
    ],
    education: [
      { id: 'ed1', enabled: true, text: 'Pós-Graduação em Projetos de Cloud Computing — Faculdade Descomplica Digital (Em Andamento)' },
      { id: 'ed2', enabled: true, text: 'Graduação em Análise e Desenvolvimento de Sistemas — Faculdade Descomplica Digital (Concluído)' }
    ],
    certsAndLangs: 'Certificações: AWS Cloud & Architecture Fundamentals • Google IT Support Professional • OCI Foundations | Idiomas: Inglês (Avançado / Técnico) • Português (Nativo)'
  },
  {
    id: 'base-sql-sre-pt',
    slug: 'sqlserver-sre-jr',
    lang: 'pt',
    targetRole: 'Data Developer / DBA SQL Server & SRE (Foco Sustentação)',
    name: 'José Vinícius Lourenço',
    title: 'Data Developer & Database Administrator | SQL Server (T-SQL), Oracle, PostgreSQL, Python & SRE',
    contact: 'vviniciuslourenco@gmail.com • +55 81 99512-6839 • Recife, PE (Remoto) • linkedin.com/in/jose-vinicius-lourenço • github.com/ViniScooper • portfolio-dusky-phi-38.vercel.app',
    summary:
      'Profissional de Banco de Dados e Sustentação com experiência prática em administração de bancos relacionais (SQL Server, Oracle e PostgreSQL), T-SQL (DML, DDL, Stored Procedures e Functions), investigação de bloqueios/lentidão, gestão de permissões (menor privilégio) e automação com Python, Shell Script e Docker em parceria com times de SRE.',
    skills: [
      { id: 'sk1', enabled: true, category: 'Bancos Relacionais:', items: 'Microsoft SQL Server (SSMS, T-SQL, DML/DDL, Stored Procedures, Functions), Oracle Database (19c/23ai/ATP), PostgreSQL, MySQL, DBeaver' },
      { id: 'sk2', enabled: true, category: 'Sustentação & Tuning:', items: 'Análise de bloqueios (Locks/Blocking), Planos de Execução, Índices Clustered/Non-Clustered, Backup & Restore (PITR, RMAN), Gestão de Acessos/Roles' },
      { id: 'sk3', enabled: true, category: 'Automação & SRE:', items: 'Python, Shell Script (Bash), PowerShell, Linux (Ubuntu/Oracle Linux), Docker, Monitoramento & Observabilidade (logs, métricas, Grafana/CloudOps Hub)' },
      { id: 'sk4', enabled: true, category: 'Cloud & Versionamento:', items: 'AWS (RDS, EC2), Oracle Cloud (OCI), Git/GitHub, CI/CD, APIs REST' }
    ],
    experiences: [
      {
        id: 'exp1',
        enabled: true,
        role: 'Database Administrator (Oracle & Sustentação)',
        company: 'In Forma Software',
        period: 'Jul 2024 – Nov 2026 | Recife, Brasil',
        bullets: [
          { id: 'b1', enabled: true, text: 'Sustentação de bancos relacionais críticos (99.98% SLA), monitoramento proativo, controle de acessos RBAC e resolução de incidentes N3.' },
          { id: 'b2', enabled: true, text: 'Identificação e resolução de bloqueios, contenção de locks e otimização de consultas lentas via planos de execução e índices.' },
          { id: 'b3', enabled: true, text: 'Rotinas de Backup e Recovery (Point-in-Time Recovery / PITR) e automação operacional em Linux com Python e Bash.' }
        ]
      },
      {
        id: 'exp2',
        enabled: true,
        role: 'Desenvolvedor de Software & Database Engineer',
        company: 'Cod.ERP Tecnologia LTDA',
        period: 'Mai 2023 – Mai 2024 | Recife, Brasil',
        bullets: [
          { id: 'b4', enabled: true, text: 'Atuação com Microsoft SQL Server e PostgreSQL para ERPs corporativos: criação e manutenção de Stored Procedures, Functions, queries DML/DDL e modelagem.' },
          { id: 'b5', enabled: true, text: 'Gestão de permissões de leitura/escrita para equipes de desenvolvimento, index tuning e automação de migrações com CI/CD.' }
        ]
      }
    ],
    projects: [
      { id: 'p1', enabled: true, title: 'CloudOps Hub — Observabilidade & SRE', stack: 'Node.js, React, Docker, Oracle ATP, MySQL', desc: 'Plataforma de monitoramento de containers, bancos relacionais e logs em tempo real, com alertas e automação de backups.' }
    ],
    education: [
      { id: 'ed1', enabled: true, text: 'Pós-Graduação em Projetos de Cloud Computing — Faculdade Descomplica Digital (Em Andamento)' },
      { id: 'ed2', enabled: true, text: 'Graduação em Análise e Desenvolvimento de Sistemas — Faculdade Descomplica Digital (Concluído)' }
    ],
    certsAndLangs: 'Certificações: Google IT Support Professional • AWS Cloud Fundamentals • OCI Foundations | Idiomas: Inglês (Técnico / Avançado) • Português (Nativo)'
  },
  {
    id: 'base-dba-en',
    slug: 'dba-oracle-postgresql-en',
    lang: 'en',
    targetRole: 'Database Administrator & Cloud SRE (English Standard)',
    name: 'José Vinícius Lourenço',
    title: 'Database Administrator & Cloud Engineer | Oracle DBA (RMAN & Data Pump), PostgreSQL (AWS RDS), Linux SRE & Terraform',
    contact: 'vviniciuslourenco@gmail.com • +55 81 99512-6839 • Recife, Brazil (Global Remote) • linkedin.com/in/jose-vinicius-lourenço • github.com/ViniScooper • portfolio-dusky-phi-38.vercel.app',
    summary:
      'Database Administrator (Oracle & PostgreSQL) and Cloud/Linux SRE with 5+ years of experience operating mission-critical OLTP workloads (99.98% SLA) across AWS and OCI. Specialist in Oracle RMAN (PDB-level PITR, RESTORE VALIDATE), Data Pump (expdp/impdp), AWR/SQL performance tuning, PostgreSQL (RDS/Aurora), and heterogeneous migrations via AWS DMS/CDC. Strong automation background in Linux (Bash), Python, Terraform (IaC), Flyway (CI/CD), and Docker.',
    skills: [
      { id: 'sk1', enabled: true, category: 'Oracle DBA & Resilience:', items: 'Oracle Database (19c/21c/ATP/23ai), CDB/PDB, Oracle RMAN (PITR, Archivelogs, RESTORE VALIDATE, RESETLOGS), Data Pump (expdp/impdp), AWR/ASH/ADDM, Data Guard, Performance Tuning' },
      { id: 'sk2', enabled: true, category: 'PostgreSQL & Cloud Data:', items: 'PostgreSQL (AWS RDS / Aurora Multi-AZ), EXPLAIN ANALYZE, pg_stat_statements, Autovacuum, Lock Troubleshooting, PgBouncer, SQL Server, MySQL, MongoDB' },
      { id: 'sk3', enabled: true, category: 'Migrations & CDC:', items: 'Heterogeneous Migrations (Oracle/SQL Server -> PostgreSQL), AWS DMS, AWS SCT, Change Data Capture (CDC), Debezium' },
      { id: 'sk4', enabled: true, category: 'Linux SRE & Automation:', items: 'Advanced Linux (Ubuntu, Oracle Linux, RHEL), Bash Scripting, Python, OS Diagnostics (I/O, Memory, Swap), Docker' },
      { id: 'sk5', enabled: true, category: 'IaC, CI/CD & Cloud:', items: 'Terraform (RDS, VPC, Cloud), Flyway (Schema as Code), GitHub Actions CI/CD, AWS (RDS, EC2, S3), Oracle Cloud (OCI), REST APIs' }
    ],
    experiences: [
      {
        id: 'exp1',
        enabled: true,
        role: 'Database Administrator (DBA)',
        company: 'In Forma Software',
        period: 'Jul 2024 – Nov 2026 | Recife, Brazil',
        bullets: [
          { id: 'b1', enabled: true, text: 'Administer mission-critical OLTP databases (Oracle 19c/21c, Multitenant CDB/PDB, Data Guard), sustaining 99.98% uptime SLA.' },
          { id: 'b2', enabled: true, text: 'Execute Disaster Recovery with Oracle RMAN: automated backups, Mount-state simulations, RESTORE/RECOVER VALIDATE, and Point-in-Time Recovery (PITR) with RESETLOGS.' },
          { id: 'b3', enabled: true, text: 'Plan and execute enterprise data migrations via Oracle Data Pump (expdp/impdp) with REMAP_SCHEMA, compression, and parallelism.' },
          { id: 'b4', enabled: true, text: 'Manage Linux servers (Ubuntu, Oracle Linux, RHEL) and operational automation in Bash and Python, reducing manual tasks by over 50%.' }
        ]
      },
      {
        id: 'exp2',
        enabled: true,
        role: 'Software Developer & Database Engineer',
        company: 'Cod.ERP Tecnologia LTDA',
        period: 'May 2023 – May 2024 | Recife, Brazil',
        bullets: [
          { id: 'b5', enabled: true, text: 'Modernized cloud database infrastructure for multi-tenant ERPs using PostgreSQL on AWS (RDS Multi-AZ) and SQL Server.' },
          { id: 'b6', enabled: true, text: 'Executed heterogeneous database migrations (SQL Server/Oracle -> PostgreSQL) via AWS DMS and CDC.' },
          { id: 'b7', enabled: true, text: 'Implemented Terraform (IaC) for RDS provisioning and Flyway schema versioning in GitHub Actions CI/CD.' }
        ]
      }
    ],
    projects: [
      { id: 'p1', enabled: true, title: 'CloudOps Hub — Multi-Cloud & SRE Platform', stack: 'Next.js, Fastify, Docker, Oracle ATP, Terraform', desc: 'Multi-cloud observability console featuring SSH-less Docker log streaming, auto-healing probes, and Oracle Autonomous DB persistence.' }
    ],
    education: [
      { id: 'ed1', enabled: true, text: 'Postgraduate Degree in Cloud Computing Projects — Faculdade Descomplica Digital (In Progress)' },
      { id: 'ed2', enabled: true, text: 'Associate Degree in Systems Analysis & Development — Faculdade Descomplica Digital (Completed)' }
    ],
    certsAndLangs: 'Certifications: AWS Cloud Fundamentals • Google IT Support Professional • OCI Foundations | Languages: English (Advanced / Professional) • Portuguese (Native)'
  }
];
