const translations = {
  "zh-Hans": {
    pageTitle: "AudioRouter | 每个应用，都有自己的声场", metaDescription: "AudioRouter - 让每个 Mac 应用去它该去的扬声器。",
    skipLink: "跳至主要内容", brandHome: "AudioRouter 首页", mainNavigation: "主页导航", languageSelector: "语言选择", navHow: "如何工作", navDocs: "文档", navFeatures: "能力", navCompare: "对比", navFaq: "FAQ", headerAction: "下载",
    heroKicker: "macOS 音频分流工具", heroTitle: "每个应用，<br><em>都有自己的声场。</em>", heroIntro: "把音乐送往 HomePod，把会议留在耳机，把通知留给 Mac。AudioRouter 让声音不再只有一个出口。", betaAction: "下载最新版", howAction: "看看它如何工作", platformNote: "为 macOS 14.2+ 打造", systemOutputNote: "不改变系统默认输出",
    routingDemo: "AudioRouter 路由演示", nowPlaying: "正在播放", threeRules: "3 条规则", sources: "来源", outputs: "输出", musicApp: "网易云音乐", playing: "正在播放", microphoneConnected: "麦克风已接入", twoTabsPlaying: "2 个标签播放中", livingRoom: "客厅", personalFocus: "个人专注", macbookSpeaker: "MacBook 扬声器", systemDefault: "系统默认", connected: "已连接", captureSelectedOnly: "仅捕获已选择应用", routeTo: "音乐 → {output}", homepod: "客厅 HomePod", airpods: "AirPods Pro",
    problemKicker: "声音不该是一刀切", problemTitle: "系统只有一个<br>音频出口。<br><em>你的工作不是。</em>", problemIntro: "Mac 的默认输出是一把大锤：切到 HomePod，会议、提示音和每个浏览器标签都会跟着走。AudioRouter 给每个应用一条独立路径。", music: "音乐", roomSpeakers: "房间里的扬声器", meetings: "会议", headphones: "耳机", everythingElse: "其他一切", stillOnMac: "仍在 Mac",
    workflowKicker: "一条规则，就够了", workflowTitle: "看见应用，选定目的地，<em>剩下交给它。</em>", stepOneTitle: "识别正在发声的应用", stepOneCopy: "从真正播放音频的进程开始，清楚地看见声音来自哪里。", stepTwoTitle: "指定它该去的地方", stepTwoCopy: "本机设备或局域网中的 HomePod，都可以成为一条专属路由。", automatic: "自动", stepThreeTitle: "下次播放，自动接管", stepThreeCopy: "规则会保存。应用开始播放时，输出随之就位，无须再次切换系统声音。",
    featuresKicker: "不止是“投放”", featuresTitle: "为声音建立一套<br><em>更有边界感的秩序。</em>", coreCapability: "核心能力", featureOneTitle: "真正的按应用分流", featureOneCopy: "只有你选中的应用会被路由。其他声音继续留在原来的默认输出，不会被一并带走。", featureTwoTitle: "直接发现 HomePod", featureTwoCopy: "通过局域网发现扬声器，不必先把它设成 macOS 系统输出。", featureThreeTitle: "菜单栏里，随时可控", featureThreeCopy: "路由状态、音量与停止控制始终在手边，不需要守着终端。", featureFourTitle: "从稳定的基础开始", featureFourCopy: "默认走已验证的独立 AirPlay 传输路径。AirPlay 2 控制是实验性能力，会清晰标注状态与所需权限。",
    compareKicker: "不是同一类工具", compareTitle: "少切换，<br><em>多一点掌控。</em>", compareIntro: "它不替代系统 AirPlay，而是把系统没有提供的“按应用”这一层补上。", comparisonTable: "产品能力对比", capability: "能力", systemAirplay: "系统 AirPlay", virtualAudioTools: "常规虚拟音频工具", targetSingleApp: "指定单个应用", nativeRules: "原生规则", globalSwitch: "全局切换", complexSetup: "依赖复杂设置", homepodNotSystemOutput: "HomePod 不设为系统输出", supported: "支持", unsupported: "不支持", variesByTool: "因工具而异", restoreRules: "自动恢复规则", usuallyManual: "通常手动", homepodDiscovery: "针对 HomePod 的发现与状态", builtIn: "内建", systemLevel: "系统级", usuallyAbsent: "通常没有",
    boundaryKicker: "清楚的边界，可靠的体验", boundaryTitle: "它只承诺<br><em>它能可靠做到的事。</em>", boundaryCopy: "AudioRouter 专注在“将可安全归属的应用音频送往指定输出”。实时游戏与通话不适合 AirPlay 延迟；部分受 DRM 保护的内容、无法可靠识别归属的浏览器进程也会被明确提示，而不是悄悄做出错误路由。", compatibilityAction: "反馈问题或建议", closingKicker: "现在，听你想听的", closingTitle: "让你的 Mac<br>终于懂得<em>分寸。</em>", footerLineOne: "Per-app audio routing for macOS.", footerLineTwo: "Built for the sounds that matter.", releaseHistory: "版本记录", feedback: "问题与建议", mainSite: "Context Tech", repositoryLink: "GitHub 仓库", navFaq: "FAQ", faqKicker: "常见问题", faqTitle: "少一点疑问，<br><em>多一点掌控。</em>", faqOneQ: "会不会改变系统默认输出？", faqOneA: "不会。AudioRouter 只路由你选择的应用，其他系统声音继续走原来的输出。", faqTwoQ: "需要哪些权限？", faqTwoA: "路由应用音频需要系统音频捕获权限。辅助功能权限只用于可选的播放控制。", faqThreeQ: "HomePod 需要先设为系统输出吗？", faqThreeA: "不需要。AudioRouter 会直接发现局域网中的 HomePod。", faqFourQ: "有哪些限制？", faqFourA: "实时游戏、通话、DRM 内容和无法可靠识别归属的浏览器音频仍可能不适合或无法路由。", privacyAnalytics: "本网站使用 Cloudflare Web Analytics 收集匿名的访问指标，不关联媒体内容。"
  },
  en: {
    pageTitle: "AudioRouter | Every app, in its own soundscape", metaDescription: "AudioRouter sends each Mac app to the speaker where it belongs.",
    skipLink: "Skip to main content", brandHome: "AudioRouter home", mainNavigation: "Main navigation", languageSelector: "Language selector", navHow: "How it works", navDocs: "Docs", navFeatures: "Features", navCompare: "Compare", navFaq: "FAQ", headerAction: "Download",
    heroKicker: "macOS audio routing", heroTitle: "Every app,<br><em>in its own soundscape.</em>", heroIntro: "Send music to HomePod, keep calls in your headphones, and leave notifications on your Mac. AudioRouter gives sound more than one way out.", betaAction: "Download latest", howAction: "See how it works", platformNote: "Built for macOS 14.2+", systemOutputNote: "Keeps your system output unchanged",
    routingDemo: "AudioRouter routing demo", nowPlaying: "Now playing", threeRules: "3 rules", sources: "SOURCES", outputs: "OUTPUTS", musicApp: "Music", playing: "Playing", microphoneConnected: "Microphone connected", twoTabsPlaying: "2 tabs playing", livingRoom: "Living room", personalFocus: "Personal focus", macbookSpeaker: "MacBook speakers", systemDefault: "System default", connected: "Connected", captureSelectedOnly: "Captures selected apps only", routeTo: "Music → {output}", homepod: "Living room HomePod", airpods: "AirPods Pro",
    problemKicker: "Sound should not be all or nothing", problemTitle: "Your system has one<br>audio output.<br><em>Your work does not.</em>", problemIntro: "Your Mac's default output is a blunt instrument: switch to HomePod and calls, alerts, and every browser tab follow. AudioRouter gives each app an independent path.", music: "Music", roomSpeakers: "Room speakers", meetings: "Meetings", headphones: "Headphones", everythingElse: "Everything else", stillOnMac: "Stays on your Mac",
    workflowKicker: "One rule is enough", workflowTitle: "See the app, choose its destination,<em> leave the rest to it.</em>", stepOneTitle: "Identify the app making sound", stepOneCopy: "Start with the process that is actually playing audio and see exactly where the sound comes from.", stepTwoTitle: "Choose where it should go", stepTwoCopy: "A local device or a HomePod on your network can become its dedicated route.", automatic: "Auto", stepThreeTitle: "Next time, it takes over", stepThreeCopy: "Rules persist. When an app starts playing, its output is ready, without changing your system audio again.",
    featuresKicker: "More than casting", featuresTitle: "Give sound a system<br><em>with better boundaries.</em>", coreCapability: "CORE CAPABILITY", featureOneTitle: "True per-app routing", featureOneCopy: "Only the apps you choose are routed. Everything else stays on its original default output.", featureTwoTitle: "Discover HomePod directly", featureTwoCopy: "Find speakers on your local network without making them the macOS system output first.", featureThreeTitle: "Always within reach", featureThreeCopy: "Route status, volume, and stop controls stay in the menu bar, not hidden in a terminal.", featureFourTitle: "Built on a stable foundation", featureFourCopy: "Uses a proven independent AirPlay transport by default. AirPlay 2 controls are experimental and clearly show their status and required permissions.",
    compareKicker: "Not the same kind of tool", compareTitle: "Switch less,<br><em>control more.</em>", compareIntro: "It does not replace system AirPlay. It fills in the per-app layer that macOS does not provide.", comparisonTable: "Product capability comparison", capability: "Capability", systemAirplay: "System AirPlay", virtualAudioTools: "Virtual audio tools", targetSingleApp: "Target a single app", nativeRules: "Native rules", globalSwitch: "Global switch", complexSetup: "Complex setup", homepodNotSystemOutput: "HomePod without system output", supported: "Supported", unsupported: "Unsupported", variesByTool: "Varies by tool", restoreRules: "Restore rules automatically", usuallyManual: "Usually manual", homepodDiscovery: "HomePod discovery and status", builtIn: "Built in", systemLevel: "System level", usuallyAbsent: "Usually absent",
    boundaryKicker: "Clear boundaries, reliable results", boundaryTitle: "It promises only<br><em>what it can do reliably.</em>", boundaryCopy: "AudioRouter focuses on sending safely attributable app audio to a chosen output. Real-time games and calls are not suited to AirPlay latency. DRM-protected media and browser processes whose ownership cannot be reliably identified are called out clearly instead of being routed incorrectly.", compatibilityAction: "Report an issue or idea", closingKicker: "Now hear what you want", closingTitle: "Let your Mac<br>finally learn<em> some restraint.</em>", footerLineOne: "Per-app audio routing for macOS.", footerLineTwo: "Built for the sounds that matter.", releaseHistory: "Release history", feedback: "Issues and ideas", mainSite: "Context Tech", repositoryLink: "GitHub repository", navFaq: "FAQ", faqKicker: "Frequently asked", faqTitle: "Fewer questions,<br><em>more control.</em>", faqOneQ: "Will it change my Mac’s system output?", faqOneA: "No. AudioRouter only routes the app you choose; other system audio keeps its existing output.", faqTwoQ: "Do I need extra permissions?", faqTwoA: "Routing app audio needs System Audio Capture. Accessibility is only needed for optional media controls.", faqThreeQ: "Does it support HomePod?", faqThreeA: "Yes. AudioRouter discovers HomePod on your local network without making it the macOS output first.", faqFourQ: "What are the limits?", faqFourA: "Real-time calls and games, DRM-protected content, and browser audio that cannot be attributed may not be routable.", privacyAnalytics: "This website uses Cloudflare Web Analytics to collect aggregate, cookieless traffic metrics and does not associate them with your media."
  }
};

