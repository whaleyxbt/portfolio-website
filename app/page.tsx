"use client";

import Image from "next/image";
import { useState } from "react";
import banner from "../media/banner.jpeg";
import kek from "../media/kek.jpg";

type Lang = "en" | "ru";

const securityStack = [
  "nmap",
  "Burp Suite",
  "ffuf",
  "gobuster",
  "sqlmap",
  "Wireshark",
  "Metasploit",
  "Bettercap",
];

const engineeringStack = [
  "TypeScript",
  "JavaScript",
  "Bash",
  "SQL",
  "Docker",
  "Git",
  "Linux"
];

const copy = {
  en: {
    bannerCaption: "security engineer / researcher / web3 enthusiast",
    summaryLabel: "short summary",
    summary:
      "Security engineer and TypeScript/JavaScript developer. Building and pentesting web applications, hunting for bug bounty. Into web3 since 15.",
    contactButton: "contact me",
    githubButton: "github",
    focusAreas: [
      "web app security review",
      "recon & enumeration",
      "bug bounty reports",
      "Next.js / React interfaces",
      "scripts and internal tools",
      "Linux servers setup",
      "web3 arbitrage modules",
    ],
    facts: {
      age: "age",
      os: "os",
      ethics: "ethics",
      hobbies: "hobbies",
      student: "18 / student",
      arch: "Arch + i3wm",
      scopes: "ethical security research, legal scopes",
      interests: "quantum physics, music, books",
    },
    experienceLabel: "tools / projects / bug reports",
    experienceTitle: "My real experience:",
    openGithub: "open github",
    experienceReports: [
      {
        platform: "getmoni.io",
        summary:
          "Cloud storage access-control review: exposed bucket listing, unauthenticated upload surface, private project data exposure, and remediation guidance.",
        href: "https://github.com/whaleyxbt/cybersecurity-portfolio/blob/main/reports/getmoni.io/report%20en.md",
      },
      {
        platform: "hololaunch.ai",
        summary:
          "Web3 presale auth chain: wallet identity spoofing, whitelist exposure, allocation data leakage, and server-side verification fixes.",
        href: "https://github.com/whaleyxbt/cybersecurity-portfolio/blob/main/reports/hololaunch.ai/report.md",
      },
      {
        platform: "takao.zone",
        summary:
          "Frontend/admin exposure case: production bundle leaked admin logic and endpoints; client-side state could render management UI.",
        href: "https://github.com/whaleyxbt/cybersecurity-portfolio/blob/main/reports/takao.zone/report.md",
      },
      {
        platform: "tgmrkt.io",
        summary:
          "Session management review: long-lived static API tokens without expiration or context binding, creating persistent access risk.",
        href: "https://github.com/whaleyxbt/cybersecurity-portfolio/blob/main/reports/tgmrkt.io/report.md",
      },
    ],
    moreReportsTitle: "More reports",
    moreReportsText:
      "The full report collection lives in a dedicated GitHub repository.",
    moreReportsButton: "open repository",
    servicesLabel: "what i can do",
    servicesTitle: "Practical work.",
    services: [
      {
        title: "Security research",
        text: "Web security review across API, frontend, backend and business logic: auth issues, broken access control, unsafe client-side flows, exposed data, business logic bugs and other bugs.",
      },
      {
        title: "Full-stack",
        text: "Full-stack and automation projects: browser automation, scraping/pentesting utilities, background workers, API integrations, network interception, Telegram alerts and market/scanner-style tools.",
      },
      {
        title: "Linux operations",
        text: "Linux setup and server hygiene: Arch/Debian/Ubuntu configs, firewall rules, SSH/service setup, Docker basics, Git workflows, shell automation and practical hardening.",
      },
    ],
    stackSecurity: "Security & Offensive Tools",
    stackEngineering: "Development & Engineering",
    contactLabel: "contact with me",
    contactTitle: "Open for small web builds, security research and tooling.",
    copiedLabel: "copied",
  },
  ru: {
    bannerCaption: "security engineer / researcher / web3 enthusiast",
    summaryLabel: "кратко обо мне",
    summary:
      "Security engineer и TypeScript/JavaScript разработчик. Разрабатываю и провожу аудиты безопасности веб-приложений, занимаюсь пентестингом и баг-баунти.",
    contactButton: "связаться",
    githubButton: "github",
    focusAreas: [
      "web app security review",
      "recon & enumeration",
      "bug bounty reports",
      "Next.js / React interfaces",
      "scripts and internal tools",
      "Linux servers setup",
      "web3 arbitrage modules",
    ],
    facts: {
      age: "возраст",
      os: "os",
      ethics: "философия",
      hobbies: "интересы",
      student: "17 / student",
      arch: "Arch + i3wm",
      scopes: "white/grey hat, legal scopes",
      interests: "quantum physics, music, books",
    },
    experienceLabel: "инструменты / проекты / отчёты",
    experienceTitle: "Мой реальный опыт:",
    openGithub: "открыть GitHub",
    experienceReports: [
      {
        platform: "getmoni.io",
        summary:
          "Уязвимость облачного хранилища: открытый листинг бакета, незащищённая загрузка файлов, риск утечки конфиденциальных данных и рекомендации по исправлению.",
        href: "https://github.com/whaleyxbt/cybersecurity-portfolio/blob/main/reports/getmoni.io/report%20ru.md",
      },
      {
        platform: "hololaunch.ai",
        summary:
          "Web3 presale: спуфинг evm кошелька, раскрытие вайтлист-кошельков, отсутствие на сервере проверки владения кошельком.",
        href: "https://github.com/whaleyxbt/cybersecurity-portfolio/blob/main/reports/hololaunch.ai/report.md",
      },
      {
        platform: "takao.zone",
        summary:
          "Frontend: прод-сборка раскрывала админскую логику и эндпоинты, а сторона клиента позволяла отрисовать UI админской панели.",
        href: "https://github.com/whaleyxbt/cybersecurity-portfolio/blob/main/reports/takao.zone/report.md",
      },
      {
        platform: "tgmrkt.io",
        summary:
          "Уязвимость архитектуры сессий: долгоживущие статические API-токены без срока жизни и привязки к устройству/IP.",
        href: "https://github.com/whaleyxbt/cybersecurity-portfolio/blob/main/reports/tgmrkt.io/report.md",
      },
    ],
    moreReportsTitle: "Больше моих репортов",
    moreReportsText:
      "Полная коллекция отчётов лежит в отдельном GitHub-репозитории.",
    moreReportsButton: "открыть репозиторий",
    servicesLabel: "",
    servicesTitle: "Мои навыки.",
    services: [
      {
        title: "Защита инфраструктуры",
        text: "Тестирование на уязвимости веб-приложений: API, клиентская часть, логика авторизации, контроль доступа, утечки данных, небезопасные сценарии и ошибки бизнес-логики.",
      },
      {
        title: "Full-stack разработка",
        text: "Веб-инструменты и автоматизация: браузерная автоматизация, утилиты для парсинга и тестирования, фоновые воркеры, интеграции с API, перехват сетевого трафика и уведомления в Telegram.",
      },
      {
        title: "Linux и серверы",
        text: "Настройка Linux-окружений и серверов: Arch/Debian/Ubuntu, настройка фаерволла, SSH и сервисы, Docker, Git-процессы, shell-автоматизация и базовая защита системы.",
      },
    ],
    stackSecurity: "Security & Offensive Tools",
    stackEngineering: "Development & Engineering",
    contactLabel: "связаться со мной",
    contactTitle:
      "Открыт к веб-проектам, аудитам безопасности и разработке инструментов.",
    copiedLabel: "скопировано",
  },
} satisfies Record<Lang, Record<string, unknown>>;

