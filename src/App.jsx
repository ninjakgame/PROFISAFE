import React, { useEffect, useMemo, useState } from "react";
import {
  ShieldCheck, BookOpen, ClipboardCheck, Trophy, Lightbulb, Sun, Moon,
  Menu, X, ArrowRight, CheckCircle2, AlertTriangle, LockKeyhole,
  HardHat, Users, BriefcaseBusiness, RotateCcw, ChevronRight, Award,
  Target, Search, GraduationCap
} from "lucide-react";

const cases = [
  {
    title: "Compartilhamento indevido de informações",
    category: "Ética e sigilo",
    icon: LockKeyhole,
    situation: "Um funcionário comenta com pessoas de fora da empresa informações sobre clientes, valores de contratos e assuntos internos.",
    action: "Manter o sigilo profissional e compartilhar informações somente com pessoas autorizadas.",
    lesson: "A confiança é construída por meio da responsabilidade e da discrição."
  },
  {
    title: "Uso inadequado dos equipamentos de segurança",
    category: "Segurança",
    icon: HardHat,
    situation: "Um colaborador deixa de utilizar os equipamentos de proteção individual porque acredita que determinada atividade é simples e não oferece riscos.",
    action: "Utilizar os equipamentos de proteção exigidos e seguir os procedimentos de segurança em todas as atividades.",
    lesson: "Segurança não é uma opção: é uma responsabilidade de todos."
  },
  {
    title: "Esconder um erro cometido",
    category: "Integridade",
    icon: AlertTriangle,
    situation: "Um funcionário comete um erro ao preencher um relatório, percebe o problema, mas decide não comunicar o ocorrido por medo de receber uma advertência.",
    action: "Comunicar o erro ao responsável e colaborar para corrigir a informação o quanto antes.",
    lesson: "Um profissional maduro reconhece seus erros e age com honestidade."
  },
  {
    title: "Uso dos recursos da empresa para fins pessoais",
    category: "Responsabilidade",
    icon: BriefcaseBusiness,
    situation: "Um colaborador utiliza o computador, a impressora e outros recursos da empresa constantemente para resolver assuntos particulares durante o expediente.",
    action: "Utilizar os recursos profissionais de maneira consciente e respeitar as regras internas.",
    lesson: "Ter responsabilidade também significa cuidar daquilo que pertence à organização."
  },
  {
    title: "Desrespeito aos colegas de trabalho",
    category: "Convivência",
    icon: Users,
    situation: "Durante uma reunião, um funcionário ridiculariza a opinião de um colega porque discorda de suas ideias.",
    action: "Expressar opiniões com respeito, ouvir os outros e manter uma comunicação profissional.",
    lesson: "Maturidade é saber lidar com diferenças sem desrespeitar ninguém."
  },
  {
    title: "Atividades sem autorização ou treinamento",
    category: "Limites profissionais",
    icon: HardHat,
    situation: "Um funcionário decide executar a manutenção de uma máquina sem possuir treinamento ou autorização, acreditando que conseguirá resolver o problema.",
    action: "Não executar atividades para as quais não está habilitado. Procurar o profissional responsável.",
    lesson: "Reconhecer os próprios limites demonstra responsabilidade e evita acidentes."
  },
  {
    title: "Uso irresponsável de informações digitais",
    category: "Segurança digital",
    icon: LockKeyhole,
    situation: "Um colaborador compartilha sua senha do sistema com outro funcionário para facilitar o acesso aos arquivos.",
    action: "Manter as credenciais pessoais protegidas e seguir as políticas de segurança da informação.",
    lesson: "A segurança digital também faz parte da ética profissional."
  },
  {
    title: "Ignorar uma situação de risco",
    category: "Prevenção",
    icon: AlertTriangle,
    situation: "Um funcionário percebe um fio elétrico danificado em uma área de circulação, mas decide ignorar o problema.",
    action: "Comunicar imediatamente o risco ao responsável e evitar que outras pessoas se exponham ao perigo.",
    lesson: "Responsabilidade também é contribuir para a segurança coletiva."
  },
  {
    title: "Não saber receber uma crítica",
    category: "Amadurecimento",
    icon: Users,
    situation: "Um funcionário recebe uma orientação sobre um trabalho mal executado e reage com irritação, culpando os colegas.",
    action: "Ouvir a orientação, reconhecer o que precisa melhorar e utilizar a crítica como oportunidade de aprendizado.",
    lesson: "O crescimento profissional exige humildade e disposição para aprender."
  },
  {
    title: "Assumir responsabilidades e demonstrar integridade",
    category: "Integridade",
    icon: CheckCircle2,
    situation: "Um funcionário percebe que executou uma tarefa importante incorretamente. Em vez de esconder a situação, procura seu supervisor, explica o ocorrido e propõe uma correção.",
    action: "Assumir a responsabilidade, comunicar a situação com transparência e participar da solução.",
    lesson: "A integridade aparece quando fazemos o que é certo, mesmo quando ninguém está observando."
  }
];

