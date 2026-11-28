(() => {
  'use strict';

  const SUPABASE_URL = 'https://lokjqsqqigfhxbdejrwy.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_PkSm6SBevLCWjoT2MIQx2w_Lz8-DCAm';
  const MAX_ROUNDS = 3;

  const INTEREST_OPTIONS = [
    'Kahve', 'Sinema', 'Seyahat', 'Müzik', 'Kitap',
    'Yürüyüş', 'Fotoğraf', 'Yemek', 'Tasarım', 'Oyun',
    'Spor', 'Tiyatro'
  ];

  const URFA_ALIASES = [
    'Balıklıgöl Mırrası',
    'Halfeti Karagülü',
    'Harran Ceylanı',
    'Birecik Kelaynağı',
    'Göbeklitepe Yıldızı',
    'Gümrükhan Kahvesi',
    'Urfa Kalesi',
    'Fırat Akşamı',
    'Sıra Gecesi',
    'Menengiç Kokusu',
    'Karacadağ Rüzgarı',
    'Eyvan Gecesi',
    'Kısas Türküsü',
    'Şanlı İsot',
    'Dergah Sabahı',
    'Tektek Yolcusu'
  ];

  const PROMPT_IDEAS = [
    'Hafta sonu sabahı seni nerede buluruz?',
    'Bir film sahnesinin içinde yaşasan hangisi olurdu?',
    'Asla vazgeçmeyeceğin küçük bir alışkanlığın var mı?',
    'İlk buluşmada uzun yürüyüş mü, sakin bir kahve mi?',
    'Son zamanlarda seni en çok güldüren şey ne oldu?',
    'Hiç tanımadığın bir şehre bilet alsan nereye giderdin?',
    'Bir şarkıyı sonsuza kadar dinleyecek olsan hangisi olurdu?',
    'İnsanlarda ilk dikkatini çeken özellik nedir?',
    'Gece 2’de acıkırsan favori kaçamağın ne olur?',
    'Seni tanımayan birine tek cümlede kendini nasıl anlatırsın?'
  ];

  const ICEBREAKER_DECK = [
    { id: 'ib1', left: 'Sabah Kahvesi ☕', right: 'Gece Çayı 🌙' },
    { id: 'ib2', left: 'Plansız Yolculuk 🚗', right: 'Detaylı Rota 🗺️' },
    { id: 'ib3', left: 'Bilim Kurgu Filmi 🛸', right: 'Komedi Dizisi 😂' },
    { id: 'ib4', left: 'Deniz Kenarı 🌊', right: 'Dağ Evi 🏔️' },
    { id: 'ib5', left: 'Yazışmak 💬', right: 'Sesli Arama 📞' },
    { id: 'ib6', left: 'Evde Yemek 🍝', right: 'Sokak Lezzeti 🌮' },
    { id: 'ib7', left: 'Erken Uyanmak 🌅', right: 'Gece Kuşu 🦉' },
    { id: 'ib8', left: 'Büyük Şehir Kaosu 🌆', right: 'Sakin Kasaba 🌿' },
    { id: 'ib9', left: 'Konser Kalabalığı 🎸', right: 'Kulaklıkla Yürüyüş 🎧' },
    { id: 'ib10', left: 'Tatlı Kaçamağı 🍰', right: 'Tuzlu Atıştırmalık 🥨' }
  ];

  const PARTNER_GRADIENTS = [
    'linear-gradient(135deg, #f43f5e, #8b5cf6)',
    'linear-gradient(135deg, #06b6d4, #6366f1)',
    'linear-gradient(135deg, #f59e0b, #ef4444)',
    'linear-gradient(135deg, #10b981, #3b82f6)'
  ];

  // DOM Elemanları
  const views = {
    onboarding: document.getElementById('onboardingView'),
    lobby: document.getElementById('lobbyView'),
    chat: document.getElementById('chatView')
  };

  const brandBtn = document.getElementById('brandBtn');
  const matchesDrawerBtn = document.getElementById('matchesDrawerBtn');
  const matchesCount = document.getElementById('matchesCount');
  const profileEditBtn = document.getElementById('profileEditBtn');

  const profileForm = document.getElementById('profileForm');
  const userNameInput = document.getElementById('userName');
  const userAgeInput = document.getElementById('userAge');
  const userCityInput = document.getElementById('userCity');
  const userAliasInput = document.getElementById('userAlias');
  const userBioInput = document.getElementById('userBio');
  const rerollAliasBtn = document.getElementById('rerollAliasBtn');
  const interestPicker = document.getElementById('interestPicker');

  const radarWrap = document.querySelector('.radar-wrap');
  const lobbyTitle = document.getElementById('lobbyTitle');
  const lobbySubtitle = document.getElementById('lobbySubtitle');
  const onlineCountText = document.getElementById('onlineCountText');
  const findMatchBtn = document.getElementById('findMatchBtn');

  const partnerAvatar = document.getElementById('partnerAvatar');
  const partnerAvatarText = document.getElementById('partnerAvatarText');
  const lockBadge = document.getElementById('lockBadge');
  const partnerDisplayName = document.getElementById('partnerDisplayName');
  const partnerCluePill = document.getElementById('partnerCluePill');
  const syncScorePill = document.getElementById('syncScorePill');
  const partnerMeta = document.getElementById('partnerMeta');
  const toggleIcebreakerBtn = document.getElementById('toggleIcebreakerBtn');
  const skipMatchBtn = document.getElementById('skipMatchBtn');

  const progressArea = document.getElementById('progressArea');
  const turnLabel = document.getElementById('turnLabel');
  const turnHint = document.getElementById('turnHint');
  const segments = [
    document.getElementById('seg1'),
    document.getElementById('seg2'),
    document.getElementById('seg3')
  ];

  const revealedBanner = document.getElementById('revealedBanner');
  const revealedBioText = document.getElementById('revealedBioText');
  const revealedInterestTags = document.getElementById('revealedInterestTags');
  const messagesFeed = document.getElementById('messagesFeed');

  const icebreakerPanel = document.getElementById('icebreakerPanel');
  const nextIcebreakerBtn = document.getElementById('nextIcebreakerBtn');
  const closeIcebreakerBtn = document.getElementById('closeIcebreakerBtn');
  const choiceLeftBtn = document.getElementById('choiceLeftBtn');
  const choiceRightBtn = document.getElementById('choiceRightBtn');
  const choiceLeftLabel = document.getElementById('choiceLeftLabel');
  const choiceRightLabel = document.getElementById('choiceRightLabel');

  const revealDecisionPanel = document.getElementById('revealDecisionPanel');
  const decisionTitle = document.getElementById('decisionTitle');
  const decisionSubtitle = document.getElementById('decisionSubtitle');
  const decisionButtons = document.getElementById('decisionButtons');
  const acceptRevealBtn = document.getElementById('acceptRevealBtn');
  const declineRevealBtn = document.getElementById('declineRevealBtn');

  const composerArea = document.getElementById('composerArea');
  const promptSuggestions = document.getElementById('promptSuggestions');
  const shufflePromptsBtn = document.getElementById('shufflePromptsBtn');
  const suggestionChips = document.getElementById('suggestionChips');
  const composerForm = document.getElementById('composerForm');
  const messageInput = document.getElementById('messageInput');
  const sendBtn = document.getElementById('sendBtn');

  const matchesDrawer = document.getElementById('matchesDrawer');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const matchesList = document.getElementById('matchesList');
  const resetAppBtn = document.getElementById('resetAppBtn');
  const toastEl = document.getElementById('toast');

  // Supabase İstemcisi
  if (!window.supabase || !window.supabase.createClient) {
    onlineCountText.textContent = 'Bağlantı kütüphanesi yüklenemedi';
    return;
  }

  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

  // Uygulama Durumu
  let currentUser = null;
  let myProfile = null;
  let revealedMatches = [];
  let activeMatch = null;
  let partnerProfile = null;
  let matchMessages = [];
  let matchIcebreakers = [];

  let selectedInterests = ['Kahve', 'Sinema'];
  let currentIcebreaker = ICEBREAKER_DECK[0];
  let isIcebreakerOpen = false;
  let isSearching = false;
  let isSubmitting = false;
  let partnerTyping = false;

  let toastTimeout = null;
  let partnerTypingTimeout = null;
  let lastTypingSentAt = 0;
  let queuePollInterval = null;

  let lobbyChannel = null;
  let queueChannel = null;
  let matchChannel = null;

  // Yardımcı Fonksiyonlar
  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.remove('hidden');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 3000);
  }

  function generateAlias(currentAlias = '') {
    const currentBase = currentAlias.split(' #')[0];
    const pool = URFA_ALIASES.filter((name) => name !== currentBase);
    const chosen = pool[Math.floor(Math.random() * pool.length)] || URFA_ALIASES[0];
    const num = Math.floor(100 + Math.random() * 899);
    return `${chosen} #${num}`;
  }

  function getGradientForId(id = '') {
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
      hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
    }
    return PARTNER_GRADIENTS[hash % PARTNER_GRADIENTS.length];
  }

  function getIcebreakerCard(cardId) {
    return ICEBREAKER_DECK.find((c) => c.id === cardId) || { id: cardId, left: 'Seçenek A', right: 'Seçenek B' };
  }

  function switchView(name) {
    Object.entries(views).forEach(([key, el]) => {
      el.classList.toggle('active', key === name);
    });
    const hasProfile = Boolean(myProfile);
    matchesDrawerBtn.classList.toggle('hidden', !hasProfile);
    profileEditBtn.classList.toggle('hidden', !hasProfile);
    matchesCount.textContent = String(revealedMatches.length);
  }

  // Oturum ve Profil İşlemleri
  async function ensureSession() {
    const { data: sessionData, error: sessionErr } = await sb.auth.getSession();
    if (sessionErr) throw sessionErr;
    if (sessionData.session?.user) {
      currentUser = sessionData.session.user;
      return currentUser;
    }

    const { data, error } = await sb.auth.signInAnonymously();
    if (error) throw error;
    currentUser = data.user;
    return currentUser;
  }

  async function fetchMyProfile() {
    if (!currentUser) return null;
    const { data, error } = await sb
      .from('profiles')
      .select('*')
      .eq('user_id', currentUser.id)
      .maybeSingle();
    if (error) throw error;
    myProfile = data || null;
    return myProfile;
  }

  async function fetchRevealedMatches() {
    if (!currentUser) return [];
    const { data: matchRows, error } = await sb
      .from('matches')
      .select('*')
      .eq('status', 'revealed')
      .or(`user_a.eq.${currentUser.id},user_b.eq.${currentUser.id}`)
      .order('updated_at', { ascending: false });

    if (error) throw error;
    const rows = matchRows || [];
    const partnerIds = rows.map((m) => (m.user_a === currentUser.id ? m.user_b : m.user_a));

    let profilesById = {};
    if (partnerIds.length > 0) {
      const { data: profs, error: profErr } = await sb
        .from('profiles')
        .select('*')
        .in('user_id', partnerIds);
      if (!profErr && profs) {
        profs.forEach((p) => {
          profilesById[p.user_id] = p;
        });
      }
    }

    revealedMatches = rows.map((m) => {
      const partnerId = m.user_a === currentUser.id ? m.user_b : m.user_a;
      return { match: m, partner: profilesById[partnerId] || null };
    });

    matchesCount.textContent = String(revealedMatches.length);
    return revealedMatches;
  }

  function renderInterestPicker() {
    interestPicker.innerHTML = '';
    INTEREST_OPTIONS.forEach((tag) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tag-chip${selectedInterests.includes(tag) ? ' selected' : ''}`;
      btn.textContent = tag;
      btn.addEventListener('click', () => {
        if (selectedInterests.includes(tag)) {
          selectedInterests = selectedInterests.filter((t) => t !== tag);
        } else {
          if (selectedInterests.length >= 4) {
            showToast('En fazla 4 ilgi alanı seçebilirsin.');
            return;
          }
          selectedInterests.push(tag);
        }
        renderInterestPicker();
      });
      interestPicker.appendChild(btn);
    });
  }

  function fillProfileForm() {
    if (myProfile) {
      userNameInput.value = myProfile.name;
      userAgeInput.value = myProfile.age;
      userCityInput.value = myProfile.city;
      userAliasInput.value = myProfile.alias;
      userBioInput.value = myProfile.bio || '';
      selectedInterests = [...(myProfile.interests || [])];
    } else {
      userNameInput.value = '';
      userAgeInput.value = '25';
      userCityInput.value = 'Şanlıurfa';
      userAliasInput.value = generateAlias();
      userBioInput.value = '';
      selectedInterests = ['Kahve', 'Sinema'];
    }
    renderInterestPicker();
  }

  // Lobi Presence (Gerçek Çevrimiçi Sayısı)
  function startLobbyPresence() {
    if (lobbyChannel || !currentUser) return;
    lobbyChannel = sb.channel('kinayi-lobby-presence', {
      config: { presence: { key: currentUser.id } }
    });

    lobbyChannel
      .on('presence', { event: 'sync' }, () => {
        const state = lobbyChannel.presenceState();
        const count = Object.keys(state).length;
        onlineCountText.textContent =
          count <= 1
            ? '1 kişi çevrimiçi (ikinci sekme/cihaz bekleniyor)'
            : `${count} kişi şu an çevrimiçi`;
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await lobbyChannel.track({ online_at: new Date().toISOString() });
        }
      });
  }

  // Eşleşme Arama & Kuyruk Yönetimi
  function setSearchingUI(searching) {
    isSearching = searching;
    radarWrap.classList.toggle('searching', searching);
    if (searching) {
      findMatchBtn.textContent = 'Aramayı İptal Et';
      lobbyTitle.textContent = 'Gerçek biri aranıyor...';
      lobbySubtitle.textContent = 'Başka bir kullanıcı "Rastgele Eşleş" butonuna bastığında anında bağlanacaksınız.';
    } else {
      findMatchBtn.textContent = 'Rastgele Eşleş';
      lobbyTitle.textContent = 'Rastgele biriyle tanışmaya hazır mısın?';
      lobbySubtitle.textContent = 'Kimliğin gizli kalacak. Sorularını sor, Buz Kırıcı mini oyununu oyna ve aranızdaki uyumu gör.';
    }
  }

  function stopQueueListeners() {
    if (queueChannel) {
      sb.removeChannel(queueChannel);
      queueChannel = null;
    }
    if (queuePollInterval) {
      window.clearInterval(queuePollInterval);
      queuePollInterval = null;
    }
  }

  async function cancelSearch() {
    stopQueueListeners();
    setSearchingUI(false);
    try {
      await sb.rpc('leave_match_queue');
    } catch {
      // Kuyruktan çıkış hatasını yoksay
    }
  }

  async function checkActiveOpenMatch() {
    if (!currentUser) return null;
    const { data, error } = await sb
      .from('matches')
      .select('*')
      .in('status', ['qa', 'decision'])
      .or(`user_a.eq.${currentUser.id},user_b.eq.${currentUser.id}`)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) return null;
    return data;
  }

  function startQueueListeners() {
    stopQueueListeners();
    queueChannel = sb
      .channel(`queue-match-${currentUser.id}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'matches' },
        async (payload) => {
          const m = payload.new;
          if (m && (m.user_a === currentUser.id || m.user_b === currentUser.id) && m.status !== 'closed') {
            stopQueueListeners();
            setSearchingUI(false);
            await openMatch(m.id);
          }
        }
      )
      .subscribe();

    queuePollInterval = window.setInterval(async () => {
      if (!isSearching) return;
      const open = await checkActiveOpenMatch();
      if (open) {
        stopQueueListeners();
        setSearchingUI(false);
        await openMatch(open.id);
      }
    }, 3000);
  }

  async function handleFindMatchClick() {
    if (isSearching) {
      await cancelSearch();
      showToast('Arama iptal edildi.');
      return;
    }

    findMatchBtn.disabled = true;
    try {
      const { data, error } = await sb.rpc('find_or_join_match');
      if (error) throw error;

      if (data?.status === 'matched' && data.match_id) {
        setSearchingUI(false);
        await openMatch(data.match_id);
      } else {
        setSearchingUI(true);
        startQueueListeners();
      }
    } catch (err) {
      showToast(err.message || 'Eşleşme başlatılamadı.');
      setSearchingUI(false);
    } finally {
      findMatchBtn.disabled = false;
    }
  }

  // Aktif Eşleşme Yükleme ve Realtime Aboneliği
  function cleanupMatchChannel() {
    if (matchChannel) {
      sb.removeChannel(matchChannel);
      matchChannel = null;
    }
    partnerTyping = false;
    window.clearTimeout(partnerTypingTimeout);
  }

  async function loadPartnerProfileIfRevealed() {
    if (!activeMatch || activeMatch.status !== 'revealed') {
      partnerProfile = null;
      return;
    }
    const partnerId = activeMatch.user_a === currentUser.id ? activeMatch.user_b : activeMatch.user_a;
    const { data, error } = await sb
      .from('profiles')
      .select('*')
      .eq('user_id', partnerId)
      .maybeSingle();
    if (!error && data) {
      partnerProfile = data;
    }
  }

  async function openMatch(matchId) {
    cleanupMatchChannel();

    const { data: matchRow, error: matchErr } = await sb
      .from('matches')
      .select('*')
      .eq('id', matchId)
      .single();

    if (matchErr || !matchRow) {
      showToast('Eşleşme yüklenemedi.');
      switchView('lobby');
      return;
    }

    const [{ data: msgs }, { data: games }] = await Promise.all([
      sb.from('messages').select('*').eq('match_id', matchId).order('created_at', { ascending: true }),
      sb.from('icebreaker_games').select('*').eq('match_id', matchId).order('created_at', { ascending: true })
    ]);

    activeMatch = matchRow;
    matchMessages = msgs || [];
    matchIcebreakers = games || [];
    isIcebreakerOpen = matchRow.status === 'qa' && matchMessages.length === 0 && matchIcebreakers.length === 0;
    currentIcebreaker = ICEBREAKER_DECK[Math.floor(Math.random() * ICEBREAKER_DECK.length)];

    await loadPartnerProfileIfRevealed();
    if (activeMatch.status === 'revealed') {
      await fetchRevealedMatches();
    }

    subscribeToMatch(matchId);
    shuffleSuggestions();
    renderChatView();
  }

  function subscribeToMatch(matchId) {
    cleanupMatchChannel();
    matchChannel = sb
      .channel(`match-room-${matchId}`)
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'matches', filter: `id=eq.${matchId}` },
        async (payload) => {
          const prevStatus = activeMatch?.status;
          activeMatch = payload.new;
          if (activeMatch.status === 'revealed' && prevStatus !== 'revealed') {
            isIcebreakerOpen = false;
            await loadPartnerProfileIfRevealed();
            await fetchRevealedMatches();
            showToast(`${partnerProfile?.name || 'Eşleşmen'} ile profiller açıldı!`);
          } else if (activeMatch.status === 'closed' && prevStatus !== 'closed') {
            isIcebreakerOpen = false;
            showToast('Karşı taraf eşleşmeyi sonlandırdı.');
          }
          renderChatView();
        }
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: `match_id=eq.${matchId}` },
        (payload) => {
          const incoming = payload.new;
          if (!matchMessages.some((m) => m.id === incoming.id)) {
            matchMessages.push(incoming);
            if (incoming.sender_id !== currentUser.id) {
              partnerTyping = false;
            }
            renderChatView();
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'icebreaker_games', filter: `match_id=eq.${matchId}` },
        (payload) => {
          const row = payload.new;
          if (!row) return;
          const idx = matchIcebreakers.findIndex((g) => g.id === row.id);
          if (idx >= 0) {
            matchIcebreakers[idx] = row;
          } else {
            matchIcebreakers.push(row);
          }

          if (row.choice_a && row.choice_b) {
            showToast(row.choice_a === row.choice_b ? 'Aynı seçim! Uyum puanı arttı.' : 'Buz Kırıcı tamamlandı!');
          } else if (row.created_by !== currentUser.id) {
            showToast('Karşı taraf bir Buz Kırıcı başlattı!');
          }
          renderChatView();
        }
      )
      .on('broadcast', { event: 'typing' }, ({ payload }) => {
        if (!payload || payload.user_id === currentUser.id) return;
        partnerTyping = true;
        renderMessages();
        window.clearTimeout(partnerTypingTimeout);
        partnerTypingTimeout = window.setTimeout(() => {
          partnerTyping = false;
          renderMessages();
        }, 2400);
      })
      .subscribe();
  }

  // Sıra ve Durum Hesaplama
  function getTurnInfo() {
    if (!activeMatch || !currentUser) return { canSend: false, mode: 'closed' };
    const isA = activeMatch.user_a === currentUser.id;
    const status = activeMatch.status;

    if (status === 'revealed') {
      return { canSend: true, mode: 'chat', isA };
    }
    if (status === 'closed') {
      return { canSend: false, mode: 'closed', isA };
    }
    if (status === 'decision') {
      return { canSend: false, mode: 'decision', isA };
    }

    const step = activeMatch.step;
    if ((step === 'a_ask' && isA) || (step === 'b_ask' && !isA)) {
      return { canSend: true, mode: 'asking', isA };
    }
    if ((step === 'b_answer' && !isA) || (step === 'a_answer' && isA)) {
      return { canSend: true, mode: 'answering', isA };
    }
    if (step === 'a_ask' || step === 'b_ask') {
      return { canSend: false, mode: 'waiting_question', isA };
    }
    return { canSend: false, mode: 'waiting_answer', isA };
  }

  // Öneri Soruları
  function shuffleSuggestions() {
    const copy = [...PROMPT_IDEAS].sort(() => Math.random() - 0.5).slice(0, 3);
    suggestionChips.innerHTML = '';
    copy.forEach((prompt) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'prompt-chip';
      chip.textContent = prompt;
      chip.addEventListener('click', () => {
        if (!messageInput.disabled) {
          messageInput.value = prompt;
          messageInput.focus();
        }
      });
      suggestionChips.appendChild(chip);
    });
  }

  // Buz Kırıcı Paneli ve Etkileşim
  function pickNextIcebreaker() {
    const playedIds = matchIcebreakers
      .filter((g) => {
        const isA = activeMatch?.user_a === currentUser?.id;
        return isA ? Boolean(g.choice_a) : Boolean(g.choice_b);
      })
      .map((g) => g.card_id);
    const unseen = ICEBREAKER_DECK.filter((item) => !playedIds.includes(item.id) && item.id !== currentIcebreaker?.id);
    const pool = unseen.length > 0 ? unseen : ICEBREAKER_DECK.filter((item) => item.id !== currentIcebreaker?.id);
    currentIcebreaker = pool[Math.floor(Math.random() * pool.length)] || ICEBREAKER_DECK[0];
    renderIcebreakerPanel();
  }

  function renderIcebreakerPanel() {
    const inDecision = activeMatch && activeMatch.status === 'decision';
    const isClosed = activeMatch && activeMatch.status === 'closed';
    const shouldShow = Boolean(activeMatch && isIcebreakerOpen && !inDecision && !isClosed);

    icebreakerPanel.classList.toggle('hidden', !shouldShow);
    toggleIcebreakerBtn.classList.toggle('active', shouldShow);

    if (!shouldShow) return;

    choiceLeftLabel.textContent = currentIcebreaker.left;
    choiceRightLabel.textContent = currentIcebreaker.right;
    choiceLeftBtn.disabled = isSubmitting;
    choiceRightBtn.disabled = isSubmitting;
  }

  async function handleIcebreakerPick(side) {
    if (!activeMatch || isSubmitting) return;
    isSubmitting = true;
    renderIcebreakerPanel();

    try {
      const { data, error } = await sb.rpc('play_icebreaker', {
        p_match_id: activeMatch.id,
        p_card_id: currentIcebreaker.id,
        p_side: side
      });
      if (error) throw error;

      if (data) {
        const idx = matchIcebreakers.findIndex((g) => g.id === data.id);
        if (idx >= 0) matchIcebreakers[idx] = data;
        else matchIcebreakers.push(data);
      }

      isIcebreakerOpen = false;
      renderChatView();
    } catch (err) {
      showToast(err.message || 'Seçim gönderilemedi.');
    } finally {
      isSubmitting = false;
      renderIcebreakerPanel();
    }
  }

  // Mesaj ve Buz Kırıcı Akışı Render
  function appendTypingIndicator() {
    const row = document.createElement('div');
    row.className = 'msg-row them';
    row.id = 'typingRow';

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble typing-bubble';
    for (let i = 0; i < 3; i++) {
      const dot = document.createElement('span');
      dot.className = 'typing-dot';
      bubble.appendChild(dot);
    }

    row.appendChild(bubble);
    messagesFeed.appendChild(row);
  }

  function renderMessages() {
    if (!activeMatch || !currentUser) return;
    messagesFeed.innerHTML = '';

    const isA = activeMatch.user_a === currentUser.id;
    const partnerAlias = isA ? activeMatch.user_b_alias : activeMatch.user_a_alias;

    const intro = document.createElement('div');
    intro.className = 'system-event';
    intro.textContent =
      activeMatch.status === 'revealed'
        ? `${partnerProfile?.name || partnerAlias} ile açık sohbettesin.`
        : `${partnerAlias} ile anonim olarak eşleştin!`;
    messagesFeed.appendChild(intro);

    // Mesajları ve Buz Kırıcı kartlarını zaman sırasına göre birleştir
    const timeline = [
      ...matchMessages.map((m) => ({ type: 'msg', created_at: m.created_at, item: m })),
      ...matchIcebreakers.map((g) => ({ type: 'ib', created_at: g.created_at, item: g }))
    ].sort((a, b) => new Date(a.created_at) - new Date(b.created_at));

    timeline.forEach((entry) => {
      if (entry.type === 'ib') {
        const g = entry.item;
        const cardDef = getIcebreakerCard(g.card_id);
        const mySide = isA ? g.choice_a : g.choice_b;
        const partnerSide = isA ? g.choice_b : g.choice_a;

        const card = document.createElement('div');
        const bothDone = Boolean(mySide && partnerSide);
        const isMatch = bothDone && mySide === partnerSide;
        card.className = `icebreaker-result-card${isMatch ? ' match' : ''}`;

        const head = document.createElement('div');
        head.className = 'icebreaker-result-head';
        const title = document.createElement('span');
        title.textContent = '⚡ Buz Kırıcı';
        const badge = document.createElement('span');
        if (bothDone) {
          badge.textContent = isMatch ? 'Aynı Seçim' : 'Farklı Seçim';
        } else if (mySide) {
          badge.textContent = 'Karşı taraf bekleniyor';
        } else {
          badge.textContent = 'Senin sıran';
        }
        head.appendChild(title);
        head.appendChild(badge);

        const body = document.createElement('div');
        body.className = 'icebreaker-result-body';

        if (bothDone) {
          const myLabel = mySide === 'left' ? cardDef.left : cardDef.right;
          const partnerLabel = partnerSide === 'left' ? cardDef.left : cardDef.right;
          body.textContent = `Sen: ${myLabel}  •  Karşı taraf: ${partnerLabel}`;
          card.appendChild(head);
          card.appendChild(body);
        } else if (mySide) {
          const myLabel = mySide === 'left' ? cardDef.left : cardDef.right;
          body.textContent = `Seçimin: ${myLabel} — Karşı tarafın yanıtı bekleniyor...`;
          card.appendChild(head);
          card.appendChild(body);
        } else {
          body.textContent = `Karşı taraf "${cardDef.left} / ${cardDef.right}" kartını açtı. Hangisini seçersin?`;
          const replyBtn = document.createElement('button');
          replyBtn.type = 'button';
          replyBtn.className = 'icebreaker-reply-btn';
          replyBtn.textContent = 'Seçimini Yap →';
          replyBtn.addEventListener('click', () => {
            currentIcebreaker = cardDef;
            isIcebreakerOpen = true;
            renderIcebreakerPanel();
          });
          card.appendChild(head);
          card.appendChild(body);
          card.appendChild(replyBtn);
        }

        messagesFeed.appendChild(card);
        return;
      }

      const msg = entry.item;
      const isMe = msg.sender_id === currentUser.id;
      const row = document.createElement('div');
      row.className = `msg-row ${isMe ? 'me' : 'them'}${msg.kind === 'question' ? ' is-question' : ''}`;

      if (msg.kind === 'question' || msg.kind === 'answer') {
        const badge = document.createElement('span');
        badge.className = `msg-badge${msg.kind === 'question' ? ' question-tag' : ''}`;
        if (msg.kind === 'question') {
          badge.textContent = `${isMe ? 'Sorun' : 'Karşı Sorusu'} (${msg.round}/${MAX_ROUNDS})`;
        } else {
          badge.textContent = isMe ? 'Yanıtın' : 'Yanıt';
        }
        row.appendChild(badge);
      }

      const bubble = document.createElement('div');
      bubble.className = 'msg-bubble';
      bubble.textContent = msg.body;
      row.appendChild(bubble);
      messagesFeed.appendChild(row);
    });

    if (activeMatch.status === 'decision') {
      const sys = document.createElement('div');
      sys.className = 'system-event';
      sys.textContent = '3 soru-cevap tamamlandı! Şimdi profilleri açıp açmamaya karar verin.';
      messagesFeed.appendChild(sys);
    } else if (activeMatch.status === 'closed') {
      const sys = document.createElement('div');
      sys.className = 'system-event';
      sys.textContent = 'Bu eşleşme sonlandırıldı.';
      messagesFeed.appendChild(sys);
    }

    if (partnerTyping && activeMatch.status !== 'closed') {
      appendTypingIndicator();
    }

    messagesFeed.scrollTop = messagesFeed.scrollHeight;
  }

  function renderChatView() {
    if (!activeMatch || !currentUser) {
      switchView('lobby');
      return;
    }

    const isA = activeMatch.user_a === currentUser.id;
    const partnerAlias = isA ? activeMatch.user_b_alias : activeMatch.user_a_alias;
    const partnerId = isA ? activeMatch.user_b : activeMatch.user_a;
    const turn = getTurnInfo();

    // Buz Kırıcı Uyum Skoru
    const completedIB = matchIcebreakers.filter((g) => g.choice_a && g.choice_b);
    if (completedIB.length > 0) {
      const sameCount = completedIB.filter((g) => g.choice_a === g.choice_b).length;
      const pct = Math.round((sameCount / completedIB.length) * 100);
      syncScorePill.textContent = `Uyum %${pct} (${sameCount}/${completedIB.length})`;
      syncScorePill.classList.remove('hidden');
    } else {
      syncScorePill.classList.add('hidden');
    }

    if (activeMatch.status === 'revealed' && partnerProfile) {
      partnerAvatar.classList.add('revealed');
      partnerAvatar.style.background = getGradientForId(partnerId);
      partnerAvatarText.textContent = partnerProfile.name.charAt(0).toUpperCase();
      lockBadge.textContent = '✨';
      lockBadge.title = 'Profil açıldı';
      partnerDisplayName.textContent = `${partnerProfile.name}, ${partnerProfile.age}`;
      partnerCluePill.textContent = partnerProfile.city;
      partnerMeta.textContent = `Kod adı: ${partnerAlias}`;

      progressArea.classList.add('hidden');
      revealedBanner.classList.remove('hidden');
      revealedBioText.textContent = partnerProfile.bio || '';
      revealedInterestTags.innerHTML = '';
      const myInterests = myProfile?.interests || [];
      (partnerProfile.interests || []).forEach((tag) => {
        const span = document.createElement('span');
        span.textContent = myInterests.includes(tag) ? `✦ ${tag}` : tag;
        revealedInterestTags.appendChild(span);
      });
      skipMatchBtn.textContent = 'Yeni Eşleşme';
    } else {
      partnerAvatar.classList.remove('revealed');
      partnerAvatar.style.background = 'linear-gradient(135deg, #eef2ff, #fce7f3)';
      partnerAvatarText.textContent = '?';
      lockBadge.textContent = '🔒';
      lockBadge.title = 'Profil henüz gizli';
      partnerDisplayName.textContent = partnerAlias;
      partnerCluePill.textContent =
        activeMatch.common_interests_count > 0
          ? `${activeMatch.common_interests_count} ortak ilgi`
          : 'Sürpriz eşleşme';
      partnerMeta.textContent =
        activeMatch.status === 'closed' ? 'Eşleşme sonlandırıldı' : 'Kimlik 3 soru-cevap sonunda açılacak';

      progressArea.classList.remove('hidden');
      revealedBanner.classList.add('hidden');
      skipMatchBtn.textContent = activeMatch.status === 'closed' ? 'Lobiye Dön' : 'Pas Geç';

      segments.forEach((seg, idx) => {
        const roundNum = idx + 1;
        seg.classList.remove('active', 'done');
        if (activeMatch.status === 'decision' || roundNum < activeMatch.round) {
          seg.classList.add('done');
        } else if (roundNum === activeMatch.round && activeMatch.status === 'qa') {
          seg.classList.add('active');
        }
      });

      if (turn.mode === 'asking') {
        turnLabel.textContent = `Tur ${activeMatch.round} / ${MAX_ROUNDS} — Soru Sırası`;
        turnHint.textContent = 'Sıra sende: Sorunu sor veya Buz Kırıcı oyna';
      } else if (turn.mode === 'answering') {
        turnLabel.textContent = `Tur ${activeMatch.round} / ${MAX_ROUNDS} — Yanıt Sırası`;
        turnHint.textContent = 'Sıra sende: Karşı tarafın sorusunu cevapla';
      } else if (turn.mode === 'waiting_question') {
        turnLabel.textContent = `Tur ${activeMatch.round} / ${MAX_ROUNDS} — Bekleniyor`;
        turnHint.textContent = 'Karşı tarafın soru sorması bekleniyor...';
      } else if (turn.mode === 'waiting_answer') {
        turnLabel.textContent = `Tur ${activeMatch.round} / ${MAX_ROUNDS} — Bekleniyor`;
        turnHint.textContent = 'Karşı tarafın yanıtı bekleniyor...';
      } else if (turn.mode === 'decision') {
        turnLabel.textContent = '3 / 3 Tamamlandı';
        turnHint.textContent = 'Profil açılış kararı';
      } else {
        turnLabel.textContent = 'Eşleşme Kapatıldı';
        turnHint.textContent = 'Yeni birini bulabilirsin';
      }
    }

    // Karar Paneli
    const inDecision = activeMatch.status === 'decision';
    revealDecisionPanel.classList.toggle('hidden', !inDecision);
    if (inDecision) {
      const myReveal = isA ? activeMatch.user_a_reveal : activeMatch.user_b_reveal;
      if (myReveal === true) {
        decisionTitle.textContent = 'Onayını gönderdin ✨';
        decisionSubtitle.textContent = 'Karşı tarafın "Profili Aç" kararı vermesi bekleniyor...';
        decisionButtons.classList.add('hidden');
      } else {
        decisionTitle.textContent = '3 soru tamamlandı! Profili açalım mı?';
        decisionSubtitle.textContent = 'İkiniz de kabul ederseniz gerçek isimleriniz, yaşınız ve kısa tanıtımınız görünür olur.';
        decisionButtons.classList.remove('hidden');
      }
    }

    const isClosed = activeMatch.status === 'closed';
    composerArea.classList.toggle('hidden', inDecision || isClosed);
    toggleIcebreakerBtn.classList.toggle('hidden', inDecision || isClosed);

    const showSuggestions = turn.mode === 'asking';
    promptSuggestions.classList.toggle('hidden', !showSuggestions);

    const inputDisabled = !turn.canSend || isSubmitting;
    messageInput.disabled = inputDisabled;
    sendBtn.disabled = inputDisabled;

    if (turn.mode === 'chat') {
      messageInput.placeholder = `${partnerProfile?.name || 'Eşleşmen'} ile sohbete devam et...`;
    } else if (turn.mode === 'answering') {
      messageInput.placeholder = 'Cevabını buraya yaz...';
    } else if (turn.mode === 'asking') {
      messageInput.placeholder = 'Sorunu buraya yaz veya yukarıdan seç...';
    } else if (turn.mode === 'waiting_question') {
      messageInput.placeholder = 'Karşı tarafın sorusu bekleniyor...';
    } else if (turn.mode === 'waiting_answer') {
      messageInput.placeholder = 'Karşı tarafın yanıtı bekleniyor...';
    }

    renderIcebreakerPanel();
    renderMessages();
    switchView('chat');
  }

  // Mesaj Gönderme
  async function handleMessageSubmit(text) {
    const clean = text.trim();
    if (!clean || !activeMatch || isSubmitting) return;

    const turn = getTurnInfo();
    if (!turn.canSend) return;

    isSubmitting = true;
    sendBtn.disabled = true;

    try {
      if (turn.mode === 'chat') {
        const { data, error } = await sb
          .from('messages')
          .insert({
            match_id: activeMatch.id,
            sender_id: currentUser.id,
            kind: 'chat',
            body: clean
          })
          .select()
          .single();
        if (error) throw error;
        if (data && !matchMessages.some((m) => m.id === data.id)) {
          matchMessages.push(data);
        }
      } else {
        const { data: updatedMatch, error } = await sb.rpc('submit_qa_message', {
          p_match_id: activeMatch.id,
          p_body: clean
        });
        if (error) throw error;
        if (updatedMatch) {
          activeMatch = updatedMatch;
        }
        const { data: latestMsgs } = await sb
          .from('messages')
          .select('*')
          .eq('match_id', activeMatch.id)
          .order('created_at', { ascending: true });
        if (latestMsgs) {
          matchMessages = latestMsgs;
        }
      }

      messageInput.value = '';
      shuffleSuggestions();
      renderChatView();
    } catch (err) {
      showToast(err.message || 'Mesaj gönderilemedi.');
    } finally {
      isSubmitting = false;
      renderChatView();
      if (!messageInput.disabled) {
        messageInput.focus();
      }
    }
  }

  // Eşleşmeler Çekmecesi
  function renderMatchesDrawer() {
    matchesList.innerHTML = '';
    if (revealedMatches.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Henüz açılmış bir eşleşmen yok. 3 soru-cevap turunu tamamladığında eşleşmelerin burada birikir.';
      matchesList.appendChild(empty);
      return;
    }

    revealedMatches.forEach(({ match, partner }) => {
      const partnerId = match.user_a === currentUser.id ? match.user_b : match.user_a;
      const partnerAlias = match.user_a === currentUser.id ? match.user_b_alias : match.user_a_alias;
      const displayName = partner ? `${partner.name}, ${partner.age} • ${partner.city}` : partnerAlias;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-item';

      const avatar = document.createElement('div');
      avatar.className = 'match-item-avatar';
      avatar.style.background = getGradientForId(partnerId);
      avatar.textContent = (partner?.name || partnerAlias).charAt(0).toUpperCase();

      const info = document.createElement('div');
      info.className = 'match-item-info';

      const title = document.createElement('strong');
      title.textContent = displayName;

      const preview = document.createElement('span');
      preview.textContent = partner?.bio || `Kod adı: ${partnerAlias}`;

      info.appendChild(title);
      info.appendChild(preview);
      btn.appendChild(avatar);
      btn.appendChild(info);

      btn.addEventListener('click', async () => {
        closeDrawer();
        await openMatch(match.id);
      });

      matchesList.appendChild(btn);
    });
  }

  function openDrawer() {
    renderMatchesDrawer();
    matchesDrawer.classList.remove('hidden');
    matchesDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    matchesDrawer.classList.add('hidden');
    matchesDrawer.setAttribute('aria-hidden', 'true');
  }

  // Olay Dinleyicileri
  rerollAliasBtn.addEventListener('click', () => {
    userAliasInput.value = generateAlias(userAliasInput.value);
  });

  profileForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = userNameInput.value.trim();
    const age = Number(userAgeInput.value);
    const city = userCityInput.value.trim();
    const alias = userAliasInput.value.trim() || generateAlias();
    const bio = userBioInput.value.trim() || 'Yeni insanlarla sohbet edip ortak noktalar keşfetmeyi seviyorum.';

    if (!name || !city || Number.isNaN(age) || age < 18) {
      showToast('Lütfen geçerli ad, şehir ve 18+ yaş bilgisi gir.');
      return;
    }

    const submitBtn = profileForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;

    try {
      await ensureSession();
      const payload = {
        user_id: currentUser.id,
        name,
        age,
        city,
        alias,
        bio,
        interests: selectedInterests.length > 0 ? [...selectedInterests] : ['Kahve'],
        updated_at: new Date().toISOString()
      };

      const { data, error } = await sb
        .from('profiles')
        .upsert(payload, { onConflict: 'user_id' })
        .select()
        .single();

      if (error) throw error;
      myProfile = data;
      startLobbyPresence();
      await fetchRevealedMatches();
      switchView('lobby');
      showToast(`Hoş geldin, ${alias}!`);
    } catch (err) {
      showToast(err.message || 'Profil kaydedilemedi. Anonim giriş ayarını kontrol et.');
    } finally {
      submitBtn.disabled = false;
    }
  });

  findMatchBtn.addEventListener('click', handleFindMatchClick);
  shufflePromptsBtn.addEventListener('click', shuffleSuggestions);

  toggleIcebreakerBtn.addEventListener('click', () => {
    isIcebreakerOpen = !isIcebreakerOpen;
    if (isIcebreakerOpen) {
      pickNextIcebreaker();
    } else {
      renderIcebreakerPanel();
    }
  });

  nextIcebreakerBtn.addEventListener('click', pickNextIcebreaker);
  closeIcebreakerBtn.addEventListener('click', () => {
    isIcebreakerOpen = false;
    renderIcebreakerPanel();
  });
  choiceLeftBtn.addEventListener('click', () => handleIcebreakerPick('left'));
  choiceRightBtn.addEventListener('click', () => handleIcebreakerPick('right'));

  messageInput.addEventListener('input', () => {
    if (!matchChannel || !currentUser || messageInput.disabled) return;
    const now = Date.now();
    if (now - lastTypingSentAt > 1500) {
      lastTypingSentAt = now;
      matchChannel.send({
        type: 'broadcast',
        event: 'typing',
        payload: { user_id: currentUser.id }
      });
    }
  });

  composerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleMessageSubmit(messageInput.value);
  });

  skipMatchBtn.addEventListener('click', async () => {
    if (!activeMatch) return;
    const wasRevealed = activeMatch.status === 'revealed';
    const wasClosed = activeMatch.status === 'closed';

    if (!wasRevealed && !wasClosed) {
      try {
        await sb.rpc('close_match', { p_match_id: activeMatch.id });
      } catch {
        // Kapatma hatasını yoksay
      }
    }

    cleanupMatchChannel();
    activeMatch = null;
    partnerProfile = null;
    matchMessages = [];
    matchIcebreakers = [];
    isIcebreakerOpen = false;
    switchView('lobby');

    if (wasRevealed) {
      handleFindMatchClick();
    }
  });

  acceptRevealBtn.addEventListener('click', async () => {
    if (!activeMatch) return;
    acceptRevealBtn.disabled = true;
    try {
      const { data, error } = await sb.rpc('submit_reveal_decision', {
        p_match_id: activeMatch.id,
        p_accept: true
      });
      if (error) throw error;
      if (data) activeMatch = data;
      if (activeMatch.status === 'revealed') {
        await loadPartnerProfileIfRevealed();
        await fetchRevealedMatches();
        showToast('İkiniz de kabul ettiniz! Profiller açıldı.');
      }
      renderChatView();
    } catch (err) {
      showToast(err.message || 'Karar gönderilemedi.');
    } finally {
      acceptRevealBtn.disabled = false;
    }
  });

  declineRevealBtn.addEventListener('click', async () => {
    if (!activeMatch) return;
    try {
      await sb.rpc('submit_reveal_decision', {
        p_match_id: activeMatch.id,
        p_accept: false
      });
    } catch {
      // Kapatma hatasını yoksay
    }
    cleanupMatchChannel();
    activeMatch = null;
    partnerProfile = null;
    matchMessages = [];
    matchIcebreakers = [];
    switchView('lobby');
    handleFindMatchClick();
  });

  brandBtn.addEventListener('click', () => {
    if (!myProfile) {
      switchView('onboarding');
      return;
    }
    if (activeMatch && (activeMatch.status === 'qa' || activeMatch.status === 'decision')) {
      renderChatView();
    } else {
      cleanupMatchChannel();
      activeMatch = null;
      switchView('lobby');
    }
  });

  profileEditBtn.addEventListener('click', () => {
    fillProfileForm();
    switchView('onboarding');
  });

  matchesDrawerBtn.addEventListener('click', openDrawer);
  closeDrawerBtn.addEventListener('click', closeDrawer);
  matchesDrawer.addEventListener('click', (e) => {
    if (e.target === matchesDrawer) closeDrawer();
  });

  resetAppBtn.addEventListener('click', async () => {
    await cancelSearch();
    cleanupMatchChannel();
    if (lobbyChannel) {
      sb.removeChannel(lobbyChannel);
      lobbyChannel = null;
    }
    await sb.auth.signOut();
    currentUser = null;
    myProfile = null;
    activeMatch = null;
    partnerProfile = null;
    matchMessages = [];
    matchIcebreakers = [];
    revealedMatches = [];
    isIcebreakerOpen = false;
    closeDrawer();
    fillProfileForm();
    switchView('onboarding');
    showToast('Oturum sıfırlandı.');
  });

  window.addEventListener('beforeunload', () => {
    if (isSearching && currentUser) {
      sb.rpc('leave_match_queue');
    }
  });

  // Başlangıç
  async function init() {
    fillProfileForm();
    try {
      await ensureSession();
      await fetchMyProfile();

      if (!myProfile) {
        switchView('onboarding');
        return;
      }

      startLobbyPresence();
      await fetchRevealedMatches();

      const open = await checkActiveOpenMatch();
      if (open) {
        await openMatch(open.id);
      } else {
        switchView('lobby');
      }
    } catch (err) {
      switchView('onboarding');
      showToast('Supabase bağlantısı için Anonymous Sign-Ins açık olmalı.');
      console.error('Supabase init error:', err);
    }
  }

  init();
})();
