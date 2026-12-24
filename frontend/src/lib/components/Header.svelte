<script>
  import { page } from '$app/state';
  import Brand from './Brand.svelte';

  let {
    language = 'en',
    theme = 'dark',
    onLanguageChange = () => {},
    onThemeChange = () => {}
  } = $props();

  let menuOpen = $state(false);
  let current = $derived(page.url.pathname);

  const words = {
    en: {
      home: 'Home',
      parts: 'Components',
      builder: 'Build My PC',
      builds: 'Community Builds',
      account: 'My Account',
      nav: 'Navigation',
      appear: 'Appearance',
      day: 'Day Mode',
      night: 'Night Mode',
      menu: 'Open menu',
      close: 'Close menu'
    },

    th: {
      home: 'หน้าแรก',
      parts: 'อุปกรณ์คอม',
      builder: 'ประกอบคอม',
      builds: 'คอมจากชุมชน',
      account: 'บัญชีของฉัน',
      nav: 'เมนูนำทาง',
      appear: 'ธีมเว็บไซต์',
      day: 'โหมดกลางวัน',
      night: 'โหมดกลางคืน',
      menu: 'เปิดเมนู',
      close: 'ปิดเมนู'
    }
  };

  // @ts-ignore
  let t = $derived(words[language] || words.en);

  const links = [
    { href: '/', key: 'home' },
    { href: '/components', key: 'parts' },
    { href: '/builder', key: 'builder' },
    { href: '/builds', key: 'builds' },
    { href: '/account', key: 'account' }
  ];

  // @ts-ignore
  function active(href) {
    return href === '/'
      ? current === '/'
      : current.startsWith(href);
  }

  function closeMenu() {
    menuOpen = false;
  }
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  }}
/>

