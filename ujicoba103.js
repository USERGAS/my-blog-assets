document.addEventListener("DOMContentLoaded", () => {

    // ================== KONFIGURASI ==================
    const CONFIG = {
        APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbyYpSp_TqoaMbGztO46SuHGqpw6NwbylsE4awdKVAxWr7WRmNXMJvDfXMxW6jCrZB08Fw/exec',
        DAILY_CHAT_LIMIT: 3,
        CHARACTERS: [
            { 
                id: 'kaitou', 
                name: 'Kaitou-kun', 
                icon: '🎩', 
                modelSrc: 'https://cdn.jsdelivr.net/gh/USERGAS/my-blog-assets/qe6apf.glb', 
                price: 0,
                cameraTarget: '0m 0.5m 0m'
            },
            { 
                id: 'eins', 
                name: 'Eins', 
                icon: '💙', 
                // GANTI URL INI DENGAN LINK MODEL 3D KUUGA KAMU
                modelSrc: 'https://cdn.jsdelivr.net/gh/USERGAS/my-blog-assets/einsanim-v2.glb', 
                price: 100,
                cameraTarget: '0m 0.5m 0m',
                isNew: true
            },
            { 
                id: 'master_form', 
                name: 'Kaitou-kun Master Form', 
                icon: '🌟', 
                modelSrc: 'https://cdn.jsdelivr.net/gh/USERGAS/my-blog-assets/MasterFormHDv3.glb', 
                price: 1000,
                cameraTarget: '0m 0.9m 0m',
                isNew: true // Kasih notif titik merah biar user nyadar ada skin baru
            },
        ],
        SHOP_ITEMS: [
            { id: 'access_code', name: 'Kode Akses 2 Hari Link Tanpa Iklan', icon: '🔑', cost: 900, discountCost: 100 }
        ],
        DISCOUNT_END_DATE: '2026-01-01T23:59:59', 
        API_KEYS: [atob("QUl6YVN5QU0wTmNFMXJVSzl6Zmw1cEpaMldicU5ReVAtQ2drcmVF"), atob("QUl6YVN5Q0lqT09jcVJfbF8zSDZiQk9OSFJBcy0xMHZVTjVqM25B"), atob("QUl6YVN5Q0NNdjJhNi1mR3QxQ0w2OUlLQTFTVHpmaW94Z3gwVXlB"), atob("QUl6YVN5QjVGb3BJVkstUFpXVEdPWnIwQXNpVl9EZHpnd2ZleGhv")],
        MODEL_NAME: "gemini-flash-latest",
        MAX_IMAGE_SIZE_MB: 5,
        MAX_VIDEO_SIZE_MB: 25,
        ANIMATION_NAME_TALK: "Talk",
        ANIMATION_NAME_IDLE: "Idle",
        DAILY_MISSION_COUNT: 3,
        COINS_PER_MISSION: 10,
        MISSION_RESET_HOUR_LOCAL: 7,
        COINS_PER_MONSTER: 1,
        COINS_PER_SAFE: 5,
        COINS_PER_RUN: 10,
        PLAYER_MAX_HP: 100,
        MONSTER_MAX_HP: 100,
        SUPER_METER_MAX: 100,
        FULL_MISSIONS_LIST: [
            { id: 'beat_monster', text: `Kalahkan monster di Peta Misi` },
            { id: 'crack_safe', text: `Bobol brankas (Titik Kuning)` },
            { id: 'play_runner', text: `Main Cyber Run (Titik Biru)` },
            { id: 'ask_rider', text: 'Tanyakan tentang Kamen Rider' },
            { id: 'ask_sentai', text: 'Cari info tentang Super Sentai' },
            { id: 'ask_ultraman', text: 'Tanya soal Ultraman' },
            { id: 'ask_download', text: 'Tanyakan cara download' },
            { id: 'ask_hardsub', text: 'Tanyakan tentang format subtitle' },
            { id: 'ask_recommendation', text: 'Minta rekomendasi tontonan' },
            { id: 'ask_favorite', text: 'Tanyakan seri favorit Kaitou-kun' },
            { id: 'ask_about_blog', text: 'Tanya tentang blog Kaitou Fansub' },
            { id: 'ask_about_self', text: 'Tanya "siapa kamu?"' },
            { id: 'ask_kaiju', text: 'Tanyakan tentang Kaiju' },
            { id: 'ask_metalhero', text: 'Tanya soal genre Metal Hero' },
            { id: 'ask_encoder', text: 'Tanya tentang encoder H265' },
            { id: 'say_henshin', text: 'Katakan "Henshin!"' },
            { id: 'say_thankyou', text: 'Katakan "terima kasih" atau "makasih"' },
            { id: 'say_cool', text: 'Ucapkan kata "keren"' },
            { id: 'upload_image', text: 'Unggah sebuah gambar' },
            { id: 'upload_video', text: 'Unggah sebuah video' },
            { id: 'use_fullscreen', text: 'Gunakan mode layar penuh' },
            { id: 'use_kick_animation', text: 'Gunakan salah satu animasi tendangan' },
            { id: 'use_jump_animation', text: 'Gunakan salah satu animasi lompat' },
            { id: 'use_twirl_animation', text: 'Gunakan animasi berputar' },
            { id: 'use_punch_animation', text: 'Gunakan animasi pukulan' },
            { id: 'use_run_animation', text: 'Gunakan animasi lari' }
        ]
    };

// ============================================================
// ============================================================
// AUTO-LOAD 3D MODEL & KARAKTER DARI characters.json (FIXED ARRAY SYNC)
// ============================================================
if (typeof CONFIG !== 'undefined' && Array.isArray(CONFIG.CHARACTERS)) {
    fetch('https://cdn.jsdelivr.net/gh/USERGAS/my-blog-assets/characters.json')
        .then(res => res.json())
        .then(characterList => {
            if (Array.isArray(characterList)) {
                characterList.forEach(char => {
                    const existingIndex = CONFIG.CHARACTERS.findIndex(c => c.id === char.id);
                    const formattedChar = {
                        id: char.id,
                        name: char.name,
                        icon: char.icon,
                        modelSrc: char.modelSrc,
                        price: char.price || 0,
                        cameraTarget: char.cameraTarget || "0m 0.5m 0m",
                        isNew: char.isNew || false
                    };
                    if (existingIndex !== -1) {
                        CONFIG.CHARACTERS[existingIndex] = { ...CONFIG.CHARACTERS[existingIndex], ...formattedChar };
                    } else {
                        CONFIG.CHARACTERS.push(formattedChar);
                    }
                });
                if (typeof populateGarageList === 'function' && DOM?.hubPopup?.style.display === 'flex') {
                    populateGarageList();
                }
                console.log("✅ 3D Model & Karakter terbaru berhasil disinkronkan dari CDN!");
            }
        })
        .catch(err => {
            console.log("Info: Menggunakan karakter bawaan (offline/fallback):", err);
        });
}
// ============================================================

    // ================== ELEMEN DOM ==================
    const DOM = {
        chatbotContainer: document.getElementById("kaitou-chatbot-container"),
        chatInputArea: document.getElementById("kaitou-chat-input-area"),
        chatWindow: document.getElementById("kaitou-chat-window"),
        chatButton: document.getElementById("kaitou-chat-button"),
        closeBtn: document.getElementById("close-btn"),
        chatScrollArea: document.getElementById("kaitou-chat-scroll-area"),
        chatInput: document.getElementById("kaitou-chat-input"),
        sendBtn: document.getElementById("kaitou-send-btn"),
        viewModeBtn: document.getElementById("view-mode-btn"),
        exitViewModeBtn: document.getElementById("exit-view-mode-btn"),
        modelViewer: document.getElementById("kaitou-3d-viewer"),
        battleModelViewer: document.getElementById("kaitou-battle-viewer"),
        fullscreenBtn: document.getElementById("fullscreen-btn"),
        openSound: document.getElementById("kaitou-open-sound"),
        uploadBtn: document.getElementById("kaitou-upload-btn"),
        imageInput: document.getElementById("kaitou-image-input"),
        videoUploadBtn: document.getElementById("kaitou-video-upload-btn"),
        videoInput: document.getElementById("kaitou-video-input"),
        mediaIndicator: document.getElementById("kaitou-media-indicator"),
        mediaIndicatorText: document.getElementById("kaitou-media-indicator-text"),
        removeMediaBtn: document.getElementById("kaitou-remove-media-btn"),
        animationToggleBtn: document.getElementById("animation-toggle-btn"),
        animationControls: document.getElementById("kaitou-animation-controls"),
        missionToggleBtn: document.getElementById("mission-toggle-btn"),
        missionPanel: document.getElementById("kaitou-mission-panel"),
        missionList: document.getElementById("mission-list"),
        streakCounter: document.getElementById("streak-counter"),
        sfxMissionComplete: document.getElementById("sfx-mission-complete"),
        missionCountdownElem: document.getElementById("mission-reset-countdown"),
        coinAmountElem: document.getElementById("coin-amount"),
        coinBalanceButton: document.getElementById("kaitou-coin-balance"),
        hubPopup: document.getElementById("kaitou-hub-popup"),
        closeHubBtn: document.getElementById("close-hub-btn"),
        shopList: document.getElementById("kaitou-shop-list"),
        historyList: document.getElementById("history-list"),
        garageGrid: document.getElementById("garage-grid"),
        skinLoadingOverlay: document.getElementById("skin-loading-overlay"),
        skinLoadingTitle: document.getElementById("skin-loading-title"), // Ganti text title
        skinProgressBar: document.getElementById("skin-progress-bar"), // Bar Hijau
        skinProgressDetails: document.getElementById("skin-progress-details"),
        skinLoadingText: document.getElementById("skin-loading-text"),
        chatHeaderTitle: document.querySelector("#kaitou-chat-header > span"), // Judul Header buat ganti nama nanti
        hubTabs: document.querySelector(".hub-tabs"),
        hubPopupBox: document.getElementById("kaitou-hub-box"), 
        missionMapContainer: document.getElementById("kaitou-mission-map-container"),
        userRecoveryInput: document.getElementById("user-recovery-code"), // Kotak tampilkan kode
        copyRecoveryBtn: document.getElementById("copy-recovery-btn"),    // Tombol Salin
        inputRecoveryField: document.getElementById("input-recovery-code"), // Kotak tempel kode
        loadAccountBtn: document.getElementById("load-account-btn"),
        startupRecoveryInput: document.getElementById("startup-recovery-input"),
        startupLoadBtn: document.getElementById("startup-load-btn"),

        // BLASTER DOM
        blasterOverlay: document.getElementById("kaitou-blaster-overlay"),
        blasterModeBtn: document.getElementById("blaster-mode-btn"),
        closeBlasterBtn: document.getElementById("close-blaster-btn"),
        btnWhite: document.getElementById("btn-blaster-white"),
        btnBlack: document.getElementById("btn-blaster-black"),
        btnTrigger: document.getElementById("btn-blaster-trigger"),
        blasterComboText: document.getElementById("blaster-combo-text"),

        // AUDIO BLASTER
        sfxTring: document.getElementById("sfx-tring"),
        sfxStandbyWhite: document.getElementById("sfx-standby-white"),
        sfxStandbyBlack: document.getElementById("sfx-standby-black"),
        sfxStandbyMaster: document.getElementById("sfx-standby-master"),
        sfxBlastNormal: document.getElementById("sfx-blast-normal"),
        sfxBlastFinisher: document.getElementById("sfx-blast-finisher"),
        sfxHenshinDefault: document.getElementById("sfx-henshin-default"),
        sfxHenshinMaster: document.getElementById("sfx-henshin-master"),
        sfxError: document.getElementById("sfx-error"),

        // BATTLE DOM
        battleOverlay: document.getElementById("kaitou-battle-overlay"),
        battleBox: document.getElementById("battle-box"),
        battleMonsterImg: document.getElementById("battle-monster-img"),
        battlePlayerName: document.querySelector("#player-side .battle-name"), 
        battleLogArea: document.getElementById("battle-log-area"),
        battleResultOverlay: document.getElementById("battle-result-overlay"),
        battleResultText: document.getElementById("battle-result-text"),
        sfxAttack: document.getElementById("sfx-attack-swing"),
        sfxMonsterHit: document.getElementById("sfx-monster-hit"),
        battleActionBanner: document.getElementById("battle-action-banner"),
        monsterStanceIcon: document.getElementById("monster-stance-icon"),

        // SAFE GAME DOM
        safeOverlay: document.getElementById("kaitou-safe-overlay"),
        safeDial: document.getElementById("safe-dial"),
        closeSafeBtn: document.getElementById("close-safe-btn"),
        safeLights: [
            document.getElementById("safe-light-1"),
            document.getElementById("safe-light-2"),
            document.getElementById("safe-light-3")
        ],
        sfxSafeTick: document.getElementById("sfx-safe-tick"),
        sfxSafeClick: document.getElementById("sfx-safe-click"),
        sfxSafeOpen: document.getElementById("sfx-safe-open"),

        // RUNNER GAME DOM
        runnerOverlay: document.getElementById("kaitou-runner-overlay"),
        runnerMsgOverlay: document.getElementById("runner-msg-overlay"),
        runnerMsgTitle: document.getElementById("runner-msg-title"),
        runnerMsgDesc: document.getElementById("runner-msg-desc"),
        runnerStartBtn: document.getElementById("runner-start-btn"),
        runnerObjectsLayer: document.getElementById("runner-objects-layer"),
        runnerCoinCount: document.getElementById("runner-coin-count"),
        runnerDistanceBadge: document.getElementById("runner-distance-badge"),
        runnerCalloutBanner: document.getElementById("runner-callout-banner"),
        runnerCloseBtn: document.getElementById("runner-close-btn"),
        runnerLives: document.querySelector(".runner-lives"),
        runLeftBtn: document.getElementById("run-left-btn"),
        runRightBtn: document.getElementById("run-right-btn"),
        runJumpBtn: document.getElementById("run-jump-btn"),
        runSlideBtn: document.getElementById("run-slide-btn"),
        sfxCoinGet: document.getElementById("sfx-coin-get"),
        sfxCrash: document.getElementById("sfx-crash"),

        // MISC
        toast: document.getElementById("kaitou-toast-notification"),
        toastClose: document.getElementById("kaitou-toast-close"),
        playerHpBar: document.getElementById("player-hp-bar"),
        playerHpText: document.getElementById("player-hp-text"),
        enemyHpBar: document.getElementById("enemy-hp-bar"),
        enemyHpText: document.getElementById("enemy-hp-text"),
        specialMeterBar: document.getElementById("special-meter-bar"),
        usernamePopup: document.getElementById("kaitou-username-popup"),
        usernameInput: document.getElementById("kaitou-username-input"),
        saveUsernameBtn: document.getElementById("kaitou-save-username-btn"),
        rankDisplay: document.getElementById("kaitou-rank-display"),
        rankValue: document.getElementById("rank-value"),
        leaderboardPopup: document.getElementById("kaitou-leaderboard-popup"),
        closeLeaderboardBtn: document.getElementById("close-leaderboard-btn"),
        leaderboardListContainer: document.getElementById("leaderboard-list-container"),
        leaderboardTypeSelector: document.querySelector(".leaderboard-type-selector"),
        battleActionButtons: document.getElementById("battle-action-buttons")
    };

    // ================== STATE APLIKASI ==================
    let state = {
        currentFile: null,
        currentFilePreviewUrl: null,
        currentVideoThumbnailSrc: null,
        activeMonsterDot: null,
        chatHistory: [],
        userData: {},
        leaderboardData: { coins: [], fights: [] },
        currentMonsterHP: CONFIG.MONSTER_MAX_HP,
        playerHP: CONFIG.PLAYER_MAX_HP,
        superMeter: 0,
        isPlayerDodging: false,
        isGameTurn: "player",
        monsterStance: 'normal', // Bisa: 'normal', 'guard', 'charge'

        // Blaster State
        blasterWhiteActive: false,
        blasterBlackActive: false,

        // Safe Game State
        isSafeGameActive: false,
        safeCombination: [],
        safeCurrentLevel: 0,
        safeUnlockTimer: null,
        currentDialAngle: 0,
        lastTickAngle: 0,
        isDraggingDial: false,

        // Runner Game State
        isRunnerActive: false,
        runnerLane: 1, // 0: Left, 1: Center, 2: Right
        runnerCoins: 0,
        runnerLives: 1,
        runnerSpeed: 2000, 
        runnerTimer: null,
        runnerGameLoop: null
    };

    // ================== FUNGSI PEMBANTU (UTILITIES) ==================
    const getTodayString = () => new Date().toISOString().slice(0, 10);
    
    const fileToBase64 = (file) => new Promise((resolve, reject) => { 
        const reader = new FileReader(); 
        reader.readAsDataURL(file); 
        reader.onload = () => resolve(reader.result.split(',')[1]); 
        reader.onerror = error => reject(error); 
    });

    const generateVideoThumbnail = (file) => new Promise((resolve, reject) => { 
        const video = document.createElement('video'); 
        const objectUrl = URL.createObjectURL(file); 
        video.src = objectUrl; 
        video.muted = true; 
        video.onloadeddata = () => { video.currentTime = 1; }; 
        video.onseeked = () => { 
            const canvas = document.createElement('canvas'); 
            canvas.width = video.videoWidth; 
            canvas.height = video.videoHeight; 
            canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height); 
            URL.revokeObjectURL(objectUrl); 
            resolve(canvas.toDataURL('image/jpeg')); 
        }; 
        video.onerror = () => reject("Gagal memuat metadata video."); 
    });

    const playAnimation = (viewer, animationName, fallbackAnimation) => { 
        if (viewer?.availableAnimations.includes(animationName)) { 
            viewer.animationName = animationName; 
            viewer.play(); 
        } else if (fallbackAnimation) { 
            viewer.animationName = fallbackAnimation; 
            viewer.play(); 
        } 
    };

    const triggerVibration = (pattern) => {
        if (navigator.vibrate) {
            try { navigator.vibrate(pattern); } catch(e) {}
        }
    };

    const closeAllPanels = () => { 
        DOM.missionPanel.classList.remove("visible"); 
        DOM.animationControls.classList.remove("visible"); 
        DOM.hubPopup.style.display = 'none'; 
    };

    const preloadGameAudios = () => {
        const audios = [DOM.sfxSafeTick, DOM.sfxSafeClick, DOM.sfxSafeOpen, DOM.sfxAttack, DOM.sfxMonsterHit, DOM.sfxCoinGet, DOM.sfxCrash];
        audios.forEach(audio => {
            if(audio) {
                audio.load(); 
                audio.volume = 0.8; 
            }
        });
    };

    const formatMessage = (text) => text ? text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>").replace(/`(.*?)`/g, "<code>$1</code>").replace(/\n/g, "<br>") : "";
// --- BUFF MASTER FORM (2x KOIN) ---
    const getCoinMultiplier = () => {
        // Jika skin yang dipakai adalah master_form, koin x2. Jika tidak, x1.
        return state.userData.activeCharacter === 'master_form' ? 2 : 1;
    };
    // ================== LOGIKA INTI CHAT ==================
    const addMessageToChat = (role, text, mediaInfo = null, skipTypewriter = true) => { 
        const messageDiv = document.createElement("div"); 
        messageDiv.classList.add("chat-message", `${role}-message`); 
        let progressBarElem = null; 

        if (mediaInfo?.src) { 
            let mediaContainer; 
            if (mediaInfo.type.startsWith('image')) { 
                mediaContainer = document.createElement('img'); 
                mediaContainer.style.cssText = 'max-width:100%;border-radius:10px;margin-bottom:10px;'; 
                mediaContainer.src = mediaInfo.src; 
            } else if (mediaInfo.type.startsWith('video')) { 
                mediaContainer = document.createElement('div'); 
                mediaContainer.className = 'video-container-base'; 
                mediaContainer.innerHTML = `<img class="video-thumbnail-img" src="${mediaInfo.thumbnailSrc}"/><div class="video-play-icon">▶</div>`; 
                mediaContainer.onclick = () => { 
                    const videoPlayer = document.createElement('video'); 
                    videoPlayer.src = mediaInfo.src; 
                    videoPlayer.controls = true; 
                    videoPlayer.autoplay = true; 
                    videoPlayer.style.cssText = 'width:100%;display:block;'; 
                    mediaContainer.innerHTML = ''; 
                    mediaContainer.appendChild(videoPlayer); 
                    mediaContainer.style.cursor = 'default'; 
                    mediaContainer.onclick = null; 
                }; 
            } 
            if (mediaContainer) messageDiv.appendChild(mediaContainer); 
        } 

        if (role === 'user' && mediaInfo) { 
            const progressContainer = document.createElement('div'); 
            progressContainer.className = 'upload-progress-container'; 
            progressBarElem = document.createElement('div'); 
            progressBarElem.className = 'upload-progress-bar'; 
            progressContainer.appendChild(progressBarElem); 
            messageDiv.appendChild(progressContainer); 
        } 

        const textSpan = document.createElement("span"); 
        if (role === 'user' && text) { 
            textSpan.innerHTML = formatMessage(text); 
        } 

        if (role === "bot") { 
            if (DOM.battleOverlay.style.display !== 'flex') { 
                playAnimation(DOM.modelViewer, CONFIG.ANIMATION_NAME_TALK, CONFIG.ANIMATION_NAME_IDLE); 
            } 
            if (skipTypewriter || !text) {
                textSpan.innerHTML = formatMessage(text);
                messageDiv.appendChild(textSpan);
                DOM.chatScrollArea.appendChild(messageDiv);
                if (text && DOM.battleOverlay.style.display !== 'flex') {
                    clearTimeout(state.talkAnimTimer);
                    state.talkAnimTimer = setTimeout(() => {
                        if (DOM.battleOverlay.style.display !== 'flex') {
                            playAnimation(DOM.modelViewer, CONFIG.ANIMATION_NAME_IDLE);
                        }
                    }, 1200);
                }
            } else {
                const cursorSpan = document.createElement("span"); 
                cursorSpan.classList.add("typing-cursor"); 
                messageDiv.append(textSpan, cursorSpan); 
                DOM.chatScrollArea.appendChild(messageDiv); 
                
                let i = 0; 
                const typeWriter = () => { 
                    if (i < text.length) { 
                        textSpan.innerHTML = formatMessage(text.substring(0, i + 1)); 
                        i++; 
                        DOM.chatScrollArea.scrollTop = DOM.chatScrollArea.scrollHeight; 
                        setTimeout(typeWriter, 2); 
                    } else { 
                        textSpan.innerHTML = formatMessage(text); 
                        cursorSpan.remove(); 
                        if (DOM.battleOverlay.style.display !== 'flex') { 
                            playAnimation(DOM.modelViewer, CONFIG.ANIMATION_NAME_IDLE); 
                        } 
                    } 
                }; 
                typeWriter(); 
            }
        } else { 
            if (text || messageDiv.children.length > 0) { 
                messageDiv.appendChild(textSpan); 
                DOM.chatScrollArea.appendChild(messageDiv); 
            } 
        } 
        DOM.chatScrollArea.scrollTop = DOM.chatScrollArea.scrollHeight; 
        return { messageDiv, progressBarElem }; 
    };

    const renderOpeningChatBubbles = () => {
        if (state.introTimers && state.introTimers.length) {
            state.introTimers.forEach(t => clearTimeout(t));
        }
        state.introTimers = [];
        const bubbles = (state.introMessages && state.introMessages.length)
            ? state.introMessages
            : (state.chatHistory.length > 1 ? [state.chatHistory[1].parts[0].text] : []);
        bubbles.forEach((msgText, idx) => {
            const timerId = setTimeout(() => {
                addMessageToChat("bot", msgText, null, true);
            }, idx * 520);
            state.introTimers.push(timerId);
        });
    };

    const sendMessage = async () => { 
        const userInput = DOM.chatInput.value.trim(); 
        const fileToSend = state.currentFile; 
        
        if (userInput === "" && !fileToSend) return; 
        checkMissionCompletion(userInput);
        
        // ============================================================
        // 🛑 LOGIKA BATAS CHAT (LIMITER) - BARU
        // ============================================================
        const today = getTodayString(); // Ambil tanggal hari ini
        // Ambil data dari penyimpanan lokal
        let usageData = JSON.parse(localStorage.getItem('kaitouChatUsage')) || { date: today, count: 0 };

        // Jika tanggal beda (sudah ganti hari), reset hitungan jadi 0
        if (usageData.date !== today) {
            usageData = { date: today, count: 0 };
        }

        // CEK APAKAH SUDAH MELEBIHI LIMIT?
        if (usageData.count >= CONFIG.DAILY_CHAT_LIMIT) {
            // Tampilkan pesan user (biar seolah-olah terkirim)
            addMessageToChat("user", userInput);
            DOM.chatInput.value = ""; 
            resetInputs();

            // Balasan Bot Lokal (Tanpa Pakai API)
            setTimeout(() => {
                addMessageToChat("bot", "⚡ Maaf, energiku habis... Aku cuma bisa ngobrol 3x sehari. Balik lagi besok ya! (Atau mainkan game di atas 🎮)");
                
                // (Opsional) Mainkan animasi sedih/lelah jika ada
                // playAnimation(DOM.modelViewer, "Idle"); 
            }, 600);
            
            return; // ⛔ BERHENTI DI SINI (API TIDAK DIPANGGIL)
        }

        // JIKA BELUM LIMIT: Tambahkan hitungan
        usageData.count++;
        localStorage.setItem('kaitouChatUsage', JSON.stringify(usageData));
        // ============================================================
        let userMediaInfo = null; 
        if (fileToSend) { 
            userMediaInfo = { type: fileToSend.type, src: state.currentFilePreviewUrl, thumbnailSrc: state.currentVideoThumbnailSrc }; 
        } 
        const { progressBarElem } = addMessageToChat("user", userInput, userMediaInfo); 
        const sentFile = fileToSend; 
        DOM.chatInput.value = ""; 
        resetInputs(); 
        const botPlaceholder = addMessageToChat("bot", "").messageDiv; 
        try { 
            const parts = []; 
            if (userInput) parts.push({ text: userInput }); 
            if (sentFile) { 
                const base64Data = await fileToBase64(sentFile); 
                parts.push({ inline_data: { mime_type: sentFile.type, data: base64Data } }); 
            } 
            state.chatHistory.push({ role: "user", parts: parts }); 
            const requestBody = { contents: state.chatHistory }; 
            const tryApiRequest = async (keyIndex) => { 
                if (keyIndex >= CONFIG.API_KEYS.length) throw new Error("All API keys failed."); 
                const currentApiKey = CONFIG.API_KEYS[keyIndex]; 
                try { 
                    const data = await uploadWithProgress(requestBody, (percentage) => { 
                        if (progressBarElem) progressBarElem.style.width = percentage + '%'; 
                    }, currentApiKey); 
                    return data; 
                } catch (error) { 
                    console.error(`API Key #${keyIndex + 1} gagal:`, error.message); 
                    return tryApiRequest(keyIndex + 1); 
                } 
            }; 
            const data = await tryApiRequest(0); 
            if (progressBarElem) progressBarElem.parentElement.style.display = 'none'; 
            let botResponse = "Maaf, aku tidak mengerti. Bisa coba lagi?"; 
            if (data?.candidates?.[0]?.content?.parts?.[0]?.text) { 
                botResponse = data.candidates[0].content.parts[0].text; 
            } 
            botPlaceholder.remove(); 
            addMessageToChat("bot", botResponse); 
            state.chatHistory.push({ role: "model", parts: [{ text: botResponse }] }); 
        } catch (error) { 
            console.error("Semua percobaan API gagal:", error); 
            botPlaceholder.remove(); 
            addMessageToChat("bot", `Waduh, ada sedikit gangguan. Coba lagi nanti ya.`); 
        } 
    };

    const uploadWithProgress = (body, onProgress, apiKey) => new Promise((resolve, reject) => { 
        const xhr = new XMLHttpRequest(); 
        xhr.open("POST", `https://generativelanguage.googleapis.com/v1beta/models/${CONFIG.MODEL_NAME}:generateContent?key=${apiKey}`); 
        xhr.setRequestHeader("Content-Type", "application/json"); 
        xhr.upload.onprogress = (event) => { 
            if (event.lengthComputable) onProgress((event.loaded / event.total) * 100); 
        }; 
        xhr.onload = () => { 
            if (xhr.status >= 200 && xhr.status < 300) resolve(JSON.parse(xhr.responseText)); 
            else reject(new Error(`Server Error (${xhr.status}): ${xhr.responseText}`)); 
        }; 
        xhr.onerror = () => reject(new Error("Network Error")); 
        xhr.send(JSON.stringify(body)); 
    });

    const resetInputs = () => { 
        state.currentFile = null; 
        state.currentFilePreviewUrl = null; 
        state.currentVideoThumbnailSrc = null; 
        DOM.imageInput.value = ""; 
        DOM.videoInput.value = ""; 
        DOM.mediaIndicator.style.display = "none"; 
    };

    const handleFileInput = async (file) => { 
        if (!file) return; 
        resetInputs(); 
        const isImage = file.type.startsWith('image'); 
        const isVideo = file.type.startsWith('video'); 
        const maxSize = isImage ? CONFIG.MAX_IMAGE_SIZE_MB : CONFIG.MAX_VIDEO_SIZE_MB; 
        if (file.size > maxSize * 1024 * 1024) { 
            return alert(`Ukuran file terlalu besar! Maksimum ${maxSize} MB.`); 
        } 
        state.currentFile = file; 
        state.currentFilePreviewUrl = URL.createObjectURL(file); 
        if (isVideo) { 
            try { 
                state.currentVideoThumbnailSrc = await generateVideoThumbnail(file); 
            } catch (error) { 
                alert("Gagal memproses file video. Coba file lain."); 
                console.error(error); 
                resetInputs(); 
                return; 
            } 
        } 
        DOM.mediaIndicatorText.textContent = isImage ? 'Gambar terpilih!' : 'Video siap!'; 
        DOM.mediaIndicator.style.display = 'flex'; 
        DOM.chatInput.focus(); 
        if (isImage) checkMissionCompletion(null, 'upload_image'); 
        if (isVideo) checkMissionCompletion(null, 'upload_video'); 
    };

    // ================== LOGIKA PENGGUNA & INISIALISASI ==================
const toggleChatWindow = () => {
        // Cek username dulu
        if (!state.userData.username) {
            DOM.chatWindow.classList.add("visible");
            DOM.usernamePopup.style.display = 'flex';
            DOM.usernameInput.focus();
            return;
        }

        const isVisible = DOM.chatWindow.classList.toggle("visible");
        
        if (isVisible) {
            // === SAAT DIBUKA (BANGUN!) ===
            
            // 1. Play Audio Buka
            DOM.openSound?.play().catch(e => console.log("Audio play failed:", e));
            
            // 2. Preload Audio Game (Jaga-jaga mau main)
            preloadGameAudios();

            // 3. Logika Tampilan Model
            if (state.isRunnerActive) {
                attachModelToRunner();
            } else if (DOM.battleOverlay.style.display === 'flex' || state.isSafeGameActive) {
                DOM.modelViewer.style.visibility = "hidden"; 
            } else {
                DOM.modelViewer.style.visibility = "visible"; 
                resetModelPosition();
                
                // [OPTIMASI] NYALAKAN LAGI ANIMASI
                DOM.modelViewer.play(); 
            }

            // 4. Render Chat Awal satu per satu (bentuk bubble chat) jika kosong
            if (DOM.chatScrollArea.children.length === 0 && state.chatHistory.length > 1) {
                renderOpeningChatBubbles();
            }

        } else {
            // === SAAT DITUTUP (TIDUR!) ===
            
            // [OPTIMASI] MATIKAN ANIMASI TOTAL (HEMAT BATERAI)
            DOM.modelViewer.pause();
            
            // Tutup panel-panel lain biar rapi pas dibuka lagi
            closeAllPanels();
        }
    };

    const attachModelToRunner = () => {
        let viewport3D = document.getElementById('runner-3d-viewport');
        if (!viewport3D) {
            viewport3D = DOM.runnerOverlay.querySelector('.runner-player-wrapper');
            if (!viewport3D) {
                viewport3D = document.createElement('div');
                viewport3D.className = 'runner-player-wrapper';
                DOM.runnerOverlay.querySelector('#runner-game-container').appendChild(viewport3D);
            }
        }
        DOM.modelViewer.style.visibility = "visible";
        window.Kaitou3D?.exec(engine => {
            engine.onRunnerEventCallback = handleRunnerEngineEvent;
            engine.setMode('runner', viewport3D);
        });
    };

    const resetModelPosition = () => {
        DOM.modelViewer.style.visibility = "visible";
        window.Kaitou3D?.exec(engine => {
            engine.stopRunnerGame();
            engine.setMode('chat');
        });
        const wrapper = DOM.runnerOverlay.querySelector('.runner-player-wrapper');
        if (wrapper) wrapper.remove();
    };

// ============================================================
    // FUNGSI SYNC DATA (UPDATE: HANYA KIRIM JIKA SUDAH ISI USERNAME!)
    // ============================================================
    const syncUserDataToServer = () => { 
        try { 
            // ⛔ CEGAH SPAM SPREADSHEET: Jangan kirim ke server jika user belum menulis Username!
            if (!state.userData || !state.userData.username || state.userData.username.trim() === "") {
                return;
            }

            if (state.userData.lastLoginDate) { 
                let userId = localStorage.getItem('kaitouVisitorId'); 
                if (!userId) { 
                    userId = 'user-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9); 
                    localStorage.setItem('kaitouVisitorId', userId); 
                } 
                
                const missionsCompleted = state.userData.dailyMissions.filter(m => m.completed).length; 
                const realActiveChar = state.userData.activeCharacter || 'kaitou';
                const unlockedStr = JSON.stringify(state.userData.unlockedCharacters || ['kaitou']);
                const historyStr = localStorage.getItem('kaitouRedeemedCodes') || '[]';

                const url = `${CONFIG.APPS_SCRIPT_URL}?action=sync_user_data` +
                            `&userId=${encodeURIComponent(userId)}` +
                            `&username=${encodeURIComponent(state.userData.username.trim())}` +
                            `&streak=${state.userData.dayStreak || 0}` +
                            `&missions=${missionsCompleted}` +
                            `&coins=${state.userData.coins || 0}` +
                            `&fights=${state.userData.fightsWon || 0}` +
                            `&unlockedChars=${encodeURIComponent(unlockedStr)}` + 
                            `&activeChar=${encodeURIComponent(realActiveChar)}` +
                            `&history=${encodeURIComponent(historyStr)}`;

                fetch(url).then(response => response.json()).then(data => { 
                    if (data.status === 'error') { console.error(`Error GAS: ${data.message}`); } 
                }).catch(err => { console.error(`Gagal sync: ${err.toString()}`); }); 
            } 
        } catch (err) { console.error(`Error sync: ${err.toString()}`); } 
    };
    const saveUserData = () => { try { localStorage.setItem('kaitouUserData', JSON.stringify(state.userData)); syncUserDataToServer(); } catch (e) { console.error("Gagal menyimpan data ke localStorage:", e); } };
    const updateCoinDisplay = () => { if (DOM.coinAmountElem) DOM.coinAmountElem.textContent = state.userData.coins || 0; };
    const generateNewMissions = () => [...CONFIG.FULL_MISSIONS_LIST].sort(() => 0.5 - Math.random()).slice(0, CONFIG.DAILY_MISSION_COUNT).map(m => ({ ...m, completed: false }));

    const initializeUserData = () => { 
        let storedData = null; 
        try { storedData = JSON.parse(localStorage.getItem('kaitouUserData')); } catch (e) { console.error("Gagal membaca data:", e); } 
        const today = getTodayString(); 
        
        if (!storedData) { 
            state.userData = { username: null, lastLoginDate: today, dayStreak: 1, dailyMissions: generateNewMissions(), coins: 0, unlockedCharacters: ['kaitou'], 
                activeCharacter: 'kaitou', lastMonsterSpawn: 0, fightsWon: 0 }; 
        } else { 
            state.userData = storedData; 
            const yesterday = new Date(); 
            yesterday.setDate(yesterday.getDate() - 1); 
            const yesterdayString = yesterday.toISOString().slice(0, 10); 
            
            if(!state.userData.unlockedCharacters) state.userData.unlockedCharacters = ['kaitou'];
            if(!state.userData.activeCharacter) state.userData.activeCharacter = 'kaitou';
            if (state.userData.lastLoginDate !== today) { 
                if (state.userData.lastLoginDate === yesterdayString) { 
                    state.userData.dayStreak = (state.userData.dayStreak || 0) + 1; 
                } else { 
                    state.userData.dayStreak = 1; 
                } 
                state.userData.dailyMissions = generateNewMissions(); 
            } 
            if (typeof state.userData.coins === 'undefined') state.userData.coins = 0; 
            if (typeof state.userData.fightsWon === 'undefined') state.userData.fightsWon = 0; 
            if (typeof state.userData.lastMonsterSpawn === 'undefined') state.userData.lastMonsterSpawn = 0; 
            if (typeof state.userData.username === 'undefined') state.userData.username = null; 
        } 
        finishInitialization(); 
    };

    const finishInitialization = () => { 
        initializeChatHistory(state.userData.username); 
        state.userData.lastLoginDate = getTodayString(); 
        applyCharacterMode(state.userData.activeCharacter);
        updateMissionPanelUI(); 
        updateCoinDisplay(); 
        checkNewArrivals();

        // HANYA tampilkan radar, spawn dot misi, dan sync ke Spreadsheet JIKA user sudah punya Username!
        if (state.userData.username) { 
            DOM.missionMapContainer.classList.add('visible'); 
            if (DOM.blasterModeBtn) DOM.blasterModeBtn.classList.add('visible'); 
            const orbitBtn = document.getElementById('orbit-mode-btn');
            if (orbitBtn) orbitBtn.classList.add('visible');

            const now = Date.now(); 
            const spawnInterval = 1 * 60 * 1000; 
            const existingDots = DOM.missionMapContainer.querySelectorAll('.monster-dot, .yellow-dot, .blue-dot').length;
            if (existingDots === 0 || (now - (state.userData.lastMonsterSpawn || 0) > spawnInterval)) { 
                spawnMonsters(); 
                state.userData.lastMonsterSpawn = now; 
            } 
            updateMapAlert(); 
            saveUserData(); 
            fetchUserRankAndLeaderboard(); 
            fetchUserDataOnStartup();
        } 
    };

    const fetchUserDataOnStartup = async () => {
        const userId = localStorage.getItem("kaitouVisitorId");
        if (!userId || !state.userData.username) return;
        try {
            const response = await fetch(`${CONFIG.APPS_SCRIPT_URL}?action=get_user_data&userId=${encodeURIComponent(userId)}`);
            const data = await response.json();
            if (data.status === 'success') {
                if (data.coins !== undefined) state.userData.coins = parseInt(data.coins) || 0;
                if (data.streak !== undefined) state.userData.dayStreak = parseInt(data.streak) || 1;
                if (data.fights !== undefined) state.userData.fightsWon = parseInt(data.fights) || 0;
                
                const isCharChanged = data.activeCharacter && data.activeCharacter !== state.userData.activeCharacter;
                if (data.activeCharacter) state.userData.activeCharacter = data.activeCharacter;
                
                if (data.unlockedCharacters) {
                    state.userData.unlockedCharacters = typeof data.unlockedCharacters === 'string' 
                        ? JSON.parse(data.unlockedCharacters) 
                        : data.unlockedCharacters;
                }
                if (data.history) {
                    localStorage.setItem("kaitouRedeemedCodes", data.history);
                }
                localStorage.setItem("kaitouUserData", JSON.stringify(state.userData));
                updateCoinDisplay();

                if (isCharChanged) {
                    applyCharacterMode(state.userData.activeCharacter);
                }
            }
        } catch (err) {
            console.log("Auto-fetch error:", err);
        }
    };

    const initializeChatHistory = (username) => {
        const finalUsername = username || 'Sobat'; 
        
        // [FIX] AMBIL DATA KARAKTER YANG SEDANG AKTIF
        const activeID = state.userData.activeCharacter || 'kaitou';
        // Cari data di CONFIG, kalau tidak ketemu default ke index 0 (Kaitou)
        const activeChar = CONFIG.CHARACTERS.find(c => c.id === activeID) || CONFIG.CHARACTERS[0];
        const charName = activeChar.name;

        // Setup Prompt AI sesuai karakter
        const systemPrompt = `Mulai sekarang, kamu adalah '${charName}', asisten AI yang ceria, ramah, dan keren dari blog Kaitou Fansub. Misimu adalah membantu pengunjung dan membuat mereka betah. Kamu sangat menyukai Tokusatsu. --- PENTING --- Pengguna yang sedang berbicara denganmu saat ini bernama **${finalUsername}**. Sapa dia dengan namanya sesekali agar terasa lebih akrab. --- Aturan lain: berikan jawaban sopan soal link download, jelaskan soal H265 dan Hardsub jadi tidak sembarang perangkat bisa memutarnya terutama TV atau Laptop, untuk tutorial cara download bisa tunjukkan link ini https://kaitoufansub.blogspot.com/p/tutorial-download.html, dan ajak follow media sosial.`; 
        
        // Setup Pesan Intro Terpisah (Muncul Satu per Satu Tanpa Typewriter)
        state.introMessages = [
            `Halo, **${finalUsername}**! 👋 Aku **${charName}**, partnermu di blog ini!`,
            `Senang bertemu denganmu! Aku bukan sekadar asisten biasa, lho. Kamu bisa mendapatkan **koin** dan hadiah dengan berinteraksi denganku.`,
            `**Ini yang bisa kamu lakukan:**\n*   **🏆 Misi Harian:** Klik ikon piala di atas untuk melihat misimu hari ini. Selesaikan untuk dapat koin & jaga **Day Streak** 🔥 kamu!\n*   **👾 Lawan Monster (Titik Merah):** Waspada! Radar di pojok bisa mendeteksi monster.\n*   **🔐 Bobol Brankas (Titik Kuning):** Temukan kode rahasia dengan pendengaranmu.\n*   **🏃 Cyber Run (Titik Biru):** Lari dan kumpulkan koin di dunia cyber!`,
            `*   **🪐 Mode Orbit (Ikon Planet):** Terbang ke luar angkasa untuk **menjelajah dunia** di Multiverse atau **hancurkan dunia mereka**!\n*   **👁️ Mode Pameran:** Klik ikon mata di atas untuk menyembunyikan chat dan melihat kostumku lebih jelas!\n*   **🔑 Tukar Hadiah:** Kumpulkan koinmu dan tukar dengan **Kode Akses Link Download Tanpa Iklan** di User Hub (ikon koin 🪙).`
        ];

        state.chatHistory = [ 
            {role: "user", parts: [{text: systemPrompt}]}, 
            {role: "model", parts: [{text: state.introMessages.join("\n\n")}]} 
        ]; 
    };

    const fetchUserRankAndLeaderboard = async () => { try { const response = await fetch(`${CONFIG.APPS_SCRIPT_URL}?action=get_leaderboard&type=coins`); const data = await response.json(); if (data.status !== 'success' || !data.leaderboard) { throw new Error('Gagal mengambil data peringkat'); } state.leaderboardData.coins = data.leaderboard; const myUsername = state.userData.username; const myRankIndex = data.leaderboard.findIndex(p => p.username === myUsername); const myRank = (myRankIndex !== -1) ? myRankIndex + 1 : '10+'; updateRankDisplay(myRank); } catch (error) { console.error("Gagal mengambil peringkat:", error); DOM.rankDisplay.classList.remove('visible'); } };
    const updateRankDisplay = (rank) => { if (!rank) return; DOM.rankValue.textContent = `#${rank}`; DOM.rankDisplay.classList.add('visible'); };
    const displayFullLeaderboard = async (type = 'coins') => { DOM.leaderboardListContainer.innerHTML = `<p id="leaderboard-message">Memuat papan skor...</p>`; DOM.leaderboardPopup.style.display = 'flex'; DOM.leaderboardTypeSelector.querySelectorAll('.leaderboard-type-btn').forEach(btn => { btn.classList.toggle('active', btn.dataset.leaderboardType === type); }); try { if (state.leaderboardData[type].length === 0) { const response = await fetch(`${CONFIG.APPS_SCRIPT_URL}?action=get_leaderboard&type=${type}`); const data = await response.json(); if (data.status === 'success') { state.leaderboardData[type] = data.leaderboard; } else { throw new Error(data.message); } } const leaderboard = state.leaderboardData[type]; if (leaderboard.length === 0) { DOM.leaderboardListContainer.innerHTML = `<p id="leaderboard-message">Belum ada data. Jadilah yang pertama!</p>`; return; } const list = document.createElement('ol'); list.id = 'full-leaderboard-list'; const scoreIcon = type === 'coins' ? '🪙' : '⚔️'; leaderboard.forEach(player => { const li = document.createElement('li'); li.innerHTML = `\n <span class="leaderboard-name">${player.username}</span>\n <span class="leaderboard-score">${player.score.toLocaleString("id-ID")} <span class="score-icon">${scoreIcon}</span></span>\n `; list.appendChild(li); }); DOM.leaderboardListContainer.innerHTML = ''; DOM.leaderboardListContainer.appendChild(list); } catch (error) { DOM.leaderboardListContainer.innerHTML = `<p id="leaderboard-message">Gagal memuat papan skor. Coba lagi nanti.</p>`; console.error('Leaderboard fetch error:', error); } };

    const updateMissionPanelUI = () => { 
        DOM.streakCounter.textContent = `🔥 Day Streak: ${state.userData.dayStreak || 0}`; 
        DOM.missionList.innerHTML = ''; 
        if (state.userData.dailyMissions) { 
            state.userData.dailyMissions.forEach(mission => { 
                const li = document.createElement('li'); 
                li.textContent = mission.text; 
                if (mission.completed) li.classList.add('completed'); 
                DOM.missionList.appendChild(li); 
            }); 
        } 
    };

    const checkMissionCompletion = (userInput = null, actionType = null) => { 
        if (!state.userData.dailyMissions) return; 
        const missionsToComplete = state.userData.dailyMissions.filter(m => !m.completed); 
        if (missionsToComplete.length === 0) return; 
        
        let missionAccomplished = false; 
        const lowerInput = userInput ? userInput.toLowerCase() : ''; 
        
        for (const mission of missionsToComplete) { 
            let currentMissionDone = false; 
            const check = (keywords) => keywords.some(kw => lowerInput.includes(kw));
            
            switch (mission.id) {
                case 'beat_monster': if (actionType === 'beat_monster') currentMissionDone = true; break;
                case 'crack_safe': if (actionType === 'crack_safe') currentMissionDone = true; break;
                case 'play_runner': if (actionType === 'play_runner') currentMissionDone = true; break;
                case 'ask_rider': if (check(['kamen rider'])) currentMissionDone = true; break;
                // ... (sisanya sama)
                case 'ask_sentai': if (check(['sentai'])) currentMissionDone = true; break;
                case 'ask_ultraman': if (check(['ultraman'])) currentMissionDone = true; break;
                case 'ask_download': if (check(['download', 'link'])) currentMissionDone = true; break;
                case 'ask_hardsub': if (check(['hardsub', 'subtitle'])) currentMissionDone = true; break;
                case 'ask_recommendation': if (check(['rekomendasi'])) currentMissionDone = true; break;
                case 'ask_favorite': if (check(['favorit', 'suka'])) currentMissionDone = true; break;
                case 'ask_about_blog': if (check(['blog ini', 'fansub ini', 'kaitou fansub', 'kaito fansub'])) currentMissionDone = true; break;
                case 'ask_about_self': if (check(['siapa kamu', 'kamu adalah'])) currentMissionDone = true; break;
                case 'ask_kaiju': if (check(['kaiju'])) currentMissionDone = true; break;
                case 'ask_metalhero': if (check(['metal hero'])) currentMissionDone = true; break;
                case 'ask_encoder': if (check(['encoder', 'h265'])) currentMissionDone = true; break;
                case 'say_henshin': if (check(['henshin'])) currentMissionDone = true; break;
                case 'say_thankyou': if (check(['terima kasih', 'makasih', 'thx', 'tq'])) currentMissionDone = true; break;
                case 'say_cool': if (check(['keren'])) currentMissionDone = true; break;
                case 'upload_image': if (actionType === 'upload_image') currentMissionDone = true; break;
                case 'upload_video': if (actionType === 'upload_video') currentMissionDone = true; break;
                case 'use_fullscreen': if (actionType === 'use_fullscreen') currentMissionDone = true; break;
                case 'use_kick_animation': if (actionType === 'animation_kick') currentMissionDone = true; break;
                case 'use_jump_animation': if (actionType === 'animation_jump') currentMissionDone = true; break;
                case 'use_twirl_animation': if (actionType === 'animation_twirl') currentMissionDone = true; break;
                case 'use_punch_animation': if (actionType === 'animation_punch') currentMissionDone = true; break;
                case 'use_run_animation': if (actionType === 'animation_run') currentMissionDone = true; break;
            }
            if (currentMissionDone) { mission.completed = true; missionAccomplished = true; break; } 
        } 
        
        if (missionAccomplished) { 
            // Buff Misi
            const earnedCoins = CONFIG.COINS_PER_MISSION * getCoinMultiplier();
            state.userData.coins += earnedCoins; 
            
            updateCoinDisplay(); 
            DOM.sfxMissionComplete?.play().catch(e => console.error("SFX Error:", e)); 
            triggerVibration([100, 50, 100]);
            
            let missionMessage = `✨ Misi selesai! Kamu mendapatkan ${earnedCoins} Koin!`; 
            if (getCoinMultiplier() > 1) missionMessage += ` (Buff Master Form 2x Aktif!)`; // Info text

            if (state.userData.dailyMissions.every(m => m.completed)) missionMessage = `🏆 Hebat! Semua misi harian selesai!`; 
            
            addMessageToChat('bot', missionMessage); 
            saveUserData(); 
            updateMissionPanelUI(); 
        }
    };

    const updateMapAlert = () => { 
        let alertIcon = DOM.missionMapContainer.querySelector('#mission-map-alert'); 
        if (!alertIcon) { 
            alertIcon = document.createElement('div'); 
            alertIcon.id = 'mission-map-alert'; 
            alertIcon.textContent = '!'; 
            DOM.missionMapContainer.appendChild(alertIcon); 
        } 
        const totalDots = DOM.missionMapContainer.querySelectorAll('.monster-dot, .yellow-dot, .blue-dot').length; 
        alertIcon.classList.toggle('visible', totalDots > 0); 
    };

    const spawnMonsters = () => { 
        DOM.missionMapContainer.innerHTML = ''; 
        // Gunakan fallback 120px jika jendela masih dalam proses animasi buka (mencegah nilai 0px di pojok kiri atas!)
        const mapW = (DOM.missionMapContainer.clientWidth > 20 ? DOM.missionMapContainer.clientWidth : 120) - 18;
        const mapH = (DOM.missionMapContainer.clientHeight > 20 ? DOM.missionMapContainer.clientHeight : 120) - 18;
        const randPos = (max) => Math.floor(4 + Math.random() * Math.max(max - 4, 80));

        // 1. Monster (Red)
        const monsterCount = Math.floor(Math.random() * 3) + 1; 
        for (let i = 0; i < monsterCount; i++) { 
            const dot = document.createElement('div'); dot.className = 'monster-dot'; 
            dot.style.left = `${randPos(mapW)}px`; 
            dot.style.top = `${randPos(mapH)}px`; 
            dot.addEventListener('click', (e) => { e.stopPropagation(); state.activeMonsterDot = dot; startBattle(); }); 
            DOM.missionMapContainer.appendChild(dot); 
        } 
        
        // 2. Safe (Yellow)
        if(Math.random() > 0.5) {
             const yellowDot = document.createElement('div'); yellowDot.className = 'yellow-dot';
             yellowDot.style.left = `${randPos(mapW)}px`; 
             yellowDot.style.top = `${randPos(mapH)}px`;
             yellowDot.addEventListener('click', (e) => { e.stopPropagation(); state.activeMonsterDot = yellowDot; startSafeGame(); });
             DOM.missionMapContainer.appendChild(yellowDot);
        }

        // 3. Runner (Blue)
        if(Math.random() > 0.4) {
             const blueDot = document.createElement('div'); 
             blueDot.className = 'blue-dot'; 
             blueDot.style.width = "12px"; blueDot.style.height = "12px"; blueDot.style.backgroundColor = "#3498db";
             blueDot.style.borderRadius = "50%"; blueDot.style.border = "2px solid white";
             blueDot.style.position = "absolute"; blueDot.style.boxShadow = "0 0 10px #3498db";
             blueDot.style.animation = "pulse-blue 1.5s infinite";
             blueDot.style.left = `${randPos(mapW)}px`; 
             blueDot.style.top = `${randPos(mapH)}px`;
             blueDot.addEventListener('click', (e) => { e.stopPropagation(); state.activeMonsterDot = blueDot; startRunnerGame(); });
             DOM.missionMapContainer.appendChild(blueDot);
        }
        updateMapAlert(); 
    };

    // ================== GAME RUNNER 3D (FULL 3D ENDLESS RUNNER - SUBWAY SURFERS STYLE) ==================
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;
    let isPointerDownRunner = false;
    let calloutBannerTimer = null;

    const showRunnerCallout = (text, colorHex = '#00eaff') => {
        const banner = DOM.runnerCalloutBanner || document.getElementById('runner-callout-banner');
        if (!banner) return;
        banner.textContent = text;
        banner.style.borderColor = colorHex;
        banner.style.color = colorHex;
        banner.style.boxShadow = `0 0 18px ${colorHex}66`;
        banner.classList.add('visible');
        if (calloutBannerTimer) clearTimeout(calloutBannerTimer);
        calloutBannerTimer = setTimeout(() => {
            banner.classList.remove('visible');
        }, 750);
    };

    const startRunnerGame = () => {
        state.isRunnerActive = true;
        state.runnerLane = 1;
        state.runnerCoins = 0;
        state.runnerLives = 1;

        preloadGameAudios();

        DOM.runnerOverlay.style.display = 'block';
        DOM.runnerMsgOverlay.style.display = 'flex';
        DOM.runnerMsgTitle.textContent = "CYBER RUN 3D";
        DOM.runnerMsgDesc.textContent = "Endless Mode • 1 Kesempatan — Kumpulkan koin tanpa batas!";
        if (DOM.runnerStartBtn) DOM.runnerStartBtn.textContent = "MULAI LARI! 🚀";
        if (DOM.runnerObjectsLayer) DOM.runnerObjectsLayer.innerHTML = '';
        if (DOM.runnerCoinCount) DOM.runnerCoinCount.textContent = '0';
        const distEl = DOM.runnerDistanceBadge || document.getElementById('runner-distance-badge');
        if (distEl) distEl.textContent = '⚡ 0m';
        updateRunnerLivesUI();

        attachModelToRunner();
    };

    const runGameLoop = () => {
        state.isRunnerActive = true;
        state.runnerCoins = 0;
        state.runnerLives = 1;
        if (DOM.runnerCoinCount) DOM.runnerCoinCount.textContent = '0';
        const distEl = DOM.runnerDistanceBadge || document.getElementById('runner-distance-badge');
        if (distEl) distEl.textContent = '⚡ 0m';
        updateRunnerLivesUI();

        DOM.runnerMsgOverlay.style.display = 'none';
        showRunnerCallout('🚀 GO! KUMPULKAN KOIN SEBANYAKNYA!', '#00eaff');

        window.Kaitou3D?.exec(engine => {
            engine.onRunnerEventCallback = handleRunnerEngineEvent;
            engine.startRunnerGame();
        });
    };

    const moveRunner = (action) => {
        if (!state.isRunnerActive) return;
        DOM.modelViewer.play();

        if (action === 'left') {
            window.Kaitou3D?.exec(engine => engine.runnerAction('left'));
        } else if (action === 'right') {
            window.Kaitou3D?.exec(engine => engine.runnerAction('right'));
        } else if (action === 'jump') {
            if (DOM.sfxAttack) { DOM.sfxAttack.currentTime = 0; DOM.sfxAttack.play().catch(()=>{}); }
            showRunnerCallout('⬆️ JUMP!', '#00eaff');
            window.Kaitou3D?.exec(engine => engine.runnerAction('jump'));
        } else if (action === 'slide') {
            if (DOM.sfxAttack) { DOM.sfxAttack.currentTime = 0; DOM.sfxAttack.play().catch(()=>{}); }
            showRunnerCallout('⬇️ SLIDE!', '#ff9100');
            window.Kaitou3D?.exec(engine => engine.runnerAction('slide'));
        }
    };

    const updatePlayerLane = () => {};

    const handleRunnerEngineEvent = (data) => {
        if (!data || !state.isRunnerActive) return;

        if (typeof data.coins === 'number') {
            state.runnerCoins = data.coins;
            if (DOM.runnerCoinCount) DOM.runnerCoinCount.textContent = state.runnerCoins;
        }
        if (typeof data.lives === 'number') {
            state.runnerLives = data.lives;
            updateRunnerLivesUI();
        }
        if (typeof data.distance === 'number') {
            const distEl = DOM.runnerDistanceBadge || document.getElementById('runner-distance-badge');
            if (distEl) distEl.textContent = `⚡ ${data.distance}m`;
        }

        if (data.event === 'coin') {
            if (DOM.sfxCoinGet) { DOM.sfxCoinGet.currentTime = 0; DOM.sfxCoinGet.play().catch(()=>{}); }
            triggerVibration(45);
            showRunnerCallout(`🪙 +1 KOIN (${state.runnerCoins})`, '#ffd700');
        } else if (data.event === 'magnet') {
            if (DOM.sfxTring) { DOM.sfxTring.currentTime = 0; DOM.sfxTring.play().catch(()=>{}); }
            triggerVibration([60, 40, 80]);
            showRunnerCallout('💎 MAGNET AKTIF! TARIK SEMUA KOIN!', '#e040fb');
        } else if (data.event === 'hit') {
            if (DOM.sfxCrash) { DOM.sfxCrash.currentTime = 0; DOM.sfxCrash.play().catch(()=>{}); }
            triggerVibration(350);

            if (data.obstacleType === 'low') {
                showRunnerCallout('💥 AWAS PALANG BAWAH! (SWIPE ATAS ⬆️)', '#ff1744');
            } else if (data.obstacleType === 'high') {
                showRunnerCallout('💥 AWAS LASER ATAS! (SWIPE BAWAH ⬇️)', '#ff9100');
            } else {
                showRunnerCallout('💥 TABRAKAN! PINDAH JALUR ⬅️➡️', '#ff1744');
            }

            const flash = document.getElementById('runner-flash-overlay');
            if (flash) {
                flash.style.opacity = '0.65';
                setTimeout(() => { flash.style.opacity = '0'; }, 140);
            }

            const container = document.getElementById('runner-game-container');
            if (container) {
                container.style.transform = "translateX(10px)";
                setTimeout(() => { container.style.transform = "translateX(-10px)"; }, 50);
                setTimeout(() => { container.style.transform = "none"; }, 110);
            }
        } else if (data.event === 'win') {
            setTimeout(() => endRunnerGame(true), 380);
        } else if (data.event === 'gameover') {
            setTimeout(() => endRunnerGame(false), 450);
        }
    };

    const updateRunnerLivesUI = () => {
        let hearts = "";
        for (let i = 0; i < Math.max(0, state.runnerLives); i++) hearts += "❤";
        if (DOM.runnerLives) DOM.runnerLives.textContent = hearts || "💀";
    };

    const closeRunnerGameManual = () => {
        state.isRunnerActive = false;
        if (state.runnerTimer) clearTimeout(state.runnerTimer);
        window.Kaitou3D?.exec(engine => engine.stopRunnerGame());
        DOM.runnerOverlay.style.display = 'none';
        resetModelPosition();
        updateMapAlert();
    };

    const endRunnerGame = (isWin) => {
        state.isRunnerActive = false;
        if (state.runnerTimer) clearTimeout(state.runnerTimer);
        window.Kaitou3D?.exec(engine => engine.stopRunnerGame());

        if (state.activeMonsterDot) {
            state.activeMonsterDot.remove();
            state.activeMonsterDot = null;
        }

        DOM.runnerOverlay.style.display = 'none';
        resetModelPosition();
        updateMapAlert();

        const collected = state.runnerCoins || 0;
        if (isWin || collected > 0) {
            const baseCoins = collected > 0 ? collected : CONFIG.COINS_PER_RUN;
            const finalCoins = baseCoins * getCoinMultiplier();
            state.userData.coins += finalCoins;
            updateCoinDisplay();
            saveUserData();
            checkMissionCompletion(null, 'play_runner');
            if (DOM.sfxMissionComplete) { DOM.sfxMissionComplete.currentTime = 0; DOM.sfxMissionComplete.play().catch(()=>{}); }

            let msg = `🏃‍♂️ Cyber Run 3D Selesai! Kamu mengumpulkan ${finalCoins} Koin!`;
            if (getCoinMultiplier() > 1) msg += ` (Buff Master Aktif!)`;

            addMessageToChat('bot', msg);
            triggerVibration([100, 50, 100, 50, 100]);
        } else {
            addMessageToChat('bot', `💥 Awas nabrak rintangan! Cyber Run 3D selesai dengan 0 Koin.`);
        }
    };

    const setupRunnerControls = () => {
        if (DOM.runnerStartBtn) DOM.runnerStartBtn.addEventListener('click', runGameLoop);
        if (DOM.runnerCloseBtn) DOM.runnerCloseBtn.addEventListener('click', closeRunnerGameManual);

        const bindDpadBtn = (btn, action) => {
            if (!btn) return;
            btn.addEventListener('pointerdown', (e) => {
                e.preventDefault();
                e.stopPropagation();
                moveRunner(action);
            });
        };
        bindDpadBtn(DOM.runLeftBtn, 'left');
        bindDpadBtn(DOM.runRightBtn, 'right');
        bindDpadBtn(DOM.runJumpBtn, 'jump');
        bindDpadBtn(DOM.runSlideBtn, 'slide');

        window.addEventListener('keydown', (e) => {
            if (!state.isRunnerActive || DOM.runnerMsgOverlay.style.display === 'flex') return;
            if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); moveRunner('left'); }
            else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); moveRunner('right'); }
            else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') { e.preventDefault(); moveRunner('jump'); }
            else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); moveRunner('slide'); }
        });

        const runnerContainer = document.getElementById('runner-game-container');
        if (!runnerContainer) return;

        runnerContainer.addEventListener('touchstart', (e) => {
            if (e.target.closest('button')) return;
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
        }, {passive: true});

        runnerContainer.addEventListener('touchend', (e) => {
            if (e.target.closest('button')) return;
            touchEndX = e.changedTouches[0].screenX;
            touchEndY = e.changedTouches[0].screenY;
            handleSwipe();
        }, {passive: true});

        runnerContainer.addEventListener('touchmove', (e) => {
            if (state.isRunnerActive && DOM.runnerMsgOverlay.style.display !== 'flex') {
                e.preventDefault();
            }
        }, {passive: false});

        // Support Mouse Drag 4 Arah di PC / Laptop
        runnerContainer.addEventListener('mousedown', (e) => {
            if (e.target.closest('button')) return;
            isPointerDownRunner = true;
            touchStartX = e.screenX;
            touchStartY = e.screenY;
        });
        runnerContainer.addEventListener('mouseup', (e) => {
            if (!isPointerDownRunner) return;
            isPointerDownRunner = false;
            touchEndX = e.screenX;
            touchEndY = e.screenY;
            handleSwipe();
        });
    };

    const handleSwipe = () => {
        if (!state.isRunnerActive || DOM.runnerMsgOverlay.style.display === 'flex') return;
        const dx = touchEndX - touchStartX;
        const dy = touchEndY - touchStartY;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        const threshold = 24;

        if (Math.max(absX, absY) < threshold) return;

        if (absX > absY) {
            if (dx < 0) moveRunner('left');
            else moveRunner('right');
        } else {
            if (dy < 0) moveRunner('jump');
            else moveRunner('slide');
        }
    };