const languageButtons = document.querySelectorAll("[data-language]");
const outputButtons = document.querySelectorAll(".output-node");
const feedback = document.querySelector("#route-feedback");
const localeStorageKey = "audiorouter-language";
const repository = window.AudioRouterSiteConfig?.repository;

function configureRepositoryLinks() {
  if (!repository || repository.includes("__GITHUB_REPOSITORY__")) return;
  const base = `https://github.com/${repository}`;
  document.querySelectorAll("[data-download-link]").forEach((link) => { link.href = `${base}/releases/latest`; });
  document.querySelectorAll("[data-releases-link]").forEach((link) => { link.href = `${base}/releases`; });
  document.querySelectorAll("[data-issues-link]").forEach((link) => { link.href = `${base}/issues`; });
  document.querySelectorAll("[data-github-link]").forEach((link) => { link.href = base; });
}

function preferredLanguage() {
  const savedLanguage = localStorage.getItem(localeStorageKey);
  if (savedLanguage && translations[savedLanguage]) return savedLanguage;
  const languages = navigator.languages || [navigator.language];
  return languages.some((language) => language.toLowerCase().startsWith("zh")) ? "zh-Hans" : "en";
}

function updateRouteFeedback(language) {
  const selectedOutput = document.querySelector(".output-node.is-selected");
  const output = translations[language][selectedOutput.dataset.outputKey];
  feedback.textContent = translations[language].routeTo.replace("{output}", output);
}

