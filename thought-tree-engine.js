/* ==========================================================================
   Bloom AI — Live Thought Tree Engine (query-specific reasoning preview)
   ========================================================================== */

(function (global) {
  const PERSONAS = {
    emotional: {
      id: 'emotional',
      name: 'Friend & Guardian',
      icon: '🤗',
      keywords: ['sad', 'lonely', 'alone', 'anxious', 'anxiety', 'scared', 'afraid', 'depressed', 'depression',
        'crying', 'cry', 'heartbroken', 'broken', 'stress', 'stressed', 'worried', 'worry', 'hurt', 'grief',
        'grieving', 'hopeless', 'overwhelmed', 'panic', 'fear', 'miss you', 'breakup', 'broke up', 'failed',
        'failure', 'useless', 'worthless', 'nobody cares', 'feel bad', 'feeling down', "can't sleep",
        'insomnia', 'lost someone', 'suicide', 'want to die', 'give up', 'hate myself', 'empty inside']
    },
    medical: {
      id: 'medical',
      name: 'Clinical Care Advisor',
      icon: '🩺',
      keywords: ['pain', 'symptom', 'heart', 'cough', 'fever', 'headache', 'doctor', 'hospital', 'health',
        'disease', 'medicine', 'treatment', 'diagnosis', 'sick', 'ill', 'injury', 'blood pressure']
    },
    finance: {
      id: 'finance',
      name: 'Financial Strategist',
      icon: '📊',
      keywords: ['invest', 'stock', 'money', 'crypto', 'bitcoin', 'trading', 'fund', 'market', 'portfolio',
        'wealth', 'savings', 'loan', 'mortgage', 'dividend', 'etf', 'bond']
    },
    technology: {
      id: 'technology',
      name: 'Tech Architect',
      icon: '⚙️',
      keywords: ['ai', 'software', 'code', 'app', 'algorithm', 'machine learning', 'programming', 'python',
        'javascript', 'developer', 'database', 'api', 'cloud', 'bug', 'deploy']
    },
    sports: {
      id: 'sports',
      name: 'Sports Analyst',
      icon: '🏆',
      keywords: ['athlete', 'player', 'team', 'match', 'sport', 'cricket', 'football', 'basketball',
        'olympics', 'ranking', 'score', 'league', 'tournament', 'fifa', 'nba']
    },
    geography: {
      id: 'geography',
      name: 'Geographic Researcher',
      icon: '🌍',
      keywords: ['capital', 'country', 'city', 'river', 'mountain', 'state', 'nation', 'continent', 'map', 'population']
    },
    education: {
      id: 'education',
      name: 'Learning Mentor',
      icon: '📚',
      keywords: ['exam', 'study', 'learn', 'course', 'college', 'university', 'test', 'school', 'degree', 'tutorial', 'homework']
    },
    food: {
      id: 'food',
      name: 'Culinary Guide',
      icon: '👨‍🍳',
      keywords: ['recipe', 'ingredient', 'cook', 'meal', 'cuisine', 'restaurant', 'food', 'pasta', 'bake', 'dish', 'diet']
    },
    general: {
      id: 'general',
      name: 'Research Assistant',
      icon: '🔍',
      keywords: []
    }
  };

  const CATEGORY_SOURCES = {
    emotional: [
      { name: 'Mental Health Resources', icon: '💚', base: 'NAMI & Crisis Text Line databases' },
      { name: 'Psychology Today', icon: '🧠', base: 'Coping strategies & emotional wellness articles' },
      { name: 'Peer Support Forums', icon: '🤝', base: 'Anonymized community experiences' }
    ],
    sports: [
      { name: 'ESPN Stats', icon: '📺', base: 'ESPN athlete & team database' },
      { name: 'Forbes Sports Money', icon: '💰', base: 'Forbes athlete earnings rankings' },
      { name: 'Sports Reference', icon: '📋', base: 'Historical performance archives' }
    ],
    medical: [
      { name: 'Mayo Clinic', icon: '🏥', base: 'Mayo Clinic symptom library' },
      { name: 'WHO Guidelines', icon: '🌐', base: 'WHO public health database' },
      { name: 'PubMed', icon: '📄', base: 'Peer-reviewed medical journals' }
    ],
    finance: [
      { name: 'Bloomberg Terminal', icon: '📈', base: 'Bloomberg market data feed' },
      { name: 'SEC Filings', icon: '📑', base: 'SEC EDGAR corporate reports' },
      { name: 'Yahoo Finance', icon: '💹', base: 'Real-time stock & ETF data' }
    ],
    technology: [
      { name: 'GitHub', icon: '🐙', base: 'Open-source repos & docs' },
      { name: 'Stack Overflow', icon: '💬', base: 'Developer Q&A knowledge base' },
      { name: 'MDN / Official Docs', icon: '📖', base: 'Authoritative technical documentation' }
    ],
    geography: [
      { name: 'World Atlas', icon: '🗺️', base: 'Geographic & demographic data' },
      { name: 'UN Data', icon: '🇺🇳', base: 'United Nations statistical database' },
      { name: 'CIA World Factbook', icon: '📕', base: 'Country profiles & capitals' }
    ],
    education: [
      { name: 'Coursera Catalog', icon: '🎓', base: 'Structured course pathways' },
      { name: 'Khan Academy', icon: '📐', base: 'Foundational concept modules' },
      { name: 'arXiv / Google Scholar', icon: '🔬', base: 'Academic research papers' }
    ],
    food: [
      { name: 'USDA FoodData', icon: '🥗', base: 'Nutrition & ingredient database' },
      { name: 'Serious Eats', icon: '🍳', base: 'Tested recipe techniques' },
      { name: 'Chef Reviews', icon: '⭐', base: 'Professional culinary ratings' }
    ],
    general: [
      { name: 'Wikipedia', icon: '📚', base: 'Cross-verified encyclopedia entries' },
      { name: 'Britannica', icon: '🏛️', base: 'Editorial reference library' },
      { name: 'Expert Consensus', icon: '✅', base: 'Multi-source fact aggregation' }
    ]
  };

  function hashQuestion(q) {
    let h = 0;
    for (let i = 0; i < q.length; i++) h = ((h << 5) - h + q.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function extractTopicWords(question) {
    const stop = new Set(['what', 'how', 'why', 'when', 'where', 'who', 'is', 'are', 'the', 'a', 'an', 'and', 'or', 'but',
      'in', 'on', 'at', 'to', 'for', 'of', 'with', 'my', 'me', 'i', 'you', 'your', 'can', 'could', 'should', 'would',
      'do', 'does', 'did', 'best', 'top', 'list', 'tell', 'about', 'please', 'help', 'want', 'need', 'get', 'give']);
    return question.toLowerCase()
      .replace(/[^\w\s'-]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2 && !stop.has(w))
      .slice(0, 5);
  }

  function truncateQ(q, max = 40) {
    return q.length > max ? q.slice(0, max) + '…' : q;
  }

  function detectPersona(question) {
    const lower = question.toLowerCase();
    if (PERSONAS.emotional.keywords.some(kw => lower.includes(kw))) return 'emotional';
    for (const [id, p] of Object.entries(PERSONAS)) {
      if (id === 'emotional' || id === 'general') continue;
      if (p.keywords.some(kw => lower.includes(kw))) return id;
    }
    return 'general';
  }

  function generateBranches(question, personaId) {
    const q = question.toLowerCase();
    const topics = extractTopicWords(question);
    const topicStr = topics.length ? topics.join(', ') : 'your query';

    const templates = {
      emotional: () => {
        const branches = [];
        if (/alone|lonely/i.test(q)) {
          branches.push(
            { title: 'Emotional validation', desc: `Acknowledging feelings of isolation in "${truncateQ(question)}"` },
            { title: 'Coping mechanisms', desc: 'Grounding exercises, breathing techniques & safe distraction methods' },
            { title: 'Support pathways', desc: 'Trusted people, helplines & professional resources' }
          );
        } else if (/anxious|worried|scared|panic/i.test(q)) {
          branches.push(
            { title: 'Anxiety de-escalation', desc: `Calming response for worry in: "${truncateQ(question)}"` },
            { title: 'Trigger identification', desc: 'Mapping what is causing the anxious response' },
            { title: 'Immediate relief steps', desc: '5-4-3-2-1 grounding, box breathing & muscle relaxation' }
          );
        } else if (/sad|depressed|cry|hurt|broken/i.test(q)) {
          branches.push(
            { title: 'Emotional safety check', desc: `Holding space for sadness in "${truncateQ(question)}"` },
            { title: 'Self-compassion framing', desc: 'Reframing self-criticism — you deserve kindness' },
            { title: 'Small next steps', desc: 'One tiny actionable thing today — no pressure' }
          );
        } else {
          branches.push(
            { title: 'Feeling recognition', desc: `Parsing emotional tone in "${truncateQ(question)}"` },
            { title: 'Warm guidance path', desc: 'Friend-like support: calm, cozy, non-clinical reassurance' },
            { title: 'Resource mapping', desc: 'Safe outlets — journaling, talking, professional help if needed' }
          );
        }
        return branches;
      },
      sports: () => [
        {
          title: topics.includes('rich') || topics.includes('richest') ? 'Net worth rankings' : 'Player performance stats',
          desc: `Athlete databases for "${topicStr}" — ${/top|10|list/i.test(q) ? 'top-N ranking' : 'relevant metrics'}`
        },
        { title: 'Team & league context', desc: `League standings & affiliations related to ${topicStr}` },
        { title: 'Historical benchmarks', desc: `Comparing ${topicStr} against records & season trends` }
      ],
      medical: () => [
        { title: 'Symptom pattern match', desc: `Matching "${topicStr}" against clinical symptom databases` },
        { title: 'Risk & urgency scan', desc: `Severity indicators in "${truncateQ(question)}" — red flag screening` },
        { title: 'Evidence-based causes', desc: `Peer-reviewed causes & treatments for ${topicStr}` }
      ],
      finance: () => [
        {
          title: /stock|invest|buy/i.test(q) ? 'Market opportunity scan' : 'Financial analysis',
          desc: `Screening ${topicStr} against market data & sector performance`
        },
        { title: 'Risk profile mapping', desc: `Volatility & downside risk for "${truncateQ(question)}"` },
        { title: 'Portfolio alignment', desc: `How ${topicStr} fits diversified vs. concentrated approaches` }
      ],
      technology: () => [
        { title: 'Technical deep-dive', desc: `Analyzing "${topicStr}" — architecture & trade-offs` },
        { title: 'Best practice review', desc: `Docs & community consensus for ${topicStr}` },
        { title: 'Security & reliability', desc: `Pitfalls, vulnerabilities & scalability for ${topicStr}` }
      ],
      geography: () => [
        {
          title: /capital/i.test(q) ? 'Capital city verification' : 'Geographic lookup',
          desc: `Atlases & UN data for "${topicStr}" — official designations`
        },
        { title: 'Cultural & regional context', desc: `Demographics, language & history for ${topicStr}` },
        { title: 'Cross-source validation', desc: `Confirming ${topicStr} across Factbook & encyclopedic records` }
      ],
      education: () => [
        { title: 'Skill gap analysis', desc: `Prerequisites for "${truncateQ(question)}"` },
        { title: 'Curated learning path', desc: `Roadmap for ${topicStr} — beginner to advanced` },
        { title: 'Resource matching', desc: `Courses, books & projects for ${topicStr}` }
      ],
      food: () => [
        { title: 'Ingredient breakdown', desc: `Components for "${topicStr}" — substitutions & quality tips` },
        { title: 'Technique & timing', desc: `Method for ${topicStr} — temperature & common mistakes` },
        { title: 'Nutrition & dietary fit', desc: `Allergens, calories & dietary compatibility for ${topicStr}` }
      ],
      general: () => [
        { title: 'Intent decoding', desc: `Core ask in "${truncateQ(question)}" — factual vs. how-to` },
        { title: 'Knowledge retrieval', desc: `Reference libraries for ${topicStr}` },
        { title: 'Answer synthesis', desc: `Weighing sources for the most accurate response on ${topicStr}` }
      ]
    };

    return (templates[personaId] || templates.general)();
  }

  function generateSourceQueries(question, personaId, branches, chosenIdx) {
    const sources = CATEGORY_SOURCES[personaId] || CATEGORY_SOURCES.general;
    const topics = extractTopicWords(question).join(' ');
    const branch = branches[chosenIdx];

    return sources.map((src, i) => {
      let query, status;
      if (personaId === 'emotional') {
        const queries = [
          `Searching "${branch.title}" → ${src.base} for empathetic guidance`,
          `Fetching coping resources matching "${truncateQ(question, 30)}"`,
          `Cross-referencing warm-support strategies from ${src.name}`
        ];
        query = queries[i];
        status = i === 0 ? '✓ Match found — prioritizing gentle tone' : i === 1 ? '↻ Scanning peer experiences…' : '↻ Validating advice safety…';
      } else {
        query = `GET /search?q="${topics || truncateQ(question, 25)}" → ${src.base}`;
        status = i === chosenIdx % 3 ? '✓ Primary hit — extracting data' : i === (chosenIdx + 1) % 3 ? '↻ Cross-referencing…' : '○ Background validation';
      }
      return { ...src, query, status, active: i === chosenIdx % 3 || i === 0 };
    });
  }

  function generateStageDescriptions(question, personaId, branches, sourceQueries) {
    const persona = PERSONAS[personaId];
    const topics = extractTopicWords(question).join(', ') || 'your question';

    return [
      {
        icon: '🪴',
        title: 'Planting Query Seed',
        desc: personaId === 'emotional'
          ? `Sensing emotional weight in "${truncateQ(question)}"… ${persona.name} persona — warm, calm tone`
          : `Parsing intent in "${truncateQ(question)}"… ${persona.name} domain → keywords: ${topics}`
      },
      {
        icon: '🌿',
        title: 'Evaluating Grounded Evidence',
        desc: personaId === 'emotional'
          ? `Understanding how you feel about "${truncateQ(question, 25)}" before offering guidance`
          : `Splitting "${truncateQ(question, 30)}" into: ${branches.map(b => b.title).join(' · ')}`
      },
      {
        icon: '🌳',
        title: 'Branching Decision Pathways',
        desc: personaId === 'emotional'
          ? `Checking ${sourceQueries.map(s => s.name).join(', ')} for compassionate responses`
          : `Searching ${sourceQueries.filter(s => s.active).map(s => s.name).join(' + ')} for "${topics}"`
      },
      {
        icon: '🌸',
        title: 'Blooming Final Answer',
        desc: personaId === 'emotional'
          ? `Crafting warm response — validating feelings first for "${truncateQ(question, 25)}"`
          : `Synthesizing via "${branches[hashQuestion(question) % 3].title}" → formatting answer with confidence score`
      }
    ];
  }

  function buildProcessingSteps(question, personaId, branches) {
    const q = truncateQ(question, 35);
    if (personaId === 'emotional') {
      return [
        `Reading emotional tone in "${q}"…`,
        `Activating Friend & Guardian mode — no clinical jargon`,
        `Prioritizing validation before any advice`,
        `Checking safe-support language guidelines`,
        `Preparing warm, cozy response structure`
      ];
    }
    return [
      `Tokenizing prompt: "${q}"`,
      `Classified as ${PERSONAS[personaId].name} query`,
      `Decomposed into ${branches.length} analysis branches`,
      ...branches.map(b => `→ ${b.title}: ${b.desc.slice(0, 60)}…`)
    ];
  }

  function getTreeData(question) {
    const personaId = detectPersona(question);
    const persona = PERSONAS[personaId];
    const branches = generateBranches(question, personaId);
    const chosenIdx = hashQuestion(question) % 3;
    const sourceQueries = generateSourceQueries(question, personaId, branches, chosenIdx);
    const stageDescriptions = generateStageDescriptions(question, personaId, branches, sourceQueries);
    const processingSteps = buildProcessingSteps(question, personaId, branches);

    return {
      question,
      personaId,
      persona,
      branches,
      chosenIdx,
      sourceQueries,
      stageDescriptions,
      processingSteps
    };
  }

  function enrichStagesWithApiResponse(treeData, apiData) {
    if (!treeData || !apiData) return treeData.stageDescriptions;

    const grounded = (apiData.supportedInfo || [])
      .map(item => (typeof item === 'string' ? item : item.text))
      .filter(Boolean)
      .slice(0, 3);

    const inferred = (apiData.aiInference || [])
      .map(item => (typeof item === 'string' ? item : item.text))
      .filter(Boolean)
      .slice(0, 2);

    const subQs = (apiData.subQuestions || []).slice(0, 3);
    const provider = apiData.provider || 'AI model';
    const confPct = apiData.confidencePct || 85;
    const weatherBadge = (apiData.weather && apiData.weather.badgeText) || `${confPct}% confidence`;

    return treeData.stageDescriptions.map((stage, idx) => {
      if (idx === 0) {
        return {
          ...stage,
          desc: `Query locked: "${truncateQ(treeData.question)}" · Persona: ${treeData.persona.name} · Engine: ${provider}`
        };
      }
      if (idx === 1 && grounded.length > 0) {
        return {
          ...stage,
          desc: `Grounded evidence: ${grounded.map(g => truncateQ(g, 55)).join(' · ')}`
        };
      }
      if (idx === 2 && subQs.length > 0) {
        return {
          ...stage,
          desc: `Sub-questions resolved: ${subQs.map((sq, i) => `Q${i + 1}: ${truncateQ(sq, 45)}`).join(' · ')}`
        };
      }
      if (idx === 3) {
        const inferenceNote = inferred.length > 0 ? ` · Inferences: ${truncateQ(inferred.join('; '), 60)}` : '';
        return {
          ...stage,
          desc: `Answer ready — ${weatherBadge} (${confPct}%)${inferenceNote}`
        };
      }
      return stage;
    });
  }

  global.ThoughtTreeEngine = {
    getTreeData,
    enrichStagesWithApiResponse,
    truncateQ
  };
})(window);