// ================== LOGIKA BRANKAS & BATTLE (SAFE GAME & RPG) ==================
    
    const startSafeGame = () => {
        state.isSafeGameActive = true;
        state.safeCurrentLevel = 0;
        state.currentDialAngle = 0;
        state.lastTickAngle = 0;
        state.safeCombination = [];
        for (let e = 0; e < 3; e++) state.safeCombination.push(Math.floor(360 * Math.random()));
        
        const e = DOM.safeDial.querySelector(".dial-knob");
        if (e) {
            e.style.backgroundColor = "";
            e.style.boxShadow = "";
            e.style.borderColor = "";
        }
        DOM.safeDial.classList.remove("active-glow");
        preloadGameAudios();
        DOM.safeDial.style.transform = "rotate(0deg)";
        DOM.safeLights.forEach(e => e.classList.remove("unlocked"));
        DOM.modelViewer.style.visibility = "hidden";
        DOM.safeOverlay.style.display = "flex";
        addMessageToChat("bot", '🕵️ Kamu menemukan brankas terkunci! Naikkan Volume 🔊, putar dial perlahan. Saat tombol MENYALA KUNING 🟡, tahan sebentar!');
    };

    const checkSafeSweetSpot = () => {
        if (state.safeCurrentLevel >= 3) return;
        const e = state.safeCombination[state.safeCurrentLevel];
        const t = Math.abs(state.currentDialAngle - e);
        const n = DOM.safeDial.querySelector(".dial-knob");
        
        if (t < 10 || 360 - t < 10) {
            if (n) {
                n.style.backgroundColor = "#f1c40f";
                n.style.boxShadow = "0 0 20px #f1c40f, inset 0 0 10px #fff";
                n.style.borderColor = "#fff";
            }
            DOM.safeDial.classList.add("active-glow");
            if (!state.safeUnlockTimer) {
                if (DOM.sfxSafeClick) {
                    DOM.sfxSafeClick.currentTime = 0;
                    DOM.sfxSafeClick.play().catch(e => {});
                }
                triggerVibration(50);
                state.safeUnlockTimer = setTimeout(() => { unlockSafeLevel() }, 500);
            }
        } else {
            if (n) {
                n.style.backgroundColor = "";
                n.style.boxShadow = "";
                n.style.borderColor = "";
            }
            DOM.safeDial.classList.remove("active-glow");
            if (state.safeUnlockTimer) {
                clearTimeout(state.safeUnlockTimer);
                state.safeUnlockTimer = null;
            }
        }
    };

    const unlockSafeLevel = () => {
        state.safeUnlockTimer = null;
        triggerVibration([50, 50, 100]);
        if (DOM.sfxSafeOpen) DOM.sfxSafeOpen.play().catch(e => {});
        DOM.safeLights[state.safeCurrentLevel].classList.add("unlocked");
        
        const e = DOM.safeDial.querySelector(".dial-knob");
        if (e) {
            e.style.backgroundColor = "";
            e.style.boxShadow = "";
        }
        DOM.safeDial.classList.remove("active-glow");
        state.safeCurrentLevel++;
        if (state.safeCurrentLevel >= 3) setTimeout(endSafeGameWin, 500);
    };

    const endSafeGameWin = () => {
        DOM.safeOverlay.style.display = "none";
        state.isSafeGameActive = false;
        
        if (DOM.chatWindow.classList.contains("visible")) {
            DOM.modelViewer.style.visibility = "visible";
        }
        if (state.activeMonsterDot) {
            state.activeMonsterDot.remove();
            state.activeMonsterDot = null;
        }
        
        // --- EFEK BUFF MASTER FORM (BRANKAS) ---
        // Cek jika fungsi getCoinMultiplier ada, kalikan koin. Jika tidak, kali 1 (normal)
        const multiplier = (typeof getCoinMultiplier === 'function') ? getCoinMultiplier() : 1;
        const prize = CONFIG.COINS_PER_SAFE * multiplier;
        
        state.userData.coins += prize;
        updateCoinDisplay();
        saveUserData();
        checkMissionCompletion(null, "crack_safe");
        
        let msg = `🔓 KLIK! Brankas terbuka! Kamu menemukan ${prize} Koin di dalamnya!`;
        if (multiplier > 1) {
            msg += ` (Buff Master Aktif!)`;
        }
        
        addMessageToChat("bot", msg);
        updateMapAlert();
    };

    const closeSafeGame = () => {
        DOM.safeOverlay.style.display = "none";
        state.isSafeGameActive = false;
        if (state.safeUnlockTimer) clearTimeout(state.safeUnlockTimer);
        if (DOM.chatWindow.classList.contains("visible")) {
            DOM.modelViewer.style.visibility = "visible";
        }
        addMessageToChat("bot", "🔒 Kamu membatalkan pembobolan brankas.");
    };

    let cachedDialCenter = null;
    const handleDialInput = (e, t = false) => {
        if (t) {
            state.isDraggingDial = false;
            cachedDialCenter = null;
            return;
        }
        if (!cachedDialCenter) {
            const n = DOM.safeDial.getBoundingClientRect();
            cachedDialCenter = { x: n.left + n.width / 2, y: n.top + n.height / 2 };
        }
        let s, r;
        if (e.touches && e.touches.length > 0) {
            s = e.touches[0].clientX;
            r = e.touches[0].clientY;
        } else {
            s = e.clientX;
            r = e.clientY;
        }
        
        const l = Math.atan2(r - cachedDialCenter.y, s - cachedDialCenter.x);
        let i = 180 * l / Math.PI + 90;
        if (i < 0) i += 360;
        
        state.currentDialAngle = i;
        DOM.safeDial.style.transform = `rotate3d(0, 0, 1, ${i}deg)`;
        
        if (Math.abs(i - state.lastTickAngle) > 15) {
            if (DOM.sfxSafeTick) {
                DOM.sfxSafeTick.currentTime = 0;
                DOM.sfxSafeTick.play().catch(() => {});
            }
            state.lastTickAngle = i;
            triggerVibration(5);
        }
        checkSafeSweetSpot();
    };