<header class="header">

  <div class="bar container">

    <!-- EXISTING SPECX BRAND -->
    <a
      href="/"
      class="logo"
      aria-label="specX Home"
      onclick={closeMenu}
    >
      <Brand />
    </a>

    <!-- DESKTOP NAVIGATION -->
    <nav class="desktop" aria-label="Main navigation">
      {#each links.slice(0, 4) as item}
        <a
          href={item.href}
          class:current={active(item.href)}
          onclick={closeMenu}
        >
          {t[item.key]}
        </a>
      {/each}
    </nav>

    <div class="actions">

      <!-- MY ACCOUNT: INLINE PREMIUM ICON -->
      <a
        href="/account"
        class="account"
        class:current={active('/account')}
        aria-label={t.account}
        title={t.account}
        onclick={closeMenu}
      >
        <svg
          class="account-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="16"
            cy="10.2"
            r="5.1"
            stroke="currentColor"
            stroke-width="1.65"
          />

          <path
            d="M6.4 26.4V24.2C6.4 19.8 10.1 17.5 16 17.5C21.9 17.5 25.6 19.8 25.6 24.2V26.4"
            stroke="currentColor"
            stroke-width="1.65"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <path
            d="M2.9 16H6.1M25.9 16H29.1"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
          />

          <path
            d="M5.2 8.2L7.3 6.1M24.7 6.1L26.8 8.2"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
          />

          <circle cx="2.9" cy="16" r="1.5" fill="currentColor"/>
          <circle cx="29.1" cy="16" r="1.5" fill="currentColor"/>
        </svg>

        <span>{t.account}</span>
      </a>

      <!-- LANGUAGE -->
      <div class="flags" aria-label="Language">

        <button
          type="button"
          aria-label="ภาษาไทย"
          aria-pressed={language === 'th'}
          class:selected={language === 'th'}
          onclick={() => onLanguageChange('th')}
        >
          🇹🇭
        </button>

        <button
          type="button"
          aria-label="English"
          aria-pressed={language === 'en'}
          class:selected={language === 'en'}
          onclick={() => onLanguageChange('en')}
        >
          🇬🇧
        </button>

      </div>

      <!-- HAMBURGER -->
      <button
        type="button"
        class="hamburger"
        class:open={menuOpen}
        aria-label={t.menu}
        aria-expanded={menuOpen}
        aria-controls="specx-menu"
        onclick={() => menuOpen = !menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

    </div>
  </div>

  <!-- DROPDOWN MENU -->
  {#if menuOpen}

    <button
      type="button"
      class="backdrop"
      aria-label={t.close}
      onclick={closeMenu}
    ></button>

    <div class="menu" id="specx-menu">

      <div class="menu-heading">
        <strong>specX</strong>

        <button
          type="button"
          aria-label={t.close}
          onclick={closeMenu}
        >
          ×
        </button>
      </div>

      <p class="menu-label">{t.nav}</p>

      {#each links as item}
        <a
          href={item.href}
          class:current={active(item.href)}
          onclick={closeMenu}
        >
          <span class="menu-link-left">

            {#if item.key === 'account'}
              <!-- THE SAME ACCOUNT ICON IN DROPDOWN -->
              <svg
                class="menu-account-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="16"
                  cy="10.2"
                  r="5.1"
                  stroke="currentColor"
                  stroke-width="1.8"
                />
                <path
                  d="M6.4 26.4V24.2C6.4 19.8 10.1 17.5 16 17.5C21.9 17.5 25.6 19.8 25.6 24.2V26.4"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />
              </svg>
            {/if}

            {t[item.key]}
          </span>

          <span class="menu-arrow">↗</span>
        </a>
      {/each}

      <!-- NIGHT MODE STAYS IN THE MENU -->
      <p class="menu-label appearance-label">
        {t.appear}
      </p>

      <div class="themes">

        <button
          type="button"
          class:chosen={theme === 'light'}
          aria-pressed={theme === 'light'}
          onclick={() => onThemeChange('light')}
        >
          <span>☀</span>
          {t.day}
        </button>

        <button
          type="button"
          class:chosen={theme === 'dark'}
          aria-pressed={theme === 'dark'}
          onclick={() => onThemeChange('dark')}
        >
          <span>☾</span>
          {t.night}
        </button>

      </div>

    </div>
  {/if}

</header>

<style>
  .header {
    position: sticky;
    top: 0;
    z-index: 1000;
    border-bottom: 1px solid var(--sx-border);
    background: color-mix(
      in srgb,
      var(--sx-bg) 92%,
      transparent
    );
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }

  .bar {
    min-height: 76px;
    display: flex;
    align-items: center;
    gap: 24px;
  }

  /* BRAND */

  .logo {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    transition:
      transform 250ms ease,
      opacity 250ms ease;
  }

  .logo:hover {
    transform: translateY(-2px);
    opacity: 0.85;
  }

  /* DESKTOP NAV */

  .desktop {
    display: flex;
    gap: clamp(12px, 2vw, 28px);
    margin-left: auto;
  }

  .desktop a {
    position: relative;
    color: var(--sx-muted);
    font-size: 12px;
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;
    transition: color 250ms ease;
  }

  .desktop a:hover,
  .desktop a.current {
    color: var(--sx-accent);
  }

  .desktop a::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--sx-accent);
    transition: width 250ms ease;
  }

  .desktop a:hover::after,
  .desktop a.current::after {
    width: 100%;
  }

  /* RIGHT ACTIONS */

  .actions {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-left: auto;
  }

  /* MY ACCOUNT */

  .account {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--sx-text);
    font-size: 12px;
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;
    transition:
      color 250ms ease,
      transform 250ms ease;
  }

  .account-icon {
    display: block;
    width: 28px;
    height: 28px;
    flex-shrink: 0;
    color: var(--sx-text);
    transition:
      color 250ms ease,
      transform 300ms cubic-bezier(.22, 1, .36, 1),
      filter 300ms ease;
  }

  .account:hover,
  .account.current {
    color: var(--sx-accent);
  }

  .account:hover .account-icon,
  .account.current .account-icon {
    color: var(--sx-accent);
  }

  .account:hover .account-icon {
    transform: translateY(-2px) scale(1.1);
    filter: drop-shadow(0 2px 6px rgba(90, 190, 205, 0.25));
  }

  /* LANGUAGE FLAGS */

  .flags {
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--sx-border);
    border-radius: 9px;
  }

  .flags button {
    padding: 3px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    font-size: 21px;
    opacity: 0.55;
    cursor: pointer;
    transition:
      opacity 220ms ease,
      background-color 220ms ease,
      transform 220ms ease;
  }

  .flags button.selected {
    opacity: 1;
    background: var(--sx-surface-2);
  }

  .flags button:hover {
    opacity: 1;
    transform: translateY(-2px);
    background: var(--sx-surface-2);
  }

  /* HAMBURGER */

  .hamburger {
    width: 41px;
    height: 41px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;

    border: 1px solid var(--sx-border);
    border-radius: 9px;
    background: var(--sx-surface);

    cursor: pointer;
    transition:
      border-color 250ms ease,
      background-color 250ms ease,
      box-shadow 250ms ease;
  }

  .hamburger span {
    display: block;
    width: 18px;
    height: 2px;
    border-radius: 2px;
    background: var(--sx-text);
    transition:
      transform 250ms ease,
      opacity 250ms ease;
  }

  .hamburger:hover {
    border-color: var(--sx-accent);
    box-shadow: 0 0 0 3px rgba(90, 190, 205, 0.12);
  }

  .hamburger.open span:first-child {
    transform: translateY(7px) rotate(45deg);
  }

  .hamburger.open span:nth-child(2) {
    opacity: 0;
  }

  .hamburger.open span:last-child {
    transform: translateY(-7px) rotate(-45deg);
  }

  /* MENU */

  .backdrop {
    position: fixed;
    inset: 76px 0 auto;
    width: 100%;
    height: calc(100vh - 76px);
    background: #03091299;
    border: 0;
    cursor: default;
  }

  .menu {
    position: absolute;
    right: max(20px, calc((100vw - 1240px) / 2));
    top: calc(100% + 8px);

    width: min(370px, calc(100vw - 30px));
    max-height: calc(100vh - 100px);
    overflow-y: auto;

    padding: 22px;

    border: 1px solid var(--sx-border);
    border-radius: 16px;
    background: var(--sx-surface);

    box-shadow: 0 20px 55px #0006;

    animation: menu-enter 250ms
      cubic-bezier(.22, 1, .36, 1) backwards;
  }

  @keyframes menu-enter {
    from {
      opacity: 0;
      transform: translateY(-12px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .menu-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font: 800 23px 'Oxanium', sans-serif;
  }

  .menu-heading button {
    border: 0;
    background: transparent;
    color: var(--sx-text);
    font-size: 27px;
    cursor: pointer;
    transition:
      color 220ms ease,
      transform 220ms ease;
  }

  .menu-heading button:hover {
    color: var(--sx-accent);
    transform: rotate(90deg);
  }

  .menu-label {
    margin: 23px 0 10px;
    color: var(--sx-muted);
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1.7px;
    text-transform: uppercase;
  }

  .menu > a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;

    padding: 12px 13px;
    border: 1px solid transparent;
    border-radius: 9px;

    color: var(--sx-text);
    font-size: 13px;
    text-decoration: none;

    transition:
      color 220ms ease,
      background-color 220ms ease,
      border-color 220ms ease,
      transform 220ms ease;
  }

  .menu > a:hover,
  .menu > a.current {
    color: var(--sx-accent);
    background: var(--sx-surface-2);
    border-color: var(--sx-border);
  }

  .menu > a:hover {
    transform: translateX(3px);
  }

  .menu-link-left {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .menu-account-icon {
    display: block;
    color: var(--sx-accent);
    flex-shrink: 0;
  }

  .menu-arrow {
    color: var(--sx-accent);
  }

  /* APPEARANCE */

  .appearance-label {
    padding-top: 20px;
    border-top: 1px solid var(--sx-border);
  }

  .themes {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .themes button {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    gap: 9px;

    min-height: 94px;
    padding: 14px;

    border: 1px solid var(--sx-border);
    border-radius: 10px;

    background: var(--sx-surface-2);
    color: var(--sx-text);
    font-size: 12px;

    transition:
      transform 220ms ease,
      border-color 220ms ease,
      box-shadow 220ms ease;
  }

  .themes button span {
    font-size: 25px;
  }

  .themes button.chosen {
    border-color: var(--sx-accent);
    box-shadow: inset 0 0 0 1px var(--sx-accent);
  }

  .themes button:hover {
    transform: translateY(-3px);
    border-color: var(--sx-accent);
  }

  /* RESPONSIVE */

  @media (max-width: 980px) {
    .desktop {
      display: none;
    }
  }

  @media (max-width: 720px) {
    .account > span {
      display: none;
    }

    .bar {
      min-height: 68px;
    }

    .account-icon {
      width: 26px;
      height: 26px;
    }
  }

  @media (max-width: 410px) {
    .bar {
      gap: 5px;
    }

    .actions {
      gap: 6px;
    }

    .flags button {
      font-size: 18px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .header *,
    .header *::before,
    .header *::after {
      animation: none !important;
      transition: none !important;
    }
  }
</style>