const quiz = [
  {
    question: "Você percebe que enviou um relatório com uma informação incorreta. Qual é a melhor atitude?",
    options: ["Apagar o arquivo e não comentar", "Avisar o responsável e ajudar a corrigir", "Esperar alguém perceber"],
    correct: 1,
    explanation: "Comunicar o erro com transparência permite corrigir o problema e demonstra integridade."
  },
  {
    question: "Um colega pede sua senha para acessar o sistema. O que fazer?",
    options: ["Compartilhar, pois é colega", "Enviar por mensagem privada", "Não compartilhar e orientar a solicitar acesso próprio"],
    correct: 2,
    explanation: "Senhas são pessoais. O acesso deve respeitar as regras de segurança da informação."
  },
  {
    question: "Você não tem treinamento para operar um equipamento. Qual decisão é responsável?",
    options: ["Tentar operar com cuidado", "Pedir orientação e não operar sem autorização", "Pedir para alguém observar"],
    correct: 1,
    explanation: "Reconhecer os próprios limites evita acidentes e respeita os procedimentos."
  },
  {
    question: "Como agir ao receber uma crítica construtiva?",
    options: ["Ouvir e identificar pontos de melhoria", "Reagir com irritação", "Culpar outra pessoa"],
    correct: 0,
    explanation: "A abertura ao feedback é parte importante do amadurecimento profissional."
  },
  {
    question: "Você identifica uma condição insegura no local de trabalho. O que deve fazer?",
    options: ["Ignorar", "Esperar o fim do expediente", "Comunicar o responsável e seguir o procedimento de segurança"],
    correct: 2,
    explanation: "Comunicar riscos ajuda a prevenir acidentes e protege toda a equipe."
  },
  {
    question: "O que demonstra postura ética no trabalho?",
    options: ["Fazer o certo apenas quando há supervisão", "Agir com honestidade, respeito e responsabilidade", "Esconder falhas para manter a aparência"],
    correct: 1,
    explanation: "A ética aparece nas decisões diárias, inclusive quando ninguém está observando."
  },
  {
    question: "Você recebe por engano um arquivo com dados pessoais de clientes. Como deve agir?",
    options: ["Compartilhar com a equipe toda", "Guardar uma cópia para uso futuro", "Não divulgar e avisar o setor responsável"],
    correct: 2,
    explanation: "Dados pessoais devem ser protegidos e tratados apenas por pessoas autorizadas."
  },
  {
    question: "Por que os equipamentos de proteção individual devem ser utilizados?",
    options: ["Para reduzir a exposição a riscos durante o trabalho", "Apenas para cumprir uma formalidade", "Somente quando houver fiscalização"],
    correct: 0,
    explanation: "O EPI ajuda a proteger a saúde e a integridade do trabalhador."
  },
  {
    question: "Um colega sofre um acidente durante o expediente. Qual deve ser sua prioridade?",
    options: ["Continuar trabalhando normalmente", "Acionar ajuda e seguir o procedimento de emergência", "Publicar uma foto do ocorrido"],
    correct: 1,
    explanation: "A prioridade é proteger as pessoas, buscar atendimento e comunicar conforme o protocolo."
  },
  {
    question: "Você discorda de uma decisão do seu supervisor. Como demonstrar profissionalismo?",
    options: ["Criticá-lo diante de todos", "Ignorar as orientações", "Apresentar sua opinião com respeito e argumentos"],
    correct: 2,
    explanation: "É possível discordar de forma respeitosa, objetiva e adequada ao ambiente profissional."
  },
  {
    question: "Qual é a atitude correta ao encontrar um documento confidencial esquecido em uma impressora?",
    options: ["Deixá-lo exposto", "Entregá-lo ao responsável ou setor adequado", "Ler e comentar seu conteúdo"],
    correct: 1,
    explanation: "Documentos confidenciais devem ser protegidos e devolvidos a quem tem autorização."
  },
  {
    question: "Uma tarefa exige uma ferramenta que você não sabe utilizar. O que fazer?",
    options: ["Pedir treinamento ou ajuda a alguém habilitado", "Tentar descobrir sozinho durante a execução", "Improvisar com outra ferramenta"],
    correct: 0,
    explanation: "Buscar orientação evita danos, acidentes e execução inadequada da atividade."
  },
  {
    question: "Como agir ao perceber que um procedimento de segurança está sendo ignorado?",
    options: ["Fingir que não percebeu", "Repetir a conduta para não ficar diferente", "Orientar e comunicar conforme as regras internas"],
    correct: 2,
    explanation: "Riscos devem ser tratados com responsabilidade e comunicados pelos canais adequados."
  },
  {
    question: "Qual atitude contribui para um ambiente de trabalho respeitoso?",
    options: ["Ouvir opiniões diferentes e tratar todos com educação", "Fazer piadas sobre erros dos colegas", "Interromper quem pensa diferente"],
    correct: 0,
    explanation: "Respeito e escuta favorecem a cooperação e a convivência profissional."
  },
  {
    question: "Você termina suas tarefas antes do horário. O que é mais adequado?",
    options: ["Usar os sistemas da empresa para fins proibidos", "Verificar prioridades e perguntar se a equipe precisa de apoio", "Acessar arquivos de outros setores por curiosidade"],
    correct: 1,
    explanation: "Agir com iniciativa e respeitar as regras demonstra responsabilidade."
  },
  {
    question: "Por que não se deve compartilhar a senha de acesso profissional?",
    options: ["Porque isso dificulta o trabalho em equipe", "Porque senhas devem ser fáceis de adivinhar", "Porque compromete a segurança e a identificação dos acessos"],
    correct: 2,
    explanation: "Credenciais individuais permitem proteger sistemas e identificar responsabilidades."
  },
  {
    question: "Um cliente faz uma solicitação que está fora da sua autorização. Qual é a melhor resposta?",
    options: ["Prometer que resolverá mesmo sem poder", "Explicar o limite e encaminhar ao profissional autorizado", "Inventar uma informação para encerrar o atendimento"],
    correct: 1,
    explanation: "Reconhecer os limites da função e encaminhar corretamente evita informações incorretas."
  },
  {
    question: "O que caracteriza maturidade ao cometer um erro?",
    options: ["Assumir, comunicar e colaborar para corrigir", "Esconder para evitar consequências", "Transferir a culpa para outra pessoa"],
    correct: 0,
    explanation: "Maturidade profissional envolve responsabilidade, transparência e disposição para corrigir."
  },
  {
    question: "Ao receber uma orientação sobre como melhorar seu trabalho, qual atitude ajuda no crescimento?",
    options: ["Rejeitar qualquer sugestão", "Ouvir, refletir e aplicar melhorias", "Levar a orientação como ofensa pessoal"],
    correct: 1,
    explanation: "A capacidade de aprender com feedback contribui para o desenvolvimento profissional."
  },
  {
    question: "Qual comportamento demonstra compromisso com a qualidade do trabalho?",
    options: ["Entregar rapidamente sem conferir", "Revisar a atividade e seguir os padrões combinados", "Deixar a conferência para o próximo colega"],
    correct: 1,
    explanation: "Revisar o próprio trabalho e seguir os padrões ajuda a prevenir falhas e demonstra compromisso."
  }
];