// ============================================================
    // JRPG BATTLE SYSTEM (STANCES & FLOATING DAMAGE)
    // ============================================================

    // Fungsi Bantuan: Memunculkan Teks Damage Melayang
    const showFloatingText = (targetId, text, colorClass) => {
        const target = document.getElementById(targetId);
        if(!target) return;
        
        const floatEl = document.createElement('div');
        floatEl.className = `floating-dmg ${colorClass}`;
        floatEl.textContent = text;
        
        // Posisi acak sedikit biar kalau angkanya keluar barengan gak numpuk
        floatEl.style.left = (40 + Math.random() * 20) + '%';
        floatEl.style.top = (30 + Math.random() * 20) + '%';
        
        target.appendChild(floatEl);
        setTimeout(() => { if(floatEl.parentNode) floatEl.remove(); }, 1000);
    };

    // Fungsi Bantuan: Memunculkan Banner Tengah Layar
    const showActionBanner = (text, color = '#ff4f4f') => {
        DOM.battleActionBanner.textContent = text;
        DOM.battleActionBanner.style.borderTopColor = color;
        DOM.battleActionBanner.style.borderBottomColor = color;
        
        DOM.battleActionBanner.classList.add('show');
        setTimeout(() => {
            DOM.battleActionBanner.classList.remove('show');
        }, 1500);
    };
