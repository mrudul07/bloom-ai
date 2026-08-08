/* ==========================================================================
   Bloom AI - Directly Visible XAI Visual Identity & Dynamic Answer Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // Initialize Mermaid.js configuration
  if (window.mermaid) {
    try {
      window.mermaid.initialize({
        startOnLoad: false,
        theme: 'dark',
        securityLevel: 'loose',
        flowchart: { curve: 'basis', htmlLabels: true }
      });
    } catch (e) {
      console.warn("Mermaid init notice:", e);
    }
  }

  // DOM Elements
  const leftSidebar = document.getElementById('left-history-sidebar');
  const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
  const closeSidebarBtn = document.getElementById('close-sidebar-btn');
  const newChatBtn = document.getElementById('new-chat-btn');
  const historyItemsContainer = document.getElementById('history-items-container');

  const brandLogoBtn = document.getElementById('brand-logo-btn');
  const navHomeBtn = document.getElementById('nav-home-btn');

  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const themeBtnText = document.getElementById('theme-btn-text');

  const translateSelect = document.getElementById('translate-select');
  const demoAuthBtn = document.getElementById('demo-auth-btn');
  const bannerLoginBtn = document.getElementById('banner-login-btn');
  const chatLimitBadge = document.getElementById('chat-limit-badge');
  const chatsLeftCount = document.getElementById('chats-left-count');
  const chatLimitLockedBanner = document.getElementById('chat-limit-locked-banner');

  const mainViewportBody = document.getElementById('main-viewport-body');
  const heroSection = document.getElementById('hero-section');
  const chatConversationFeed = document.getElementById('chat-conversation-feed');
  const promptInput = document.getElementById('prompt-input');
  const sproutBtn = document.getElementById('sprout-btn');
  const sproutDemoBtn = document.getElementById('sprout-demo-btn');
  const btnText = document.getElementById('btn-text');
  const letsChatBtn = document.getElementById('lets-chat-btn');
  const processingCard = document.getElementById('processing-card');
  const processingStatusText = document.getElementById('processing-status-text');

  // HOME PAGE NAVIGATION HANDLER (Go back home anytime)
  let clientConversationHistory = [];

  function goHome() {
    if (leftSidebar) leftSidebar.classList.remove('open');
    if (chatConversationFeed) chatConversationFeed.innerHTML = '';
    if (heroSection) heroSection.style.display = 'flex';
    if (mainViewportBody) mainViewportBody.classList.remove('has-chats');
    clientConversationHistory = [];
    applyAdaptiveEnvironment('informational');
    if (promptInput) {
      promptInput.value = '';
      promptInput.focus();
    }
  }

  if (navHomeBtn) navHomeBtn.onclick = goHome;
  if (brandLogoBtn) brandLogoBtn.onclick = goHome;
  if (newChatBtn) newChatBtn.onclick = goHome;

  // 1. SIDEBAR TOGGLE LOGIC
  if (sidebarToggleBtn && leftSidebar) {
    sidebarToggleBtn.onclick = () => {
      leftSidebar.classList.toggle('open');
      fetchHistory();
    };
  }

  if (closeSidebarBtn && leftSidebar) {
    closeSidebarBtn.onclick = () => {
      leftSidebar.classList.remove('open');
    };
  }

  // 2. DARK / LIGHT THEME TOGGLE LOGIC
  let isDark = false;
  if (themeToggleBtn) {
    themeToggleBtn.onclick = () => {
      isDark = !isDark;
      if (isDark) {
        document.body.classList.add('dark-theme');
        if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
        if (themeBtnText) themeBtnText.textContent = 'Light';
      } else {
        document.body.classList.remove('dark-theme');
        if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
        if (themeBtnText) themeBtnText.textContent = 'Dark';
      }
    };
  }

  // 3. WEBPAGE TRANSLATION DICTIONARY
  const TRANSLATIONS = {
    en: {
      navHome: 'Home', historyBtn: 'History', navFeatures: 'Features', navReviews: 'Reviews',
      sidebarTitle: 'Chat History', newChat: 'New Chat', historyLabel: 'CONVERSATION THREADS',
      see: 'SEE', how: 'HOW IDEAS', bloom: 'BLOOM', btnChat: 'Start Chatting', btnDemo: 'Explore Demo',
      quote: '"Every answer starts with a seed, which grows until it blooms into a clean, understandable response."',
      sub: 'Human-Centered Explainable AI (XAI) reasoner blending clarity, trust, and organic decision trees.',
      card1Title: '☀️ Weather Metaphor', card1Desc: 'Sunny, Cloudy, Foggy, or Stormy confidence states at a glance.',
      card2Title: '🌱 Thought Garden', card2Desc: 'Seeds of context sprouting into green, yellow, or red bloomed flowers.',
      card3Title: '🌳 Decision Tree', card3Desc: 'Branching paths evaluated with chosen vs pruned reasoning nodes.',
      placeholder: 'Ask Bloom AI a question or follow-up...'
    },
    hi: {
      navHome: 'होम', historyBtn: 'इतिहास', navFeatures: 'विशेषताएं', navReviews: 'समीक्षाएं',
      sidebarTitle: 'चैट इतिहास', newChat: 'नई चैट', historyLabel: 'बातचीत के सूत्र',
      see: 'देखें', how: 'विचार कैसे विकसित', bloom: 'होते हैं', btnChat: 'चैट शुरू करें', btnDemo: 'डेमो देखें',
      quote: '"हर उत्तर एक बीज से शुरू होता है, जो एक स्पष्ट, समझने योग्य प्रतिक्रिया में खिलता है।"',
      sub: 'मानव-केंद्रित स्पष्टीकरण योग्य एआई (XAI) तर्ककर्ता जो स्पष्टता और विश्वास का सम्मिश्रण करता है।',
      card1Title: '☀️ मौसम का प्रतीक', card1Desc: 'धूप, बादल, कोहरा या तूफान आत्मविश्वास की स्थिति एक नज़र में।',
      card2Title: '🌱 विचार वाटिका', card2Desc: 'संदर्भ के बीज हरे, पीले या लाल खिले हुए फूलों में अंकुरित होते हैं।',
      card3Title: '🌳 निर्णय वृक्ष', card3Desc: 'चुने गए बनाम छांटे गए तर्क नोड्स के साथ मूल्यांकन किए गए मार्ग।',
      placeholder: 'ब्लूम एआई से कोई प्रश्न पूछें...'
    },
    es: {
      navHome: 'Inicio', historyBtn: 'Historial', navFeatures: 'Características', navReviews: 'Reseñas',
      sidebarTitle: 'Historial de chat', newChat: 'Nuevo chat', historyLabel: 'HILOS DE CONVERSACIÓN',
      see: 'MIRA', how: 'CÓMO LAS IDEAS', bloom: 'FLORECEN', btnChat: 'Iniciar chat', btnDemo: 'Explorar Demo',
      quote: '"Cada respuesta comienza con una semilla, que crece hasta florecer en una respuesta clara."',
      sub: 'Razonador de IA explicable (XAI) centrado en el ser humano que combina claridad y confianza.',
      card1Title: '☀️ Metáfora del clima', card1Desc: 'Estados de confianza soleados, nublados o con tormenta de un vistazo.',
      card2Title: '🌱 Jardín de pensamientos', card2Desc: 'Semillas de contexto que brotan en flores verdes, amarillas o rojas.',
      card3Title: '🌳 Árbol de decisiones', card3Desc: 'Ramas evaluadas con nodos de razonamiento elegidos y podados.',
      placeholder: 'Hazle una pregunta a Bloom AI...'
    },
    fr: {
      navHome: 'Accueil', historyBtn: 'Historique', navFeatures: 'Fonctionnalités', navReviews: 'Avis',
      sidebarTitle: 'Historique des discussions', newChat: 'Nouveau chat', historyLabel: 'FILS DE CONVERSATION',
      see: 'VOIR', how: 'COMMENT LES IDÉES', bloom: 'ÉPANOUISSENT', btnChat: 'Démarrer le chat', btnDemo: 'Explorer la démo',
      quote: '"Chaque réponse commence par une graine, qui grandit jusqu\'à s\'épanouir en une réponse claire."',
      sub: 'Raisonneur IA explicable (XAI) centré sur l\'humain alliant clarté et confiance.',
      card1Title: '☀️ Métaphore météo', card1Desc: 'États de confiance ensoleillés, nuageux ou orageux en un coup d\'œil.',
      card2Title: '🌱 Jardin de pensées', card2Desc: 'Graines de contexte germant en fleurs vertes, jaunes ou rouges.',
      card3Title: '🌳 Arbre de décision', card3Desc: 'Branches évaluées avec des nœuds de raisonnement choisis et élagués.',
      placeholder: 'Posez une question à Bloom AI...'
    },
    de: {
      navHome: 'Startseite', historyBtn: 'Verlauf', navFeatures: 'Funktionen', navReviews: 'Bewertungen',
      sidebarTitle: 'Chat-Verlauf', newChat: 'Neuer Chat', historyLabel: 'KONVERSATIONSSTRÄNGE',
      see: 'SIEHE', how: 'WIE IDEEN', bloom: 'BLÜHEN', btnChat: 'Chat starten', btnDemo: 'Demo erkunden',
      quote: '"Jede Antwort beginnt mit einem Samen, der wächst, bis er zu einer klaren Antwort erblüht."',
      sub: 'Menschzentrierter erklärbarer KI-Reasoner, der Klarheit und Vertrauen verbindet.',
      card1Title: '☀️ Wettermetapher', card1Desc: 'Sonnige, bewölkte oder stürmische Konfidenzzustände auf einen Blick.',
      card2Title: '🌱 Gedanken-Garten', card2Desc: 'Kontextsamen sprießen zu grünen, gelben oder roten Blüten.',
      card3Title: '🌳 Entscheidungsbaum', card3Desc: 'Pfade ausgewertet mit gewählten und beschnittenen Knoten.',
      placeholder: 'Stellen Sie Bloom AI eine Frage...'
    },
    ja: {
      navHome: 'ホーム', historyBtn: '履歴', navFeatures: '機能', navReviews: 'レビュー',
      sidebarTitle: 'チャット履歴', newChat: '新しいチャット', historyLabel: '会話スレッド',
      see: 'アイデアが', how: 'どのように花開くか', bloom: '見る', btnChat: 'チャットを開始', btnDemo: 'デモを見る',
      quote: '「すべての答えは種から始まり、明快で理解しやすい応答へと開花します。」',
      sub: '人間中心の説明可能なAI（XAI）推理エンジン。',
      card1Title: '☀️ 信頼度の天気メタファー', card1Desc: '晴れ、曇り、霧、嵐の状態でAIの確信度を一目で把握。',
      card2Title: '🌱 思考の庭園', card2Desc: '文脈の種が芽吹き、緑・黄・赤の花を咲かせます。',
      card3Title: '🌳 意思決定ツリー', card3Desc: '選択されたノードと剪定されたノードで推論パスを検証。',
      placeholder: 'Bloom AIに質問を入力...'
    },
    zh: {
      navHome: '首页', historyBtn: '历史记录', navFeatures: '功能特点', navReviews: '评价',
      sidebarTitle: '聊天历史记录', newChat: '新建聊天', historyLabel: '对话列表',
      see: '见证', how: '思想如何', bloom: '绽放', btnChat: '开始聊天', btnDemo: '探索演示',
      quote: '“每个回答都始于一颗种子，不断成长，最终绽放大方易懂的解答。”',
      sub: '以人为本的可解释人工智能（XAI）推理器。',
      card1Title: '☀️ 置信度天气隐喻', card1Desc: '晴朗、多云、大雾或暴风雨置信状态一目了然。',
      card2Title: '🌱 思想花园', card2Desc: '上下文种子发芽，绽放出绿色、黄色或红色的花朵。',
      card3Title: '🌳 决策树', card3Desc: '通过选择和剪枝的推理节点评估分支路径。',
      placeholder: '向 Bloom AI 提问...'
    }
  };

  if (translateSelect) {
    translateSelect.onchange = (e) => {
      const lang = e.target.value;
      const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

      const setTxt = (id, txt) => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
      };

      setTxt('txt-nav-home', t.navHome);
      setTxt('txt-history-btn', t.historyBtn);
      setTxt('txt-nav-features', t.navFeatures);
      setTxt('txt-nav-reviews', t.navReviews);
      setTxt('txt-sidebar-title', t.sidebarTitle);
      setTxt('txt-new-chat', t.newChat);
      setTxt('txt-history-label', t.historyLabel);

      setTxt('txt-hero-see', t.see);
      setTxt('txt-hero-how', t.how);
      setTxt('txt-hero-bloom', t.bloom);

      setTxt('txt-btn-chat', t.btnChat);
      setTxt('txt-btn-demo', t.btnDemo);
      setTxt('txt-quote', t.quote);
      setTxt('txt-sub', t.sub);

      setTxt('txt-card1-title', t.card1Title);
      setTxt('txt-card1-desc', t.card1Desc);
      setTxt('txt-card2-title', t.card2Title);
      setTxt('txt-card2-desc', t.card2Desc);
      setTxt('txt-card3-title', t.card3Title);
      setTxt('txt-card3-desc', t.card3Desc);

      if (promptInput) promptInput.placeholder = t.placeholder;
    };
  }

  // 4. DEMO AUTH & CHAT SYSTEM (UNLIMITED CHATS)
  let isLoggedIn = true;

  function updateAuthAndLimitUI() {
    if (chatLimitBadge) {
      chatLimitBadge.className = 'sub-limit-badge unlimited';
      chatLimitBadge.innerHTML = '✨ ∞ Unlimited Chats';
    }
    if (demoAuthBtn) {
      demoAuthBtn.textContent = isLoggedIn ? 'Logged In' : 'Login / Signup';
    }
    if (chatLimitLockedBanner) {
      chatLimitLockedBanner.style.display = 'none';
      chatLimitLockedBanner.classList.remove('active');
    }
    if (promptInput) {
      promptInput.disabled = false;
      promptInput.placeholder = "Ask Bloom AI a question or follow-up...";
    }
    if (sproutBtn) sproutBtn.disabled = false;
  }

  const handleLogin = () => {
    isLoggedIn = true;
    updateAuthAndLimitUI();
  };

  if (demoAuthBtn) demoAuthBtn.onclick = handleLogin;
  if (bannerLoginBtn) bannerLoginBtn.onclick = handleLogin;

  // 5. FETCH & RENDER CHAT HISTORY
  function fetchHistory() {
    fetch('/api/history')
      .then(res => res.json())
      .then(data => renderHistory(data))
      .catch(err => console.warn("History fetch warning:", err));
  }

  function renderHistory(historyList) {
    if (!historyItemsContainer) return;
    historyItemsContainer.innerHTML = '';
    (historyList || []).forEach(item => {
      const card = document.createElement('div');
      card.className = 'history-item-card';
      card.innerHTML = `
        <div class="history-item-icon"><i class="fa-solid fa-message"></i></div>
        <div class="history-item-content">
          <div class="history-item-text">${escapeHtml(item.question)}</div>
          <div class="history-item-time">${item.time || 'Saved'}</div>
        </div>
      `;
      card.onclick = () => {
        if (leftSidebar) leftSidebar.classList.remove('open');
        if (heroSection) heroSection.style.display = 'none';
        if (chatConversationFeed) chatConversationFeed.innerHTML = '';
        if (mainViewportBody) mainViewportBody.classList.add('has-chats');
        appendBotResponse(item.data);
      };
      historyItemsContainer.appendChild(card);
    });
  }

  fetchHistory();

  // 6. HERO ACTION BUTTONS & FEATURES MODAL
  const navFeaturesBtn = document.getElementById('txt-nav-features');
  const featuresModal = document.getElementById('features-modal');
  const closeFeaturesModalBtn = document.getElementById('close-features-modal-btn');

  if (navFeaturesBtn && featuresModal) {
    navFeaturesBtn.onclick = () => {
      featuresModal.classList.add('active');
    };
  }

  if (closeFeaturesModalBtn && featuresModal) {
    closeFeaturesModalBtn.onclick = () => {
      featuresModal.classList.remove('active');
    };
  }

  if (featuresModal) {
    featuresModal.onclick = (e) => {
      if (e.target === featuresModal) {
        featuresModal.classList.remove('active');
      }
    };
  }

  if (letsChatBtn && promptInput) {
    letsChatBtn.onclick = () => {
      promptInput.focus();
    };
  }

  if (sproutDemoBtn && promptInput) {
    sproutDemoBtn.onclick = () => {
      promptInput.value = "Explain Machine Learning";
      sendChatMessage();
    };
  }

  // 7. LIVE THOUGHT TREE — query-specific reasoning preview
  let thinkingStepTimers = [];
  let activeTreeData = null;

  function updateThinkingStep(stepNum, stage) {
    const stepEl = document.getElementById(`t-step-${stepNum}`);
    const descEl = document.getElementById(`t-step-${stepNum}-desc`);
    if (!stepEl || !stage) return;

    const iconNode = stepEl.querySelector('.step-icon-node');
    const titleEl = stepEl.querySelector('.step-title');
    if (iconNode) iconNode.textContent = stage.icon;
    if (titleEl) titleEl.textContent = stage.title;
    if (descEl) descEl.textContent = stage.desc;
  }

  function applyThinkingStages(stages, activeStep) {
    for (let i = 1; i <= 4; i++) {
      const stage = stages[i - 1];
      if (!stage) continue;
      updateThinkingStep(i, stage);
      const stepEl = document.getElementById(`t-step-${i}`);
      if (stepEl) {
        stepEl.classList.remove('active', 'completed');
        if (i < activeStep) stepEl.classList.add('completed');
        else if (i === activeStep) stepEl.classList.add('active');
      }
    }
  }

  function startThinkingAnimation(userQuery) {
    if (processingCard) processingCard.classList.add('active');
    if (sproutBtn) sproutBtn.disabled = true;

    activeTreeData = (window.ThoughtTreeEngine && userQuery)
      ? window.ThoughtTreeEngine.getTreeData(userQuery)
      : null;

    const stages = activeTreeData
      ? activeTreeData.stageDescriptions
      : [
          { icon: '🪴', title: 'Planting Query Seed', desc: 'Analyzing your question…' },
          { icon: '🌿', title: 'Evaluating Grounded Evidence', desc: 'Gathering factual constraints…' },
          { icon: '🌳', title: 'Branching Decision Pathways', desc: 'Exploring reasoning branches…' },
          { icon: '🌸', title: 'Blooming Final Answer', desc: 'Preparing your response…' }
        ];

    applyThinkingStages(stages, 1);

    const badge = document.getElementById('processing-status-badge');
    const personaBadge = document.getElementById('processing-persona-badge');
    if (badge && stages[0]) badge.textContent = `${stages[0].icon} ${stages[0].title}…`;
    if (personaBadge && activeTreeData) {
      personaBadge.style.display = 'inline-flex';
      personaBadge.textContent = `${activeTreeData.persona.icon} ${activeTreeData.persona.name}`;
    } else if (personaBadge) {
      personaBadge.style.display = 'none';
    }

    thinkingStepTimers.forEach(t => clearTimeout(t));
    thinkingStepTimers = [];

    thinkingStepTimers.push(setTimeout(() => {
      if (!processingCard || !processingCard.classList.contains('active')) return;
      applyThinkingStages(stages, 2);
      if (badge && stages[1]) badge.textContent = `${stages[1].icon} ${stages[1].title}…`;
    }, 700));

    thinkingStepTimers.push(setTimeout(() => {
      if (!processingCard || !processingCard.classList.contains('active')) return;
      applyThinkingStages(stages, 3);
      if (badge && stages[2]) badge.textContent = `${stages[2].icon} ${stages[2].title}…`;
    }, 1600));

    thinkingStepTimers.push(setTimeout(() => {
      if (!processingCard || !processingCard.classList.contains('active')) return;
      applyThinkingStages(stages, 4);
      if (badge && stages[3]) badge.textContent = `${stages[3].icon} ${stages[3].title}…`;
    }, 2600));
  }

  function enrichThinkingWithApiData(apiData) {
    if (!activeTreeData || !window.ThoughtTreeEngine) return;

    const enrichedStages = window.ThoughtTreeEngine.enrichStagesWithApiResponse(activeTreeData, apiData);
    applyThinkingStages(enrichedStages, 4);

    const badge = document.getElementById('processing-status-badge');
    if (badge && enrichedStages[3]) {
      badge.textContent = `${enrichedStages[3].icon} ${enrichedStages[3].title} ✓`;
    }

    for (let i = 1; i <= 4; i++) {
      const stepEl = document.getElementById(`t-step-${i}`);
      if (stepEl) {
        stepEl.classList.remove('active');
        stepEl.classList.add('completed');
      }
    }
  }

  function stopThinkingAnimation() {
    thinkingStepTimers.forEach(t => clearTimeout(t));
    thinkingStepTimers = [];
    activeTreeData = null;
    if (processingCard) processingCard.classList.remove('active');
    if (sproutBtn) sproutBtn.disabled = false;
  }

  // Client-Side Immediate Context Detector for Instant Background Transition
  function inferClientContext(q) {
    const text = (q || '').toLowerCase();
    if (/stress|anxious|tense|overwhelmed|depressed|sad|lonely|confused|scared|help me|can't cope|bhai|tension/i.test(text)) return 'emotional';
    if (/business|strategy|workflow|process|plan|product|launch|marketing|sales|company|startup|growth|market|compare|versus|vs|evidence|research|analysis|benchmark/i.test(text)) return 'research';
    if (/doctor|medicine|health|symptom|legal|court|invest|suicide|emergency|law|chest pain/i.test(text)) return 'high_stakes';
    if (/story|poem|brainstorm|idea|name for|creative|design|invent|imagine/i.test(text)) return 'creative';
    return 'informational';
  }

  // 8. SEND CHAT MESSAGE ENGINE (POST /api/chat)
  let activeRequestId = 0;

  function sendChatMessage() {
    if (!promptInput) return;
    const userQuery = promptInput.value.trim();
    if (!userQuery) return;

    const currentRequestId = ++activeRequestId;

    // Track user message in multi-turn history
    clientConversationHistory.push({ role: 'user', content: userQuery });

    // Instant Background Transition on User Submission
    const predictedContext = inferClientContext(userQuery);
    applyAdaptiveEnvironment(predictedContext);

    appendUserBubble(userQuery);
    promptInput.value = '';

    startThinkingAnimation(userQuery);

    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        message: userQuery,
        conversationHistory: clientConversationHistory.slice(-8)
      })
    })
    .then(res => {
      if (!res.ok) {
        return res.json().then(errData => {
          throw new Error(errData.error || "Unable to generate AI response right now. Please retry.");
        }).catch(() => {
          throw new Error("Unable to generate AI response right now. Please retry.");
        });
      }
      return res.json();
    })
    .then(data => {
      if (currentRequestId !== activeRequestId) {
        console.warn(`[Req #${currentRequestId}] Ignored response as a newer request #${activeRequestId} is active.`);
        return;
      }
      if (data.error) {
        stopThinkingAnimation();
        appendErrorMessage(data.error);
      } else {
        enrichThinkingWithApiData(data);
        setTimeout(() => {
          stopThinkingAnimation();
          if (data.answerText) {
            clientConversationHistory.push({ role: 'assistant', content: data.answerText });
          }
          appendBotResponse(data);
          fetchHistory();
        }, 900);
      }
    })
    .catch(err => {
      if (currentRequestId !== activeRequestId) return;
      console.error("Chat API Error:", err);
      stopThinkingAnimation();
      appendErrorMessage(err.message || "Bloom couldn't reach its AI right now. Please try again.");
    });
  }

  if (sproutBtn) sproutBtn.onclick = sendChatMessage;

  if (promptInput) {
    promptInput.onkeydown = (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage();
      }
    };
  }

  function appendUserBubble(text) {
    if (heroSection) heroSection.style.display = 'none';
    if (mainViewportBody) mainViewportBody.classList.add('has-chats');

    const userDiv = document.createElement('div');
    userDiv.className = 'chat-message-user';
    userDiv.innerHTML = `
      <div class="chat-user-header"><i class="fa-solid fa-user"></i> You</div>
      <div>${escapeHtml(text)}</div>
    `;
    if (chatConversationFeed) {
      chatConversationFeed.appendChild(userDiv);
      userDiv.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }

  function appendErrorMessage(msgText) {
    if (!chatConversationFeed) return;
    const errDiv = document.createElement('div');
    errDiv.className = 'chat-message-bot';
    errDiv.style.borderColor = 'rgba(239, 68, 68, 0.4)';
    errDiv.innerHTML = `
      <div class="bot-header-row">
        <div class="bot-brand-tag" style="color: var(--color-red);">
          <i class="fa-solid fa-triangle-exclamation"></i> Bloom AI Notice
        </div>
      </div>
      <div class="bot-answer-body" style="color: var(--color-red); font-weight: 600;">
        ${escapeHtml(msgText)}
      </div>
    `;
    chatConversationFeed.appendChild(errDiv);
    errDiv.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }

  // ADAPTIVE ENVIRONMENT TRANSITION ENGINE
  function applyAdaptiveEnvironment(contextState) {
    const validStates = ['informational', 'research', 'emotional', 'creative', 'high_stakes', 'study'];
    const ctx = validStates.includes(contextState) ? contextState : 'informational';
    
    validStates.forEach(s => document.body.classList.remove(`env-context-${s}`));
    document.body.classList.add(`env-context-${ctx}`);
  }

  // 9. FLOWER BLOOMING SEQUENCE & DIRECTLY VISIBLE BOT RESPONSE UI
  function appendBotResponse(data) {
    if (!chatConversationFeed) return;

    // Apply soft background environment transition for the new context
    const contextState = (data.intentType === 'TYPE_B' && data.context === 'informational') ? 'research' : (data.context || 'informational');
    applyAdaptiveEnvironment(contextState);

    const botDiv = document.createElement('div');
    botDiv.className = 'chat-message-bot';

    const uniqueSvgId = 'tree_svg_' + Date.now();
    const tooltipId = 'tooltip_' + Date.now();
    const flowerSvgId = 'flower_bloom_svg_' + Date.now();
    const flowerCaptionId = 'flower_caption_' + Date.now();
    const challengeBtnId = 'challenge_btn_' + Date.now();
    const challengePanelId = 'challenge_panel_' + Date.now();

    const weather = data.weather || {
      state: 'sunny',
      badgeText: '☀️ Sunny / High Confidence',
      description: 'High confidence, well-established evidence.'
    };

    const risk = data.risk || {
      level: 'low',
      badgeText: '🛡️ Low Risk / General Info',
      verifyTitle: 'Standard Verification',
      verifyDesc: 'Synthesized from reliable knowledge bases.'
    };

    const skept = data.skepticism || {};
    const challengeHtml = `
      <div class="challenge-action-bar text-center my-3">
        <button id="${challengeBtnId}" class="challenge-trigger-btn">
          <span class="btn-icon">🧐</span> <span class="btn-text">Challenge this answer</span>
        </button>
      </div>

      <div id="${challengePanelId}" class="challenge-analysis-panel my-3" style="display: none;">
        <!-- TRUST ROBUSTNESS CALIBRATION CARD -->
        <div class="robustness-card ${skept.robustness || 'robust'}">
          <div class="robustness-header">
            <span class="robustness-badge">${skept.robustnessTitle || '🌱 ROBUST'}</span>
            <span class="robustness-title">How robust is this answer?</span>
          </div>
          <div class="robustness-desc">${escapeHtml(skept.robustnessDesc || 'The conclusion remains reasonable under standard established principles.')}</div>
        </div>

        <!-- SKEPTICAL CATEGORIES GRID -->
        <div class="skeptical-grid mt-3">
          ${skept.assumptions && skept.assumptions.length > 0 ? `
            <div class="skeptical-card assumption-card">
              <div class="skeptical-card-title"><span class="badge-icon">🌵</span> Key Assumptions</div>
              ${skept.assumptions.map(a => `
                <div class="skeptical-item">
                  <span class="importance-pill ${a.importance || 'high'}">${(a.importance || 'HIGH').toUpperCase()}</span>
                  <span class="skeptical-text">${escapeHtml(a.text)}</span>
                  ${a.whyItMatters ? `<div class="why-matters-text"><strong>Why it matters:</strong> ${escapeHtml(a.whyItMatters)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${skept.missingInformation && skept.missingInformation.length > 0 ? `
            <div class="skeptical-card missing-card">
              <div class="skeptical-card-title"><span class="badge-icon">❓</span> Missing Information</div>
              ${skept.missingInformation.map(m => `
                <div class="skeptical-item">
                  <span class="importance-pill ${m.importance || 'medium'}">${(m.importance || 'MEDIUM').toUpperCase()}</span>
                  <span class="skeptical-text">${escapeHtml(m.text)}</span>
                  ${m.whyItMatters ? `<div class="why-matters-text"><strong>Why it matters:</strong> ${escapeHtml(m.whyItMatters)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${skept.counterArguments && skept.counterArguments.length > 0 ? `
            <div class="skeptical-card counter-card">
              <div class="skeptical-card-title"><span class="badge-icon">🌵</span> Strongest Counterargument</div>
              ${skept.counterArguments.map(c => `
                <div class="skeptical-item">
                  <span class="skeptical-text">${escapeHtml(c.text || c)}</span>
                  ${c.whyItMatters ? `<div class="why-matters-text"><strong>Why it matters:</strong> ${escapeHtml(c.whyItMatters)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${skept.failureConditions && skept.failureConditions.length > 0 ? `
            <div class="skeptical-card failure-card">
              <div class="skeptical-card-title"><span class="badge-icon">⚠️</span> When Could This Answer Become Incorrect?</div>
              ${skept.failureConditions.map(f => `
                <div class="skeptical-item">
                  <span class="skeptical-text">${escapeHtml(f.text || f)}</span>
                  ${f.whyItMatters ? `<div class="why-matters-text"><strong>Why it matters:</strong> ${escapeHtml(f.whyItMatters)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${skept.whatWouldChangeTheAnswer && skept.whatWouldChangeTheAnswer.length > 0 ? `
            <div class="skeptical-card change-card">
              <div class="skeptical-card-title"><span class="badge-icon">⚡</span> What Would Change This Answer?</div>
              ${skept.whatWouldChangeTheAnswer.map(w => `
                <div class="skeptical-item">
                  <span class="skeptical-text">${escapeHtml(w.text || w)}</span>
                  ${w.whyItMatters ? `<div class="why-matters-text"><strong>Why it matters:</strong> ${escapeHtml(w.whyItMatters)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `;

    // Render Context-adapted XAI Panels
    let xaiPanelsHtml = '';

    if (contextState === 'emotional') {
      // MINIMAL CALM GUIDANCE FOR EMOTIONAL CONTEXT (NO FLOWCHARTS, NO TABLES, ZERO COGNITIVE OVERLOAD)
      xaiPanelsHtml = `
        <div class="xai-visible-panels-group">
          <div class="emotional-minimal-xai-card p-3 rounded-4 border border-success-subtle shadow-sm" style="background: rgba(16, 185, 129, 0.08);">
            <div class="d-flex align-items-center gap-3">
              <span style="font-size: 2rem;">🌱</span>
              <div>
                <h5 class="fw-bold text-success mb-1 font-heading">Gentle Calming Guidance</h5>
                <p class="text-secondary mb-0 small" style="line-height: 1.5;">Take a deep breath. We are focusing purely on calm, practical steps for you—no complex diagrams, data tables, or heavy analytics.</p>
              </div>
            </div>
          </div>
        </div>
      `;
    } else {
      // STANDARD FULL XAI PANELS FOR INFORMATIONAL, RESEARCH, CREATIVE, HIGH_STAKES
      const confPct = data.confidencePct || 85;
      const confState = data.confidenceStateStr || 'high';
      const isWobbly = confState === 'uncertain' || confState === 'conflicting';

      xaiPanelsHtml = `
        <div class="xai-visible-panels-group">
          
          <!-- PANEL 1: Animated Confidence Meter -->
          <div class="xai-panel-card confidence-meter-card">
            <div class="xai-panel-title">
              <span>☀️ Confidence Level: ${confPct}% (${weather.badgeText})</span>
            </div>
            <div class="confidence-meter-track">
              <div class="confidence-meter-fill ${confState} ${isWobbly ? 'wobble-anim' : ''}" style="width: ${confPct}%;">
                <span class="confidence-meter-text">${confPct}%</span>
              </div>
            </div>
            <div class="xai-panel-desc" style="margin-top: 8px;">${escapeHtml(weather.description || data.confidenceReason || '')}</div>
          </div>

          <!-- PANEL 2: Sub-Questions Breakdown -->
          <div class="xai-panel-card subquestions-card">
            <div class="xai-panel-title">
              <i class="fa-solid fa-diagram-project" style="color: var(--color-green);"></i> 🔍 Sub-Question Breakdown
            </div>
            <div class="xai-panel-sub" style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 2px;">
              How Bloom broke your problem into smaller sub-queries:
            </div>
            <div class="subquestions-list" style="margin-top: 8px;">
              ${(data.subQuestions || []).map((sq, idx) => `
                <div class="subquestion-item">
                  <span class="subquestion-num">Q${idx + 1}</span>
                  <span class="subquestion-text">${escapeHtml(sq)}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- PANEL 3: Thought Garden Tree -->
          <div class="xai-panel-card factor-tree-panel">
            <div class="xai-panel-title">
              <i class="fa-solid fa-tree" style="color: var(--color-green);"></i> 🌳 What shaped this answer?
            </div>
            <div class="xai-panel-sub" style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 2px;">
              Click or hover any factor node to explore how it influenced the reasoning.
            </div>
            <div class="tree-canvas-wrapper" style="position: relative; margin-top: 12px; width: 100%; min-height: 220px; overflow: hidden; background: rgba(16, 185, 129, 0.03); border-radius: 16px; border: 1px solid rgba(16, 185, 129, 0.15);">
              <svg id="${uniqueSvgId}" viewBox="0 0 800 240" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; min-height: 220px;"></svg>
            </div>
            <!-- Dynamic Explanation Panel -->
            <div id="${tooltipId}" class="factor-explanation-box" style="margin-top: 12px; display: none;"></div>
          </div>

          <!-- PANEL 4: What is Uncertain -->
          <div class="xai-panel-card">
            <div class="xai-panel-title">🌫️ What is uncertain</div>
            <div class="xai-panel-desc">${escapeHtml(data.uncertainty || 'No major uncertainties identified for this answer.')}</div>
          </div>

          <!-- PANEL 5: Grounded vs AI Inference -->
          <div class="xai-panel-card">
            <div class="xai-panel-title">📊 Grounded Information vs AI Inference</div>
            <div class="split-evidence-grid">
              <div class="evidence-col-box">
                <div class="evidence-col-title supported"><i class="fa-solid fa-book-bookmark"></i> 📖 GROUNDED (FACTUAL EVIDENCE)</div>
                ${(data.supportedInfo || []).map(s => `<div class="evidence-item">${escapeHtml(s.text || s)}</div>`).join('')}
              </div>
              <div class="evidence-col-box">
                <div class="evidence-col-title inference"><i class="fa-solid fa-brain"></i> 🧠 INFERRED (MODEL SYNTHESIS)</div>
                ${(data.aiInference || []).map(i => `<div class="evidence-item inference-item">${escapeHtml(i.text || i)}</div>`).join('')}
              </div>
            </div>
          </div>

          <!-- PANEL 6: Risk Indicator -->
          <div class="xai-panel-card">
            <div class="xai-panel-title">🛡️ Risk Level Evaluation</div>
            <div class="risk-advisory-box ${risk.level || 'low'}">
              <div class="risk-advisory-title">${escapeHtml(risk.badgeText || 'Low Risk')}</div>
              <div class="risk-advisory-desc">${escapeHtml(risk.description || 'Synthesized logic verified.')}</div>
            </div>
          </div>

        </div>
      `;
    }

    // BUILD CATEGORY-ADAPTIVE CARD-BASED LAYOUT
    const cards = data.cards || {};
    const summaryText = cards.summary || (data.answerText ? data.answerText.slice(0, 160) + '...' : '');
    const evidenceList = Array.isArray(cards.evidence) ? cards.evidence : [];
    const actionObj = cards.action || null;
    const cautionText = cards.caution || null;
    const uncertaintyObj = cards.uncertainty || null;
    const alternativesList = Array.isArray(cards.alternatives) ? cards.alternatives : [];

    const cardsHtml = `
      <div class="answer-cards-container">
        
        <!-- 1. 💡 SUMMARY CARD (Always shown) -->
        ${summaryText ? `
          <div class="answer-card-summary anim-card-1">
            <div class="summary-card-badge">
              <i class="fa-solid fa-star" style="color: #fbbf24;"></i> Summary
            </div>
            <div class="summary-card-text">
              ${escapeHtml(summaryText)}
            </div>
            <div class="card-confidence-row">
              <span class="confidence-label">Confidence</span>
              <div class="confidence-bar-track"><div class="confidence-bar-fill" style="width: 88%;"></div></div>
              <span class="confidence-value">88%</span>
            </div>
          </div>
        ` : ''}

        <!-- 2. 📖 EVIDENCE / FACTOR CARDS (Grounded vs Inferred) -->
        ${evidenceList.length > 0 ? `
          <div class="evidence-cards-grid anim-card-2">
            ${evidenceList.map((ev, idx) => {
              const text = typeof ev === 'object' ? ev.text : ev;
              const type = typeof ev === 'object' ? ev.type : 'grounded';
              const conf = [90, 85, 82, 88, 92][idx % 5];
              return `
                <div class="evidence-micro-card">
                  <div class="evidence-tag">
                    <i class="fa-solid fa-circle-check" style="color: #10b981;"></i> Evidence Card
                  </div>
                  <div class="evidence-card-text">${escapeHtml(text)}</div>
                  <div class="card-confidence-row mt-auto">
                    <span class="confidence-label">Confidence</span>
                    <div class="confidence-bar-track"><div class="confidence-bar-fill" style="width: ${conf}%;"></div></div>
                    <span class="confidence-value">${conf}%</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}

        <!-- 3. 🎯 ACTION CARD (What to do next) -->
        ${actionObj && actionObj.text ? `
          <div class="answer-card-action anim-card-3">
            <button class="action-glowing-btn" onclick="const p = document.getElementById('prompt-input'); if(p){ p.value='${escapeHtml(actionObj.query || actionObj.text)}'; p.focus(); }">
              ${escapeHtml(actionObj.text)} 🚑
            </button>
            <div class="action-card-desc">Recommended next step</div>
          </div>
        ` : ''}

        <!-- 4. ⚠️ CAUTION CARD (Warnings & limitations) -->
        ${cautionText ? `
          <div class="answer-card-caution anim-card-3">
            <div class="caution-card-header">
              <i class="fa-solid fa-triangle-exclamation" style="color: #f59e0b;"></i> Caution Card
            </div>
            <div class="caution-card-text">${escapeHtml(cautionText)}</div>
          </div>
        ` : ''}

        <!-- 5. 🌫️ UNCERTAINTY CARD (What is uncertain & missing parameters) -->
        ${uncertaintyObj ? `
          <div class="answer-card-uncertainty anim-card-4">
            <div class="uncertainty-card-header">
              <i class="fa-solid fa-cloud"></i> 🌫️ What Is Uncertain
            </div>
            <div class="uncertainty-card-text">${escapeHtml(uncertaintyObj.text || uncertaintyObj)}</div>
            ${uncertaintyObj.missingInfo ? `
              <div class="uncertainty-missing-box">
                <strong>Key Missing Info:</strong> ${escapeHtml(uncertaintyObj.missingInfo)}
              </div>
            ` : ''}
          </div>
        ` : ''}

        <!-- 6. 🔀 ALTERNATIVE CARD (Alternative options / interpretations) -->
        ${alternativesList.length > 0 ? `
          <div class="answer-card-alternative anim-card-4">
            <div class="alternative-card-header">
              <i class="fa-solid fa-route"></i> 🔀 Alternative Consideration
            </div>
            ${alternativesList.map(alt => `
              <div class="alternative-item-box" style="border-left-color: ${alt.chosen ? '#10b981' : '#64748b'};">
                <div class="alternative-item-title" style="color: ${alt.chosen ? '#10b981' : 'var(--text-primary)'};">
                  ${alt.chosen ? '<i class="fa-solid fa-check-circle"></i> Chosen Path: ' : '<i class="fa-solid fa-code-branch"></i> Alternative: '}${escapeHtml(alt.title)}
                </div>
                <div class="alternative-item-desc">${escapeHtml(alt.description)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

      </div>
    `;

      let clarificationHtml = '';
      if (data.clarificationQuestions && data.clarificationQuestions.length > 0) {
        clarificationHtml = `
          <div class="clarification-container" id="clarification-${uniqueSvgId}">
            <div class="clarification-header">
              <i class="fa-solid fa-circle-question"></i> I need a bit more context to give you the perfect answer:
            </div>
            <div class="clarification-questions-list">
              ${data.clarificationQuestions.map((q, qIndex) => `
                <div class="clarification-question-block" data-qindex="${qIndex}">
                  <div class="clarification-question-title">${escapeHtml(q.question)}</div>
                  <div class="clarification-options">
                    ${(q.options || []).map((opt, optIndex) => `
                      <label class="clarification-option">
                        <input type="radio" name="clarification-q-${uniqueSvgId}-${qIndex}" value="${escapeHtml(opt)}">
                        <span>${escapeHtml(opt)}</span>
                      </label>
                    `).join('')}
                  </div>
                  <input type="text" class="clarification-other-input" style="display: none;" placeholder="Please specify...">
                </div>
              `).join('')}
            </div>
            <button class="clarification-submit-btn" id="clarification-submit-${uniqueSvgId}">Submit Answers</button>
          </div>
        `;
      }

    botDiv.innerHTML = `
      <div class="bot-header-row">
        <div class="bot-brand-tag">
          <i class="fa-solid fa-leaf"></i> Bloom AI
          <span id="${flowerCaptionId}" class="inline-bloom-caption">🌱 Sapling forming...</span>
        </div>
        
        <div class="weather-confidence-badge ${weather.state}" title="${weather.description}">
          ${weather.badgeText}
        </div>
      </div>

      <!-- FULL DETAILED ANSWER BODY (CARD-BASED VISUAL LAYOUT + DETAILED TEXT) -->
      <div class="bot-answer-body">
        ${cardsHtml}
        ${data.answerHtml || `<p>${escapeHtml(data.answerText || '')}</p>`}
        ${clarificationHtml}
      </div>

      <!-- CONTEXT-AWARE QUICK ACTION FOLLOW-UP CHIPS -->
      <div class="quick-actions-bar">
        ${(data.quickActions || []).map(action => `
          <button class="quick-action-pill" data-query="${escapeHtml(action.query)}">
            ${escapeHtml(action.label)}
          </button>
        `).join('')}
      </div>

      <!-- COLLAPSIBLE XAI REASONING & THOUGHT GARDEN (SHOWN AFTER ANSWER) -->
      <details class="xai-collapsible-wrapper">
        <summary class="xai-collapsible-summary">
          <i class="fa-solid fa-seedling" style="color: var(--color-green);"></i>
          <span>🌿 Explore how this answer grew</span>
          <i class="fa-solid fa-chevron-down summary-arrow"></i>
        </summary>
        <div style="margin-top: 10px;">
          ${xaiPanelsHtml}
        </div>
      </details>

      <!-- 🧐 CHALLENGE THIS ANSWER FEATURE (OPTIONAL PROGRESSIVE DISCLOSURE) -->
      ${challengeHtml}
    `;

    chatConversationFeed.appendChild(botDiv);

    // ATTACH CLICK HANDLERS TO QUICK ACTION FOLLOW-UP PILLS
    const actionPills = botDiv.querySelectorAll('.quick-action-pill');
    actionPills.forEach(pill => {
      pill.onclick = () => {
        if (promptInput) {
          promptInput.value = pill.getAttribute('data-query');
          sendChatMessage();
        }
      };
    });

    // ATTACH CLARIFICATION LOGIC
    const clarificationContainer = botDiv.querySelector(`#clarification-${uniqueSvgId}`);
    if (clarificationContainer) {
      const qBlocks = clarificationContainer.querySelectorAll('.clarification-question-block');
      qBlocks.forEach(block => {
        const radios = block.querySelectorAll('input[type="radio"]');
        const otherInput = block.querySelector('.clarification-other-input');
        radios.forEach(radio => {
          radio.addEventListener('change', (e) => {
             if (e.target.value.toLowerCase() === 'other') {
               otherInput.style.display = 'block';
               otherInput.focus();
             } else {
               otherInput.style.display = 'none';
             }
             block.querySelectorAll('.clarification-option').forEach(l => l.classList.remove('selected'));
             e.target.closest('label').classList.add('selected');
          });
        });
      });

      const submitBtn = clarificationContainer.querySelector(`#clarification-submit-${uniqueSvgId}`);
      if (submitBtn) {
        submitBtn.addEventListener('click', () => {
          let responses = [];
          qBlocks.forEach((block, idx) => {
             const question = data.clarificationQuestions[idx].question;
             const checked = block.querySelector('input[type="radio"]:checked');
             if (checked) {
               let val = checked.value;
               if (val.toLowerCase() === 'other') {
                 const otherVal = block.querySelector('.clarification-other-input').value.trim();
                 if (otherVal) val = otherVal;
               }
               responses.push(`Regarding "${question}": I choose "${val}".`);
             }
          });
          if (responses.length > 0) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitted!';
            if (promptInput) {
               promptInput.value = responses.join(' ');
               sendChatMessage();
            }
          }
        });
      }
    }

    // ATTACH CLICK HANDLER FOR "🧐 CHALLENGE THIS ANSWER" BUTTON
    const challengeBtn = botDiv.querySelector(`#${challengeBtnId}`);
    const challengePanel = botDiv.querySelector(`#${challengePanelId}`);
    const detailsEl = botDiv.querySelector('.xai-collapsible-wrapper');

    if (challengeBtn && challengePanel) {
      challengeBtn.onclick = () => {
        const isExpanded = challengePanel.style.display !== 'none';
        if (isExpanded) {
          challengePanel.style.display = 'none';
          challengeBtn.querySelector('.btn-icon').textContent = '🧐';
          challengeBtn.querySelector('.btn-text').textContent = 'Challenge this answer';
          // Revert Thought Garden SVG to normal mode
          renderThoughtGardenAndTree(uniqueSvgId, tooltipId, data, false);
        } else {
          challengeBtn.querySelector('.btn-icon').textContent = '🔍';
          challengeBtn.querySelector('.btn-text').textContent = 'Examining answer...';
          challengeBtn.disabled = true;

          // Open XAI details collapsible if closed
          if (detailsEl) detailsEl.open = true;

          setTimeout(() => {
            challengePanel.style.display = 'block';
            challengeBtn.querySelector('.btn-icon').textContent = '🍃';
            challengeBtn.querySelector('.btn-text').textContent = 'Hide Challenge Analysis';
            challengeBtn.disabled = false;

            // Render Skeptical Thought Garden SVG with thorn paths
            if (data.skepticism) {
              renderThoughtGardenAndTree(uniqueSvgId, tooltipId, data.skepticism, true);
            }

            challengePanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }, 500);
        }
      };
    }

    // ATTACH CLICK HANDLERS TO QUICK ACTION FOLLOW-UP PILLS
    botDiv.querySelectorAll('.quick-action-pill').forEach(btn => {
      btn.onclick = () => {
        const query = btn.getAttribute('data-query');
        if (query && promptInput) {
          promptInput.value = query;
          sendChatMessage();
        }
      };
    });
    
    // ALWAYS FOCUS & SCROLL DIRECTLY TO THE ACTUAL ANSWER BODY FIRST!
    const answerEl = botDiv.querySelector('.bot-answer-body') || botDiv;
    answerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // INLINE BLOOM CAPTION TIMER
    const flowerCaption = document.getElementById(flowerCaptionId);

    if (flowerCaption) {
      setTimeout(() => {
        flowerCaption.textContent = '🌿 Petals separating...';
      }, 400);

      setTimeout(() => {
        flowerCaption.textContent = '🌸 Bloomed';
      }, 1000);
    }

    // DIRECTLY RENDER THOUGHT GARDEN SVG TREE & MERMAID DIAGRAMS
    setTimeout(() => {
      renderThoughtGardenAndTree(uniqueSvgId, tooltipId, data);
      if (window.mermaid && botDiv.querySelector('.mermaid')) {
        botDiv.querySelectorAll('.mermaid').forEach(mNode => {
          let code = mNode.textContent || mNode.innerText || '';
          // Clean LLM typos like `-->|Label|>` -> `-->|Label|`
          code = code.replace(/-->\s*\|([^|]+)\|\s*>/g, '-->|$1|');
          code = code.replace(/==>\s*\|([^|]+)\|\s*>/g, '==>|$1|');
          code = code.replace(/-->\s*>/g, '-->');
          code = code.replace(/--\s*>/g, '-->');
          mNode.textContent = code;
        });

        try {
          window.mermaid.run({ nodes: botDiv.querySelectorAll('.mermaid') });
        } catch (mErr) {
          console.warn("Mermaid render warning:", mErr);
        }
      }
    }, 100);
  }

  // 10. THOUGHT GARDEN SVG TREE RENDERER (🌳 What Shaped This Answer & 🧐 Skeptical Tree)
  function renderThoughtGardenAndTree(svgId, expBoxId, dataset, isSkeptical = false) {
    const svgEl = document.getElementById(svgId);
    const expBoxEl = document.getElementById(expBoxId);
    if (!svgEl) return;
    svgEl.innerHTML = '';

    const nodes = dataset.nodes || [];
    const connections = dataset.connections || [];
    const gardenData = dataset.garden || { flowerColor: '#10b981', flowerRadius: 28 };

    // Canvas dimensions (viewBox="0 0 800 240")
    const W = 800;
    const totalNodes = nodes.length;
    const stepX = (W - 140) / Math.max(1, totalNodes - 1);

    // Calculate dynamic X & Y coordinates across full canvas width
    nodes.forEach((node, idx) => {
      node.x = Math.round(70 + idx * stepX);
      if (idx === 0 || idx === totalNodes - 1) {
        node.y = 130;
      } else {
        node.y = idx % 2 === 1 ? 75 : 185;
      }
    });

    // Render Curved SVG Paths with stroke drawing animation
    const pathElements = [];
    connections.forEach((c, idx) => {
      const n1 = nodes.find(n => n.id === c.from);
      const n2 = nodes.find(n => n.id === c.to);
      if (!n1 || !n2) return;

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const controlX = (n1.x + n2.x) / 2;
      const controlY = (n1.y + n2.y) / 2 + (idx % 2 === 0 ? -25 : 25);
      const dStr = `M ${n1.x} ${n1.y} Q ${controlX} ${controlY} ${n2.x} ${n2.y}`;

      path.setAttribute('d', dStr);
      let pathClass = 'organic-path chosen-path';
      if (c.type === 'pruned') pathClass = 'organic-path pruned-path';
      if (c.type === 'thorn') pathClass = 'organic-path thorn-path';

      path.setAttribute('class', pathClass);
      path.style.animationDelay = `${idx * 0.25}s`;
      path.dataset.from = c.from;
      path.dataset.to = c.to;
      svgEl.appendChild(path);
      pathElements.push(path);
    });

    // Function to highlight explanation for a node
    function selectNodeFactor(node) {
      if (!expBoxEl) return;

      // Reset active classes
      svgEl.querySelectorAll('.garden-node').forEach(g => g.classList.remove('active-node'));
      svgEl.querySelectorAll('.organic-path').forEach(p => p.classList.remove('active-branch'));

      // Add active state to clicked/hovered node
      const activeG = svgEl.querySelector(`[data-node-id="${node.id}"]`);
      if (activeG) activeG.classList.add('active-node');

      // Highlight connected paths
      pathElements.forEach(p => {
        if (p.dataset.from === node.id || p.dataset.to === node.id) {
          p.classList.add('active-branch');
        }
      });

      // Display concise plain-English explanation card
      const typeBadgeClass = node.badgeClass || 'badge-context';
      const influenceText = node.influence ? ` • Influence: ${escapeHtml(node.influence)}` : '';
      expBoxEl.style.display = 'block';
      expBoxEl.innerHTML = `
        <div class="factor-exp-card ${typeBadgeClass}">
          <div class="factor-exp-header">
            <span class="factor-type-pill">${node.icon} ${escapeHtml(node.typeLabel || 'Factor')}${influenceText}</span>
            <span class="factor-title">${escapeHtml(node.title)}</span>
          </div>
          <div class="factor-explanation-text">
            "${escapeHtml(node.explanation || 'This factor shaped the answer logic.')}"
          </div>
        </div>
      `;
    }

    // Render SVG Node Groups
    nodes.forEach((node, idx) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', `garden-node node-pop-anim ${node.id === 'n_bloom' || node.id === 's_bloom' ? 'bloom-node' : ''}`);
      g.setAttribute('data-node-id', node.id);
      g.style.animationDelay = `${0.3 + idx * 0.2}s`;
      g.style.transformOrigin = `${node.x}px ${node.y}px`;

      const isBloom = node.id === 'n_bloom' || node.id === 's_bloom';
      const isSeed = node.id === 'n_seed';
      const nodeRadius = isBloom ? 28 : (isSeed ? 22 : 20);

      // Node Circle background
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', node.x);
      circle.setAttribute('cy', node.y);
      circle.setAttribute('r', nodeRadius);
      
      // Distinct Visual Semantics per Factor Type
      const nodeType = (node.type || '').toLowerCase();
      if (isSeed) {
        circle.setAttribute('fill', 'rgba(16, 185, 129, 0.2)');
        circle.setAttribute('stroke', '#10b981');
        circle.setAttribute('stroke-width', '2.5');
      } else if (isBloom) {
        circle.setAttribute('fill', gardenData.flowerColor + '33');
        circle.setAttribute('stroke', gardenData.flowerColor);
        circle.setAttribute('stroke-width', '3.5');
      } else if (nodeType.includes('assumption') || nodeType.includes('counter')) {
        circle.setAttribute('fill', 'rgba(245, 158, 11, 0.18)');
        circle.setAttribute('stroke', '#f59e0b');
        circle.setAttribute('stroke-width', '2.5');
        circle.setAttribute('stroke-dasharray', '4 3');
      } else if (nodeType.includes('missing')) {
        circle.setAttribute('fill', 'rgba(20, 184, 166, 0.18)');
        circle.setAttribute('stroke', '#14b8a6');
        circle.setAttribute('stroke-width', '2.5');
      } else if (nodeType.includes('grounded') || nodeType.includes('support')) {
        circle.setAttribute('fill', 'rgba(16, 185, 129, 0.15)');
        circle.setAttribute('stroke', '#10b981');
        circle.setAttribute('stroke-width', '2.5');
      } else if (nodeType.includes('inferred')) {
        circle.setAttribute('fill', 'rgba(59, 130, 246, 0.15)');
        circle.setAttribute('stroke', '#3b82f6');
        circle.setAttribute('stroke-width', '2');
        circle.setAttribute('stroke-dasharray', '3 3');
      } else if (nodeType.includes('uncertain')) {
        circle.setAttribute('fill', 'rgba(239, 68, 68, 0.18)');
        circle.setAttribute('stroke', '#ef4444');
        circle.setAttribute('stroke-width', '2.5');
        circle.setAttribute('stroke-dasharray', '2 2');
      } else if (nodeType.includes('conflict')) {
        circle.setAttribute('fill', 'rgba(239, 68, 68, 0.15)');
        circle.setAttribute('stroke', '#ef4444');
        circle.setAttribute('stroke-width', '2.5');
      } else {
        circle.setAttribute('fill', 'rgba(255, 255, 255, 0.95)');
        circle.setAttribute('stroke', '#10b981');
        circle.setAttribute('stroke-width', '2');
      }

      // Icon
      const iconText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      iconText.setAttribute('x', node.x);
      iconText.setAttribute('y', node.y + (isBloom ? 6 : 5));
      iconText.setAttribute('text-anchor', 'middle');
      iconText.setAttribute('font-size', isBloom ? '20' : '15');
      iconText.textContent = node.icon;

      // Label above/below node
      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', node.x);
      label.setAttribute('y', node.y > 120 ? node.y + nodeRadius + 14 : node.y - nodeRadius - 8);
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('fill', 'var(--text-primary)');
      label.setAttribute('font-size', '11');
      label.setAttribute('font-family', 'Plus Jakarta Sans, sans-serif');
      label.setAttribute('font-weight', '700');
      label.textContent = node.title;

      g.appendChild(circle);
      g.appendChild(iconText);
      g.appendChild(label);

      // Mouse & Touch Interaction
      g.addEventListener('mouseenter', () => selectNodeFactor(node));
      g.addEventListener('click', () => selectNodeFactor(node));

      svgEl.appendChild(g);
    });

    // Auto-select the first factor node after animation completes
    setTimeout(() => {
      const firstFactor = nodes.find(n => n.id.startsWith('n_factor')) || nodes[1] || nodes[0];
      if (firstFactor) selectNodeFactor(firstFactor);
    }, 1000);
  }

  function escapeHtml(str) {
    return (str || '').replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // 11. FALLING LEAVES ENGINE
  const canvas = document.getElementById('leaf-bed-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.onresize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initFallingLeaves();
    };

    let mouse = { x: -1000, y: -1000, active: false };

    window.onmousemove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    window.onmouseleave = () => mouse.active = false;

    const LEAF_SPECIES = [
      { fill: '#10b981', stroke: '#059669', vein: '#047857' },
      { fill: '#34d399', stroke: '#10b981', dots: true },
      { fill: '#fb7185', stroke: '#e11d48', vein: '#be123c' },
      { fill: '#059669', stroke: '#047857', vein: '#6ee7b7' },
      { fill: '#f59e0b', stroke: '#d97706', vein: '#fef08a' }
    ];

    class FallingLeaf {
      constructor(isInitialBottom = false) {
        this.size = 10 + Math.random() * 16;
        this.x = Math.random() * width;
        this.spec = LEAF_SPECIES[Math.floor(Math.random() * LEAF_SPECIES.length)];
        this.opacity = 0.25 + Math.random() * 0.35;
        this.targetY = height - (Math.random() * 70 + 10);

        if (isInitialBottom) {
          this.y = this.targetY;
          this.isSettled = true;
        } else {
          this.y = -30 - Math.random() * 200;
          this.isSettled = false;
        }

        this.vy = 0.7 + Math.random() * 0.8;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.angle = Math.random() * Math.PI * 2;
        this.vAngle = (Math.random() - 0.5) * 0.03;
      }

      update() {
        if (!this.isSettled) {
          this.y += this.vy;
          this.x += Math.sin(this.y * 0.02) * 0.8 + this.vx;
          this.angle += this.vAngle;

          if (this.y >= this.targetY) {
            this.y = this.targetY;
            this.isSettled = true;
            this.vx = 0;
            this.vy = 0;
          }
        }

        if (mouse.active) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 110;

          if (dist < maxDist) {
            const force = (maxDist - dist) / maxDist;
            const pushAngle = Math.atan2(dy, dx);
            this.vx += Math.cos(pushAngle) * force * 10;
            this.vy += Math.sin(pushAngle) * force * 8;
            this.vAngle += (Math.random() - 0.5) * force * 0.3;
          }
        }

        this.vx *= 0.85;
        this.vy *= 0.85;
        this.vAngle *= 0.85;

        this.x += this.vx;
        this.y += this.vy;
        this.angle += this.vAngle;

        if (this.x < -20) this.x = width + 20;
        if (this.x > width + 20) this.x = -20;
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.globalAlpha = this.opacity;

        ctx.beginPath();
        ctx.moveTo(0, -this.size);
        ctx.bezierCurveTo(this.size * 0.75, -this.size * 0.3, this.size * 0.85, this.size * 0.5, 0, this.size);
        ctx.bezierCurveTo(-this.size * 0.85, this.size * 0.5, -this.size * 0.75, -this.size * 0.3, 0, -this.size);
        ctx.closePath();

        ctx.fillStyle = this.spec.fill;
        ctx.fill();
        ctx.strokeStyle = this.spec.stroke;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (this.spec.dots) {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(-this.size * 0.3, -this.size * 0.2, 1.8, 0, Math.PI * 2);
          ctx.arc(this.size * 0.3, 0, 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -this.size * 0.8);
          ctx.lineTo(0, this.size * 0.8);
          ctx.strokeStyle = this.spec.vein || this.spec.stroke;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        ctx.restore();
      }
    }

    let fallingLeaves = [];
    function initFallingLeaves() {
      fallingLeaves = [];
      const total = 90;
      for (let i = 0; i < total; i++) {
        fallingLeaves.push(new FallingLeaf(i < 65));
      }
    }

    initFallingLeaves();

    function animateFallingLeaves() {
      ctx.clearRect(0, 0, width, height);

      if (Math.random() < 0.05 && fallingLeaves.length < 120) {
        fallingLeaves.push(new FallingLeaf(false));
      }

      for (let i = 0; i < fallingLeaves.length; i++) {
        fallingLeaves[i].update();
        fallingLeaves[i].draw();
      }
      requestAnimationFrame(animateFallingLeaves);
    }

    animateFallingLeaves();
  }

});
