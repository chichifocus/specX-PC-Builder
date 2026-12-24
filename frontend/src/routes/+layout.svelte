
<script>
  import '../app.css';

  import { onMount, setContext } from 'svelte';
  import { page } from '$app/state';

  import Header from '../lib/components/Header.svelte';
  import Brand from '../lib/components/Brand.svelte';

  let { children } = $props();

  /* =====================================
     LANGUAGE AND THEME
  ===================================== */

  let language = $state('en');
  let theme = $state('dark');

  // @ts-ignore
  function changeLanguage(value) {
    if (!['en', 'th'].includes(value)) return;

    language = value;

    if (typeof document !== 'undefined') {
      document.documentElement.lang = value;
    }

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('pccraft_language', value);
    }
  }

  // @ts-ignore
  function changeTheme(value) {
    if (!['light', 'dark'].includes(value)) return;

    theme = value;

    if (typeof document !== 'undefined') {
      document.documentElement.dataset.specxTheme = value;
    }

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('specx_theme', value);
    }
  }

  const shared = {
    get language() {
      return language;
    },
    get theme() {
      return theme;
    },
    changeLanguage,
    changeTheme
  };

  setContext('pccraft_i18n', shared);
  setContext('specx_i18n', shared);

  /* =====================================
     TRANSLATIONS
  ===================================== */

  const words = {
    en: {
      faq: 'Frequently asked questions',
      intro: 'Everything you need to know about specX.',
      tagline: 'Built for what comes next.',
      desc: 'Explore components, compare specifications and create a PC configuration that fits you.',

      explore: 'Explore',
      parts: 'Explore Components',
      builder: 'Build My PC',
      community: 'Community Builds',
      account: 'My Account',
      support: 'Support',
      start: 'Start Building',
      copyright: 'All rights reserved.',

      q1: 'Can I compare components?',
      a1: 'Yes. Open Explore Components and select two or three items in the same category to compare their specifications.',

      q2: 'Can I save my own PC builds?',
      a2: 'Yes. Create an account, start a build and choose your components. Your builds are associated with your account.',

      q3: 'How do community builds work?',
      a3: 'Browse configurations made by others. You can view their specifications and copy a build into your own account.',

      q4: 'Does specX check compatibility?',
      a4: 'Yes. The builder checks supported compatibility requirements before submitting component changes to the original FastAPI backend.',

      q5: 'Can I add a hardware model?',
      a5: 'Yes. Visit Explore Components and use Add Component to provide its specifications.'
    },

    th: {
      faq: 'คำถามที่พบบ่อย',
      intro: 'เรื่องที่ควรรู้ก่อนเริ่มใช้งาน specX',
      tagline: 'สร้างเพื่อคอมเครื่องต่อไปของคุณ',
      desc: 'สำรวจอุปกรณ์ เปรียบเทียบสเปก และประกอบคอมที่ตอบโจทย์คุณ',

      explore: 'สำรวจ',
      parts: 'สำรวจอุปกรณ์',
      builder: 'ประกอบคอม',
      community: 'คอมจากชุมชน',
      account: 'บัญชีของฉัน',
      support: 'ช่วยเหลือ',
      start: 'เริ่มประกอบคอม',
      copyright: 'สงวนลิขสิทธิ์',

      q1: 'เปรียบเทียบอุปกรณ์ได้ไหม?',
      a1: 'ได้ เข้าไปที่หน้าอุปกรณ์ เลือกสินค้าในหมวดเดียวกัน 2–3 รุ่นเพื่อเปรียบเทียบสเปก',

      q2: 'บันทึกชุดคอมของตัวเองได้ไหม?',
      a2: 'ได้ สมัครสมาชิก จากนั้นสร้างชุดคอมและเลือกชิ้นส่วน ระบบจะบันทึกไว้ในบัญชีของคุณ',

      q3: 'คอมจากชุมชนใช้อย่างไร?',
      a3: 'ดูรายละเอียดสเปกของสมาชิกอื่น และคัดลอกชุดคอมมาปรับแต่งเป็นของคุณได้',

      q4: 'ระบบตรวจสอบความเข้ากันได้ไหม?',
      a4: 'ได้ ระบบ Builder ตรวจสอบเงื่อนไขความเข้ากันได้ที่รองรับก่อนส่งข้อมูลให้ FastAPI เดิม',

      q5: 'เพิ่มอุปกรณ์ใหม่ได้หรือไม่?',
      a5: 'ได้ เข้าไปหน้าอุปกรณ์และกด Add Component เพื่อเพิ่มรุ่นพร้อมสเปก'
    }
  };

  // @ts-ignore
  let t = $derived(words[language]);

  let questions = $derived([
    [t.q1, t.a1],
    [t.q2, t.a2],
    [t.q3, t.a3],
    [t.q4, t.a4],
    [t.q5, t.a5]
  ]);

  /* =====================================
     ANIMATED TOAST NOTIFICATIONS
  ===================================== */

  const TOAST_STORAGE = 'specx_pending_action';

  // @ts-ignore
  let notifications = $state([]);
  let nextToastId = 0;
  let lastHandledPage = '';

  const toastTimers = new Map();

  const watchedActions = [
    'create',
    'copy',
    'login',
    'register',
    'logout',
    'addPart',
    'replacePart',
    'removePart',
    'rename'
  ];

  function showToast(
    type = 'success',
    title = '',
    description = ''
  ) {
    const id = ++nextToastId;

    notifications = [
      ...notifications,
      {
        id,
        type,
        title,
        description
      }
    ].slice(-4);

    const timer = window.setTimeout(() => {
      closeToast(id);
    }, 4500);

    toastTimers.set(id, timer);
  }

  // @ts-ignore
  function closeToast(id) {
    notifications = notifications.filter(
      (notice) => notice.id !== id
    );

    const timer = toastTimers.get(id);

    if (timer !== undefined) {
      clearTimeout(timer);
      toastTimers.delete(id);
    }
  }

  // @ts-ignore
  function rememberAction(action) {
    try {
      sessionStorage.setItem(
        TOAST_STORAGE,
        JSON.stringify({
          action,
          from: window.location.pathname,
          time: Date.now()
        })
      );
    } catch {
      // Notifications must never interrupt the app.
    }
  }

  function readPendingAction() {
    try {
      const raw = sessionStorage.getItem(
        TOAST_STORAGE
      );

      if (!raw) return null;

      const pending = JSON.parse(raw);

      if (
        !pending ||
        !pending.action ||
        Date.now() - pending.time > 120000
      ) {
        clearPendingAction();
        return null;
      }

      return pending;
    } catch {
      clearPendingAction();
      return null;
    }
  }

  function clearPendingAction() {
    try {
      sessionStorage.removeItem(TOAST_STORAGE);
    } catch {
      // Ignore unavailable browser storage.
    }
  }

  /* =====================================
     SUCCESS MESSAGES
  ===================================== */

  // @ts-ignore
  function getSuccessMessage(action, from) {
    const th = language === 'th';

    if (action === 'login') {
      return th
        ? [
            'เข้าสู่ระบบสำเร็จ',
            'ยินดีต้อนรับกลับสู่ specX'
          ]
        : [
            'Welcome Back',
            'You are now signed in to specX.'
          ];
    }

    if (action === 'register') {
      return th
        ? [
            'สมัครสมาชิกสำเร็จ',
            'บัญชี specX ของคุณพร้อมใช้งานแล้ว'
          ]
        : [
            'Account Created',
            'Welcome to specX.'
          ];
    }

    if (action === 'logout') {
      return th
        ? [
            'ออกจากระบบสำเร็จ',
            'คุณออกจากบัญชีเรียบร้อยแล้ว'
          ]
        : [
            'Signed Out',
            'You have logged out successfully.'
          ];
    }

    if (action === 'copy') {
      return th
        ? [
            'คัดลอก Build สำเร็จ',
            'คุณสามารถปรับแต่ง Build ของตัวเองได้แล้ว'
          ]
        : [
            'Build Copied Successfully',
            'Your own copy is ready to customize.'
          ];
    }

    if (
      action === 'create' &&
      from === '/builder'
    ) {
      return th
        ? [
            'สร้าง Build สำเร็จ',
            'เริ่มเลือกอุปกรณ์สำหรับคอมของคุณได้เลย'
          ]
        : [
            'Build Created Successfully',
            'Your new PC configuration is ready.'
          ];
    }

    if (
      action === 'create' &&
      from === '/components'
    ) {
      return th
        ? [
            'เพิ่มอุปกรณ์สำเร็จ',
            'บันทึกอุปกรณ์ใหม่ลงในระบบเรียบร้อยแล้ว'
          ]
        : [
            'Component Added',
            'The new hardware has been saved.'
          ];
    }

    if (action === 'addPart') {
      return th
        ? [
            'เลือกอุปกรณ์สำเร็จ',
            'เพิ่มชิ้นส่วนลงใน Build แล้ว'
          ]
        : [
            'Component Selected',
            'The component was added to your build.'
          ];
    }

    if (action === 'replacePart') {
      return th
        ? [
            'เปลี่ยนอุปกรณ์สำเร็จ',
            'อัปเดตชิ้นส่วนใน Build แล้ว'
          ]
        : [
            'Component Updated',
            'Your hardware selection was changed.'
          ];
    }

    if (action === 'removePart') {
      return th
        ? [
            'นำอุปกรณ์ออกแล้ว',
            'อัปเดต Build ของคุณเรียบร้อย'
          ]
        : [
            'Component Removed',
            'Your PC configuration was updated.'
          ];
    }

    if (action === 'rename') {
      return th
        ? [
            'เปลี่ยนชื่อ Build สำเร็จ',
            'บันทึกชื่อใหม่เรียบร้อยแล้ว'
          ]
        : [
            'Build Renamed',
            'Your configuration name was updated.'
          ];
    }

    return th
      ? [
          'บันทึกสำเร็จ',
          'ข้อมูลได้รับการอัปเดตแล้ว'
        ]
      : [
          'Saved Successfully',
          'Your changes have been saved.'
        ];
  }

  /* =====================================
     VERIFY SERVER REDIRECT
  ===================================== */

  // @ts-ignore
  function actionSucceeded(pending, url) {
    const { action, from } = pending;

    const path = url.pathname;

    const saved =
      url.searchParams.get('saved') === '1';

    const isBuildDetails =
      /^\/builder\/\d+$/.test(path);

    if (
      action === 'create' &&
      from === '/components'
    ) {
      return path === '/components' && saved;
    }

    if (
      action === 'create' &&
      from === '/builder'
    ) {
      return isBuildDetails;
    }

    if (
      action === 'copy' &&
      from === '/builds'
    ) {
      return isBuildDetails;
    }

    if (
      action === 'login' ||
      action === 'register'
    ) {
      return path === '/builder';
    }

    if (action === 'logout') {
      return path === '/account';
    }

    if (
      [
        'addPart',
        'replacePart',
        'removePart',
        'rename'
      ].includes(action)
    ) {
      return path === from && saved;
    }

    return false;
  }

  /* =====================================
     CAPTURE FORM SUBMISSIONS
  ===================================== */

  // @ts-ignore
  function handleFormSubmit(event) {
    const form = event.target;

    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    if (form.method.toLowerCase() !== 'post') {
      return;
    }

    const actionUrl =
      form.getAttribute('action') || '';

    const match = actionUrl.match(
      /[?&]\/([a-zA-Z]+)/
    );

    if (!match) return;

    const action = match[1];

    if (watchedActions.includes(action)) {
      rememberAction(action);
    }
  }

  /* =====================================
     CUSTOM TOAST EVENT
  ===================================== */

  // @ts-ignore
  function handleCustomToast(event) {
    const detail = event.detail || {};

    showToast(
      detail.type || 'success',
      detail.title || 'specX',
      detail.description || ''
    );
  }

  /* =====================================
     RESTORE SETTINGS AND LISTENERS
  ===================================== */

  onMount(() => {
    const savedLanguage =
      localStorage.getItem('pccraft_language');

    const savedTheme =
      localStorage.getItem('specx_theme');

    if (
      savedLanguage === 'en' ||
      savedLanguage === 'th'
    ) {
      changeLanguage(savedLanguage);
    }

    changeTheme(
      savedTheme === 'light'
        ? 'light'
        : 'dark'
    );

    document.addEventListener(
      'submit',
      handleFormSubmit,
      true
    );

    window.addEventListener(
      'specx:toast',
      handleCustomToast
    );

    return () => {
      document.removeEventListener(
        'submit',
        handleFormSubmit,
        true
      );

      window.removeEventListener(
        'specx:toast',
        handleCustomToast
      );

      for (const timer of toastTimers.values()) {
        clearTimeout(timer);
      }

      toastTimers.clear();
    };
  });

  /* =====================================
     CHECK RESULT FROM SVELTEKIT

     Success only after matching redirect.
     Error when server returns a message.
  ===================================== */

  $effect(() => {
    const currentUrl = page.url;

    const errorMessage =
      page.form?.message;

    if (typeof window === 'undefined') {
      return;
    }

    const pageKey = [
      currentUrl.pathname,
      currentUrl.search,
      String(errorMessage || '')
    ].join('|');

    if (lastHandledPage === pageKey) {
      return;
    }

    lastHandledPage = pageKey;

    const pending = readPendingAction();

    if (!pending) return;

    if (errorMessage) {
      showToast(
        'error',
        language === 'th'
          ? 'ดำเนินการไม่สำเร็จ'
          : 'Action Failed',
        String(errorMessage)
      );

      clearPendingAction();
      return;
    }

    if (actionSucceeded(pending, currentUrl)) {
      const [title, description] =
        getSuccessMessage(
          pending.action,
          pending.from
        );

      showToast(
        'success',
        title,
        description
      );

      clearPendingAction();
    }
  });
