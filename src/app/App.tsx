import { useState, useEffect, useRef, useCallback } from "react";

const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
const HERO_BG = "https://images.unsplash.com/photo-1439792675105-701e6a4ab6f0?w=1920&h=900&fit=crop&auto=format";

// ── Translations ──────────────────────────────────────────────────────────────

type Lang = "en" | "ru" | "zh";

const TR = {
  en: {
    nav: ["Features", "Tools", "Pricing", "Download"],
    getPci: "Get PCI",
    heroEyebrow: "FOR WINDOWS",
    heroTitle: ["One tool.", "Every PC task."],
    heroSub: "Clean, optimize, monitor and control your computer from one beautiful app.",
    heroCta1: "Download for Windows",
    heroCta2: "Explore tools",
    toolsTitle: "Everything your PC needs.",
    toolsTitle2: "Nothing it doesn't.",
    tools: [
      { title: "System Cleaner", desc: "Remove junk files, temp data, and registry noise with one tap." },
      { title: "Performance Monitor", desc: "Real-time CPU, memory, and disk graphs with historical data." },
      { title: "Network Tools", desc: "Diagnose connectivity, measure speed, and manage adapters." },
      { title: "Process Manager", desc: "Inspect, sort, and terminate processes with full detail." },
      { title: "Startup Manager", desc: "Control what launches at boot. Instant performance gains." },
      { title: "Privacy Center", desc: "Erase activity traces, browser data, and system logs." },
    ],
    demoTabs: [
      { label: "Clean", stat: "4.2 GB freed", features: ["Junk file removal", "Registry optimizer", "Browser cache clear", "Temp folder sweep", "Duplicate finder"], circleLabel: "2.45 GB", circleSub: "Junk found" },
      { label: "Monitor", stat: "CPU 18% avg", features: ["CPU & GPU graphs", "Memory pressure", "Disk I/O tracking", "Network throughput", "Process timeline"], circleLabel: "94%", circleSub: "System health" },
      { label: "Protect", stat: "0 threats", features: ["Privacy trace wipe", "Login monitor", "Startup audit", "Permissions scan", "Activity log"], circleLabel: "0", circleSub: "Threats found" },
      { label: "Control", stat: "Full access", features: ["Driver manager", "Power settings", "Service control", "Boot config", "Hardware info"], circleLabel: "40+", circleSub: "Tools active" },
    ],
    demoScan: "Scan",
    statsItems: [
      { num: "40+", sub: "PC tools" },
      { num: "1 app", sub: "Simple UI" },
      { num: "24/7", sub: "Monitoring" },
    ],
    pricingTitle: "Simple pricing.",
    pricingTitle2: "Powerful experience.",
    freePlan: "FREE",
    freePrice: "$0",
    freeNote: "Forever free",
    freeFeatures: ["Basic system tools", "Monitoring", "Limited cleaning"],
    freeBtn: "Download",
    proPlan: "PCI PRO",
    proPrice: "$29",
    proNote: "per year",
    proRecommended: "Recommended",
    proFeatures: ["All PC tools", "Deep cleaning", "Real-time protection", "Priority updates"],
    proBtn: "Get PCI Pro",
    payTitle: "PCI Pro",
    paySub: "Complete control over your PC.",
    payFeatures: ["All tools", "Real-time monitoring", "Automatic optimization", "One year of updates"],
    payLicense: "Annual License",
    payEmail: "Email",
    payEmailPh: "example@mail.com",
    payCard: "Card number",
    payCardPh: "4242 4242 4242 4242",
    payExp: "Expiration",
    payExpPh: "12 / 28",
    payCvc: "CVC",
    payCvcPh: "•••",
    payBtn: "Pay securely",
    paySecure: "Secure 256-bit SSL encryption",
    payDone: "Payment complete",
    payDoneSub: "Thank you! Your license has been activated.",
    payDoneBtn: "Continue",
    dlTitle: "Download PCI",
    dlSub: "Select your operating system",
    dlCancel: "Cancel",
    dlBtn: "Download",
    footerTagline: "Multitool for your PC.",
    footerCols: [
      { head: "Product", links: ["Features", "Pricing", "Download"] },
      { head: "Company", links: ["About", "Contact"] },
      { head: "Legal", links: ["Privacy", "Terms"] },
    ],
    copyright: "© 2026 PCI. All rights reserved.",
    langModal: {
      title: "Choose your language",
      sub: "You can change this anytime in settings",
      continue: "Continue",
    },
    langName: "English",
  },
  ru: {
    nav: ["Функции", "Инструменты", "Цены", "Скачать"],
    getPci: "Получить PCI",
    heroEyebrow: "ДЛЯ WINDOWS",
    heroTitle: ["Один инструмент.", "Все задачи на ПК."],
    heroSub: "Очищайте, оптимизируйте, контролируйте ваш компьютер из одного красивого приложения.",
    heroCta1: "Скачать для Windows",
    heroCta2: "Обзор инструментов",
    toolsTitle: "Всё, что нужно вашему ПК.",
    toolsTitle2: "Ничего лишнего.",
    tools: [
      { title: "Очистка системы", desc: "Удалите мусорные файлы, временные данные и ошибки реестра одним нажатием." },
      { title: "Монитор производительности", desc: "Графики CPU, памяти и диска в реальном времени с историей." },
      { title: "Сетевые инструменты", desc: "Диагностика соединения, замер скорости и управление адаптерами." },
      { title: "Менеджер процессов", desc: "Просматривайте, сортируйте и завершайте процессы с полными деталями." },
      { title: "Менеджер автозагрузки", desc: "Управляйте автозапуском. Мгновенный прирост производительности." },
      { title: "Центр конфиденциальности", desc: "Удаление следов активности, данных браузера и системных журналов." },
    ],
    demoTabs: [
      { label: "Очистка", stat: "4.2 ГБ освобождено", features: ["Удаление мусора", "Оптимизация реестра", "Очистка кэша браузера", "Очистка временных папок", "Поиск дубликатов"], circleLabel: "2.45 GB", circleSub: "Мусор найден" },
      { label: "Мониторинг", stat: "CPU 18% среднее", features: ["Графики CPU и GPU", "Давление памяти", "Отслеживание I/O диска", "Пропускная способность сети", "Временная шкала процессов"], circleLabel: "94%", circleSub: "Здоровье системы" },
      { label: "Защита", stat: "0 угроз", features: ["Очистка следов", "Монитор входа", "Аудит автозагрузки", "Сканирование разрешений", "Журнал активности"], circleLabel: "0", circleSub: "Угроз найдено" },
      { label: "Контроль", stat: "Полный доступ", features: ["Менеджер драйверов", "Настройки питания", "Управление службами", "Конфигурация загрузки", "Информация о железе"], circleLabel: "40+", circleSub: "Активных инструментов" },
    ],
    demoScan: "Сканировать",
    statsItems: [
      { num: "40+", sub: "Инструментов" },
      { num: "1 приложение", sub: "Простой интерфейс" },
      { num: "24/7", sub: "Мониторинг" },
    ],
    pricingTitle: "Простые цены.",
    pricingTitle2: "Мощный опыт.",
    freePlan: "БЕСПЛАТНО",
    freePrice: "$0",
    freeNote: "Навсегда бесплатно",
    freeFeatures: ["Базовые инструменты", "Мониторинг", "Ограниченная очистка"],
    freeBtn: "Скачать",
    proPlan: "PCI PRO",
    proPrice: "$29",
    proNote: "в год",
    proRecommended: "Рекомендуется",
    proFeatures: ["Все инструменты ПК", "Глубокая очистка", "Защита в реальном времени", "Приоритетные обновления"],
    proBtn: "Получить PCI Pro",
    payTitle: "PCI Pro",
    paySub: "Полный контроль над вашим ПК.",
    payFeatures: ["Все инструменты", "Мониторинг в реальном времени", "Автоматическая оптимизация", "Год обновлений"],
    payLicense: "Годовая лицензия",
    payEmail: "Email",
    payEmailPh: "пример@почта.com",
    payCard: "Номер карты",
    payCardPh: "4242 4242 4242 4242",
    payExp: "Срок действия",
    payExpPh: "12 / 28",
    payCvc: "CVC",
    payCvcPh: "•••",
    payBtn: "Оплатить безопасно",
    paySecure: "Защищено SSL-шифрованием 256 бит",
    payDone: "Оплата завершена",
    payDoneSub: "Спасибо! Ваша лицензия активирована.",
    payDoneBtn: "Продолжить",
    dlTitle: "Скачать PCI",
    dlSub: "Выберите операционную систему",
    dlCancel: "Отмена",
    dlBtn: "Скачать",
    footerTagline: "Мультиинструмент для вашего ПК.",
    footerCols: [
      { head: "Продукт", links: ["Функции", "Цены", "Скачать"] },
      { head: "Компания", links: ["О нас", "Контакты"] },
      { head: "Правовая", links: ["Конфиденциальность", "Условия"] },
    ],
    copyright: "© 2026 PCI. Все права защищены.",
    langModal: {
      title: "Выберите язык",
      sub: "Вы можете изменить это в настройках",
      continue: "Продолжить",
    },
    langName: "Русский",
  },
  zh: {
    nav: ["功能", "工具", "定价", "下载"],
    getPci: "获取 PCI",
    heroEyebrow: "适用于 WINDOWS",
    heroTitle: ["一款工具，", "掌控所有任务。"],
    heroSub: "从一款精美的应用程序中清理、优化、监控和控制您的电脑。",
    heroCta1: "下载 Windows 版",
    heroCta2: "探索工具",
    toolsTitle: "您的 PC 所需的一切。",
    toolsTitle2: "无任何多余功能。",
    tools: [
      { title: "系统清理器", desc: "一键删除垃圾文件、临时数据和注册表噪音。" },
      { title: "性能监视器", desc: "实时 CPU、内存和磁盘图表，附带历史数据。" },
      { title: "网络工具", desc: "诊断连接、测量速度并管理网络适配器。" },
      { title: "进程管理器", desc: "完整检查、排序和终止系统进程。" },
      { title: "启动管理器", desc: "控制开机启动项，立即提升性能。" },
      { title: "隐私中心", desc: "清除活动痕迹、浏览器数据和系统日志。" },
    ],
    demoTabs: [
      { label: "清理", stat: "释放 4.2 GB", features: ["垃圾文件清除", "注册表优化", "浏览器缓存清除", "临时文件夹清理", "重复文件查找"], circleLabel: "2.45 GB", circleSub: "发现垃圾" },
      { label: "监控", stat: "CPU 平均 18%", features: ["CPU 和 GPU 图表", "内存占用", "磁盘 I/O 跟踪", "网络吞吐量", "进程时间线"], circleLabel: "94%", circleSub: "系统健康度" },
      { label: "保护", stat: "0 个威胁", features: ["隐私痕迹清除", "登录监控", "启动项审查", "权限扫描", "活动日志"], circleLabel: "0", circleSub: "发现威胁" },
      { label: "控制", stat: "完整访问", features: ["驱动管理器", "电源设置", "服务控制", "引导配置", "硬件信息"], circleLabel: "40+", circleSub: "激活的工具" },
    ],
    demoScan: "扫描",
    statsItems: [
      { num: "40+", sub: "PC 工具" },
      { num: "1 款应用", sub: "简洁界面" },
      { num: "24/7", sub: "实时监控" },
    ],
    pricingTitle: "简单定价。",
    pricingTitle2: "强大体验。",
    freePlan: "免费版",
    freePrice: "$0",
    freeNote: "永久免费",
    freeFeatures: ["基础系统工具", "系统监控", "有限清理功能"],
    freeBtn: "下载",
    proPlan: "PCI PRO",
    proPrice: "$29",
    proNote: "每年",
    proRecommended: "推荐",
    proFeatures: ["所有 PC 工具", "深度清理", "实时保护", "优先更新"],
    proBtn: "获取 PCI Pro",
    payTitle: "PCI Pro",
    paySub: "对您 PC 的完整控制。",
    payFeatures: ["所有工具", "实时监控", "自动优化", "一年更新服务"],
    payLicense: "年度许可证",
    payEmail: "邮箱",
    payEmailPh: "example@mail.com",
    payCard: "卡号",
    payCardPh: "4242 4242 4242 4242",
    payExp: "有效期",
    payExpPh: "12 / 28",
    payCvc: "CVC",
    payCvcPh: "•••",
    payBtn: "安全付款",
    paySecure: "256 位 SSL 加密保护",
    payDone: "付款完成",
    payDoneSub: "感谢您！您的许可证已激活。",
    payDoneBtn: "继续",
    dlTitle: "下载 PCI",
    dlSub: "选择您的操作系统",
    dlCancel: "取消",
    dlBtn: "下载",
    footerTagline: "您 PC 的多功能工具。",
    footerCols: [
      { head: "产品", links: ["功能", "定价", "下载"] },
      { head: "公司", links: ["关于", "联系"] },
      { head: "法律", links: ["隐私政策", "服务条款"] },
    ],
    copyright: "© 2026 PCI. 保留所有权利。",
    langModal: {
      title: "选择语言",
      sub: "您可以随时在设置中更改",
      continue: "继续",
    },
    langName: "中文",
  },
};