const startBattle = () => {
        state.currentMonsterHP = CONFIG.MONSTER_MAX_HP;
        state.playerHP = CONFIG.PLAYER_MAX_HP;
        state.superMeter = 0;
        state.isPlayerDodging = false;
        state.isGameTurn = "player";
        state.monsterStance = "normal";
        
        DOM.monsterStanceIcon.textContent = '';
        DOM.battleMonsterImg.className = '';
        const activeBattleChar = CONFIG.CHARACTERS.find(c => c.id === state.userData.activeCharacter) || CONFIG.CHARACTERS[0];
        if (DOM.battlePlayerName && activeBattleChar) {
            DOM.battlePlayerName.textContent = activeBattleChar.name.replace('Kaitou-kun Master Form', 'Master Form').replace('Kamen Rider', 'K.R');
            DOM.battlePlayerName.title = activeBattleChar.name;
        }
        
        updateBattleUI();
        DOM.battleOverlay.style.display = "flex";
        
        // [NATIVE THREE.JS] Pindahkan kanvas tunggal langsung ke Arena Battle (0ms, tanpa reload!)
        window.Kaitou3D?.exec(engine => engine.setMode('battle'));
        
        showActionBanner("BATTLE START!", "#3498db");
    };

    const updateBattleUI = () => {
        DOM.playerHpBar.style.width = `${state.playerHP / CONFIG.PLAYER_MAX_HP * 100}%`;
        DOM.playerHpText.textContent = `${state.playerHP} / ${CONFIG.PLAYER_MAX_HP}`;
        DOM.enemyHpBar.style.width = `${state.currentMonsterHP / CONFIG.MONSTER_MAX_HP * 100}%`;
        DOM.enemyHpText.textContent = `${state.currentMonsterHP} / ${CONFIG.MONSTER_MAX_HP}`;
        DOM.specialMeterBar.style.width = `${state.superMeter / CONFIG.SUPER_METER_MAX * 100}%`;
        
        DOM.battleActionButtons.querySelectorAll(".action-btn").forEach(e => {
            e.disabled = state.isGameTurn !== "player" || (e.id === "special-move-btn" && state.superMeter < CONFIG.SUPER_METER_MAX);
        });
    };

    // FUNGSI SERANGAN PLAYER (DENGAN KAMERA SINEMATIK THREE.JS)
    const handlePlayerAttack = (actionType) => {
        if (state.isGameTurn !== "player") return;

        const isMaster = state.userData.activeCharacter === 'master_form';
        let dmg = 0;
        let anim = "PunchC";
        let actionName = "";

        if (actionType === 'punch') {
            dmg = isMaster ? 25 : 10;
            anim = "PunchC";
            actionName = "PUNCH!";
        } else if (actionType === 'kick') {
            dmg = isMaster ? 45 : 20;
            anim = ["DKick", "FKick", "SFKick"][Math.floor(3 * Math.random())];
            actionName = "KICK!";
        } else if (actionType === 'special') {
            dmg = isMaster ? 100 : 50;
            anim = "Twirl";
            actionName = "FINISHER!!!";
            state.superMeter = 0;
        }

        // Mainkan animasi dengan Crossfade & gerakkan Kamera Sinematik Three.js!
        window.Kaitou3D?.exec(engine => {
            engine.playAnim(anim, "PunchC", 0.12);
            engine.triggerBattleCamera(actionType);
        });
        DOM.sfxAttack?.play();
        const activeChar = CONFIG.CHARACTERS.find(c => c.id === state.userData.activeCharacter) || CONFIG.CHARACTERS[0];
        const attackerCallName = (activeChar ? activeChar.name : "Kaitou-kun").replace("Kaitou-kun Master Form", "MASTER KAITOU").replace("Kaitou-kun", "KAITOU-KUN").toUpperCase();
        showActionBanner(`${attackerCallName} USES: ${actionName}`, "#3498db");

        setTimeout(() => {
            if (state.monsterStance === 'guard' && actionType === 'kick') {
                showFloatingText('enemy-side', 'BLOCKED!', 'dmg-blue');
                showActionBanner("KICK BLOCKED! RECOIL DAMAGE!", "#e74c3c");
                
                triggerVibration(200);
                DOM.battleBox.classList.add("shake-hard");
                setTimeout(() => DOM.battleBox.classList.remove("shake-hard"), 400);
                
                const recoil = isMaster ? 15 : 10;
                state.playerHP -= recoil;
                if (state.playerHP < 0) state.playerHP = 0;
                showFloatingText('player-side', `-${recoil}`, 'dmg-red');

            } else {
                if (state.monsterStance === 'guard' && actionType === 'punch') {
                    showFloatingText('enemy-side', 'GUARD BREAK!', 'dmg-yellow');
                }

                DOM.sfxMonsterHit?.play();
                triggerVibration(50);
                DOM.battleMonsterImg.classList.add("flash-red");
                setTimeout(() => DOM.battleMonsterImg.classList.remove("flash-red"), 150);
                
                state.currentMonsterHP -= dmg;
                if (state.currentMonsterHP < 0) state.currentMonsterHP = 0;
                showFloatingText('enemy-side', `-${dmg}`, 'dmg-yellow');
                
                if (actionType !== 'special') {
                    state.superMeter += (dmg * 1.5);
                    if (state.superMeter > CONFIG.SUPER_METER_MAX) state.superMeter = CONFIG.SUPER_METER_MAX;
                }
            }

            // Biarkan Three.js menyelesaikan animasi serangan secara alami lewat event 'finished'
            updateBattleUI();

            if (state.currentMonsterHP <= 0) {
                state.isGameTurn = "none";
                setTimeout(() => showBattleResult(true), 1500);
            } else if (state.playerHP <= 0) {
                state.isGameTurn = "none";
                setTimeout(() => showBattleResult(false), 1500);
            } else {
                setTimeout(() => switchTurn("enemy"), 1000);
            }
        }, 500);
    };

    const showBattleResult = isWin => {
        DOM.battleResultText.textContent = isWin ? "MENANG" : "KALAH";
        DOM.battleResultText.className = "battle-result-text";
        DOM.battleResultText.classList.add(isWin ? "win-text" : "lose-text");
        DOM.battleResultOverlay.style.display = "flex";
        setTimeout(() => endBattle(isWin), 2000);
    };

    const endBattle = isWin => {
        DOM.battleOverlay.style.display = "none";
        DOM.battleResultOverlay.style.display = "none";
        
        // [NATIVE THREE.JS] Kembalikan kanvas tunggal ke ruang Chat
        window.Kaitou3D?.exec(engine => {
            engine.setMode('chat');
            if (!DOM.chatWindow.classList.contains("visible")) engine.pause();
        });
        
        if (isWin) {
            if (state.activeMonsterDot) {
                state.activeMonsterDot.remove();
                state.activeMonsterDot = null;
            }
            
            const multiplier = state.userData.activeCharacter === 'master_form' ? 2 : 1;
            const prize = CONFIG.COINS_PER_MONSTER * multiplier;
            
            state.userData.coins += prize;
            state.userData.fightsWon = (state.userData.fightsWon || 0) + 1;
            updateCoinDisplay();
            saveUserData();
            checkMissionCompletion(null, "beat_monster");
            triggerVibration([50, 50, 50, 50, 100]);
            
            let msg = `🎉 KAMU MENANG! Monster berhasil dikalahkan dan kamu mendapatkan ${prize} Koin!`;
            if (multiplier > 1) msg += ` (Buff Master Aktif!)`;
            addMessageToChat("bot", msg);
            
        } else {
            addMessageToChat("bot", "⚔️ Kamu telah dikalahkan... Monster itu terlalu kuat. Coba lagi nanti!");
        }
        updateMapAlert();
    };

    // =========================================================
    // GILIRAN MONSTER (Mengeksekusi Aksi, lalu Memilih Kuda-kuda)
    // =========================================================
    const switchTurn = turn => {
        state.isGameTurn = turn;
        updateBattleUI();
        
        if (state.isGameTurn === "enemy") {
            
            // 1. EKSEKUSI NIAT SEBELUMNYA
            let dmgToPlayer = 0;
            let actionText = "";

            if (state.monsterStance === 'charge') {
                actionText = "MONSTER USES FATAL ATTACK!";
                dmgToPlayer = 40; // Super Sakit!
            } else if (state.monsterStance === 'normal') {
                actionText = "MONSTER ATTACKS!";
                dmgToPlayer = Math.floor(Math.random() * 10) + 10; // 10 - 19
            } else if (state.monsterStance === 'guard') {
                actionText = "MONSTER IS DEFENDING.";
                dmgToPlayer = 0; // Diam saja karena tadi abis nangkis
            }

            showActionBanner(actionText, "#e74c3c");

            setTimeout(() => {
                if (dmgToPlayer > 0) {
                    if (state.isPlayerDodging) {
                        showActionBanner("DODGED!", "#2ecc71");
                        showFloatingText('player-side', 'MISS', 'dmg-blue');
                    } else {
                        DOM.battleBox.classList.add("shake-hard");
                        setTimeout(() => DOM.battleBox.classList.remove("shake-hard"), 400);
                        triggerVibration(300);
                        
                        state.playerHP -= dmgToPlayer;
                        if (state.playerHP < 0) state.playerHP = 0;
                        showFloatingText('player-side', `-${dmgToPlayer}`, 'dmg-red');
                    }
                }

                updateBattleUI();

                if (state.playerHP <= 0) {
                    state.isGameTurn = "none";
                    setTimeout(() => showBattleResult(false), 1500);
                    return;
                }

                // 2. TENTUKAN KUDA-KUDA (STANCE) UNTUK GILIRAN BERIKUTNYA
                setTimeout(() => {
                    const rand = Math.random();
                    DOM.battleMonsterImg.className = ''; // Reset CSS kelas
                    
                    if (rand < 0.4) {
                        // 40% Chance: Normal
                        state.monsterStance = 'normal';
                        DOM.monsterStanceIcon.textContent = '';
                        showActionBanner("Monster bersiap menyerang...", "#f1c40f");
                    } else if (rand < 0.7) {
                        // 30% Chance: Guard
                        state.monsterStance = 'guard';
                        DOM.monsterStanceIcon.textContent = '🛡️';
                        DOM.battleMonsterImg.classList.add('stance-guard');
                        showActionBanner("Monster memasang perisai! (KICK akan berbalik!)", "#3498db");
                    } else {
                        // 30% Chance: Charge / Fatal
                        state.monsterStance = 'charge';
                        DOM.monsterStanceIcon.textContent = '⚠️';
                        DOM.battleMonsterImg.classList.add('stance-charge');
                        showActionBanner("Monster mengumpulkan energi! (SIAP MENGHINDAR!)", "#e74c3c");
                    }

                    // Kembalikan ke Player
                    state.isPlayerDodging = false; // Reset dodge
                    setTimeout(() => switchTurn("player"), 1500);

                }, 1000);

            }, 1000); // Delay animasi serangan monster
            
        } else {
            // Giliran Player Baru Dimulai
            // showActionBanner("YOUR TURN!", "#2ecc71");
        }
    };

    const openUserHub = e => {
        closeAllPanels();
        populateShopList();
        populateGarageList();
        populateHistoryList();
        switchTab(e || "shop");
        DOM.hubPopup.style.display = "flex";
    };

    const switchTab = e => {
        DOM.hubTabs.querySelectorAll(".hub-tab-btn").forEach(t => t.classList.remove("active"));
        const activeBtn = DOM.hubTabs.querySelector(`.hub-tab-btn[data-tab="${e}"]`);
        if (activeBtn) activeBtn.classList.add("active");
        
        document.querySelectorAll(".hub-content").forEach(t => t.classList.remove("active"));
        const activeContent = document.getElementById(`hub-content-${e}`);
        if (activeContent) activeContent.classList.add("active");
        
        if (e === "garage" && typeof markNewItemsAsSeen === 'function') markNewItemsAsSeen();
        if (e === "account" && typeof updateAccountTab === 'function') updateAccountTab();
    };

    const populateShopList = () => {
        DOM.shopList.innerHTML = "";
        const e = new Date();
        const t = CONFIG.DISCOUNT_END_DATE ? new Date(CONFIG.DISCOUNT_END_DATE) : new Date(0);
        
        CONFIG.SHOP_ITEMS.forEach(n => {
            const o = document.createElement("li");
            let a = false;
            if (n.discountCost && e <= t) a = true;
            
            let s = `<span class="item-price">${n.cost} Koin</span>`;
            if (a) {
                s = `<span class="item-price" style="color: #4caf50; font-weight: bold;">
                <del style="color: #999;">${n.cost} Koin</del> ${n.discountCost} Koin (EVENT TERBATAS)
                </span>`;
            }
            
            o.innerHTML = `<div class="shop-item-icon">${n.icon}</div>
            <div class="item-details">
            <span class="item-name">${n.name}</span>
            ${s}
            </div>
            <button class="redeem-btn" data-item-id="${n.id}">Tukar</button>`;
            
            const r = a ? n.discountCost : n.cost;
            if (state.userData.coins < r) {
                const btn = o.querySelector(".redeem-btn");
                if (btn) {
                    btn.disabled = true;
                    btn.style.opacity = "0.5";
                    btn.innerText = "Koin Kurang";
                }
            }
            DOM.shopList.appendChild(o);
        });
    };

    const populateHistoryList = () => {
        const e = JSON.parse(localStorage.getItem("kaitouRedeemedCodes")) || [];
        DOM.historyList.innerHTML = "";
        if (e.length === 0) {
            DOM.historyList.innerHTML = '<p id="no-history-msg">Anda belum pernah menukarkan kode.</p>';
        } else {
            e.reverse().forEach(item => {
                const t = document.createElement("li");
                const n = new Date(item.timestamp).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
                t.innerHTML = `<div class="item-details"><span class="item-name">Kode: <code class="item-code">${item.code}</code></span><span class="item-timestamp">Ditukar pada: ${n}</span></div><button class="copy-btn" data-code="${item.code}">Salin</button>`;
                DOM.historyList.appendChild(t);
            });
        }
    };