function setLanguage(language, persist = true) {
  const dictionary = translations[language];
  if (!dictionary) return;
  document.documentElement.lang = language === "zh-Hans" ? "zh-CN" : "en";
  document.title = dictionary.pageTitle;
  document.querySelector('meta[name="description"]').content = dictionary.metaDescription;
  document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = dictionary[element.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => { element.innerHTML = dictionary[element.dataset.i18nHtml]; });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => { element.setAttribute("aria-label", dictionary[element.dataset.i18nAriaLabel]); });
  languageButtons.forEach((button) => { button.setAttribute("aria-pressed", String(button.dataset.language === language)); });
  updateRouteFeedback(language);
  if (persist) localStorage.setItem(localeStorageKey, language);
}

languageButtons.forEach((button) => { button.addEventListener("click", () => setLanguage(button.dataset.language)); });
outputButtons.forEach((button) => {
  button.addEventListener("click", () => {
    outputButtons.forEach((item) => { item.classList.remove("is-selected"); item.setAttribute("aria-pressed", "false"); });
    button.classList.add("is-selected");
    button.setAttribute("aria-pressed", "true");
    updateRouteFeedback(document.documentElement.lang === "zh-CN" ? "zh-Hans" : "en");
  });
});

configureRepositoryLinks();
setLanguage(preferredLanguage(), false);
