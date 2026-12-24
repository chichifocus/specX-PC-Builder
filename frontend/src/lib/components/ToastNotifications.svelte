
<script>
  import { onMount } from 'svelte';
  // @ts-ignore
  import { browser } from '$app/environment';
  import { page } from '$app/state';

  // @ts-ignore
  let notifications = $state([]);
  let nextId = 0;
  let lastPageState = '';

  const timers = new Map();

  const STORAGE_KEY = 'specx_pending_toast';

  const watchedActions = new Set([
    'create',
    'copy',
    'addPart',
    'replacePart',
    'removePart',
    'rename',
    'register',
    'login',
    'logout'
  ]);

  function isThai() {
    if (!browser) return false;

    return (
      localStorage.getItem('pccraft_language') === 'th' ||
      document.documentElement.lang === 'th'
    );
  }

  // Display a new toast.
  // @ts-ignore
  function showToast(type, title, description = '') {
    if (!browser) return;

    const id = ++nextId;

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
      dismissToast(id);
    }, 4500);

    timers.set(id, timer);
  }

  // @ts-ignore
  function dismissToast(id) {
    notifications = notifications.filter(
      (notification) => notification.id !== id
    );

    const timer = timers.get(id);

    if (timer !== undefined) {
      clearTimeout(timer);
      timers.delete(id);
    }
  }

  // @ts-ignore
  function savePending(action) {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          action,
          from: window.location.pathname,
          timestamp: Date.now()
        })
      );
    } catch {
      // Toasts must not interrupt the application.
    }
  }

  function getPending() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);

      if (!raw) return null;

      const pending = JSON.parse(raw);

      // Ignore old submissions.
      if (
        !pending ||
        Date.now() - pending.timestamp > 120000
      ) {
        clearPending();
        return null;
      }

      return pending;
    } catch {
      return null;
    }
  }

  function clearPending() {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Do nothing.
    }
  }

  // @ts-ignore
  function successMessage(action, from) {
    const th = isThai();

    if (action === 'copy') {
      return th
        ? {
            title: 'คัดลอก Build สำเร็จ',
            description: 'สร้างชุดคอมของคุณจาก Community แล้ว'
          }
        : {
            title: 'Build Copied Successfully',
            description: 'Your own copy is ready to customize.'
          };
    }

    if (action === 'register') {
      return th
        ? {
            title: 'สมัครสมาชิกสำเร็จ',
            description: 'ยินดีต้อนรับสู่ specX'
          }
        : {
            title: 'Account Created',
            description: 'Welcome to specX.'
          };
    }

    if (action === 'login') {
      return th
        ? {
            title: 'เข้าสู่ระบบสำเร็จ',
            description: 'ยินดีต้อนรับกลับสู่ specX'
          }
        : {
            title: 'Welcome Back',
            description: 'You are now signed in to specX.'
          };
    }

    if (action === 'logout') {
      return th
        ? {
            title: 'ออกจากระบบสำเร็จ',
            description: 'คุณออกจากบัญชีแล้ว'
          }
        : {
            title: 'Signed Out',
            description: 'You have logged out successfully.'
          };
    }

    if (action === 'create' && from === '/builder') {
      return th
        ? {
            title: 'สร้าง Build สำเร็จ',
            description: 'เริ่มเลือกอุปกรณ์สำหรับคอมของคุณได้เลย'
          }
        : {
            title: 'Build Created Successfully',
            description: 'Your new PC configuration is ready.'
          };
    }

    if (
      action === 'create' &&
      from === '/components'
    ) {
      return th
        ? {
            title: 'เพิ่มอุปกรณ์สำเร็จ',
            description: 'บันทึกอุปกรณ์ใหม่ลงในระบบแล้ว'
          }
        : {
            title: 'Component Added',
            description: 'The new hardware has been saved.'
          };
    }

    if (action === 'addPart') {
      return th
        ? {
            title: 'เพิ่มชิ้นส่วนสำเร็จ',
            description: 'เพิ่มอุปกรณ์ลงใน Build แล้ว'
          }
        : {
            title: 'Component Selected',
            description: 'The component was added to your build.'
          };
    }

    if (action === 'replacePart') {
      return th
        ? {
            title: 'เปลี่ยนชิ้นส่วนสำเร็จ',
            description: 'อัปเดตอุปกรณ์ใน Build แล้ว'
          }
        : {
            title: 'Component Updated',
            description: 'Your hardware selection was changed.'
          };
    }

    if (action === 'removePart') {
      return th
        ? {
            title: 'นำชิ้นส่วนออกแล้ว',
            description: 'อัปเดต Build ของคุณเรียบร้อย'
          }
        : {
            title: 'Component Removed',
            description: 'Your PC configuration was updated.'
          };
    }

    if (action === 'rename') {
      return th
        ? {
            title: 'เปลี่ยนชื่อ Build สำเร็จ',
            description: 'บันทึกชื่อใหม่เรียบร้อยแล้ว'
          }
        : {
            title: 'Build Renamed',
            description: 'Your configuration name was updated.'
          };
    }

    return th
      ? {
          title: 'บันทึกสำเร็จ',
          description: 'ข้อมูลได้รับการอัปเดตแล้ว'
        }
      : {
          title: 'Saved Successfully',
          description: 'Your changes have been saved.'
        };
  }

  // Check whether a server action really succeeded.
  // @ts-ignore
  function succeededAfterRedirect(pending, url) {
    const { action, from } = pending;
    const path = url.pathname;

    // Component added to catalog.
    if (
      action === 'create' &&
      from === '/components'
    ) {
      return (
        path === '/components' &&
        url.searchParams.get('saved') === '1'
      );
    }

    // New personal build.
    if (
      action === 'create' &&
      from === '/builder'
    ) {
      return /^\/builder\/\d+$/.test(path);
    }

    // Copy a community build.
    if (
      action === 'copy' &&
      from === '/builds'
    ) {
      return /^\/builder\/\d+$/.test(path);
    }

    // Account creation / login.
    if (
      action === 'register' ||
      action === 'login'
    ) {
      return path === '/builder';
    }

    // Logout redirects back to My Account.
    if (action === 'logout') {
      return path === '/account';
    }

    // Editing or removing PC components.
    if (
      [
        'addPart',
        'replacePart',
        'removePart',
        'rename'
      ].includes(action)
    ) {
      return (
        path === from &&
        url.searchParams.get('saved') === '1'
      );
    }

    return false;
  }

  // Capture native POST form submissions.
  // @ts-ignore
  function handleSubmit(event) {
    const form = event.target;

    if (!(form instanceof HTMLFormElement)) return;

    if (form.method.toLowerCase() !== 'post') return;

    const actionUrl = form.getAttribute('action') || '';

    // SvelteKit named actions: ?/create, ?/copy etc.
    const match = actionUrl.match(
      /[?&]\/([a-zA-Z]+)/
    );

    if (!match) return;

    const action = match[1];

    if (watchedActions.has(action)) {
      savePending(action);
    }
  }

  // Also supports manual notifications from other
  // components using a custom browser event.
  // @ts-ignore
  function handleCustomToast(event) {
    const detail = event.detail || {};

    showToast(
      detail.type || 'success',
      detail.title || 'specX',
      detail.description || ''
    );
  }

  onMount(() => {
    document.addEventListener(
      'submit',
      handleSubmit,
      true
    );

    window.addEventListener(
      'specx:toast',
      handleCustomToast
    );

    return () => {
      document.removeEventListener(
        'submit',
        handleSubmit,
        true
      );

      window.removeEventListener(
        'specx:toast',
        handleCustomToast
      );

      for (const timer of timers.values()) {
        clearTimeout(timer);
      }

      timers.clear();
    };
  });

  // Detect actual responses from SvelteKit.
  $effect(() => {
    const currentUrl = page.url;
    const errorMessage = page.form?.message;

    if (!browser) return;

    const pageKey =
      currentUrl.pathname +
      currentUrl.search +
      String(errorMessage || '');

    if (lastPageState === pageKey) return;

    lastPageState = pageKey;

    // Server-side validation or API error.
    if (errorMessage) {
      showToast(
        'error',
        isThai()
          ? 'ดำเนินการไม่สำเร็จ'
          : 'Action Failed',
        String(errorMessage)
      );

      clearPending();
      return;
    }

    const pending = getPending();

    // Success after server redirect.
    if (
      pending &&
      succeededAfterRedirect(pending, currentUrl)
    ) {
      const message = successMessage(
        pending.action,
        pending.from
      );

      showToast(
        'success',
        message.title,
        message.description
      );

      clearPending();
      return;
    }

    // Also support successful saves when opening
    // a page directly after a server redirect.
    if (
      currentUrl.searchParams.get('saved') === '1'
    ) {
      const message = successMessage(
        'save',
        currentUrl.pathname
      );

      showToast(
        'success',
        message.title,
        message.description
      );
    }
  });