// FUNGSI RENDER GARASI
    const populateGarageList = () => {
        // Kosongkan grid dulu
        DOM.garageGrid.innerHTML = "";
        
        CONFIG.CHARACTERS.forEach(char => {
            const div = document.createElement("div");
            // Cek apakah user punya karakter ini
            const isOwned = state.userData.unlockedCharacters.includes(char.id);
            // Cek apakah ini karakter yang sedang dipakai
            const isActive = state.userData.activeCharacter === char.id;
            
            // Tambahkan class CSS
            div.className = `char-card ${isActive ? 'active-char' : ''}`;
            
            // Tentukan tombol apa yang muncul (Gunakan / Beli / Dipakai)
            let btnHTML = '';
            if (isActive) {
                btnHTML = `<button class="char-action-btn btn-use" disabled>Sedang Dipakai</button>`;
            } else if (isOwned) {
                // Tombol GUNAKAN (Ada data-action="use")
                btnHTML = `<button class="char-action-btn btn-use" data-action="use" data-id="${char.id}">Gunakan</button>`;
            } else {
                // Tombol BELI (Ada data-action="buy")
                btnHTML = `<button class="char-action-btn btn-buy" data-action="buy" data-id="${char.id}">Beli (${char.price} 🪙)</button>`;
            }

            // Isi HTML Kartu
            div.innerHTML = `
                <span class="char-icon">${char.icon}</span>
                <span class="char-name">${char.name}</span>
                ${btnHTML}
            `;
            
            DOM.garageGrid.appendChild(div);
        });
    };

// --- 1. HANDLE TOMBOL GARASI (BELI & GUNAKAN) ---
    const handleGarageAction = (target) => {
        const action = target.dataset.action;
        const charId = target.dataset.id;
        const char = CONFIG.CHARACTERS.find(c => c.id === charId);

        if (!char) return;

        // LOGIKA BELI
        if (action === 'buy') {
            if (state.userData.coins >= char.price) {
                if (confirm(`Beli ${char.name} seharga ${char.price} Koin?`)) {
                    state.userData.coins -= char.price;
                    state.userData.unlockedCharacters.push(charId); // Simpan kepemilikan
                    
                    updateCoinDisplay();
                    saveUserData();
                    
                    // Cek misi "Beli Karakter" (Kalau ada di list misi)
                    checkMissionCompletion(null, 'buy_char'); 
                    
                    alert(`Selamat! ${char.name} berhasil dibuka!`);
                    populateGarageList(); // Refresh tampilan tombol jadi "Gunakan"
                }
            } else {
                alert("Koin kamu tidak cukup!");
            }
        } 
        // LOGIKA GUNAKAN
        else if (action === 'use') {
            switchCharacter(char);
        }
    };
// ============================================================
    // SISTEM SMART CACHE (Cache RAM - Biar Gak Download Ulang)
    // ============================================================
    const skinCache = {}; // Variabel penampung data model
// --- PROSES GANTI KARAKTER (NATIVE THREE.JS SCENE CACHE) ---
    const switchCharacter = (character, isSilent = false) => {
        return new Promise((resolve) => {
            DOM.hubPopup.style.display = 'none';
            if (!character) return resolve();

            if (!isSilent) {
                DOM.skinLoadingOverlay.style.display = 'flex';
                DOM.skinLoadingTitle.textContent = `Memuat 3D: ${character.name}`;
                DOM.skinProgressBar.style.width = '0%';
                DOM.skinProgressDetails.textContent = 'Menyiapkan Engine Three.js...';
            }

            window.Kaitou3D?.exec(async (engine) => {
                try {
                    await engine.loadModelFromUrl(character.modelSrc, (loaded, total) => {
                        if (!isSilent && total > 0) {
                            const pct = (loaded / total) * 100;
                            const loadedMB = (loaded / (1024 * 1024)).toFixed(2);
                            const totalMB = (total / (1024 * 1024)).toFixed(2);
                            DOM.skinProgressBar.style.width = pct + '%';
                            DOM.skinProgressDetails.textContent = `${Math.round(pct)}% (${loadedMB} MB / ${totalMB} MB)`;
                        }
                    });

                    state.userData.activeCharacter = character.id;
                    saveUserData();
                    applyCharacterMode(character.id, true);
                    initializeChatHistory(state.userData.username);

                    if (!isSilent) {
                        if (character.id !== 'kaitou' && character.id !== 'master_form') {
                            addMessageToChat('bot', `🔄 Kostum berhasil diganti: **${character.name}**! *(Mode Aksi & Pameran aktif — gunakan Kaitou-kun atau Master Form untuk fitur Chat AI)*`);
                        } else {
                            addMessageToChat('bot', `🔄 Kostum berhasil diganti: **${character.name}**!`);
                        }
                    }
                } catch (e) {
                    console.error(e);
                } finally {
                    if (!isSilent) DOM.skinLoadingOverlay.style.display = 'none';
                    resolve();
                }
            });
        });
    };

// --- MASTER SWITCH (NATIVE THREE.JS + 3D RED AURA LIGHT) ---
    const applyCharacterMode = (charId, skipModelUpdate = false) => {
        const char = CONFIG.CHARACTERS.find(c => c.id === charId);
        if (!char) return;

        // 1. Ubah Judul Header
        if (DOM.chatHeaderTitle) {
            let displayName = char.name;
            displayName = displayName.replace("Kamen Rider", "K.R");
            displayName = displayName.replace("Kaitou-kun Master Form", "Master Form"); 
            DOM.chatHeaderTitle.textContent = displayName;
        }

        // 2. Ubah Nama di Battle Arena
        if (DOM.battlePlayerName) {
            let battleDisplayName = char.name.replace("Kaitou-kun Master Form", "Master Form").replace("Kamen Rider", "K.R");
            DOM.battlePlayerName.textContent = battleDisplayName;
            DOM.battlePlayerName.title = char.name;
        }

        // 3. LOGIKA MODE CHAT VS MODE GAME
        if (charId !== 'kaitou' && charId !== 'master_form') {
            state.isGameMode = true; 
            if(DOM.chatInputArea) DOM.chatInputArea.style.setProperty('display', 'none', 'important');
            if(DOM.animationToggleBtn) DOM.animationToggleBtn.style.display = 'block'; 
        } else {
            state.isGameMode = false;
            if(DOM.chatInputArea) DOM.chatInputArea.style.display = 'flex';
            if(DOM.animationToggleBtn) DOM.animationToggleBtn.style.display = 'block';
        }
        
        // 4. LOGIKA AURA DOMAIN + LAMPU 3D THREE.JS (MASTER FORM)
        const isMaster = (charId === 'master_form');
        window.Kaitou3D?.exec(engine => engine.setMasterAura(isMaster));

        if (isMaster) {
            DOM.chatbotContainer.classList.add('master-form-active');
            startMasterEmbers();
            DOM.modelViewer.style.setProperty('background-color', 'transparent', 'important');
        } else {
            DOM.chatbotContainer.classList.remove('master-form-active');
            stopMasterEmbers();
            DOM.modelViewer.style.removeProperty('background-color');
        }
        
       // 5. Muat Model 3D & Terapkan cameraTarget Exact Milikmu ke Engine Three.js
        window.Kaitou3D?.exec(async (engine) => {
            engine.setCameraTarget(char.cameraTarget || '0m 0.5m 0m');
            if (!skipModelUpdate) {
                await engine.loadModelFromUrl(char.modelSrc);
                engine.setCameraTarget(char.cameraTarget || '0m 0.5m 0m');
                if (!DOM.chatWindow.classList.contains('visible')) {
                    engine.pause();
                }
            }
        });
    };

// --- CEK NOTIFIKASI ITEM BARU ---
    const checkNewArrivals = () => {
        // Ambil daftar karakter yang ditandai 'isNew' di config
        const newChars = CONFIG.CHARACTERS.filter(c => c.isNew);
        
        // Ambil data 'yang sudah dilihat' dari LocalStorage
        const seenItems = JSON.parse(localStorage.getItem('kaitouSeenItems')) || [];
        
        // Hitung berapa yang BARU dan BELUM DILIHAT
        let notifCount = 0;
        newChars.forEach(char => {
            if (!seenItems.includes(char.id)) {
                notifCount++;
            }
        });

        // Render Badge di Tombol Koin
        // Hapus badge lama dulu kalau ada
        const oldBadge = document.querySelector('.notification-badge');
        if(oldBadge) oldBadge.remove();

        if (notifCount > 0) {
            const badge = document.createElement('div');
            badge.className = 'notification-badge';
            badge.textContent = notifCount > 9 ? '9+' : notifCount; // Max 9+
            
            // Tempel ke tombol koin
            if(DOM.coinBalanceButton) {
                DOM.coinBalanceButton.appendChild(badge);
            }
        }
    };

    // --- TANDAI SUDAH DILIHAT (Saat Buka Garasi) ---
    const markNewItemsAsSeen = () => {
        const newChars = CONFIG.CHARACTERS.filter(c => c.isNew);
        const seenItems = JSON.parse(localStorage.getItem('kaitouSeenItems')) || [];
        let hasUpdate = false;

        newChars.forEach(char => {
            if (!seenItems.includes(char.id)) {
                seenItems.push(char.id);
                hasUpdate = true;
            }
        });

        if (hasUpdate) {
            localStorage.setItem('kaitouSeenItems', JSON.stringify(seenItems));
            // Hilangkan badge visual
            const badge = document.querySelector('.notification-badge');
            if(badge) badge.remove();
        }
    };