</script>

<!-- =====================================
     NAVBAR
===================================== -->

<Header
  {language}
  {theme}
  onLanguageChange={changeLanguage}
  onThemeChange={changeTheme}
/>

<!-- =====================================
     GLOBAL ANIMATED TOASTS
===================================== -->

<div
  class="specx-toast-container"
  aria-label="Notifications"
  aria-live="polite"
>
  {#each notifications as notice (notice.id)}
    <div
      class="specx-toast"
      class:toast-error={notice.type === 'error'}
      role={notice.type === 'error' ? 'alert' : 'status'}
    >

      <div class="specx-toast-icon">
        {#if notice.type === 'error'}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              stroke-width="1.8"
            />

            <path
              d="M12 7.5V13"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
            />

            <circle
              cx="12"
              cy="16.5"
              r="1"
              fill="currentColor"
            />
          </svg>
        {:else}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              stroke-width="1.8"
            />

            <path
              d="M8 12.3L10.8 15L16.5 9.4"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        {/if}
      </div>

      <div class="specx-toast-content">
        <strong>{notice.title}</strong>

        {#if notice.description}
          <p>{notice.description}</p>
        {/if}
      </div>

      <button
        type="button"
        class="specx-toast-close"
        aria-label="Close notification"
        onclick={() => closeToast(notice.id)}
      >
        ×
      </button>

      <div
        class="specx-toast-progress"
        aria-hidden="true"
      ></div>

    </div>
  {/each}
</div>

<!-- =====================================
     PAGE CONTENT
===================================== -->

<main class="site-main">
  {@render children()}
</main>

<!-- =====================================
     FOOTER + FAQ
===================================== -->

<footer class="site-footer">

  <section class="faq-section" id="faq">
    <div class="container faq-wrap">

      <div class="faq-header">
        <span class="eyebrow">
          SUPPORT / FAQ
        </span>

        <h2>{t.faq}</h2>

        <p>{t.intro}</p>
      </div>

      <div class="faqs">
        {#each questions as q}
          <details>
            <summary>
              {q[0]}
              <span>+</span>
            </summary>

            <p>{q[1]}</p>
          </details>
        {/each}
      </div>

    </div>
  </section>

  <div class="container footer-inner">

    <div class="footer-top">

      <div class="footer-copy">
        <a href="/" class="logo" aria-label="specX Home">
          <Brand size={45} />
        </a>

        <h2>{t.tagline}</h2>

        <p>{t.desc}</p>
      </div>

      <a href="/builder" class="sx-btn">
        {t.start} ↗
      </a>

    </div>

    <div class="footer-grid">

      <div>
        <h3>{t.explore}</h3>

        <a href="/components">{t.parts}</a>
        <a href="/builds">{t.community}</a>
        <a href="/">Home</a>
      </div>

      <div>
        <h3>{t.builder}</h3>

        <a href="/builder">{t.start}</a>
        <a href="/builds?view=mine">My Builds</a>
        <a href="/account">{t.account}</a>
      </div>

      <div>
        <h3>{t.support}</h3>

        <a href="#faq">{t.faq}</a>
        <a href="/components">Compare Specs</a>
        <a href="/account">{t.account}</a>
      </div>

    </div>

    <div class="footer-categories">
      {#each [
        'CPU',
        'Mainboard',
        'GPU',
        'RAM',
        'Storage',
        'PSU',
        'Case',
        'CPU Cooler'
      ] as type}
        <a
          href={`/components?type=${encodeURIComponent(type)}`}
        >
          {type}
        </a>
      {/each}
    </div>

    <div class="footer-bottom">
      <span>specX</span>

      <span>
        © {new Date().getFullYear()} specX.
        {t.copyright}
      </span>
    </div>

  </div>

</footer>

<style>
  /* =====================================
     ANIMATED TOAST CONTAINER
  ===================================== */

  .specx-toast-container {
    position: fixed;
    top: 92px;
    right: 24px;
    z-index: 99999;

    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 12px;

    width: min(390px, calc(100vw - 32px));

    pointer-events: none;
  }

  .specx-toast {
    position: relative;

    display: flex;
    align-items: flex-start;
    gap: 13px;

    width: 100%;
    min-height: 82px;

    padding: 17px 42px 19px 17px;

    overflow: hidden;

    background: var(--sx-surface);
    border: 1px solid var(--sx-border);
    border-left: 3px solid var(--sx-accent);

    border-radius: 12px;

    box-shadow:
      0 14px 40px rgba(0, 0, 0, 0.16),
      0 3px 12px rgba(0, 0, 0, 0.06);

    color: var(--sx-text);

    pointer-events: auto;

    animation:
      specx-toast-enter 440ms
      cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .specx-toast.toast-error {
    border-left-color: #e46b80;
  }

  /* ICON */

  .specx-toast-icon {
    display: grid;
    place-items: center;
    flex-shrink: 0;

    width: 36px;
    height: 36px;

    border-radius: 10px;

    background: var(--sx-surface-2);
    color: var(--sx-accent);
  }

  .specx-toast-icon svg {
    width: 23px;
    height: 23px;
    display: block;
  }

  .toast-error .specx-toast-icon {
    color: #e46b80;
    background: rgba(228, 107, 128, 0.1);
  }

  /* TEXT */

  .specx-toast-content {
    flex: 1;
    min-width: 0;
    padding-top: 2px;
  }

  .specx-toast-content strong {
    display: block;
    font-size: 13px;
    font-weight: 800;
    line-height: 1.5;
  }

  .specx-toast-content p {
    margin: 5px 0 0;

    color: var(--sx-muted);
    font-size: 11px;
    line-height: 1.7;

    overflow-wrap: anywhere;
  }

  /* CLOSE BUTTON */

  .specx-toast-close {
    position: absolute;
    top: 10px;
    right: 11px;

    display: grid;
    place-items: center;

    width: 25px;
    height: 25px;

    border: 0;
    border-radius: 6px;

    background: transparent;
    color: var(--sx-muted);

    font-size: 21px;
    line-height: 1;

    cursor: pointer;

    transition:
      background-color 200ms ease,
      color 200ms ease,
      transform 200ms ease;
  }

  .specx-toast-close:hover {
    color: var(--sx-accent);
    background: var(--sx-surface-2);
    transform: scale(1.08);
  }

  /* AUTO-DISMISS PROGRESS */

  .specx-toast-progress {
    position: absolute;
    left: 0;
    bottom: 0;

    height: 3px;
    width: 100%;

    background: var(--sx-accent);

    transform-origin: left;

    animation:
      specx-toast-timer 4500ms linear forwards;
  }

  .toast-error .specx-toast-progress {
    background: #e46b80;
  }

  /* TOAST ANIMATION */

  @keyframes specx-toast-enter {
    from {
      opacity: 0;

      transform:
        translate3d(45px, -10px, 0)
        scale(0.97);
    }

    to {
      opacity: 1;

      transform:
        translate3d(0, 0, 0)
        scale(1);
    }
  }

  @keyframes specx-toast-timer {
    from {
      transform: scaleX(1);
    }

    to {
      transform: scaleX(0);
    }
  }

  /* =====================================
     FOOTER
  ===================================== */

  .site-footer {
    background: var(--sx-bg);
    border-top: 1px solid var(--sx-border);
    color: var(--sx-text);
  }

  .faq-section {
    padding: 78px 0;

    background: var(--sx-surface-2);
    border-bottom: 1px solid var(--sx-border);
  }

  .faq-wrap {
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    gap: 60px;
    align-items: start;
  }

  .faq-header h2 {
    font: 800 clamp(29px, 4vw, 47px)/1.15
      'Oxanium', sans-serif;

    margin: 14px 0;
  }

  .faq-header p,
  .faqs p {
    color: var(--sx-muted);
    font-size: 13px;
    line-height: 1.85;
  }

  .faqs {
    border-top: 1px solid var(--sx-border);
  }

  .faqs details {
    border-bottom: 1px solid var(--sx-border);
  }

  .faqs summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;

    padding: 18px 5px;

    cursor: pointer;
    list-style: none;

    font-size: 13px;
    font-weight: 750;

    transition:
      color 220ms ease,
      background-color 220ms ease;
  }

  .faqs summary::-webkit-details-marker {
    display: none;
  }

  .faqs summary:hover {
    color: var(--sx-accent);
  }

  .faqs summary span {
    color: var(--sx-accent);
    font-size: 20px;

    transition: transform 220ms ease;
  }

  .faqs details[open] summary span {
    transform: rotate(45deg);
  }

  .faqs p {
    padding: 0 10px 13px;
    margin: 0;
  }

  .footer-inner {
    padding-top: 65px;
  }

  .footer-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 35px;

    padding-bottom: 50px;

    border-bottom: 1px solid var(--sx-border);
  }

  .logo {
    display: inline-flex;
    text-decoration: none;

    transition: transform 240ms ease;
  }

  .logo:hover {
    transform: translateY(-3px);
  }

  .footer-copy h2 {
    font: 800 clamp(27px, 3vw, 40px)
      'Oxanium', sans-serif;

    margin: 24px 0 10px;
  }

  .footer-copy p {
    color: var(--sx-muted);
    font-size: 13px;
    line-height: 1.85;
    max-width: 470px;
  }

  .footer-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;

    padding: 50px 0;
  }

  .footer-grid > div {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .footer-grid h3 {
    font-size: 14px;
    margin: 0 0 10px;
  }

  .footer-grid a {
    font-size: 13px;
    text-decoration: none;
    color: var(--sx-muted);

    transition:
      color 220ms ease,
      transform 220ms ease;
  }

  .footer-grid a:hover {
    color: var(--sx-accent);
    transform: translateX(4px);
  }

  .footer-categories {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;

    padding-bottom: 40px;
  }

  .footer-categories a {
    text-decoration: none;

    font-size: 11px;
    font-weight: 700;

    padding: 8px 13px;

    border-radius: 8px;
    background: var(--sx-surface);
    border: 1px solid var(--sx-border);

    transition:
      transform 220ms ease,
      border-color 220ms ease,
      box-shadow 220ms ease;
  }

  .footer-categories a:hover {
    transform: translateY(-3px);
    border-color: var(--sx-accent);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
  }

  .footer-bottom {
    display: flex;
    justify-content: space-between;
    gap: 15px;

    padding: 25px 0;

    border-top: 1px solid var(--sx-border);

    font-size: 11px;
    color: var(--sx-muted);
  }

  .footer-bottom span:first-child {
    color: var(--sx-text);
    font: 800 19px 'Oxanium', sans-serif;
  }

  /* =====================================
     RESPONSIVE
  ===================================== */

  @media (max-width: 720px) {
    .faq-wrap {
      grid-template-columns: 1fr;
      gap: 25px;
    }

    .faq-section {
      padding: 55px 0;
    }

    .footer-top {
      flex-direction: column;
      align-items: flex-start;
    }

    .footer-grid {
      gap: 18px;
    }
  }

  @media (max-width: 600px) {
    .specx-toast-container {
      top: 82px;
      left: 16px;
      right: 16px;
      width: auto;
    }

    .specx-toast {
      padding: 15px 40px 17px 14px;
    }
  }

  /* =====================================
     ACCESSIBILITY
  ===================================== */

  @media (prefers-reduced-motion: reduce) {
    .specx-toast,
    .specx-toast-progress {
      animation: none;
    }

    .specx-toast-close,
    .logo,
    .footer-grid a,
    .footer-categories a {
      transition: none;
    }
  }
</style>