const LANG_OPTIONS: { code: Lang; native: string; flag: string }[] = [
  { code: "en", native: "English", flag: "🇺🇸" },
  { code: "ru", native: "Русский", flag: "🇷🇺" },
  { code: "zh", native: "中文", flag: "🇨🇳" },
];

const TOOL_ICONS = ["✦", "◎", "⊹", "▣", "◈", "◉"];

// ── Hooks ─────────────────────────────────────────────────────────────────────

function useScrolled(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, [threshold]);
  return scrolled;
}

function useInView(ref: React.RefObject<Element | null>) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold: 0.1 });
    o.observe(el);
    return () => o.disconnect();
  }, [ref]);
  return v;
}

// ── Language Modal ────────────────────────────────────────────────────────────

function LanguageModal({ onSelect }: { onSelect: (l: Lang) => void }) {
  const [hovered, setHovered] = useState<Lang | null>(null);
  const [chosen, setChosen] = useState<Lang | null>(null);

  const confirm = () => { if (chosen) onSelect(chosen); };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(0,0,0,0.88)",
      backdropFilter: "blur(32px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24,
    }}>
      <div style={{
        background: "rgba(13,13,13,0.97)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 28,
        padding: "36px 36px 32px",
        maxWidth: 400, width: "100%",
        boxShadow: "0 48px 96px rgba(0,0,0,0.95), 0 0 0 0.5px rgba(255,255,255,0.04) inset",
      }}>
        {/* Window dots */}
        <div style={{ display: "flex", gap: 7, marginBottom: 32 }}>
          {["#e8e8e8", "#9a9a9a", "#484848"].map((c, i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
          ))}
        </div>

        {/* Logo */}
        <div style={{
          width: 44, height: 44, borderRadius: 13,
          background: "linear-gradient(135deg, #2a2a2a, #141414)",
          border: "1px solid rgba(255,255,255,0.1)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", color: "#d0d0d0",
          marginBottom: 20, fontFamily: "Inter, sans-serif",
        }}>PCI</div>

        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", color: "#f0f0f0", marginBottom: 6, fontFamily: "Inter, sans-serif" }}>
          Choose your language
        </div>
        <div style={{ fontSize: 12, color: "#484848", marginBottom: 28, fontFamily: "Inter, sans-serif" }}>
          You can change this anytime
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
          {LANG_OPTIONS.map(({ code, native, flag }) => {
            const active = chosen === code;
            const hover = hovered === code;
            return (
              <button key={code}
                onClick={() => setChosen(code)}
                onMouseEnter={() => setHovered(code)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: active ? "rgba(255,255,255,0.07)" : hover ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.02)",
                  border: active ? "1px solid rgba(255,255,255,0.18)" : "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 16,
                  padding: "14px 18px",
                  display: "flex", alignItems: "center", gap: 14,
                  cursor: "pointer",
                  transition: `all 0.25s ${ease}`,
                  textAlign: "left",
                  width: "100%",
                }}
              >
                <span style={{ fontSize: 22 }}>{flag}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: active ? "#f0f0f0" : "#888", fontFamily: "Inter, sans-serif", transition: `color 0.2s ${ease}` }}>
                    {native}
                  </div>
                  <div style={{ fontSize: 11, color: "#3a3a3a", fontFamily: "Inter, sans-serif", marginTop: 1 }}>
                    {code.toUpperCase()}
                  </div>
                </div>
                {active && (
                  <div style={{ marginLeft: "auto", width: 18, height: 18, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#ccc" }}>
                    ✓
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={confirm}
          style={{
            width: "100%",
            background: chosen ? "#eeeeee" : "#1c1c1c",
            border: "none",
            borderRadius: 16,
            padding: "13px",
            color: chosen ? "#111" : "#444",
            fontSize: 14, fontWeight: 600,
            cursor: chosen ? "pointer" : "default",
            transition: `all 0.35s ${ease}`,
            fontFamily: "Inter, sans-serif",
          }}
          onMouseEnter={(e) => { if (chosen) { (e.currentTarget as HTMLButtonElement).style.background = "#fff"; } }}
          onMouseLeave={(e) => { if (chosen) { (e.currentTarget as HTMLButtonElement).style.background = "#eeeeee"; } }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// ── Circular Progress ─────────────────────────────────────────────────────────

function CircularProgress({ label, sub, pct }: { label: string; sub: string; pct: number }) {
  const r = 64;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.min(pct, 100) / 100) * circ;
  return (
    <div style={{ position: "relative", width: 160, height: 160, flexShrink: 0 }}>
      <svg width="160" height="160" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="80" cy="80" r={r} stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="none" />
        <circle
          cx="80" cy="80" r={r}
          stroke="rgba(200,200,200,0.35)" strokeWidth="6" fill="none"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: `stroke-dashoffset 1.2s ${ease}` }}
        />
      </svg>
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#f0f0f0", letterSpacing: "-0.02em", fontFamily: "Inter, sans-serif" }}>{label}</div>
        <div style={{ fontSize: 10, color: "#444", marginTop: 3, letterSpacing: "0.06em", fontFamily: "Inter, sans-serif", textAlign: "center", maxWidth: 80 }}>{sub}</div>
      </div>
    </div>
  );
}

// ── App Window ────────────────────────────────────────────────────────────────

function AppWindow({ lang }: { lang: Lang }) {
  const [cpuV, setCpu] = useState(18);
  const [memV, setMem] = useState(42);
  const [diskV, setDisk] = useState(61);
  const [activeNav, setActiveNav] = useState("Dashboard");

  useEffect(() => {
    const id = setInterval(() => {
      setCpu(18 + Math.round(Math.random() * 8 - 4));
      setMem(42 + Math.round(Math.random() * 4 - 2));
      setDisk(61);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  const navItems = [
    { key: "Dashboard", icon: "⊞" },
    { key: "Cleaner", icon: "✦" },
    { key: "Monitor", icon: "◎" },
    { key: "Tools", icon: "⊹" },
    { key: "Startup", icon: "◈" },
    { key: "Settings", icon: "⚙" },
  ];

  const quickTools = lang === "ru"
    ? ["Очистить ПК", "Сеть", "Автозагрузка", "Процессы", "Драйверы", "Безопасность"]
    : lang === "zh"
    ? ["清理 PC", "网络", "启动项", "进程", "驱动", "安全"]
    : ["Clean PC", "Network", "Startup", "Processes", "Drivers", "Security"];

  return (
    <div style={{
      background: "#0e0e0e",
      borderRadius: 24,
      border: "1px solid rgba(255,255,255,0.09)",
      boxShadow: "0 60px 120px rgba(0,0,0,0.85), 0 0 0 0.5px rgba(255,255,255,0.04) inset",
      overflow: "hidden",
      transform: "perspective(1100px) rotateY(-3deg) rotateX(1.5deg)",
      width: "100%", maxWidth: 500,
    }}>
      {/* Title bar */}
      <div style={{
        background: "rgba(16,16,16,0.98)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "12px 16px",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <div style={{ display: "flex", gap: 6 }}>
          {["#e8e8e8", "#9a9a9a", "#484848"].map((c, i) => (
            <div key={i} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div style={{ flex: 1, textAlign: "center", fontSize: 11, color: "#3a3a3a", fontFamily: "Inter, sans-serif", letterSpacing: "0.04em" }}>
          PCI Multitool
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", height: 280 }}>
        {/* Sidebar */}
        <div style={{
          width: 120, borderRight: "1px solid rgba(255,255,255,0.04)",
          padding: "12px 8px",
          display: "flex", flexDirection: "column", gap: 2, flexShrink: 0,
        }}>
          {/* Brand */}
          <div style={{ padding: "4px 8px 12px", fontSize: 11, fontWeight: 700, color: "#444", letterSpacing: "0.06em", fontFamily: "Inter, sans-serif" }}>
            PCI
          </div>
          {navItems.map(({ key, icon }) => (
            <button key={key} onClick={() => setActiveNav(key)} style={{
              background: activeNav === key ? "rgba(255,255,255,0.05)" : "transparent",
              border: "none", borderRadius: 8,
              padding: "7px 8px",
              display: "flex", alignItems: "center", gap: 7,
              cursor: "pointer",
              transition: `background 0.2s ${ease}`,
            }}>
              <span style={{ fontSize: 11, color: activeNav === key ? "#888" : "#333" }}>{icon}</span>
              <span style={{ fontSize: 10, color: activeNav === key ? "#aaa" : "#3a3a3a", fontFamily: "Inter, sans-serif", fontWeight: 500 }}>{key}</span>
            </button>
          ))}
        </div>

        {/* Main content */}
        <div style={{ flex: 1, padding: "14px 14px 12px", overflow: "hidden" }}>
          <div style={{ fontSize: 10, color: "#3a3a3a", letterSpacing: "0.1em", marginBottom: 8, fontFamily: "Inter, sans-serif" }}>
            SYSTEM HEALTH
          </div>

          {/* Health bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: "#e8e8e8", letterSpacing: "-0.02em", fontFamily: "Inter, sans-serif" }}>94%</span>
          </div>
          <div style={{ height: 3, borderRadius: 99, background: "rgba(255,255,255,0.05)", marginBottom: 14 }}>
            <div style={{ height: "100%", width: "94%", borderRadius: 99, background: "linear-gradient(90deg, #2a2a2a, #777)" }} />
          </div>

          {/* Metrics */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginBottom: 12 }}>
            {[{ l: "CPU", v: cpuV }, { l: "Memory", v: memV }, { l: "Storage", v: diskV }].map(({ l, v }) => (
              <div key={l} style={{
                background: "rgba(255,255,255,0.02)", borderRadius: 8,
                padding: "8px 7px", border: "1px solid rgba(255,255,255,0.04)",
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#ccc", fontFamily: "Inter, sans-serif" }}>{v}%</div>
                <div style={{ fontSize: 8, color: "#3a3a3a", fontFamily: "Inter, sans-serif", marginTop: 1 }}>{l.toUpperCase()}</div>
                <div style={{ marginTop: 5, height: 2, borderRadius: 99, background: "rgba(255,255,255,0.04)" }}>
                  <div style={{ height: "100%", width: `${v}%`, borderRadius: 99, background: "#444", transition: `width 1.5s ${ease}` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Quick tools */}
          <div style={{ fontSize: 8, color: "#2e2e2e", letterSpacing: "0.1em", marginBottom: 6, fontFamily: "Inter, sans-serif" }}>QUICK TOOLS</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5 }}>
            {quickTools.slice(0, 6).map((t) => (
              <div key={t} style={{
                fontSize: 9, color: "#4a4a4a",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.04)",
                borderRadius: 6, padding: "5px 7px",
                fontFamily: "Inter, sans-serif",
                display: "flex", alignItems: "center", gap: 5,
              }}>
                <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#2e2e2e", flexShrink: 0 }} />
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 3D Card ───────────────────────────────────────────────────────────────────

function Card3D({ paid }: { paid: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glint, setGlint] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);
  const animRef = useRef<number>(0);
  const autoAngle = useRef(0);

  useEffect(() => {
    if (hovered) return;
    const tick = () => {
      autoAngle.current += 0.35;
      setRotate({
        x: Math.cos((autoAngle.current * Math.PI) / 180) * 6,
        y: Math.sin((autoAngle.current * Math.PI) / 180) * 14,
      });
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, [hovered]);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current!.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setRotate({ x: -dy * 20, y: dx * 20 });
    setGlint({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  }, []);

  return (
    <div ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setGlint({ x: 50, y: 50 }); }}
      onMouseMove={onMouseMove}
      style={{ perspective: "900px", width: 280, height: 176, cursor: "pointer", flexShrink: 0 }}
    >
      <div style={{
        width: "100%", height: "100%",
        transform: paid ? "rotateY(180deg)" : `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: paid ? `transform 0.9s ${ease}` : hovered ? "transform 0.08s linear" : `transform 0.6s ${ease}`,
        transformStyle: "preserve-3d", position: "relative",
      }}>
        {/* Front */}
        <div style={{
          position: "absolute", inset: 0, borderRadius: 18,
          background: "linear-gradient(135deg, #282828 0%, #181818 45%, #101010 65%, #202020 100%)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 28px 56px rgba(0,0,0,0.8)",
          overflow: "hidden", backfaceVisibility: "hidden",
          padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between",
        }}>
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${glint.x}% ${glint.y}%, rgba(255,255,255,0.07) 0%, transparent 55%)`, pointerEvents: "none" }} />
          <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(110deg, transparent 0px, transparent 26px, rgba(255,255,255,0.015) 26px, rgba(255,255,255,0.015) 28px)", pointerEvents: "none" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "0.06em", color: "#e8e8e8", fontFamily: "Inter, sans-serif" }}>PCI</div>
              <div style={{ fontSize: 8, letterSpacing: "0.2em", color: "#555", fontFamily: "Inter, sans-serif", marginTop: 2 }}>MULTITOOL</div>
            </div>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #333, #181818)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#888" }}>◎</div>
          </div>
          <div>
            <div style={{ fontSize: 8, letterSpacing: "0.22em", color: "#444", fontFamily: "Inter, sans-serif", marginBottom: 5 }}>PRO LICENSE</div>
            <div style={{ fontSize: 12, letterSpacing: "0.26em", color: "#777", fontFamily: "Inter, sans-serif", fontWeight: 300 }}>•••• •••• •••• 2026</div>
          </div>
        </div>
        {/* Back */}
        <div style={{
          position: "absolute", inset: 0, borderRadius: 18,
          background: "linear-gradient(135deg, #1c1c1c, #121212)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 28px 56px rgba(0,0,0,0.8)",
          backfaceVisibility: "hidden", transform: "rotateY(180deg)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10,
        }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: "rgba(255,255,255,0.05)", border: "1.5px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: "#e0e0e0" }}>✓</div>
          <div style={{ fontSize: 12, color: "#888", letterSpacing: "0.08em", fontFamily: "Inter, sans-serif" }}>Payment complete</div>
          <div style={{ fontSize: 9, color: "#444", letterSpacing: "0.18em", fontFamily: "Inter, sans-serif" }}>PCI PRO • ACTIVE</div>
        </div>
      </div>
    </div>
  );
}

// ── Download Modal ────────────────────────────────────────────────────────────

function DownloadModal({ onClose, t }: { onClose: () => void; t: typeof TR.en }) {
  const [sel, setSel] = useState<string | null>(null);
  const os = ["Windows 11", "Windows 10"];

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.78)", backdropFilter: "blur(20px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={onClose}>
      <div style={{ background: "rgba(12,12,12,0.97)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 28, padding: "32px 32px 28px", maxWidth: 360, width: "100%", boxShadow: "0 40px 80px rgba(0,0,0,0.95)" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", gap: 7, marginBottom: 24 }}>
          {["#e8e8e8", "#9a9a9a", "#484848"].map((c, i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: c, cursor: i === 0 ? "pointer" : "default" }} onClick={i === 0 ? onClose : undefined} />
          ))}
        </div>
        <div style={{ fontSize: 11, color: "#444", letterSpacing: "0.12em", marginBottom: 6, fontFamily: "Inter, sans-serif" }}>DOWNLOAD PCI</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#f0f0f0", marginBottom: 4, fontFamily: "Inter, sans-serif", letterSpacing: "-0.02em" }}>{t.dlTitle}</div>
        <div style={{ fontSize: 13, color: "#444", marginBottom: 24, fontFamily: "Inter, sans-serif" }}>{t.dlSub}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
          {os.map((o) => (
            <button key={o} onClick={() => setSel(o)} style={{
              background: sel === o ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.02)",
              border: sel === o ? "1px solid rgba(255,255,255,0.18)" : "1px solid rgba(255,255,255,0.06)",
              borderRadius: 14, padding: "13px 16px",
              color: sel === o ? "#e8e8e8" : "#666",
              fontSize: 14, fontFamily: "Inter, sans-serif", fontWeight: 500,
              cursor: "pointer", textAlign: "left",
              display: "flex", alignItems: "center", gap: 10,
              transition: `all 0.25s ${ease}`,
            }}>
              <span style={{ fontSize: 16 }}>⊞</span>{o}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={onClose} style={{ flex: 1, background: "#1a1a1a", border: "1px solid #262626", borderRadius: 14, padding: "11px", color: "#666", fontSize: 13, fontFamily: "Inter, sans-serif", cursor: "pointer" }}>{t.dlCancel}</button>
          <button style={{ flex: 2, background: sel ? "#eee" : "#1a1a1a", border: "none", borderRadius: 14, padding: "11px", color: sel ? "#111" : "#3a3a3a", fontSize: 13, fontFamily: "Inter, sans-serif", fontWeight: 600, cursor: sel ? "pointer" : "default", transition: `all 0.3s ${ease}` }}>
            {sel ? `${t.dlBtn} — ${sel}` : t.dlBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Header Lang Switcher ──────────────────────────────────────────────────────

function LangSwitcher({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 8, padding: "5px 10px",
          color: "#666", fontSize: 12, cursor: "pointer",
          display: "flex", alignItems: "center", gap: 5,
          fontFamily: "Inter, sans-serif",
          transition: `all 0.2s ${ease}`,
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#aaa"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#666"; }}
      >
        <span>{LANG_OPTIONS.find(l => l.code === lang)?.flag}</span>
        <span>{lang.toUpperCase()}</span>
        <span style={{ fontSize: 8, opacity: 0.5 }}>▼</span>
      </button>
      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 8px)", right: 0,
          background: "rgba(12,12,12,0.98)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 14, overflow: "hidden",
          boxShadow: "0 16px 32px rgba(0,0,0,0.8)",
          zIndex: 200, minWidth: 140,
        }}>
          {LANG_OPTIONS.map(({ code, native, flag }) => (
            <button key={code} onClick={() => { setLang(code); setOpen(false); }}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                width: "100%", padding: "10px 14px",
                background: lang === code ? "rgba(255,255,255,0.05)" : "transparent",
                border: "none", cursor: "pointer",
                color: lang === code ? "#e0e0e0" : "#666",
                fontSize: 13, fontFamily: "Inter, sans-serif",
                transition: `all 0.15s ${ease}`,
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.04)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = lang === code ? "rgba(255,255,255,0.05)" : "transparent"; }}
            >
              <span>{flag}</span><span>{native}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [showLangModal, setShowLangModal] = useState(false);
  const [showDownload, setShowDownload] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paid, setPaid] = useState(false);
  const [demoTab, setDemoTab] = useState(0);
  const [email, setEmail] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");

  const scrolled = useScrolled();
  const heroRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const heroV = useInView(heroRef);
  const toolsV = useInView(toolsRef);
  const demoV = useInView(demoRef);
  const statsV = useInView(statsRef);
  const pricingV = useInView(pricingRef);

  useEffect(() => {
    const stored = localStorage.getItem("pci-lang") as Lang | null;
    if (stored && ["en", "ru", "zh"].includes(stored)) {
      setLang(stored);
    } else {
      setShowLangModal(true);
    }
  }, []);

  const handleLangSelect = (l: Lang) => {
    setLang(l);
    localStorage.setItem("pci-lang", l);
    setShowLangModal(false);
  };

  const handleSetLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem("pci-lang", l);
  };

  const t = TR[lang];
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handlePay = () => { if (email && cardNum && exp && cvc) setPaid(true); };

  const demoCurrent = t.demoTabs[demoTab];
  const demoPct = demoTab === 0 ? 68 : demoTab === 1 ? 94 : demoTab === 2 ? 0 : 82;

  const btnBase: React.CSSProperties = {
    background: "#232323", border: "1px solid #373737",
    borderRadius: 16, padding: "13px 26px",
    color: "#d8d8d8", fontSize: 14, fontWeight: 500,
    cursor: "pointer", fontFamily: "Inter, sans-serif",
    transition: `all 0.3s ${ease}`,
  };

  return (
    <div style={{ background: "#080808", minHeight: "100vh", fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif", color: "#f5f5f5", overflowX: "hidden" }}>

      {/* ── Language Modal ── */}
      {showLangModal && <LanguageModal onSelect={handleLangSelect} />}

      {/* ── Header ── */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(8,8,8,0.88)" : "rgba(8,8,8,0.45)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        transition: `background 0.4s ${ease}`,
      }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 32px", height: 58, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: "linear-gradient(135deg,#282828,#121212)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, letterSpacing: "0.04em", color: "#c0c0c0" }}>PCI</div>

          <nav style={{ display: "flex", alignItems: "center", gap: 2 }}>
            {t.nav.map((l, i) => (
              <button key={i} onClick={() => scrollTo(["features", "tools", "pricing", "download"][i])}
                style={{ background: "none", border: "none", color: "#7a7a7a", fontSize: 13, cursor: "pointer", padding: "5px 12px", borderRadius: 7, fontFamily: "Inter, sans-serif", transition: `color 0.2s ${ease}` }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#e0e0e0"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#7a7a7a"; }}
              >{l}</button>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <LangSwitcher lang={lang} setLang={handleSetLang} />
            <button onClick={() => setShowDownload(true)}
              style={{ background: "#222", border: "1px solid #333", borderRadius: 10, padding: "6px 16px", color: "#c8c8c8", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "Inter, sans-serif", transition: `all 0.3s ${ease}` }}
              onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "linear-gradient(135deg,#363636,#262626)"; b.style.color = "#fff"; b.style.boxShadow = "0 0 0 1px rgba(255,255,255,0.08), 0 4px 12px rgba(0,0,0,0.5)"; }}
              onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "#222"; b.style.color = "#c8c8c8"; b.style.boxShadow = "none"; }}
            >{t.getPci}</button>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section id="features" ref={heroRef}
        style={{
          minHeight: "100vh", position: "relative",
          display: "flex", alignItems: "center",
          overflow: "hidden",
        }}
      >
        {/* Background image */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover", backgroundPosition: "center 60%",
        }} />
        {/* Gradient overlays */}
        <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(to bottom, #080808 0%, rgba(8,8,8,0.72) 40%, rgba(8,8,8,0.6) 60%, #080808 100%)" }} />
        <div style={{ position: "absolute", inset: 0, zIndex: 2, background: "linear-gradient(to right, rgba(8,8,8,0.85) 0%, rgba(8,8,8,0.3) 60%, rgba(8,8,8,0.1) 100%)" }} />

        <div style={{
          position: "relative", zIndex: 3,
          maxWidth: 1160, margin: "0 auto", width: "100%",
          padding: "120px 32px 80px",
          display: "flex", alignItems: "center", gap: 64,
        }}>
          {/* Left */}
          <div style={{
            flex: "0 0 auto", maxWidth: 460,
            opacity: heroV ? 1 : 0,
            transform: heroV ? "none" : "translateY(36px)",
            transition: `opacity 0.9s ${ease}, transform 0.9s ${ease}`,
          }}>
            <div style={{ fontSize: 10, letterSpacing: "0.2em", color: "#505050", marginBottom: 28 }}>{t.heroEyebrow}</div>
            <h1 style={{ fontSize: "clamp(38px,5.5vw,64px)", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em", color: "#f0f0f0", marginBottom: 22 }}>
              {t.heroTitle[0]}<br />{t.heroTitle[1]}
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: "#555", marginBottom: 40, maxWidth: 360 }}>{t.heroSub}</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button onClick={() => setShowDownload(true)} style={btnBase}
                onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "linear-gradient(135deg,#3a3a3a,#282828)"; b.style.borderColor = "#505050"; b.style.color = "#fff"; b.style.boxShadow = "0 0 0 1px rgba(255,255,255,0.07), 0 8px 24px rgba(0,0,0,0.5)"; }}
                onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "#232323"; b.style.borderColor = "#373737"; b.style.color = "#d8d8d8"; b.style.boxShadow = "none"; }}
              >{t.heroCta1}</button>
              <button onClick={() => scrollTo("tools")} style={{ ...btnBase, background: "transparent", borderColor: "#232323", color: "#555" }}
                onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.color = "#c0c0c0"; b.style.borderColor = "#404040"; }}
                onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.color = "#555"; b.style.borderColor = "#232323"; }}
              >{t.heroCta2}</button>
            </div>
          </div>

          {/* Right — App Window */}
          <div style={{
            flex: 1, display: "flex", justifyContent: "center",
            opacity: heroV ? 1 : 0,
            transform: heroV ? "none" : "translateY(48px)",
            transition: `opacity 1s ${ease} 0.25s, transform 1s ${ease} 0.25s`,
          }}>
            <AppWindow lang={lang} />
          </div>
        </div>
      </section>

      {/* ── Tools ── */}
      <section id="tools" ref={toolsRef} style={{ background: "#0d0d0d", padding: "100px 32px" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <div style={{ marginBottom: 64, opacity: toolsV ? 1 : 0, transform: toolsV ? "none" : "translateY(24px)", transition: `opacity 0.7s ${ease}, transform 0.7s ${ease}` }}>
            <h2 style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.18, color: "#efefef" }}>
              {t.toolsTitle}<br />
              <span style={{ color: "#3a3a3a" }}>{t.toolsTitle2}</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))", gap: 14 }}>
            {t.tools.map((tool, i) => (
              <div key={tool.title}
                style={{
                  background: "linear-gradient(145deg,#111,#0b0b0b)",
                  border: "1px solid #1d1d1d", borderRadius: 24, padding: "28px 26px",
                  cursor: "pointer", transition: `all 0.35s ${ease}`,
                  opacity: toolsV ? 1 : 0,
                  transform: toolsV ? "none" : "translateY(28px)",
                  transitionDelay: `${i * 0.065}s`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = "translateY(-6px)";
                  el.style.borderColor = "#2e2e2e";
                  el.style.background = "linear-gradient(145deg,#161616,#0e0e0e)";
                  el.style.boxShadow = "0 20px 48px rgba(0,0,0,0.65)";
                  const ic = el.querySelector(".ti") as HTMLElement;
                  if (ic) { ic.style.transform = "scale(1.18) rotate(8deg)"; }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = "none";
                  el.style.borderColor = "#1d1d1d";
                  el.style.background = "linear-gradient(145deg,#111,#0b0b0b)";
                  el.style.boxShadow = "none";
                  const ic = el.querySelector(".ti") as HTMLElement;
                  if (ic) { ic.style.transform = "none"; }
                }}
              >
                <div className="ti" style={{ fontSize: 20, color: "#383838", marginBottom: 18, display: "inline-block", transition: `transform 0.35s ${ease}` }}>{TOOL_ICONS[i]}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#e0e0e0", marginBottom: 8, letterSpacing: "-0.01em" }}>{tool.title}</div>
                <div style={{ fontSize: 12, color: "#484848", lineHeight: 1.65 }}>{tool.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Demo ── */}
      <section ref={demoRef} style={{ padding: "100px 32px", background: "#080808" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <div style={{
            background: "linear-gradient(145deg,#0e0e0e,#0a0a0a)",
            border: "1px solid #1a1a1a", borderRadius: 28, overflow: "hidden",
            opacity: demoV ? 1 : 0,
            transform: demoV ? "none" : "translateY(32px)",
            transition: `opacity 0.8s ${ease}, transform 0.8s ${ease}`,
          }}>
            {/* Tab bar */}
            <div style={{ display: "flex", padding: "0 0 0 0", borderBottom: "1px solid #141414" }}>
              {t.demoTabs.map((tab, i) => (
                <button key={tab.label} onClick={() => setDemoTab(i)} style={{
                  flex: 1, padding: "18px 0",
                  background: demoTab === i ? "rgba(255,255,255,0.04)" : "transparent",
                  border: "none",
                  borderBottom: demoTab === i ? "1px solid rgba(255,255,255,0.15)" : "1px solid transparent",
                  color: demoTab === i ? "#d0d0d0" : "#3a3a3a",
                  fontSize: 13, fontWeight: demoTab === i ? 500 : 400,
                  cursor: "pointer", fontFamily: "Inter, sans-serif",
                  transition: `all 0.3s ${ease}`,
                }}>{tab.label}</button>
              ))}
            </div>

            {/* Content */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 340 }}>
              {/* Left */}
              <div style={{ padding: "44px 48px", borderRight: "1px solid #141414", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ fontSize: 10, color: "#363636", letterSpacing: "0.16em", marginBottom: 10 }}>{demoCurrent.stat.toUpperCase()}</div>
                <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: "#f0f0f0", marginBottom: 28 }}>{demoCurrent.label}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                  {demoCurrent.features.map((f) => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ color: "#3a3a3a", fontSize: 10 }}>✓</span>
                      <span style={{ fontSize: 14, color: "#666" }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right — mini app window */}
              <div style={{ padding: "32px 40px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{
                  background: "#0c0c0c", borderRadius: 18,
                  border: "1px solid rgba(255,255,255,0.06)",
                  width: "100%", maxWidth: 340,
                  boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
                  overflow: "hidden",
                }}>
                  {/* mini title bar */}
                  <div style={{ background: "rgba(14,14,14,0.98)", borderBottom: "1px solid rgba(255,255,255,0.04)", padding: "9px 14px", display: "flex", alignItems: "center", gap: 7 }}>
                    <div style={{ display: "flex", gap: 5 }}>
                      {["#e8e8e8", "#9a9a9a", "#484848"].map((c, i) => <div key={i} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />)}
                    </div>
                    <div style={{ flex: 1, textAlign: "center", fontSize: 10, color: "#282828", fontFamily: "Inter, sans-serif" }}>PCI — {demoCurrent.label}</div>
                  </div>
                  {/* mini content */}
                  <div style={{ padding: "24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                    <CircularProgress label={demoCurrent.circleLabel} sub={demoCurrent.circleSub} pct={demoPct} />
                    <button style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 10, padding: "8px 28px",
                      color: "#888", fontSize: 12,
                      fontFamily: "Inter, sans-serif", cursor: "pointer",
                      transition: `all 0.25s ${ease}`,
                    }}
                      onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "rgba(255,255,255,0.08)"; b.style.color = "#ccc"; }}
                      onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "rgba(255,255,255,0.05)"; b.style.color = "#888"; }}
                    >{t.demoScan}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section ref={statsRef} style={{ background: "#0d0d0d", padding: "72px 32px" }}>
        <div style={{
          maxWidth: 860, margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2,
          opacity: statsV ? 1 : 0,
          transform: statsV ? "none" : "translateY(24px)",
          transition: `opacity 0.7s ${ease}, transform 0.7s ${ease}`,
        }}>
          {t.statsItems.map((s, i) => (
            <div key={s.num} style={{ textAlign: "center", padding: "44px 24px", borderRight: i < 2 ? "1px solid #181818" : "none" }}>
              <div style={{
                fontSize: "clamp(32px,4.5vw,56px)", fontWeight: 700, letterSpacing: "-0.03em",
                background: "linear-gradient(180deg,#e0e0e0 0%,#606060 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                marginBottom: 8,
              }}>{s.num}</div>
              <div style={{ fontSize: 12, color: "#404040", letterSpacing: "0.08em" }}>{s.sub.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" ref={pricingRef} style={{ padding: "100px 32px", background: "#080808" }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52, opacity: pricingV ? 1 : 0, transform: pricingV ? "none" : "translateY(24px)", transition: `opacity 0.7s ${ease}, transform 0.7s ${ease}` }}>
            <h2 style={{ fontSize: "clamp(26px,3.5vw,42px)", fontWeight: 700, letterSpacing: "-0.025em", color: "#efefef" }}>
              {t.pricingTitle}<br />
              <span style={{ color: "#3a3a3a" }}>{t.pricingTitle2}</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 14, opacity: pricingV ? 1 : 0, transform: pricingV ? "none" : "translateY(32px)", transition: `opacity 0.8s ${ease} 0.1s, transform 0.8s ${ease} 0.1s` }}>
            {/* Free */}
            <div style={{ background: "linear-gradient(145deg,#0e0e0e,#0b0b0b)", border: "1px solid #1c1c1c", borderRadius: 24, padding: "34px 30px" }}>
              <div style={{ fontSize: 10, color: "#3a3a3a", letterSpacing: "0.16em", marginBottom: 22 }}>{t.freePlan}</div>
              <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.03em", color: "#f0f0f0", marginBottom: 6 }}>{t.freePrice}</div>
              <div style={{ fontSize: 11, color: "#3a3a3a", marginBottom: 30 }}>{t.freeNote}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 11, marginBottom: 32 }}>
                {t.freeFeatures.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: "#303030", fontSize: 10 }}>—</span>
                    <span style={{ fontSize: 12, color: "#545454" }}>{f}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => setShowDownload(true)} style={{ width: "100%", background: "#1c1c1c", border: "1px solid #252525", borderRadius: 14, padding: "11px", color: "#666", fontSize: 13, fontFamily: "Inter, sans-serif", cursor: "pointer", transition: `all 0.3s ${ease}` }}
                onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.color = "#bbb"; b.style.background = "#232323"; }}
                onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.color = "#666"; b.style.background = "#1c1c1c"; }}
              >{t.freeBtn}</button>
            </div>

            {/* Pro */}
            <div style={{ background: "linear-gradient(145deg,#131313,#0e0e0e)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: "34px 30px", boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset, 0 20px 48px rgba(0,0,0,0.5)", position: "relative" }}>
              <div style={{ position: "absolute", top: 18, right: 18, fontSize: 9, color: "#555", letterSpacing: "0.12em", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "3px 8px" }}>{t.proRecommended}</div>
              <div style={{ fontSize: 10, color: "#555", letterSpacing: "0.16em", marginBottom: 22 }}>{t.proPlan}</div>
              <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.03em", color: "#f0f0f0", marginBottom: 6 }}>{t.proPrice}</div>
              <div style={{ fontSize: 11, color: "#3a3a3a", marginBottom: 30 }}>{t.proNote}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 11, marginBottom: 32 }}>
                {t.proFeatures.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: "#484848", fontSize: 10 }}>✓</span>
                    <span style={{ fontSize: 12, color: "#707070" }}>{f}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => setShowPayment(true)} style={{ width: "100%", background: "#eee", border: "none", borderRadius: 14, padding: "12px", color: "#111", fontSize: 13, fontFamily: "Inter, sans-serif", fontWeight: 600, cursor: "pointer", transition: `all 0.3s ${ease}` }}
                onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "#fff"; b.style.boxShadow = "0 4px 16px rgba(255,255,255,0.08)"; }}
                onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "#eee"; b.style.boxShadow = "none"; }}
              >{t.proBtn}</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Payment Modal ── */}
      {showPayment && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", backdropFilter: "blur(28px)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
          onClick={() => { if (!paid) setShowPayment(false); }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, maxWidth: 820, width: "100%", alignItems: "center" }} onClick={(e) => e.stopPropagation()}>
            {/* Left */}
            <div>
              <div style={{ fontSize: 10, color: "#3e3e3e", letterSpacing: "0.18em", marginBottom: 18 }}>PCI PRO</div>
              <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: "#f0f0f0", marginBottom: 10, lineHeight: 1.2 }}>{t.paySub}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 11, marginBottom: 36 }}>
                {t.payFeatures.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: "#444", fontSize: 10 }}>✓</span>
                    <span style={{ fontSize: 13, color: "#606060" }}>{f}</span>
                  </div>
                ))}
              </div>
              <Card3D paid={paid} />
            </div>

            {/* Right — payment card */}
            <div style={{ background: "rgba(10,10,10,0.97)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 28, padding: "32px 30px", boxShadow: "0 40px 80px rgba(0,0,0,0.95)" }}>
              <div style={{ display: "flex", gap: 7, marginBottom: 26 }}>
                {["#e8e8e8", "#9a9a9a", "#484848"].map((c, i) => (
                  <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: c, cursor: i === 0 ? "pointer" : "default" }} onClick={i === 0 && !paid ? () => setShowPayment(false) : undefined} />
                ))}
              </div>

              {paid ? (
                <div style={{ textAlign: "center", padding: "28px 0" }}>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#d0d0d0", margin: "0 auto 16px" }}>✓</div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: "#f0f0f0", marginBottom: 8, fontFamily: "Inter, sans-serif" }}>{t.payDone}</div>
                  <div style={{ fontSize: 13, color: "#484848", marginBottom: 28, fontFamily: "Inter, sans-serif" }}>{t.payDoneSub}</div>
                  <button onClick={() => { setShowPayment(false); setPaid(false); }} style={{ background: "#1e1e1e", border: "1px solid #2a2a2a", borderRadius: 12, padding: "10px 24px", color: "#888", fontSize: 13, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>{t.payDoneBtn}</button>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: 22 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: "#e8e8e8", fontFamily: "Inter, sans-serif" }}>{t.payTitle}</div>
                        <div style={{ fontSize: 11, color: "#3a3a3a", fontFamily: "Inter, sans-serif", marginTop: 2 }}>{t.payLicense}</div>
                      </div>
                      <div style={{ fontSize: 24, fontWeight: 700, color: "#f0f0f0", fontFamily: "Inter, sans-serif" }}>{t.proPrice}.00</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                    {[
                      { label: t.payEmail, value: email, set: setEmail, ph: t.payEmailPh, type: "email" },
                      { label: t.payCard, value: cardNum, set: setCardNum, ph: t.payCardPh, type: "text" },
                    ].map(({ label, value, set, ph, type }) => (
                      <div key={label}>
                        <div style={{ fontSize: 10, color: "#444", marginBottom: 5, letterSpacing: "0.06em", fontFamily: "Inter, sans-serif" }}>{label.toUpperCase()}</div>
                        <input type={type} value={value} onChange={(e) => set(e.target.value)} placeholder={ph}
                          style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid #222", borderRadius: 12, padding: "10px 12px", color: "#d8d8d8", fontSize: 13, fontFamily: "Inter, sans-serif", outline: "none", boxSizing: "border-box", transition: `border-color 0.2s ${ease}` }}
                          onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#3a3a3a"; }}
                          onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "#222"; }}
                        />
                      </div>
                    ))}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
                      {[
                        { label: t.payExp, value: exp, set: setExp, ph: t.payExpPh },
                        { label: t.payCvc, value: cvc, set: setCvc, ph: t.payCvcPh },
                      ].map(({ label, value, set, ph }) => (
                        <div key={label}>
                          <div style={{ fontSize: 10, color: "#444", marginBottom: 5, letterSpacing: "0.06em", fontFamily: "Inter, sans-serif" }}>{label.toUpperCase()}</div>
                          <input type="text" value={value} onChange={(e) => set(e.target.value)} placeholder={ph}
                            style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid #222", borderRadius: 12, padding: "10px 12px", color: "#d8d8d8", fontSize: 13, fontFamily: "Inter, sans-serif", outline: "none", boxSizing: "border-box", transition: `border-color 0.2s ${ease}` }}
                            onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#3a3a3a"; }}
                            onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "#222"; }}
                          />
                        </div>
                      ))}
                    </div>
                    <button onClick={handlePay} style={{ marginTop: 4, width: "100%", background: email && cardNum && exp && cvc ? "#eeeeee" : "#1a1a1a", border: "none", borderRadius: 14, padding: "13px", color: email && cardNum && exp && cvc ? "#111" : "#3a3a3a", fontSize: 14, fontFamily: "Inter, sans-serif", fontWeight: 600, cursor: email && cardNum && exp && cvc ? "pointer" : "default", transition: `all 0.35s ${ease}` }}>
                      🔒 {t.payBtn}
                    </button>
                    <div style={{ textAlign: "center", fontSize: 10, color: "#2e2e2e", fontFamily: "Inter, sans-serif" }}>{t.paySecure}</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Footer ── */}
      <footer id="download" style={{ background: "#080808", borderTop: "1px solid #131313", padding: "60px 32px 44px" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 52, flexWrap: "wrap", gap: 36 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#e0e0e0", marginBottom: 4, letterSpacing: "-0.01em" }}>PCI</div>
              <div style={{ fontSize: 12, color: "#363636" }}>{t.footerTagline}</div>
            </div>
            <div style={{ display: "flex", gap: 56, flexWrap: "wrap" }}>
              {t.footerCols.map((col) => (
                <div key={col.head}>
                  <div style={{ fontSize: 10, color: "#2e2e2e", letterSpacing: "0.14em", marginBottom: 14 }}>{col.head.toUpperCase()}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                    {col.links.map((l) => (
                      <a key={l} href="#" style={{ fontSize: 12, color: "#484848", textDecoration: "none", transition: `color 0.2s ${ease}` }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#999"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#484848"; }}
                      >{l}</a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid #111", paddingTop: 22, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 11, color: "#2e2e2e" }}>{t.copyright}</div>
            <div style={{ display: "flex", gap: 6 }}>
              {LANG_OPTIONS.map(({ code, flag }) => (
                <button key={code} onClick={() => handleSetLang(code)} style={{ background: "none", border: "none", fontSize: 14, cursor: "pointer", opacity: lang === code ? 1 : 0.3, transition: `opacity 0.2s ${ease}` }}>{flag}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ── Download Modal ── */}
      {showDownload && <DownloadModal onClose={() => setShowDownload(false)} t={t} />}

      <style>{`
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 0; }
        input::placeholder { color: #2e2e2e; }
        @media (max-width: 860px) {
          .hero-grid { flex-direction: column !important; }
          .pay-grid { grid-template-columns: 1fr !important; }
          .demo-grid { grid-template-columns: 1fr !important; }
          .pricing-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