// ================== LOGIKA SISTEM AKUN (RECOVERY) ==================

    // 1. Fungsi Menampilkan ID User saat Tab dibuka
    const updateAccountTab = () => {
        const userId = localStorage.getItem('kaitouVisitorId');
        if (DOM.userRecoveryInput && userId) {
            DOM.userRecoveryInput.value = userId;
        }
    };

// ============================================================
    // FUNGSI RESTORE AKUN (UPDATE: TERIMA RIWAYAT KODE)
    // ============================================================
    const restoreAccount = async () => {
        const targetId = DOM.inputRecoveryField.value.trim();

        if (!targetId) {
            alert("Masukkan kode pemulihan dulu!");
            return;
        }

        if (!confirm("PERINGATAN: Memuat akun baru akan MENIMPA data saat ini (Koin, Skin, dll). Lanjutkan?")) return;

        DOM.loadAccountBtn.textContent = "Memuat...";
        DOM.loadAccountBtn.disabled = true;

        try {
            const response = await fetch(`${CONFIG.APPS_SCRIPT_URL}?action=get_user_data&userId=${encodeURIComponent(targetId)}`);
            const data = await response.json();

            if (data.status === 'success') {
                // 1. Susun Data User Utama
                const restoredData = {
                    username: data.username,
                    coins: parseInt(data.coins) || 0,
                    dayStreak: parseInt(data.streak) || 1,
                    fightsWon: parseInt(data.fights) || 0,
                    
                    // Parse Skin
                    unlockedCharacters: typeof data.unlockedCharacters === 'string' ? JSON.parse(data.unlockedCharacters) : (data.unlockedCharacters || ['kaitou']),
                    activeCharacter: data.activeCharacter || 'kaitou',
                    
                    // Reset harian
                    dailyMissions: generateNewMissions(),
                    lastLoginDate: getTodayString()
                };

                // 2. Simpan Data Utama
                localStorage.setItem('kaitouVisitorId', targetId);
                localStorage.setItem('kaitouUserData', JSON.stringify(restoredData));
                
                // 3. 👇 [BARU] PULIHKAN RIWAYAT KODE 👇
                // Cek apakah server mengirim data history?
                if (data.history) {
                    // Simpan data history ke kunci localstorage yang benar
                    localStorage.setItem('kaitouRedeemedCodes', data.history);
                } else {
                    // Kalau tidak ada history, kosongkan biar bersih
                    localStorage.setItem('kaitouRedeemedCodes', '[]');
                }
                
                alert(`Berhasil! Selamat datang kembali, ${data.username}! Data & Riwayat belanja telah pulih.`);
                location.reload(); 
            } else {
                alert("Gagal: Kode pemulihan tidak ditemukan di database.");
            }
        } catch (error) {
            console.error(error);
            alert("Terjadi kesalahan koneksi server.");
        } finally {
            DOM.loadAccountBtn.textContent = "Load";
            DOM.loadAccountBtn.disabled = false;
        }
    };

// ============================================================
    // LOGIKA BLASTER (HENSHIN) - WEB AUDIO API (LAZY-LOADED SEAMLESS LOOP)
    // ============================================================

    // 1. Inisialisasi Audio Engine ke RAM (Lazy Init agar tidak membebani loading awal blog)
    let audioCtx = null;
    let isBlasterAudioLoaded = false;
    const standbyAudioData = { white: null, black: null, master: null };
    let currentStandbySource = null;

    const initBlasterAudioEngine = () => {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
        if (!isBlasterAudioLoaded) {
            isBlasterAudioLoaded = true;
            if (DOM.sfxStandbyWhite) loadSeamlessAudio(DOM.sfxStandbyWhite.src, 'white');
            if (DOM.sfxStandbyBlack) loadSeamlessAudio(DOM.sfxStandbyBlack.src, 'black');
            if (DOM.sfxStandbyMaster) loadSeamlessAudio(DOM.sfxStandbyMaster.src, 'master');
        }
    };

    // 2. Fungsi untuk mendownload file OGG langsung ke RAM saat dibutuhkan
    const loadSeamlessAudio = async (url, key) => {
        try {
            const response = await fetch(url);
            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
            standbyAudioData[key] = audioBuffer;
        } catch (e) { console.error("Gagal meload audio RAM:", e); }
    };

    // 4. Fungsi Play Seamless Tingkat Dewa
    const playSeamlessLoop = (key, volume = 0.5) => {
        initBlasterAudioEngine();
        stopAllStandby();
        
        if (!standbyAudioData[key]) return;
        
        const source = audioCtx.createBufferSource();
        source.buffer = standbyAudioData[key];
        source.loop = true;
        
        const gainNode = audioCtx.createGain();
        gainNode.gain.value = volume;
        
        source.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        source.start(0);
        currentStandbySource = source; 
    };

    // 5. Fungsi Stop Standby
    const stopAllStandby = () => {
        if (currentStandbySource) {
            currentStandbySource.stop();
            currentStandbySource.disconnect();
            currentStandbySource = null;
        }
        // Jaga-jaga matikan juga versi HTML-nya kalau masih ada yang nyangkut
        if(DOM.sfxStandbyWhite) { DOM.sfxStandbyWhite.pause(); DOM.sfxStandbyWhite.currentTime = 0; }
        if(DOM.sfxStandbyBlack) { DOM.sfxStandbyBlack.pause(); DOM.sfxStandbyBlack.currentTime = 0; }
        if(DOM.sfxStandbyMaster) { DOM.sfxStandbyMaster.pause(); DOM.sfxStandbyMaster.currentTime = 0; }
    };

    const playTring = () => {
        if(DOM.sfxTring) {
            DOM.sfxTring.currentTime = 0;
            DOM.sfxTring.play().catch(e=>{});
        }
    };

    // 6. Evaluasi Kombinasi (Menggunakan Web Audio API)
    const evaluateStandbySound = () => {
        const w = state.blasterWhiteActive;
        const b = state.blasterBlackActive;

        if (w && b) {
            playSeamlessLoop('master', 0.6); // Mainkan Master (Vol 0.6)
        } else if (w && !b) {
            playSeamlessLoop('white', 0.5);  // Mainkan Putih (Vol 0.5)
        } else if (!w && b) {
            playSeamlessLoop('black', 0.5);  // Mainkan Hitam (Vol 0.5)
        }
    };

// ============================================================
    // LOGIKA BLASTER (+ VISUAL LED FX, SPARKS, & HENSHIN TRANSITION)
    // ============================================================

// Fungsi Membuat Percikan Api & Layar Error
    const createErrorSparks = () => {
        const container = document.getElementById('blaster-container');
        if (!container) return;

        const lightning = document.createElement('div');
        lightning.className = 'error-lightning-overlay';
        
        // 👇 [FIX FULLSCREEN] Cek lagi fullscreen atau tidak 👇
        const targetNode = document.fullscreenElement || document.body;
        targetNode.appendChild(lightning); 
        
        setTimeout(() => lightning.remove(), 1500); 

        // Lempar 20 Percikan Api
        for(let i = 0; i < 20; i++) {
            const spark = document.createElement('div');
            spark.className = 'blaster-spark';
            
            spark.style.left = (40 + Math.random() * 40) + '%';
            spark.style.top = (30 + Math.random() * 40) + '%';
            
            const tx = (Math.random() - 0.5) * 400 + 'px';
            const ty = (Math.random() - 0.5) * 400 + 'px';
            const rot = Math.random() * 360 + 'deg';
            
            spark.style.setProperty('--tx', tx);
            spark.style.setProperty('--ty', ty);
            spark.style.setProperty('--rot', rot);
            
            container.appendChild(spark);
            setTimeout(() => spark.remove(), 400); 
        }
    };

        
// Fungsi Transisi Master Form (FIXED: SYNC & ANTI-LAG)
    const playShatterTransition = async (targetCharId) => {
        const targetNode = document.fullscreenElement || document.body;
        
        const wrapper = document.createElement('div');
        wrapper.className = 'shatter-wrapper';

        const bg = document.createElement('div');
        bg.className = 'shatter-bg';
        wrapper.appendChild(bg);

        DOM.blasterOverlay.style.display = 'none'; 

        const shardColors = ['#ffffff', '#111111', '#e74c3c'];
        const shards = [];
        
        // Cukup 20 Serpihan biar gak lag di HP
        for(let i=0; i<20; i++) {
            const shard = document.createElement('div');
            shard.className = 'shatter-shard shard-fly-out'; 
            
            shard.style.background = shardColors[Math.floor(Math.random() * shardColors.length)];
            const clip = `polygon(${Math.random()*50}% 0%, 100% ${Math.random()*50}%, ${50+Math.random()*50}% 100%, 0% ${50+Math.random()*50}%)`;
            shard.style.clipPath = clip;

            const angle = Math.random() * Math.PI * 2;
            const distance = 100 + Math.random() * 150; 
            
            shard.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
            shard.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
            shard.style.setProperty('--rot1', (Math.random() - 0.5) * 360 + 'deg');

            wrapper.appendChild(shard);
            shards.push(shard); // Simpan ke array
        }

        const flash = document.createElement('div');
        flash.className = 'shatter-flash';
        wrapper.appendChild(flash);

        targetNode.appendChild(wrapper);

        // ========================================================
        // TUNGGU DOWNLOAD MODEL SELESAI (MODE SILENT / NO POPUP)
        // ========================================================
        const charData = CONFIG.CHARACTERS.find(c => c.id === targetCharId);
        
        // Script akan berhenti di baris ini sampai download 100% komplit!
        // Selama menunggu, serpihan senjata akan melayang-layang keren di udara.
        await switchCharacter(charData, true); 

        // ========================================================
        // DOWNLOAD SELESAI -> TARIK SERPIHAN & MUNCULKAN FLASH
        // ========================================================
        bg.classList.add('fade-out');
        
        shards.forEach(s => {
            s.classList.remove('shard-fly-out');
            void s.offsetWidth; // Trigger reflow CSS
            s.classList.add('shard-suck-in');
        });
        
        flash.classList.add('flash-active');

        // Hapus bungkus transisi setelah 1.5 detik (Flash mereda)
        setTimeout(() => {
            if(wrapper.parentNode) wrapper.remove();
        }, 1500);
    };
// Fungsi Transisi Layar Henshin (PREMIUM MATERIALIZE)
    const playHenshinTransition = (targetCharId, hexColor, rgbaColor) => {

        const wrapper = document.createElement('div');
        wrapper.className = 'materialize-wrapper';

        const curtain = document.createElement('div');
        curtain.className = 'mat-curtain';
        
        curtain.style.setProperty('--mc', hexColor);
        curtain.style.setProperty('--mc-alpha', rgbaColor);

        const scanArea = document.createElement('div');
        scanArea.className = 'mat-scan-area';

        const laser = document.createElement('div');
        laser.className = 'mat-laser-core';

        curtain.appendChild(scanArea);
        curtain.appendChild(laser);
        wrapper.appendChild(curtain);
        
        // 👇 [FIX FULLSCREEN] Tempelkan ke elemen yang benar 👇
        const targetNode = document.fullscreenElement || document.body;
        targetNode.appendChild(wrapper);

        // Partikel Kubus Data
        const particleInterval = setInterval(() => {
            const cubeCount = Math.floor(Math.random() * 4) + 5;
            for(let i=0; i < cubeCount; i++) {
                const cube = document.createElement('div');
                cube.className = 'mat-data-cube';
                
                const size = 5 + Math.random() * 15;
                cube.style.width = size + 'px';
                cube.style.height = size + 'px';
                cube.style.left = (Math.random() * 100) + 'vw';
                cube.style.bottom = '0px'; 
                
                curtain.appendChild(cube);
                setTimeout(() => { if(cube.parentNode) cube.remove() }, 1200);
            }
        }, 40);

        setTimeout(() => {
            DOM.blasterOverlay.style.display = 'none'; 
            switchCharacter(CONFIG.CHARACTERS.find(c => c.id === targetCharId));
        }, 400);

        setTimeout(() => {
            clearInterval(particleInterval);
            if(wrapper.parentNode) wrapper.remove();
        }, 3200);
    };

    const resetBlaster = () => {
        state.blasterWhiteActive = false;
        state.blasterBlackActive = false;
        stopAllStandby();
        
        if (DOM.blasterComboText) DOM.blasterComboText.textContent = "STANDBY";
        
        if (DOM.btnWhite) DOM.btnWhite.classList.remove('glow-white-active');
        if (DOM.btnBlack) DOM.btnBlack.classList.remove('glow-red-active');
        
        const blasterImg = document.getElementById('blaster-img');
        if (blasterImg) blasterImg.classList.remove('weapon-shake');
    };

    const handleBlasterAction = (action) => {
        if (action === 'white') {
            playTring();
            if (!state.blasterWhiteActive) {
                state.blasterWhiteActive = true;
                evaluateStandbySound();
                if (DOM.btnWhite) DOM.btnWhite.classList.add('glow-white-active');
            }
        } 
        else if (action === 'black') {
            playTring();
            if (!state.blasterBlackActive) {
                state.blasterBlackActive = true;
                evaluateStandbySound();
                if (DOM.btnBlack) DOM.btnBlack.classList.add('glow-red-active');
            }
        } 
        else if (action === 'trigger') {
            stopAllStandby(); 

            const w = state.blasterWhiteActive;
            const b = state.blasterBlackActive;
            const blasterImg = document.getElementById('blaster-img');

            if (DOM.btnTrigger) {
                DOM.btnTrigger.classList.remove('trigger-flash'); 
                void DOM.btnTrigger.offsetWidth; 
                DOM.btnTrigger.classList.add('trigger-flash');
            }

            if (!w && !b) {
                // NORMAL BLAST
                DOM.blasterComboText.textContent = "BLAST!";
                if(DOM.sfxBlastNormal) { DOM.sfxBlastNormal.currentTime=0; DOM.sfxBlastNormal.play().catch(e=>{}); }
            } 
            else {
                playTring();

                if (w && !b) {
                    // FINISHER
                    DOM.blasterComboText.textContent = "FINISHER!";
                    if(blasterImg) blasterImg.classList.add('weapon-shake');

                    setTimeout(() => {
                        if(DOM.sfxBlastFinisher) { DOM.sfxBlastFinisher.currentTime=0; DOM.sfxBlastFinisher.play().catch(e=>{}); }
                    }, 300);
                } 
                else if (!w && b) {
                    // HENSHIN DEFAULT
                    DOM.blasterComboText.textContent = "KAISOU!";
                    if(blasterImg) blasterImg.classList.add('weapon-shake');

                    setTimeout(() => {
                        if(DOM.sfxHenshinDefault) { DOM.sfxHenshinDefault.currentTime=0; DOM.sfxHenshinDefault.play().catch(e=>{}); }
                    }, 300);
                    
                    // Transisi Cahaya Putih ke Biru (Kaitou Default)
                    setTimeout(() => { 
    playHenshinTransition('kaitou', '#00eaff', 'rgba(0, 234, 255, 0.2)'); 
}, 1000);
                } 
                else if (w && b) {
                    // MASTER FORM
                    if (state.userData.unlockedCharacters.includes('master_form')) {
                        DOM.blasterComboText.textContent = "CHOU KAISOU!";
                        if(blasterImg) blasterImg.classList.add('weapon-shake'); 

                        setTimeout(() => {
                            if(DOM.sfxHenshinMaster) { DOM.sfxHenshinMaster.currentTime=0; DOM.sfxHenshinMaster.play().catch(e=>{}); }
                        }, 300);
                        
                        // Transisi Cahaya Putih ke Emas (Master Form)
                        setTimeout(() => { 
    playShatterTransition('master_form'); 
                        }, 800);

                    } else {
                        // ERROR LISENSI
                        DOM.blasterComboText.textContent = "ERROR: LOCKED";
                        if(blasterImg) blasterImg.classList.add('weapon-shake'); // Senjata bergetar nahan overload
                        
                        setTimeout(() => {
                            if(DOM.sfxError) { DOM.sfxError.currentTime=0; DOM.sfxError.play().catch(e=>{}); }
                            // 💥 PANGGIL EFEK LISTRIK & API DI SINI
                            createErrorSparks(); 
                        }, 300);
                    }
                }
            }

            setTimeout(resetBlaster, 2500); // Diperlama dikit resetnya
        }

        if (action !== 'trigger') {
            if (state.blasterWhiteActive && state.blasterBlackActive) DOM.blasterComboText.textContent = "READY: MASTER";
            else if (state.blasterWhiteActive) DOM.blasterComboText.textContent = "READY: FINISHER";
            else if (state.blasterBlackActive) DOM.blasterComboText.textContent = "READY: TRANSFORM";
        }
    };

// ============================================================
    // EFEK PARTIKEL: DARK LIGHTNING MASTER FORM
    // ============================================================
    const spawnMasterAura = () => {
        // HANYA JALAN JIKA SEDANG PAKAI MASTER FORM
        if (state.userData.activeCharacter !== 'master_form') return;

        const container = document.getElementById('kaitou-chat-body-container');
        if (!container) return;

        // Bikin 3 sampai 6 sambaran petir sekaligus (Random)
        const boltCount = Math.floor(Math.random() * 4) + 3;

        for (let i = 0; i < boltCount; i++) {
            const bolt = document.createElement('div');
            bolt.className = 'master-lightning-bolt';

            // POSISI ACAK (Di sekitar tengah badan model 3D)
            const topPos = 20 + Math.random() * 50; // Antara 20% - 70% tinggi layar
            const leftPos = 30 + Math.random() * 40; // Antara 30% - 70% lebar layar
            
            // UKURAN ACAK (Tinggi petir)
            const height = 50 + Math.random() * 150; // Antara 50px - 200px
            
            // ROTASI ACAK (Meliuk ke segala arah, 0 - 360 derajat)
            const rotation = Math.random() * 360;

            bolt.style.top = `${topPos}%`;
            bolt.style.left = `${leftPos}%`;
            bolt.style.height = `${height}px`;
            
            // Set variabel CSS untuk rotasi animasi
            bolt.style.setProperty('--rot', `${rotation}deg`);

            container.appendChild(bolt);

            // Bersihkan elemen petir setelah kilatannya selesai (300ms)
            setTimeout(() => {
                if (bolt.parentNode) bolt.remove();
            }, 300);
        }
    };