const contacts = [
  {
    label: "Telegram",
    href: "https://t.me/whaleyxbt",
    value: "@whaleyxbt",
  },
  {
    label: "X / Twitter",
    href: "https://x.com/whaleyxbt",
    value: "@whaleyxbt",
  },
  {
    label: "GitHub",
    href: "https://github.com/whaleyxbt",
    value: "github.com/whaleyxbt",
  },
  {
    label: "Email",
    value: "zeerool655@gmail.com",
    copy: true,
  }
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [copiedContact, setCopiedContact] = useState<string | null>(null);
  const t = copy[lang];

  const copyContact = async (value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedContact(value);
    window.setTimeout(() => setCopiedContact(null), 1600);
  };

  return (
    <main className="shell">
      <div className="lang-toggle" aria-label="Language switcher">
        <button
          aria-pressed={lang === "en"}
          className={lang === "en" ? "is-active" : ""}
          onClick={() => setLang("en")}
          type="button"
        >
          ENG
        </button>
        <button
          aria-pressed={lang === "ru"}
          className={lang === "ru" ? "is-active" : ""}
          onClick={() => setLang("ru")}
          type="button"
        >
          RU
        </button>
      </div>

      <section
        className="readme-window"
        id="intro"
        aria-label="GitHub profile style banner"
      >
        <div className="readme-window__top">
          <code>whaleyxbt / README.md</code>
        </div>
        <div className="readme-banner">
          <Image
            src={banner}
            alt="Snowy city banner used on whaley's GitHub profile"
            fill
            priority
            sizes="(max-width: 1180px) 100vw, 1136px"
          />
          <div className="readme-banner__noise" />
          <div className="readme-banner__caption">
            <span>{t.bannerCaption as string}</span>
          </div>
        </div>
      </section>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow">{t.summaryLabel as string}</p>
          <p className="hero__text">{t.summary as string}</p>
          <div className="focus-strip" aria-label="Focus areas">
            {(t.focusAreas as string[]).map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
          <div className="hero__actions" aria-label="Contact links">
            <a
              className="button button--primary"
              href="https://t.me/whaleyxbt"
              rel="noreferrer"
              target="_blank"
            >
              {t.contactButton as string}
            </a>
            <a
              className="button"
              href="https://github.com/whaleyxbt"
              rel="noreferrer"
              target="_blank"
            >
              {t.githubButton as string}
            </a>
          </div>
        </div>

        <aside className="identity-card" aria-label="Identity card">
          <div className="identity-card__image">
            <Image
              src={kek}
              alt="kek"
              fill
              sizes="(max-width: 960px) 100vw, 420px"
            />
          </div>
          <div className="identity-card__body">
            <div className="terminal-card__bar">
              <span />
              <span />
              <span />
              <code>~/whoami</code>
            </div>
            <dl className="identity-card__facts">
              <div>
                <dt>{(t.facts as Record<string, string>).age}</dt>
                <dd>{(t.facts as Record<string, string>).student}</dd>
              </div>
              <div>
                <dt>{(t.facts as Record<string, string>).os}</dt>
                <dd>{(t.facts as Record<string, string>).arch}</dd>
              </div>
              <div>
                <dt>{(t.facts as Record<string, string>).ethics}</dt>
                <dd>{(t.facts as Record<string, string>).scopes}</dd>
              </div>
              <div>
                <dt>{(t.facts as Record<string, string>).hobbies}</dt>
                <dd>{(t.facts as Record<string, string>).interests}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </section>

      <section
        className="experience-section"
        id="reports"
        aria-label="Real experience reports"
      >
        <div className="section__heading">
          <p className="eyebrow">{t.experienceLabel as string}</p>
          <h2>{t.experienceTitle as string}</h2>
        </div>
        <div className="experience-ledger">
          {(t.experienceReports as typeof copy.en.experienceReports).map(
            (report, index) => (
              <article className="experience-row" key={report.platform}>
                <div className="experience-row__main">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{report.platform}</strong>
                  <code>case-file / redacted report</code>
                </div>
                <div className="experience-row__details">
                  <p>{report.summary}</p>
                  <a href={report.href} rel="noreferrer" target="_blank">
                    {t.openGithub as string}
                  </a>
                </div>
              </article>
            ),
          )}
        </div>
        <div className="more-reports">
          <div>
            <span>{t.moreReportsTitle as string}</span>
            <p>{t.moreReportsText as string}</p>
          </div>
          <a
            href="https://github.com/whaleyxbt/cybersecurity-portfolio/tree/main/reports"
            rel="noreferrer"
            target="_blank"
          >
            {t.moreReportsButton as string}
          </a>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section__heading">
          <p className="eyebrow">{t.servicesLabel as string}</p>
          <h2>{t.servicesTitle as string}</h2>
        </div>
        <div className="service-grid">
          {(t.services as typeof copy.en.services).map((service) => (
            <article className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section stack-section" aria-label="Technology stack">
        <div className="stack-panel">
          <div className="stack-panel__header">
            <div className="terminal-card__bar">
              <span />
              <span />
              <span />
              <code>~/stack/capabilities</code>
            </div>
          </div>
          <div className="stack-terminal">
            <p>
              <span>$</span> cat stack.txt
            </p>
            <p>
              <strong>security:</strong> {securityStack.join(", ")}
            </p>
            <p>
              <strong>engineering:</strong> {engineeringStack.join(", ")}
            </p>
          </div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div>
          <p className="eyebrow">{t.contactLabel as string}</p>
          <h2>{t.contactTitle as string}</h2>
        </div>
        <nav className="footer__links" aria-label="Social links">
          {contacts.map((contact) =>
            "copy" in contact ? (
              <button
                key={contact.label}
                onClick={() => copyContact(contact.value)}
                type="button"
              >
                <span>{contact.label}</span>
                {copiedContact === contact.value
                  ? (t.copiedLabel as string)
                  : contact.value}
              </button>
            ) : (
              <a
                href={contact.href}
                key={contact.label}
                rel="noreferrer"
                target="_blank"
              >
                <span>{contact.label}</span>
                {contact.value}
              </a>
            ),
          )}
        </nav>
      </footer>
    </main>
  );
}