</script>

<!-- TOAST CONTAINER -->
<div
  class="toast-container"
  aria-label="Notifications"
  aria-live="polite"
>
  {#each notifications as notice (notice.id)}
    <div
      class="toast"
      class:is-error={notice.type === 'error'}
      role={notice.type === 'error' ? 'alert' : 'status'}
    >
      <!-- ICON -->
      <div class="toast-icon">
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

      <!-- TEXT -->
      <div class="toast-content">
        <strong>{notice.title}</strong>

        {#if notice.description}
          <p>{notice.description}</p>
        {/if}
      </div>

      <!-- CLOSE -->
      <button
        type="button"
        class="toast-close"
        aria-label="Close notification"
        onclick={() => dismissToast(notice.id)}
      >
        ×
      </button>

      <!-- TIMER LINE -->
      <div class="toast-progress"></div>
    </div>
  {/each}
</div>

<style>
  .toast-container {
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

  .toast {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: 13px;

    width: 100%;
    min-height: 82px;
    padding: 17px 42px 19px 17px;

    overflow: hidden;

    background: var(--sx-surface, #ffffff);
    border: 1px solid var(--sx-border, #d0dce7);
    border-left: 3px solid var(--sx-accent, #086a79);

    border-radius: 12px;

    box-shadow:
      0 14px 40px rgba(0, 0, 0, 0.16),
      0 3px 12px rgba(0, 0, 0, 0.06);

    color: var(--sx-text, #12263a);

    pointer-events: auto;

    animation:
      toast-slide-in 440ms
      cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .toast.is-error {
    border-left-color: #e46b80;
  }

  /* ICON */

  .toast-icon {
    display: grid;
    place-items: center;
    flex-shrink: 0;

    width: 36px;
    height: 36px;

    border-radius: 10px;

    background: var(--sx-surface-2, #f1f5f9);
    color: var(--sx-accent, #086a79);
  }

  .toast-icon svg {
    width: 23px;
    height: 23px;
    display: block;
  }

  .is-error .toast-icon {
    color: #e46b80;
    background: rgba(228, 107, 128, 0.1);
  }

  /* CONTENT */

  .toast-content {
    flex: 1;
    min-width: 0;
    padding-top: 2px;
  }

  .toast-content strong {
    display: block;
    font-size: 13px;
    font-weight: 800;
    line-height: 1.5;
    letter-spacing: -0.15px;
  }

  .toast-content p {
    margin: 5px 0 0;
    color: var(--sx-muted, #637488);

    font-size: 11px;
    line-height: 1.7;
    overflow-wrap: anywhere;
  }

  /* CLOSE BUTTON */

  .toast-close {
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
    color: var(--sx-muted, #637488);

    font-size: 21px;
    line-height: 1;
    cursor: pointer;

    transition:
      background 200ms ease,
      color 200ms ease,
      transform 200ms ease;
  }

  .toast-close:hover {
    color: var(--sx-accent, #086a79);
    background: var(--sx-surface-2, #f1f5f9);
    transform: scale(1.08);
  }

  /* AUTO DISMISS PROGRESS */

  .toast-progress {
    position: absolute;
    left: 0;
    bottom: 0;

    height: 3px;
    width: 100%;

    background: var(--sx-accent, #086a79);

    transform-origin: left;

    animation:
      toast-timer 4500ms linear forwards;
  }

  .is-error .toast-progress {
    background: #e46b80;
  }

  /* ANIMATIONS */

  @keyframes toast-slide-in {
    from {
      opacity: 0;
      transform: translate3d(45px, -10px, 0) scale(0.97);
    }

    to {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }
  }

  @keyframes toast-timer {
    from {
      transform: scaleX(1);
    }

    to {
      transform: scaleX(0);
    }
  }

  /* MOBILE */

  @media (max-width: 600px) {
    .toast-container {
      top: 82px;
      right: 16px;
      left: 16px;
      width: auto;
    }

    .toast {
      padding: 15px 40px 17px 14px;
    }
  }

  /* ACCESSIBILITY */

  @media (prefers-reduced-motion: reduce) {
    .toast,
    .toast-progress {
      animation: none;
    }

    .toast-close {
      transition: none;
    }
  }
</style>