const challenge = [
  {
    situation: "Você percebe que um colega está trabalhando sem utilizar o equipamento de proteção obrigatório. O que faria?",
    options: ["Ignoraria, pois cada funcionário é responsável por si.", "Conversaria com o colega e comunicaria o responsável, seguindo os procedimentos.", "Faria o mesmo para terminar mais rápido."],
    correct: 1,
    why: "A atitude adequada é prevenir riscos, orientar com respeito e comunicar a situação conforme as regras da empresa."
  },
  {
    situation: "Um cliente solicita uma informação interna que você não tem autorização para divulgar. Como agir?",
    options: ["Enviar para agradar o cliente.", "Inventar uma resposta.", "Explicar o limite de acesso e encaminhar ao setor autorizado."],
    correct: 2,
    why: "Respeitar o sigilo e encaminhar a solicitação corretamente protege a empresa e o cliente."
  },
  {
    situation: "Você cometeu um erro que pode atrasar uma entrega. Qual é a melhor escolha?",
    options: ["Avisar rapidamente a liderança e ajudar a encontrar uma solução.", "Esconder até alguém descobrir.", "Culpar um colega."],
    correct: 0,
    why: "Transparência e atitude para corrigir o problema demonstram maturidade e integridade."
  }
];

function App() {
  const [page, setPage] = useState("inicio");
  const [dark, setDark] = useState(() => localStorage.getItem("profisafe-theme") === "dark");
  const [completed, setCompleted] = useState(() => JSON.parse(localStorage.getItem("profisafe-completed") || "[]"));
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizDone, setQuizDone] = useState(false);
  const [participantName, setParticipantName] = useState("");
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [challengeAnswer, setChallengeAnswer] = useState({});
  const [challengeChecked, setChallengeChecked] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCase, setSelectedCase] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("profisafe-theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => localStorage.setItem("profisafe-completed", JSON.stringify(completed)), [completed]);

  const filteredCases = useMemo(() => cases.filter(c =>
    `${c.title} ${c.category} ${c.situation}`.toLowerCase().includes(search.toLowerCase())
  ), [search]);
  const score = quizDone ? quiz.reduce((n, q, i) => n + (Number(quizAnswers[i]) === q.correct ? 1 : 0), 0) : 0;
  const progress = Math.round((completed.length / cases.length) * 100);

  const go = (p) => { setPage(p); setSelectedCase(null); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const markComplete = (i) => setCompleted(prev => prev.includes(i) ? prev : [...prev, i]);

  const downloadCertificate = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1600; canvas.height = 1100;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f7f9fc"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#b99a54"; ctx.lineWidth = 12; ctx.strokeRect(35, 35, 1530, 1030);
    ctx.strokeStyle = "#d8c28d"; ctx.lineWidth = 2; ctx.strokeRect(58, 58, 1484, 984);
    const center = canvas.width / 2; ctx.textAlign = "center";
    ctx.fillStyle = "#173b5e"; ctx.font = "bold 42px Arial"; ctx.fillText("PROFISAFE", center, 160);
    ctx.fillStyle = "#987536"; ctx.font = "bold 25px Arial"; ctx.fillText("CERTIFICADO DE CONCLUSÃO", center, 275);
    ctx.fillStyle = "#173b5e"; ctx.font = "bold 76px Georgia"; ctx.fillText("Certificado", center, 390);
    ctx.fillStyle = "#64748b"; ctx.font = "30px Arial"; ctx.fillText("Certificamos que", center, 485);
    const name = participantName.trim();
    ctx.fillStyle = "#173b5e"; ctx.font = "bold 52px Arial"; ctx.fillText(name.length > 38 ? name.slice(0, 38) : name, center, 570);
    ctx.strokeStyle = "#c9d2dc"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(260, 600); ctx.lineTo(1340, 600); ctx.stroke();
    ctx.fillStyle = "#526174"; ctx.font = "27px Arial"; ctx.fillText("concluiu com êxito a trilha de aprendizagem", center, 680);
    ctx.font = "bold 29px Arial"; ctx.fillText("Ética, Segurança e Responsabilidade na Prática Profissional", center, 730);
    ctx.fillStyle = "#1c5c8d"; ctx.font = "bold 28px Arial"; ctx.fillText(`${score} de ${quiz.length} questões • ${Math.round(score / quiz.length * 100)}% de aproveitamento`, center, 825);
    ctx.fillStyle = "#617083"; ctx.font = "22px Arial"; ctx.textAlign = "left"; ctx.fillText("PROFISAFE • Ética na prática", 180, 950);
    ctx.textAlign = "right"; ctx.fillText(`Conclusão • ${new Date().toLocaleDateString("pt-BR")}`, 1420, 950);
    const jpeg = atob(canvas.toDataURL("image/jpeg", 0.94).split(",")[1]);
    const imageBytes = new Uint8Array(jpeg.length); for (let i = 0; i < jpeg.length; i++) imageBytes[i] = jpeg.charCodeAt(i);
    const chunks = []; let byteLength = 0;
    const addText = value => { const bytes = new TextEncoder().encode(value); chunks.push(bytes); byteLength += bytes.length; };
    const addBytes = bytes => { chunks.push(bytes); byteLength += bytes.length; };
    const offsets = [0]; addText("%PDF-1.4\n");
    offsets[1] = byteLength; addText("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
    offsets[2] = byteLength; addText("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
    offsets[3] = byteLength; addText("3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n");
    offsets[4] = byteLength; addText(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imageBytes.length} >>\nstream\n`); addBytes(imageBytes); addText("\nendstream\nendobj\n");
    const stream = "q\n841.89 0 0 579.5 0 7.9 cm\n/Im0 Do\nQ\n";
    offsets[5] = byteLength; addText(`5 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}endstream\nendobj\n`);
    const xrefOffset = byteLength;
    addText(`xref\n0 6\n0000000000 65535 f \n${offsets.slice(1).map(o => `${String(o).padStart(10,"0")} 00000 n \n`).join("")}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);
    const pdf = new Blob(chunks, { type: "application/pdf" }); const url = URL.createObjectURL(pdf);
    const link = document.createElement("a"); link.href = url;
    link.download = `certificado-profisafe-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "conclusao"}.pdf`;
    document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
  };

  const navItems = [
    ["inicio", "Início", ShieldCheck], ["casos", "Casos práticos", BookOpen],
    ["desafio", "O que você faria?", Target], ["quiz", "Quiz", ClipboardCheck],
    ["desempenho", "Meu desempenho", Trophy], ["reflexao", "Lições para a carreira", Lightbulb]
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => go("inicio")} aria-label="Ir para o início">
          <span className="brand-mark"><ShieldCheck size={24}/></span>
          <span><b>PROFISAFE</b><small>Ética na prática</small></span>
        </button>
        <div className="side-label">APRENDIZAGEM</div>
        <nav>
          {navItems.map(([id, label, Icon]) => (
            <button key={id} className={`nav-link ${page === id ? "active" : ""}`} onClick={() => go(id)}>
              <Icon size={19}/><span>{label}</span>{page === id && <ChevronRight className="nav-arrow" size={16}/>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="mini-progress">
            <div className="progress-top"><span>Seu progresso</span><b>{progress}%</b></div>
            <div className="progress-track"><span style={{width: `${progress}%`}}/></div>
            <small>{completed.length} de 10 casos concluídos</small>
          </div>
          <button className="theme-toggle" onClick={() => setDark(v => !v)}>
            {dark ? <Sun size={18}/> : <Moon size={18}/>}
            {dark ? "Modo claro" : "Modo escuro"}
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="mobile-brand"><ShieldCheck size={22}/> PROFISAFE</div>
          <div className="breadcrumb">Trilha de aprendizagem <span>/</span> {navItems.find(n => n[0] === page)?.[1]}</div>
          <button className="icon-button mobile-theme" onClick={() => setDark(v => !v)} aria-label="Alternar tema">{dark ? <Sun/> : <Moon/>}</button>
        </header>

        {page === "inicio" && <section className="content">
          <div className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot"/> DESENVOLVIMENTO PROFISSIONAL</div>
              <h1>Suas escolhas constroem sua <em>carreira.</em></h1>
              <p>Aprenda a agir com ética, segurança e responsabilidade diante de situações que fazem parte do ambiente profissional.</p>
              <div className="hero-actions">
                <button className="primary-btn" onClick={() => go("casos")}>Começar aprendizagem <ArrowRight size={18}/></button>
                <button className="text-btn" onClick={() => go("desafio")}>Experimentar um desafio</button>
              </div>
            </div>
            <div className="hero-art">
              <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
              <div className="art-shield"><ShieldCheck size={82} strokeWidth={1.3}/></div>
              <div className="floating-card card-top"><CheckCircle2 size={17}/> Integridade</div>
              <div className="floating-card card-bottom"><HardHat size={17}/> Segurança em primeiro lugar</div>
              <div className="art-caption">ÉTICA • RESPEITO • RESPONSABILIDADE</div>
            </div>
          </div>

          <div className="section-heading">
            <div><span className="eyebrow">SUA JORNADA</span><h2>Aprenda na prática</h2><p>Explore os conteúdos e coloque suas decisões à prova.</p></div>
          </div>
          <div className="feature-grid">
            <button className="feature-card" onClick={() => go("casos")}><span className="feature-icon blue"><BookOpen/></span><b>10 casos profissionais</b><p>Situações, atitudes corretas e lições para o dia a dia.</p><span className="feature-link">Explorar casos <ArrowRight size={15}/></span></button>
            <button className="feature-card" onClick={() => go("desafio")}><span className="feature-icon green"><Target/></span><b>Simulador de decisões</b><p>Escolha como agir diante de dilemas profissionais.</p><span className="feature-link">Fazer um desafio <ArrowRight size={15}/></span></button>
            <button className="feature-card" onClick={() => go("quiz")}><span className="feature-icon purple"><ClipboardCheck/></span><b>Quiz de conhecimentos</b><p>{progress === 100 ? "Todos os casos concluídos. Seu quiz está liberado." : `Conclua os 10 casos práticos para liberar o quiz (${progress}% concluído).`}</p><span className="feature-link">{progress === 100 ? "Iniciar quiz" : "Ver progresso"} <ArrowRight size={15}/></span></button>
          </div>
          <div className="quote-panel"><div className="quote-mark">“</div><div><h3>Profissionalismo também é fazer o certo quando ninguém está olhando.</h3><p>Integridade é uma escolha diária, não apenas uma regra escrita.</p></div><span className="quote-icon"><Award size={34}/></span></div>
        </section>}

        {page === "casos" && <section className="content">
          <div className="page-intro"><span className="eyebrow">BIBLIOTECA DE APRENDIZAGEM</span><h1>Casos práticos</h1><p>Conheça situações que podem acontecer no trabalho e reflita sobre a melhor maneira de agir.</p></div>
          {selectedCase === null ? <>
            <div className="case-toolbar"><span>{cases.length} situações para explorar</span><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar um caso..."/></div></div>
            <div className="case-grid">
              {filteredCases.map(c => {
                const i = cases.indexOf(c), Icon = c.icon, done = completed.includes(i);
                return <button className="case-card" key={c.title} onClick={() => setSelectedCase(i)}>
                  <div className="case-card-top"><span className="case-icon"><Icon size={21}/></span><span className={`status ${done ? "done" : ""}`}>{done ? "Concluído" : "Pendente"}</span></div>
                  <small>{c.category}</small><h3>{String(i+1).padStart(2,"0")}. {c.title}</h3><p>{c.situation}</p>
                  <span className="case-open">Ver situação <ArrowRight size={16}/></span>
                </button>;
              })}
            </div>
            {filteredCases.length === 0 && <div className="empty-state">Nenhum caso encontrado. Tente outra palavra.</div>}
          </> : <div className="detail-wrap">
            <button className="back-link" onClick={() => setSelectedCase(null)}>← Voltar para todos os casos</button>
            {(() => { const c = cases[selectedCase], Icon = c.icon; return <article className="case-detail">
              <div className="detail-heading"><span className="case-icon large"><Icon size={27}/></span><div><small>CASO {String(selectedCase+1).padStart(2,"0")} • {c.category}</small><h2>{c.title}</h2></div></div>
              <div className="detail-block"><span className="detail-label">A SITUAÇÃO</span><p>{c.situation}</p></div>
              <div className="detail-block action-block"><span className="detail-label">ATITUDE RESPONSÁVEL</span><p>{c.action}</p></div>
              <div className="lesson-block"><Lightbulb size={21}/><div><b>O que aprendemos</b><p>{c.lesson}</p></div></div>
              <button className={`primary-btn ${completed.includes(selectedCase) ? "completed-btn" : ""}`} onClick={() => markComplete(selectedCase)}>{completed.includes(selectedCase) ? <><CheckCircle2 size={18}/> Caso concluído</> : <>Marcar como concluído <ArrowRight size={18}/></>}</button>
              {selectedCase < 9 && <button className="next-case" onClick={() => setSelectedCase(selectedCase+1)}>Próximo caso <ArrowRight size={16}/></button>}
            </article>; })()}
          </div>}
        </section>}

        {page === "desafio" && <section className="content narrow-content">
          <div className="page-intro"><span className="eyebrow">SIMULADOR DE DECISÕES</span><h1>O que você faria?</h1><p>Leia a situação, escolha uma atitude e veja a consequência da sua decisão.</p></div>
          <div className="challenge-card">
            <div className="challenge-meta"><span>DESAFIO {challengeIndex+1} DE {challenge.length}</span><span className="challenge-progress">{challengeIndex+1}/{challenge.length}</span></div>
            <div className="challenge-line"><span style={{width: `${((challengeIndex+1)/challenge.length)*100}%`}}/></div>
            <span className="challenge-icon"><Target size={27}/></span>
            <h2>{challenge[challengeIndex].situation}</h2>
            <div className="choice-list">
              {challenge[challengeIndex].options.map((o,i) => <button key={i} className={`choice ${challengeAnswer[challengeIndex] === i ? "selected" : ""} ${challengeChecked && i === challenge[challengeIndex].correct ? "right" : ""}`} onClick={() => {setChallengeAnswer(a => ({...a,[challengeIndex]:i}));setChallengeChecked(false);}}>
                <span className="choice-letter">{String.fromCharCode(65+i)}</span>{o}{challengeAnswer[challengeIndex] === i && <CheckCircle2 size={18}/>}
              </button>)}
            </div>
            {!challengeChecked ? <button className="primary-btn full-btn" disabled={challengeAnswer[challengeIndex] === undefined} onClick={() => setChallengeChecked(true)}>Confirmar escolha <ArrowRight size={18}/></button> :
              <div className={`feedback ${challengeAnswer[challengeIndex] === challenge[challengeIndex].correct ? "positive" : "negative"}`}>
                <b>{challengeAnswer[challengeIndex] === challenge[challengeIndex].correct ? "Boa decisão!" : "Vamos aprender com essa situação."}</b><p>{challenge[challengeIndex].why}</p>
                <button className="primary-btn" onClick={() => {if(challengeIndex < challenge.length-1){setChallengeIndex(x=>x+1);setChallengeChecked(false);}else{setChallengeIndex(0);setChallengeChecked(false);setChallengeAnswer({});}}}>{challengeIndex < challenge.length-1 ? "Próximo desafio" : "Refazer desafios"} <ArrowRight size={17}/></button>
              </div>}
          </div>
        </section>}

        {page === "quiz" && <section className="content narrow-content">
          {progress < 100 ? <div className="quiz-locked">
            <span className="locked-icon"><LockKeyhole size={34}/></span>
            <span className="eyebrow">ETAPA BLOQUEADA</span>
            <h2>Conclua os 10 casos práticos para liberar o quiz</h2>
            <p>O quiz só será liberado quando você estudar todos os casos e marcar cada um como concluído. Complete os casos práticos para atingir 100% do progresso.</p>
            <div className="locked-progress"><div><b>{progress}% concluído</b><span>{completed.length} de {cases.length} casos</span></div><div className="progress-track"><span style={{width:`${progress}%`}}/></div></div>
            <button className="primary-btn" onClick={() => go("casos")}>Continuar casos práticos <ArrowRight size={18}/></button>
          </div> : <>
          <div className="page-intro"><span className="eyebrow">AVALIE SEU APRENDIZADO</span><h1>Quiz profissional</h1><p>São 20 perguntas sobre ética, segurança e responsabilidade. Para conquistar o certificado, você precisa acertar pelo menos 18 questões (90%).</p></div>
          {!quizDone ? <div className="quiz-list">
            <div className="quiz-question"><div className="question-number">IDENTIFICAÇÃO</div><h3>Digite seu nome completo para o certificado</h3><input className="participant-input" value={participantName} onChange={e => setParticipantName(e.target.value)} placeholder="Nome completo" /></div>
            {quiz.map((q,i) => <div className="quiz-question" key={i}><div className="question-number">PERGUNTA {i+1} DE {quiz.length}</div><h3>{q.question}</h3>
              <div className="quiz-options">{q.options.map((o,j) => <label className={`quiz-option ${quizAnswers[i] === j ? "chosen" : ""}`} key={j}><input type="radio" name={`q${i}`} checked={quizAnswers[i] === j} onChange={() => setQuizAnswers(a=>({...a,[i]:j}))}/><span>{o}</span></label>)}</div>
            </div>)}
            <button className="primary-btn full-btn" disabled={Object.keys(quizAnswers).length !== quiz.length || !participantName.trim()} onClick={() => setQuizDone(true)}>Finalizar quiz <ArrowRight size={18}/></button>
            <p className="quiz-hint">{Object.keys(quizAnswers).length} de {quiz.length} perguntas respondidas</p>
          </div> : <div className="result-card"><span className="result-icon"><Trophy size={35}/></span><span className="eyebrow">SEU RESULTADO</span><div className="result-score">{score}<small>/{quiz.length}</small></div><h2>{score >= 18 ? "Parabéns! Você foi aprovado." : "Continue aprendendo!"}</h2><p>Você acertou {score} de {quiz.length} perguntas ({Math.round(score / quiz.length * 100)}%). {score >= 18 ? "Você atingiu a nota mínima de 90% e conquistou o certificado de conclusão." : "É necessário acertar pelo menos 18 questões para conquistar o certificado."}</p>
            {score >= 18 && <><div className="certificate" id="profisafe-certificate"><div className="certificate-inner"><div className="certificate-brand"><ShieldCheck size={30}/> PROFISAFE</div><div className="certificate-kicker">CERTIFICADO DE CONCLUSÃO</div><h2>Certificado</h2><p className="certificate-intro">Certificamos que</p><div className="certificate-name">{participantName.trim()}</div><p className="certificate-copy">concluiu com êxito a trilha de aprendizagem <b>Ética, Segurança e Responsabilidade na Prática Profissional</b>, demonstrando aproveitamento de {Math.round(score / quiz.length * 100)}% no quiz de conhecimentos.</p><div className="certificate-score">{score} de 20 questões • {Math.round(score / quiz.length * 100)}% de aproveitamento</div><div className="certificate-footer"><span>PROFISAFE<br/>Ética na prática</span><span>Conclusão<br/>{new Date().toLocaleDateString("pt-BR")}</span></div></div></div><button className="primary-btn" onClick={downloadCertificate}><Award size={18}/> Baixar certificado em PDF</button></>}
            <button className="secondary-btn" onClick={() => {setQuizAnswers({});setQuizDone(false);setParticipantName("");}}> <RotateCcw size={17}/> Refazer quiz</button></div>}
        
          </>}
        </section>}

        {page === "desempenho" && <section className="content">
          <div className="page-intro"><span className="eyebrow">ACOMPANHAMENTO</span><h1>Meu desempenho</h1><p>Acompanhe seu avanço nesta jornada de desenvolvimento profissional.</p></div>
          <div className="stats-grid">
            <div className="stat-card"><span className="stat-icon blue"><BookOpen/></span><small>Casos concluídos</small><strong>{completed.length}<i>/10</i></strong><span className="stat-foot">Situações estudadas</span></div>
            <div className="stat-card"><span className="stat-icon green"><Target/></span><small>Progresso geral</small><strong>{progress}<i>%</i></strong><span className="stat-foot">Da biblioteca de casos</span></div>
            <div className="stat-card"><span className="stat-icon purple"><ClipboardCheck/></span><small>Último quiz</small><strong>{quizDone ? `${score}/${quiz.length}` : "—"}</strong><span className="stat-foot">{quizDone ? "Resultado registrado nesta sessão" : "Ainda não realizado"}</span></div>
          </div>
          <div className="progress-panel"><div className="panel-heading"><div><h2>Sua trilha de aprendizagem</h2><p>Marque cada caso como concluído após estudar seu conteúdo.</p></div><b>{progress}%</b></div><div className="big-progress"><span style={{width:`${progress}%`}}/></div>
            <div className="milestones"><span>Início</span><span>50%</span><span>Conclusão</span></div>
            <div className="completion-list">{cases.map((c,i)=><div className="completion-row" key={c.title}><span className={`completion-check ${completed.includes(i) ? "checked" : ""}`}>{completed.includes(i) ? <CheckCircle2 size={17}/> : i+1}</span><span>{c.title}</span><small>{completed.includes(i) ? "Concluído" : "Pendente"}</small></div>)}</div>
          </div>
          <button className="reset-link" onClick={() => {if(window.confirm("Deseja realmente reiniciar o progresso dos 10 casos?")) setCompleted([]);}}>Reiniciar progresso dos casos</button>
        </section>}

        {page === "reflexao" && <section className="content narrow-content">
          <div className="page-intro"><span className="eyebrow">CRESCIMENTO E CARREIRA</span><h1>Lições para a carreira</h1><p>O amadurecimento profissional é construído nas pequenas decisões de todos os dias.</p></div>
          <article className="story-card">
            <div className="story-tag"><Lightbulb size={16}/> EPISÓDIO DE AMADURECIMENTO</div>
            <h2>Uma atitude que transforma um erro em aprendizado</h2>
            <p>Um funcionário que estava começando sua carreira recebeu a responsabilidade de organizar documentos importantes da empresa. Por falta de atenção, acabou enviando um documento com informações incorretas para um cliente.</p>
            <p>Inicialmente, ficou com medo de admitir o erro, pois acreditava que poderia perder a confiança do supervisor. Entretanto, decidiu conversar com seu superior, explicar o que havia acontecido e ajudar a corrigir o problema.</p>
            <p>O supervisor reconheceu a atitude e explicou que errar pode fazer parte do aprendizado, mas esconder um erro pode trazer consequências muito maiores.</p>
            <p>A partir daquele episódio, o funcionário passou a revisar melhor suas atividades, respeitar os procedimentos internos e pedir orientação sempre que tivesse dúvidas.</p>
            <div className="story-takeaway"><Award size={24}/><div><b>O principal ensinamento</b><p>Amadurecer profissionalmente não significa nunca cometer erros. Significa desenvolver responsabilidade para reconhecê-los, humildade para aprender e integridade para fazer o que é correto.</p></div></div>
          </article>
          <div className="principles-grid">
            <div><span className="principle-icon"><ShieldCheck/></span><b>Integridade</b><p>Agir com honestidade mesmo diante de situações difíceis.</p></div>
            <div><span className="principle-icon"><Users/></span><b>Respeito</b><p>Valorizar colegas, clientes e diferentes opiniões.</p></div>
            <div><span className="principle-icon"><GraduationCap/></span><b>Aprendizado</b><p>Receber orientações e buscar evolução constante.</p></div>
          </div>
          <div className="final-reflection"><h3>Uma reflexão para levar com você</h3><p>O profissional que cresce não é aquele que nunca erra, mas aquele que aprende, assume responsabilidades e transforma experiências em atitudes melhores.</p></div>
        </section>}

        <footer className="footer"><span>PROFISAFE <span className="footer-dot">•</span> Ética, segurança e responsabilidade</span><span>Aprender hoje. Agir melhor todos os dias.</span></footer>
      </main>
    </div>
  );
}

export default App;