// ============================================================
    // EFEK PARTIKEL: AMBIENT EMBERS (MASTER FORM AURA)
    // ============================================================
    let emberInterval = null;

    const startMasterEmbers = () => {
        if (emberInterval) return; // Mencegah dobel interval
        
        const container = document.getElementById('kaitou-chat-body-container');
        if (!container) return;

        // Bikin debu api setiap 300 milidetik
        emberInterval = setInterval(() => {
            // Jangan buang-buang memori kalau chat window lagi ditutup
            if (!DOM.chatWindow.classList.contains('visible')) return;

            const ember = document.createElement('div');
            ember.className = 'master-ember';
            
            // Posisi acak dari kiri ke kanan
            ember.style.left = (Math.random() * 100) + '%';
            
            // Ukuran debu acak (2px - 6px)
            const size = 2 + Math.random() * 4;
            ember.style.width = size + 'px';
            ember.style.height = size + 'px';

            // Warnanya selang-seling antara Merah, Putih, dan Merah Gelap (Sesuai Armor)
            const colors = ['#ff0000', '#ffffff', '#8b0000'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            ember.style.background = color;
            ember.style.boxShadow = `0 0 10px 2px ${color}`;

            // Kecepatan terbang acak (2 detik sampai 4 detik)
            const dur = 2 + Math.random() * 2;
            ember.style.animationDuration = dur + 's';

            container.appendChild(ember);

            // Bersihkan setelah partikel sampai atas
            setTimeout(() => { if (ember.parentNode) ember.remove(); }, dur * 1000);
        }, 300);
    };

    const stopMasterEmbers = () => {
        if (emberInterval) {
            clearInterval(emberInterval);
            emberInterval = null;
        }
        // Sapu bersih sisa api yang masih ngambang di layar
        document.querySelectorAll('.master-ember').forEach(el => el.remove());
    };

    // ================== EVENT LISTENERS ==================
    const setupEventListeners = () => {
        DOM.garageGrid.addEventListener('click', (e) => {
            // Cek apakah yang diklik adalah tombol action (Beli/Gunakan)
            if (e.target.matches('.char-action-btn')) {
                handleGarageAction(e.target);
            }
        });
        DOM.chatButton.addEventListener("click", toggleChatWindow); 
        DOM.closeBtn.addEventListener("click", () => { 
            DOM.chatWindow.classList.remove("visible"); 
            DOM.modelViewer.pause(); // [OPTIMASI] Tidurkan GPU saat ditutup lewat tombol X
            closeAllPanels(); 
        });
        DOM.sendBtn.addEventListener("click", sendMessage);
        DOM.chatInput.addEventListener("keypress", (e) => e.key === "Enter" && sendMessage());
        DOM.uploadBtn.addEventListener("click", () => DOM.imageInput.click()); 
        DOM.videoUploadBtn.addEventListener("click", () => DOM.videoInput.click());
        DOM.imageInput.addEventListener("change", (e) => handleFileInput(e.target.files[0])); 
        DOM.videoInput.addEventListener("change", (e) => handleFileInput(e.target.files[0]));
        DOM.removeMediaBtn.addEventListener("click", resetInputs);
        DOM.fullscreenBtn.addEventListener("click", () => { if (!document.fullscreenElement) { DOM.chatWindow.requestFullscreen(); checkMissionCompletion(null, 'use_fullscreen'); } else { document.exitFullscreen(); } });
        DOM.toast.addEventListener('click', (e) => { if (e.target !== DOM.toastClose) { DOM.toast.classList.remove('visible'); toggleChatWindow(); } });
        DOM.toastClose.addEventListener('click', (e) => { e.stopPropagation(); DOM.toast.classList.remove('visible'); });
        
        DOM.animationControls.addEventListener("click", (e) => { 
            if (e.target.tagName === 'BUTTON' && e.target.dataset.animation) { 
                const anim = e.target.dataset.animation; 
                playAnimation(DOM.modelViewer, anim); 
                
                // 👇 TRIGGER PETIR KETIKA ANIMASI BERUBAH 👇
                spawnMasterAura();

                if (anim.toLowerCase().includes('kick')) checkMissionCompletion(null, 'animation_kick'); 
                else if (anim.toLowerCase().includes('jump')) checkMissionCompletion(null, 'animation_jump'); 
                else if (anim.toLowerCase().includes('twirl')) checkMissionCompletion(null, 'animation_twirl'); 
                else if (anim.toLowerCase().includes('punch')) checkMissionCompletion(null, 'animation_punch'); 
                else if (anim.toLowerCase().includes('run')) checkMissionCompletion(null, 'animation_run'); 
            } 
        });
        DOM.coinBalanceButton.addEventListener('click', () => openUserHub('shop'));
        DOM.missionToggleBtn.addEventListener("click", (e) => { e.stopPropagation(); const isVisible = DOM.missionPanel.classList.contains('visible'); closeAllPanels(); if (!isVisible) DOM.missionPanel.classList.add('visible'); });
        DOM.animationToggleBtn.addEventListener("click", (e) => { e.stopPropagation(); const isVisible = DOM.animationControls.classList.contains('visible'); closeAllPanels(); if (!isVisible) DOM.animationControls.classList.add('visible'); });
        DOM.closeHubBtn.addEventListener('click', () => { DOM.hubPopup.style.display = 'none'; });
        DOM.hubTabs.addEventListener('click', e => { if (e.target.matches('.hub-tab-btn')) { switchTab(e.target.dataset.tab); } });

        DOM.shopList.addEventListener('click', async (e) => { if (!e.target.matches('.redeem-btn')) return; const redeemButton = e.target; const itemId = redeemButton.dataset.itemId; const item = CONFIG.SHOP_ITEMS.find(i => i.id === itemId); if (!item) { alert('Item tidak valid!'); return; } const now = new Date(); const discountEndDate = CONFIG.DISCOUNT_END_DATE ? new Date(CONFIG.DISCOUNT_END_DATE) : new Date(0); let currentPrice = item.cost; if (now <= discountEndDate && item.discountCost) { currentPrice = item.discountCost; } if (state.userData.coins < currentPrice) { alert("Koin kamu tidak cukup!"); return; } const confirmed = confirm(`Anda yakin ingin menukarkan ${currentPrice} koin dengan "${item.name}"?`); if (!confirmed) return; redeemButton.disabled = true; redeemButton.textContent = 'Memproses...'; try { const userId = localStorage.getItem('kaitouVisitorId'); if (!userId) { alert('ID Pengguna tidak ditemukan. Coba refresh halaman.'); redeemButton.disabled = false; redeemButton.textContent = 'Tukar'; return; } const response = await fetch(`${CONFIG.APPS_SCRIPT_URL}?action=redeem_code&userId=${userId}&itemId=${itemId}`); const data = await response.json(); if (data.status === 'success') { alert(`Penukaran Berhasil!\n\nKode Anda adalah: ${data.code}\n\nHarap simpan kode ini baik-baik. Anda juga bisa melihatnya lagi di tab Riwayat.`); state.userData.coins = data.newBalance; saveUserData(); updateCoinDisplay(); const history = JSON.parse(localStorage.getItem("kaitouRedeemedCodes")) || []; history.push({ code: data.code, timestamp: Date.now() }); localStorage.setItem("kaitouRedeemedCodes", JSON.stringify(history)); populateShopList(); populateHistoryList(); } else { alert(`Gagal Menukar: ${data.message}`); redeemButton.disabled = false; redeemButton.textContent = 'Tukar'; } } catch (error) { alert('Terjadi kesalahan jaringan. Coba lagi nanti.'); redeemButton.disabled = false; redeemButton.textContent = 'Tukar'; console.error('Redeem Error:', error); } });
        DOM.historyList.addEventListener('click', (e) => { if (!e.target.matches('.copy-btn')) return; const button = e.target; const codeToCopy = button.dataset.code; navigator.clipboard.writeText(codeToCopy).then(() => { const originalText = button.textContent; button.textContent = 'Disalin!'; button.style.backgroundColor = '#4caf50'; setTimeout(() => { button.textContent = originalText; button.style.backgroundColor = ''; }, 2000); }).catch(err => { console.error('Gagal menyalin kode:', err); alert('Gagal menyalin kode. Coba lagi secara manual.'); }); });
        
        // BATTLE ACTION BUTTONS (JRPG UPDATE)
        DOM.battleActionButtons.addEventListener("click", e => { 
            if ("player" === state.isGameTurn && e.target.matches(".action-btn")) { 
                const action = e.target.dataset.action; 
                triggerVibration(10); 
                
                // Nonaktifkan tombol sementara biar gak di-spam
                DOM.battleActionButtons.querySelectorAll(".action-btn").forEach(btn => btn.disabled = true); 

                if (action === "punch") {
                    handlePlayerAttack('punch');
                } else if (action === "kick") {
                    handlePlayerAttack('kick');
                } else if (action === "special") {
                    handlePlayerAttack('special');
                } else if (action === "dodge") {
                    state.isPlayerDodging = true; 
                    window.Kaitou3D?.exec(engine => {
                        engine.playAnim("Jump1", "Idle", 0.12);
                        engine.triggerBattleCamera('dodge');
                    });
                    const dodgeChar = CONFIG.CHARACTERS.find(c => c.id === state.userData.activeCharacter) || CONFIG.CHARACTERS[0];
                    const dodgeName = (dodgeChar ? dodgeChar.name : "Kaitou-kun")
                        .replace("Kaitou-kun Master Form", "MASTER KAITOU")
                        .replace("Kaitou-kun", "KAITOU-KUN")
                        .toUpperCase();
                    showActionBanner(`${dodgeName} MENGHINDAR!`, "#2ecc71");
                    
                    // Dodge tidak serang, langsung oper ke musuh
                    setTimeout(() => switchTurn("enemy"), 1000);
                } 
            } 
        });
        DOM.saveUsernameBtn.addEventListener('click', () => { const username = DOM.usernameInput.value.trim(); if (username.length >= 3 && username.length <= 15 && /^[a-zA-Z0-9_ ]+$/.test(username)) { state.userData.username = username; DOM.usernamePopup.style.display = 'none'; finishInitialization(); DOM.chatScrollArea.innerHTML = ""; if(state.chatHistory.length > 1) renderOpeningChatBubbles(); setTimeout(() => { if (!DOM.chatWindow.classList.contains('visible')) DOM.chatWindow.classList.add("visible"); }, 300); } else { alert('Nama tidak valid! Gunakan 3-15 karakter (huruf, angka, spasi, _).'); } });
        DOM.usernameInput.addEventListener("keypress", (e) => e.key === "Enter" && DOM.saveUsernameBtn.click());
        if (DOM.startupLoadBtn) {
            DOM.startupLoadBtn.addEventListener('click', async () => {
                const targetId = DOM.startupRecoveryInput.value.trim();

                if (!targetId) {
                    alert("Masukkan kode dulu dong!");
                    return;
                }

                // Ubah tombol jadi loading
                const originalText = DOM.startupLoadBtn.textContent;
                DOM.startupLoadBtn.textContent = "⏳";
                DOM.startupLoadBtn.disabled = true;

                try {
                    // Fetch ke Server Google
                    const response = await fetch(`${CONFIG.APPS_SCRIPT_URL}?action=get_user_data&userId=${encodeURIComponent(targetId)}`);
                    const data = await response.json();

                    if (data.status === 'success') {
                        // Susun Data
                        const restoredData = {
                            username: data.username,
                            coins: parseInt(data.coins) || 0,
                            dayStreak: parseInt(data.streak) || 1,
                            fightsWon: parseInt(data.fights) || 0,
                            unlockedCharacters: typeof data.unlockedCharacters === 'string' ? JSON.parse(data.unlockedCharacters) : (data.unlockedCharacters || ['kaitou']),
                            activeCharacter: data.activeCharacter || 'kaitou',
                            dailyMissions: generateNewMissions(),
                            lastLoginDate: getTodayString()
                        };

                        // Simpan History (Kolom J)
                        if (data.history) {
                            localStorage.setItem('kaitouRedeemedCodes', data.history);
                        }

                        // Simpan Data Utama
                        localStorage.setItem('kaitouVisitorId', targetId);
                        localStorage.setItem('kaitouUserData', JSON.stringify(restoredData));
                        
                        alert(`Akun ditemukan! Selamat datang kembali, ${data.username}!`);
                        
                        // Reload agar semua setting diterapkan
                        location.reload(); 
                    } else {
                        alert("Kode salah atau tidak ditemukan di database.");
                        DOM.startupLoadBtn.textContent = originalText;
                        DOM.startupLoadBtn.disabled = false;
                    }
                } catch (error) {
                    console.error(error);
                    alert("Gagal koneksi ke server.");
                    DOM.startupLoadBtn.textContent = originalText;
                    DOM.startupLoadBtn.disabled = false;
                }
            });
        }
        DOM.rankDisplay.addEventListener('click', () => { const activeType = DOM.leaderboardTypeSelector.querySelector('.active').dataset.leaderboardType; displayFullLeaderboard(activeType); });
        DOM.closeLeaderboardBtn.addEventListener('click', () => { DOM.leaderboardPopup.style.display = 'none'; });
        DOM.leaderboardTypeSelector.addEventListener('click', (e) => { if (e.target.matches('.leaderboard-type-btn')) { const type = e.target.dataset.leaderboardType; displayFullLeaderboard(type); } });

        // 1. Masuk Mode Pameran (Otomatis Fullscreen)
        if(DOM.viewModeBtn) {
            DOM.viewModeBtn.addEventListener('click', () => {
                // Tambah class ke container utama
                DOM.chatbotContainer.classList.add('kaitou-showcase-active');
                
                // Munculkan panel animasi (pastikan elemen ada)
                if(DOM.animationControls) {
                    DOM.animationControls.classList.add('visible');
                }
                
                // [BARU] Paksa Masuk Fullscreen
                if (!document.fullscreenElement) {
                    if (DOM.chatWindow.requestFullscreen) {
                        DOM.chatWindow.requestFullscreen().catch(err => {
                            console.log("Fullscreen ditolak browser:", err);
                        });
                    } else if (DOM.chatWindow.webkitRequestFullscreen) { /* Safari */
                        DOM.chatWindow.webkitRequestFullscreen();
                    } else if (DOM.chatWindow.msRequestFullscreen) { /* IE11 */
                        DOM.chatWindow.msRequestFullscreen();
                    }
                }
                
                // (Alert saya hapus supaya transisi ke fullscreen lebih mulus & tidak terganggu)
            });
        }

        // 2. Keluar Mode Pameran
        if(DOM.exitViewModeBtn) {
            DOM.exitViewModeBtn.addEventListener('click', () => {
                // Hapus class container
                DOM.chatbotContainer.classList.remove('kaitou-showcase-active');

                // [BARU] Keluar dari Fullscreen juga
                if (document.fullscreenElement) {
                    if (document.exitFullscreen) {
                        document.exitFullscreen().catch(err => console.log(err));
                    } else if (document.webkitExitFullscreen) { /* Safari */
                        document.webkitExitFullscreen();
                    } else if (document.msExitFullscreen) { /* IE11 */
                        document.msExitFullscreen();
                    }
                }
            });
        }

        if(DOM.closeSafeBtn) DOM.closeSafeBtn.addEventListener('click', closeSafeGame);
        if(DOM.safeDial) {
            DOM.safeDial.addEventListener('mousedown', (e) => { state.isDraggingDial = true; handleDialInput(e); });
            window.addEventListener('mousemove', (e) => { if(state.isDraggingDial) handleDialInput(e); });
            window.addEventListener('mouseup', () => handleDialInput(null, true));
            DOM.safeDial.addEventListener('touchstart', (e) => { state.isDraggingDial = true; handleDialInput(e); }, {passive: false});
            window.addEventListener('touchmove', (e) => { if(state.isDraggingDial) { e.preventDefault(); handleDialInput(e); } }, {passive: false});
            window.addEventListener('touchend', () => handleDialInput(null, true));
        }

        setupRunnerControls();

// BLASTER LISTENERS
        if(DOM.blasterModeBtn) DOM.blasterModeBtn.addEventListener('click', () => { 
            initBlasterAudioEngine();
            DOM.blasterOverlay.style.display = 'flex'; 
            resetBlaster(); 
        });
        if(DOM.closeBlasterBtn) DOM.closeBlasterBtn.addEventListener('click', () => { DOM.blasterOverlay.style.display = 'none'; resetBlaster(); });
        
        if(DOM.btnWhite) DOM.btnWhite.addEventListener('click', () => handleBlasterAction('white'));
        if(DOM.btnBlack) DOM.btnBlack.addEventListener('click', () => handleBlasterAction('black'));
        if(DOM.btnTrigger) DOM.btnTrigger.addEventListener('click', () => handleBlasterAction('trigger'));

        // ============================================================
        // 🪐 FASE 1 & 2: LISTENER ORBIT MULTIVERSE & INVASI KOTA (LIMIT 1X SEHARI)
        // ============================================================
        const DAILY_ORBIT_LIMIT = 1; // 👈 Maksimal 1 Earth (100 Koin) per hari agar tidak bisa di-farming!

        const getOrbitDailyUsage = () => {
            const today = getTodayString();
            let usage = null;
            try { usage = JSON.parse(localStorage.getItem('kaitouOrbitDaily')); } catch (e) {}
            if (!usage || usage.date !== today) {
                usage = { date: today, count: 0 };
            }
            return usage;
        };

        const orbitModeBtn = document.getElementById('orbit-mode-btn');
        const orbitOverlay = document.getElementById('kaitou-orbit-overlay');
        const closeOrbitBtn = document.getElementById('close-orbit-btn');
        const orbitScanBtn = document.getElementById('orbit-scan-sector-btn');
        const orbitHomeBtn = document.getElementById('orbit-home-btn');
        const orbitRetreatBtn = document.getElementById('orbit-retreat-btn');
        const orbitInvadeBtn = document.getElementById('orbit-invade-btn');
        const orbitPlanetCard = document.getElementById('orbit-planet-card');
        const orbitInvasionHud = document.getElementById('orbit-invasion-hud');
        const orbitHintText = document.getElementById('orbit-hint-text');
        const orbitVictoryModal = document.getElementById('orbit-victory-modal');

        const invSkill1 = document.getElementById('inv-skill-1');
        const invSkill2 = document.getElementById('inv-skill-2');
        const invSkill3 = document.getElementById('inv-skill-3');
        const victoryClaimBtn = document.getElementById('victory-claim-btn');

        let currentSectorNum = 1;
        let cityHP = 100;
        let cityCharge = 0;
        let isCityConquered = false;

        const showOrbitGalaxyUI = () => {
            orbitPlanetCard.style.display = 'block';
            orbitInvasionHud.style.display = 'none';
            orbitVictoryModal.style.display = 'none';
            orbitScanBtn.style.display = 'inline-block';
            orbitHomeBtn.style.display = 'inline-block';
            if (orbitRetreatBtn) orbitRetreatBtn.style.display = 'none';
            orbitHintText.textContent = '👆 Geser layar 360° untuk melihat sekeliling & Klik salah satu Earth di angkasa!';
        };

        const updateOrbitCardUI = (planet) => {
            if (!planet) return;
            const tagEl = document.getElementById('orbit-earth-tag');
            const nameEl = document.getElementById('orbit-earth-name');
            const popEl = document.getElementById('orbit-earth-pop');
            const threatEl = document.getElementById('orbit-earth-threat');
            const heroesEl = document.getElementById('orbit-earth-heroes');
            const rewardBadgeEl = document.querySelector('#orbit-planet-card .earth-reward-badge');
            const dailyUsage = getOrbitDailyUsage();
            const orbitReward = 100 * getCoinMultiplier();

            if (rewardBadgeEl) rewardBadgeEl.textContent = `🪙 ${orbitReward} Koin`;
            nameEl.textContent = planet.name;
            popEl.textContent = planet.destroyed ? '0 Jiwa (Musnah)' : planet.population;
            threatEl.textContent = planet.destroyed ? 'Hancur Total' : planet.threat;
            heroesEl.textContent = planet.destroyed ? 'Seluruh Pahlawan Tumbang' : planet.heroes;

            if (planet.isHome) {
                tagEl.textContent = 'BUMI ASAL KITA';
                tagEl.className = 'earth-status-tag tag-home';
                threatEl.style.color = '#00eaff';
                orbitInvadeBtn.disabled = true;
                orbitInvadeBtn.textContent = '🛡️ BUMI ASAL (TIDAK BISA DIHANCURKAN)';
            } else if (planet.destroyed) {
                tagEl.textContent = 'TELAH DITAKLUKKAN';
                tagEl.className = 'earth-status-tag tag-target';
                threatEl.style.color = '#888';
                orbitInvadeBtn.disabled = true;
                orbitInvadeBtn.textContent = `✅ ${planet.name} SUDAH RATA DENGAN TANAH`;
            } else if (dailyUsage.count >= DAILY_ORBIT_LIMIT) {
                tagEl.textContent = 'BATAS HARIAN TERCAPAI';
                tagEl.className = 'earth-status-tag tag-target';
                threatEl.style.color = '#f39c12';
                orbitInvadeBtn.disabled = true;
                orbitInvadeBtn.textContent = `⏳ ENERGI INVASI HABIS (${dailyUsage.count}/${DAILY_ORBIT_LIMIT} HARI INI - RESET BESOK)`;
            } else {
                tagEl.textContent = 'TARGET MULTIVERSE';
                tagEl.className = 'earth-status-tag tag-target';
                threatEl.style.color = '#ff5252';
                orbitInvadeBtn.disabled = false;
                orbitInvadeBtn.textContent = `☄️ DATANG & HANCURKAN ${planet.name} (${orbitReward} 🪙)`;
            }
        };

        const updateInvasionHUD = () => {
            const currentClicks = Math.min(100, Math.floor(cityCharge));
            document.getElementById('inv-hp-fill').style.width = `${Math.max(0, cityHP)}%`;
            document.getElementById('inv-hp-text').textContent = `KEUTUHAN KOTA & PAHLAWAN: ${Math.max(0, Math.round(cityHP))}%`;
            document.getElementById('inv-charge-fill').style.width = `${currentClicks}%`;
            document.getElementById('inv-charge-text').textContent = `⚡ ENERGI FINISHER: ${currentClicks}% (${currentClicks} / 100 KLIK)`;

            invSkill1.disabled = cityCharge < 35;
            invSkill2.disabled = cityCharge < 65;
            invSkill3.disabled = cityCharge < 100;
        };

        if (orbitModeBtn && orbitOverlay) {
            orbitModeBtn.addEventListener('click', () => {
                closeAllPanels();
                if (DOM.sfxTring) { DOM.sfxTring.currentTime = 0; DOM.sfxTring.play().catch(()=>{}); }

                DOM.chatWindow.classList.add('orbit-fullscreen-expand');
                if (!document.fullscreenElement && DOM.chatWindow.requestFullscreen) {
                    DOM.chatWindow.requestFullscreen().catch(() => {});
                }

                showOrbitGalaxyUI();
                orbitOverlay.style.display = 'block';

                const flash = document.getElementById('orbit-warp-flash');
                if (flash) {
                    flash.classList.remove('radar-map-transition');
                    void flash.offsetWidth;
                    flash.classList.add('radar-map-transition');
                    setTimeout(() => flash.classList.remove('radar-map-transition'), 1200);
                }

                window.Kaitou3D?.exec(engine => {
                    engine.onPlanetSelectedCallback = updateOrbitCardUI;
                    engine.setMode('orbit');
                    engine.startRadarZoomOutToEarth();
                });
            });
        }

        if (closeOrbitBtn) {
            closeOrbitBtn.addEventListener('click', () => {
                orbitOverlay.style.display = 'none';
                DOM.chatWindow.classList.remove('orbit-fullscreen-expand');
                if (document.fullscreenElement && document.exitFullscreen) {
                    document.exitFullscreen().catch(() => {});
                }
                window.Kaitou3D?.exec(engine => engine.setMode('chat'));
            });
        }

        if (orbitRetreatBtn) {
            orbitRetreatBtn.addEventListener('click', () => {
                showOrbitGalaxyUI();
                window.Kaitou3D?.exec(engine => {
                    engine.setMode('orbit');
                    updateOrbitCardUI(engine.selectedPlanet);
                });
            });
        }

        if (orbitScanBtn) {
            orbitScanBtn.addEventListener('click', () => {
                currentSectorNum += Math.floor(Math.random() * 15) + 1;
                document.getElementById('orbit-sector-title').textContent = `SEKTOR MULTIVERSE #${String(currentSectorNum).padStart(3, '0')}`;
                const flash = document.getElementById('orbit-warp-flash');
                if (flash) {
                    flash.style.background = '#00eaff';
                    flash.style.opacity = '0.75';
                    setTimeout(() => { flash.style.opacity = '0'; }, 300);
                }
                if (DOM.sfxTring) { DOM.sfxTring.currentTime = 0; DOM.sfxTring.play().catch(()=>{}); }
                window.Kaitou3D?.exec(engine => {
                    engine.generateGalaxySector(false);
                    if (engine.planets[1]) engine.focusOnPlanet(engine.planets[1], false);
                });
            });
        }

        if (orbitHomeBtn) {
            orbitHomeBtn.addEventListener('click', () => {
                currentSectorNum = 1;
                document.getElementById('orbit-sector-title').textContent = `SEKTOR MULTIVERSE #001`;
                window.Kaitou3D?.exec(engine => {
                    engine.generateGalaxySector(true);
                    engine.focusOnPlanet(engine.planets[0], false);
                });
            });
        }

        if (orbitInvadeBtn) {
            orbitInvadeBtn.addEventListener('click', () => {
                const dailyUsage = getOrbitDailyUsage();
                if (dailyUsage.count >= DAILY_ORBIT_LIMIT) {
                    alert('⚡ Energi Invasi Multiverse hari ini sudah habis! Kembali lagi besok.');
                    return;
                }

                window.Kaitou3D?.exec(engine => {
                    const target = engine.selectedPlanet;
                    if (!target || target.isHome || target.destroyed) return;

                    cityHP = 100;
                    cityCharge = 0;
                    isCityConquered = false;
                    updateInvasionHUD();

                    const crowdEl = document.getElementById('inv-crowd-status');
                    crowdEl.textContent = '🚓 Lalu Lintas & Patroli: Normal';
                    crowdEl.className = 'crowd-calm';
                    document.getElementById('inv-city-title').textContent = `INVASI: ${target.name}`;

                    orbitPlanetCard.style.display = 'none';
                    orbitScanBtn.style.display = 'none';
                    orbitHomeBtn.style.display = 'none';
                    orbitHintText.textContent = '🔴 MENEMBUS ATMOSFER DENGAN RED LINES WARP...';

                    if (DOM.sfxBlastNormal) { DOM.sfxBlastNormal.currentTime = 0; DOM.sfxBlastNormal.play().catch(()=>{}); }

                    engine.onCityHitCallback = (hpDmg, chargeGain) => {
                        if (isCityConquered) return;
                        cityHP = Math.max(0, cityHP - hpDmg);
                        cityCharge = Math.min(100, cityCharge + chargeGain);
                        updateInvasionHUD();

                        crowdEl.textContent = '🚨 DARURAT: MOBIL & POLISI PANIK!';
                        crowdEl.className = 'crowd-panic';

                        if (DOM.sfxMonsterHit) { DOM.sfxMonsterHit.currentTime = 0; DOM.sfxMonsterHit.play().catch(()=>{}); }
                        triggerVibration(35);

                        if (cityHP <= 0) {
                            isCityConquered = true;
                            target.destroyed = true;
                            if (DOM.sfxBlastFinisher) { DOM.sfxBlastFinisher.currentTime = 0; DOM.sfxBlastFinisher.play().catch(()=>{}); }
                            triggerVibration([100, 50, 200]);

                            setTimeout(() => {
                                document.getElementById('victory-earth-title').textContent = `${target.name} HANCUR TOTAL!`;
                                document.getElementById('victory-coin-amount').textContent = 100 * getCoinMultiplier();
                                orbitVictoryModal.style.display = 'flex';
                            }, 650);
                        }
                    };

                    const flash = document.getElementById('orbit-warp-flash');
                    setTimeout(() => {
                        if (flash) {
                            flash.style.background = '#ff1111';
                            flash.style.opacity = '0.9';
                            setTimeout(() => { flash.style.opacity = '0'; }, 350);
                        }
                    }, 750);

                    engine.startRedLinesDive(() => {
                        orbitInvasionHud.style.display = 'flex';
                        if (orbitRetreatBtn) orbitRetreatBtn.style.display = 'inline-block';
                        orbitHintText.textContent = '💥 KLIK MOBIL / GEDUNG KOTA UNTUK MENEMBAKKAN LASER!';
                    });
                });
            });
        }

        if (invSkill1) {
            invSkill1.addEventListener('click', () => {
                if (cityCharge < 35 || isCityConquered) return;
                cityCharge = Math.max(0, cityCharge - 35);
                updateInvasionHUD();
                window.Kaitou3D?.exec(engine => engine.triggerCityFinisher(1));
            });
        }
        if (invSkill2) {
            invSkill2.addEventListener('click', () => {
                if (cityCharge < 65 || isCityConquered) return;
                cityCharge = Math.max(0, cityCharge - 65);
                updateInvasionHUD();
                window.Kaitou3D?.exec(engine => engine.triggerCityFinisher(2));
            });
        }
        if (invSkill3) {
            invSkill3.addEventListener('click', () => {
                if (cityCharge < 100 || isCityConquered) return;
                cityCharge = 0;
                updateInvasionHUD();
                window.Kaitou3D?.exec(engine => engine.triggerCityFinisher(3));
            });
        }

        // KLAIM HADIAH 100 KOIN (SIMPAN KUOTA HARIAN ANTI-FARMING!)
        if (victoryClaimBtn) {
            victoryClaimBtn.addEventListener('click', () => {
                const usage = getOrbitDailyUsage();
                if (usage.count < DAILY_ORBIT_LIMIT) {
                    usage.count++;
                    localStorage.setItem('kaitouOrbitDaily', JSON.stringify(usage));

                    const rewardCoins = 100 * getCoinMultiplier();
                    state.userData.coins = (state.userData.coins || 0) + rewardCoins;
                    updateCoinDisplay();
                    saveUserData();
                    if (DOM.sfxMissionComplete) { DOM.sfxMissionComplete.currentTime = 0; DOM.sfxMissionComplete.play().catch(()=>{}); }

                    let msg = `🪐 Invasi Multiverse Sukses! Kamu menghancurkan planet target dan membawa pulang ${rewardCoins} Koin!`;
                    if (getCoinMultiplier() > 1) msg += ` (Buff Master Form 2x Aktif!)`;
                    addMessageToChat('bot', msg);
                }

                showOrbitGalaxyUI();
                window.Kaitou3D?.exec(engine => {
                    engine.setMode('orbit');
                    updateOrbitCardUI(engine.selectedPlanet);
                });
            });
        }

// 👇 LISTENER TOMBOL AKUN (Copy & Load) 👇
        // 1. Tombol Salin Kode
        if(DOM.copyRecoveryBtn) {
            DOM.copyRecoveryBtn.addEventListener('click', () => {
                DOM.userRecoveryInput.select();
                navigator.clipboard.writeText(DOM.userRecoveryInput.value);
                
                // Ubah teks tombol sebentar
                const originalText = DOM.copyRecoveryBtn.textContent;
                DOM.copyRecoveryBtn.textContent = "Disalin!";
                setTimeout(() => DOM.copyRecoveryBtn.textContent = originalText, 2000);
            });
        }

                // 2. Tombol Load Akun
        if(DOM.loadAccountBtn) {
            DOM.loadAccountBtn.addEventListener('click', restoreAccount);
        }

        // 3. Tombol Sambungkan ke Aplikasi HP (1-Klik)
        const connectBtn = document.getElementById("connect-app-btn");
        if (connectBtn) {
            connectBtn.addEventListener("click", () => {
                const userId = localStorage.getItem("kaitouVisitorId");
                const username = (state && state.userData && state.userData.username) ? state.userData.username : "Sobat Kaitou";
                if (!userId) {
                    alert("Silakan buat nama panggilanmu di website terlebih dahulu!");
                    return;
                }
                // Buka Deep Link ke Aplikasi KaitouStream di HP
                window.location.href = `kaitoustream://sync?userId=${encodeURIComponent(userId)}&username=${encodeURIComponent(username)}`;
            });
        }

    };
// ============================================================
// MIXER AUDIO (SETTING VOLUME)
    // ============================================================
    const setupAudioMixer = () => {
        
        // ATUR VOLUME MASING-MASING SUARA (Skala 0.0 sampai 1.0)
        if (DOM.sfxTring) DOM.sfxTring.volume = 1.0;
        
        // Suara Standby
        if (DOM.sfxStandbyWhite) DOM.sfxStandbyWhite.volume = 0.5; 
        if (DOM.sfxStandbyBlack) DOM.sfxStandbyBlack.volume = 0.5;
        if (DOM.sfxStandbyMaster) DOM.sfxStandbyMaster.volume = 0.5;
        
        // Suara Efek Tembakan & Ledakan
        if (DOM.sfxBlastNormal) DOM.sfxBlastNormal.volume = 1.0;
        if (DOM.sfxBlastFinisher) DOM.sfxBlastFinisher.volume = 1.0;
        if (DOM.sfxHenshinDefault) DOM.sfxHenshinDefault.volume = 1.0;
        if (DOM.sfxHenshinMaster) DOM.sfxHenshinMaster.volume = 1.0;
        if (DOM.sfxError) DOM.sfxError.volume = 0.8;

        // KITA HAPUS FUNGSI makeSeamless() KARENA FORMAT .OGG SUDAH 
        // OTOMATIS SEAMLESS BERKAT ATRIBUT 'loop' DI HTML.
    };

    const initialize = () => {
        initializeUserData();
        setupEventListeners();
        setupAudioMixer();
        const checkDarkMode = () => { 
            const isDark = document.body.classList.contains("dark-mode") || document.documentElement.classList.contains("dark-mode"); 
            DOM.chatbotContainer.classList.toggle("kaitou-dark-mode", isDark); 
        }; 
        const observer = new MutationObserver(checkDarkMode); 
        observer.observe(document.body, { attributes: true, attributeFilter: ["class"] }); 
        checkDarkMode(); 
        
        // [NATIVE THREE.JS] Tidurkan GPU di awal jika jendela chat belum dibuka
        window.Kaitou3D?.exec(engine => {
            if (!DOM.chatWindow.classList.contains('visible')) {
                engine.pause();
            }
        });

        const updateCountdown = () => {
            const now = new Date(); 
            let nextReset = new Date(); 
            nextReset.setHours(CONFIG.MISSION_RESET_HOUR_LOCAL, 0, 0, 0); 
            if (now > nextReset) nextReset.setDate(nextReset.getDate() + 1); 
            
            const diff = nextReset - now; 
            const hours = String(Math.floor(diff / 36e5)).padStart(2, "0"); 
            const minutes = String(Math.floor(diff % 36e5 / 6e4)).padStart(2, "0"); 
            const seconds = String(Math.floor(diff % 6e4 / 1e3)).padStart(2, "0"); 
            if (DOM.missionCountdownElem) DOM.missionCountdownElem.textContent = `Reset dalam: ${hours}:${minutes}:${seconds}`; 
        }; 
        updateCountdown(); 
        setInterval(updateCountdown, 1000);
        
        setInterval(() => { 
            const isBattle = "flex" === DOM.battleOverlay.style.display; 
            const isSafeGame = state.isSafeGameActive;
            const isRunner = state.isRunnerActive;
            const hasMonsters = DOM.missionMapContainer.querySelectorAll(".monster-dot, .yellow-dot, .blue-dot").length > 0; 
            if (!isBattle && !isSafeGame && !isRunner && !hasMonsters) { 
                const now = Date.now(); 
                if (now - (state.userData.lastMonsterSpawn || 0) > 1 * 60 * 1000) { 
                    addMessageToChat("bot", "🚨 Sinyal baru terdeteksi di peta!"); 
                    spawnMonsters(); 
                    state.userData.lastMonsterSpawn = now; 
                    saveUserData(); 
                } 
            } 
        }, 60000);
        
        setTimeout(() => { 
            if (!DOM.chatWindow.classList.contains('visible') && DOM.usernamePopup.style.display !== 'flex') { 
                const fbPopup = document.getElementById('kaitou-fb-popup');
                const isFbPopupOpen = fbPopup && fbPopup.classList.contains('show');
                if (isFbPopupOpen) {
                    const closeFb = document.getElementById('kaitou-popup-close');
                    const neverFb = document.getElementById('kaitou-popup-never-show');
                    const showToastAfterPopup = () => {
                        setTimeout(() => {
                            if (!DOM.chatWindow.classList.contains('visible') && DOM.usernamePopup.style.display !== 'flex') {
                                DOM.toast.classList.add('visible');
                            }
                        }, 400);
                    };
                    if (closeFb) closeFb.addEventListener('click', showToastAfterPopup, { once: true });
                    if (neverFb) neverFb.addEventListener('click', showToastAfterPopup, { once: true });
                } else {
                    DOM.toast.classList.add('visible'); 
                }
            } 
        }, 1100);
    };

    initialize();
});