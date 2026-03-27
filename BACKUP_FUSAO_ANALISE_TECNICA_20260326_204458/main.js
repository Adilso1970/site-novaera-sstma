/* Nova Era SSTMA — Main JS */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Mobile menu --- */
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* --- Active nav link --- */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  /* --- Scroll reveal --- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.card, .dif-card, .service-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  /* --- Contact form --- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = '✅ Mensagem enviada!';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Enviar Mensagem';
        btn.disabled = false;
        form.reset();
      }, 3500);
    });
  }
  /* WHATSAPP_DIRECT_START */
  const whatsappPhone = '5519982191688';
  const whatsappText  = encodeURIComponent('Olá! Vim pelo site da Nova Era SSTMA e gostaria de mais informações.');
  const whatsappDesktop = `https://web.whatsapp.com/send?phone=${whatsappPhone}&text=${whatsappText}`;
  const whatsappMobile  = `https://wa.me/${whatsappPhone}?text=${whatsappText}`;
  const isMobileDevice  = /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(navigator.userAgent);

  document.querySelectorAll('a[href*="wa.me"], a[href*="api.whatsapp.com"], a[href*="web.whatsapp.com"]').forEach(a => {
    a.setAttribute('href', isMobileDevice ? whatsappMobile : whatsappDesktop);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
  });
  /* WHATSAPP_DIRECT_END */
  
  /* HOME_TOPICOS_SERVICOS_START */
  const serviceTopicsData = {
    "gestao-ambiental": {
      title: "Gestão Ambiental",
      desc: "Atuação técnica voltada à leitura de informações, documentos e evidências ambientais, com foco em coerência documental, organização operacional e apoio à tomada de decisão.",
      items: [
        "Caracterização de solo com análise técnica aplicada à realidade da empresa.",
        "PGRS-CC com melhor organização de fluxo, controle e conformidade operacional.",
        "Diagnósticos ESG com leitura técnica estruturada e visão preventiva.",
        "Fortalecimento da base documental ambiental para rotinas, auditorias e exigências."
      ]
    },
    "analise-sst": {
      title: "Análise Técnica Preventiva Documental em SST",
      desc: "Serviço voltado à análise técnica dos documentos de SST já existentes, com foco na coerência entre programas, registros, evidências e rotina operacional, antes que fragilidades se convertam em passivos.",
      items: [
        "Leitura técnica preventiva da documentação existente.",
        "Identificação de inconsistências, fragilidades e pontos de atenção.",
        "Direcionamento técnico para priorização de ajustes e plano de ação.",
        "Melhor preparação da empresa para auditorias, perícias e tomada de decisão."
      ]
    },
    "compliance": {
      title: "Compliance Socioambiental",
      desc: "Análise técnica orientada à conformidade com base normativa, avaliando a coerência entre documentos, evidências e exigências aplicáveis, com suporte técnico para áreas jurídicas e RH.",
      items: [
        "Leitura técnica de conformidade com base normativa.",
        "Identificação de pontos sensíveis em documentos e rotinas.",
        "Organização de evidências para auditorias e demandas internas.",
        "Suporte técnico para áreas jurídicas e RH em temas documentais sensíveis."
      ]
    },
    "automacao": {
      title: "Automação de Processos de SSTMA",
      desc: "Soluções digitais voltadas a empresas e profissionais que desejam estruturar melhor seus processos internos, com maior controle sobre documentos, vencimentos, pendências, rastreabilidade e histórico operacional.",
      items: [
        "Organização de fluxos e rotinas de SSTMA com apoio tecnológico.",
        "Melhor controle de evidências, vencimentos e pendências.",
        "Mais rastreabilidade documental e operacional.",
        "Base tecnológica para concessão de uso de aplicativos e sistemas próprios."
      ]
    },
    "riscos-esg": {
      title: "Diagnóstico e Gestão de Riscos ESG",
      desc: "Diagnóstico técnico orientado à identificação de riscos, vulnerabilidades e oportunidades de melhoria, auxiliando a empresa a estruturar rotinas mais consistentes e amadurecer sua governança.",
      items: [
        "Mapeamento de riscos ambientais, sociais e de governança.",
        "Identificação de prioridades e pontos de atenção.",
        "Apoio à estruturação de controles e evidências.",
        "Visão preventiva para evolução de maturidade organizacional."
      ]
    },
    "analise-estrategica": {
      title: "Análise Técnica Estratégica",
      desc: "Serviço voltado à leitura técnica qualificada de documentos, relatórios e registros, permitindo identificar inconsistências, riscos interpretativos e oportunidades de melhoria na base documental da empresa.",
      items: [
        "Análise técnica de documentos e registros existentes.",
        "Identificação de fragilidades e incoerências documentais.",
        "Suporte à tomada de decisão em contextos sensíveis.",
        "Melhor preparação para auditorias, perícias e exigências operacionais."
      ]
    }
  };

  const serviceTopicCards = document.querySelectorAll('.service-topic-card');
  const serviceTopicPanel = document.getElementById('serviceTopicPanel');
  const serviceTopicTitle = document.getElementById('serviceTopicTitle');
  const serviceTopicDesc  = document.getElementById('serviceTopicDesc');
  const serviceTopicList  = document.getElementById('serviceTopicList');

  function renderServiceTopic(key) {
    const data = serviceTopicsData[key];
    if (!data || !serviceTopicPanel || !serviceTopicTitle || !serviceTopicDesc || !serviceTopicList) return;

    serviceTopicTitle.textContent = data.title;
    serviceTopicDesc.textContent  = data.desc;
    serviceTopicList.innerHTML    = data.items.map(item => `<li>${item}</li>`).join('');
    serviceTopicPanel.hidden      = false;
  }

  serviceTopicCards.forEach(card => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-service');

      serviceTopicCards.forEach(other => {
        other.classList.remove('active');
        other.setAttribute('aria-expanded', 'false');
      });

      card.classList.add('active');
      card.setAttribute('aria-expanded', 'true');

      renderServiceTopic(key);

      setTimeout(() => {
        serviceTopicPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 80);
    });
  });
  /* HOME_TOPICOS_SERVICOS_END */
});
