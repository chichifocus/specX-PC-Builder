
<script>
  let {
    compact = false,
    size = 38
  } = $props();
</script>

<span class="specx-brand" class:compact>

  <!-- PREMIUM SPECX HARDWARE LOGO -->
  <span
    class="logo-mark"
    style={`width: ${size}px; height: ${size}px;`}
    aria-hidden="true"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 80 80"
      fill="none"
      width="100%"
      height="100%"
    >
      <!-- Precision-cut metallic X -->
      <path
        class="x-body"
        d="
          M15 16
          H32
          L40 28
          L48 16
          H65
          L50 39
          L66 64
          H49
          L40 51
          L31 64
          H14
          L30 39
          Z
        "
      />

      <!-- Titanium edge highlights -->
      <path
        class="x-detail"
        d="M20 20H29L39 35"
        stroke-width="1.6"
        stroke-linecap="round"
      />

      <path
        class="x-detail"
        d="M60 60H51L42 46"
        stroke-width="1.6"
        stroke-linecap="round"
      />

      <!-- Hardware core -->
      <path
        class="x-core"
        d="
          M40 31
          L48 40
          L40 49
          L32 40
          Z
        "
      />

      <!-- Circuit line: top left -->
      <path
        class="circuit"
        d="M17 29H9V16H5"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />

      <circle
        class="circuit-dot"
        cx="5"
        cy="16"
        r="3"
      />

      <!-- Circuit line: bottom right -->
      <path
        class="circuit"
        d="M63 51H71V64H75"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />

      <circle
        class="circuit-dot"
        cx="75"
        cy="64"
        r="3"
      />

    </svg>
  </span>

  <!-- BRAND NAME -->
  {#if !compact}
    <span class="wordmark">
      spec<span>X</span>
    </span>
  {/if}

</span>

<style>
  .specx-brand {
    display: inline-flex;
    align-items: center;
    gap: 11px;
    vertical-align: middle;
    white-space: nowrap;
    text-decoration: none;
  }

  .logo-mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .logo-mark svg {
    display: block;
    overflow: visible;
  }

  /* Main metallic body follows website theme */
  .x-body {
    fill: var(--sx-text, #e9edf3);
  }

  /* Subtle metallic detailing */
  .x-detail {
    stroke: var(--sx-muted, #9baec2);
    opacity: 0.65;
  }

  /* Precision accent */
  .x-core {
    fill: var(--sx-accent, #65c7ce);
  }

  /* PCB circuitry */
  .circuit {
    stroke: var(--sx-muted, #95a6b9);
  }

  .circuit-dot {
    fill: var(--sx-accent, #65c7ce);
  }

  /* specX typography */
  .wordmark {
    display: inline-block;

    font-family: 'Oxanium', 'Space Grotesk', sans-serif;
    font-size: 26px;
    font-weight: 800;
    line-height: 1;

    letter-spacing: -1.2px;
    color: var(--sx-text, #e9edf3);
  }

  .wordmark > span {
    color: var(--sx-accent, #65c7ce);
  }

  /* LIGHT MODE */
  :global(html[data-specx-theme='light']) .x-body {
    fill: #243448;
  }

  :global(html[data-specx-theme='light']) .x-detail,
  :global(html[data-specx-theme='light']) .circuit {
    stroke: #7b8ca0;
  }

  :global(html[data-specx-theme='light']) .x-core,
  :global(html[data-specx-theme='light']) .circuit-dot {
    fill: #087f88;
  }

  :global(html[data-specx-theme='light']) .wordmark {
    color: #18283d;
  }

  :global(html[data-specx-theme='light']) .wordmark > span {
    color: #087f88;
  }

  /* DARK MODE */
  :global(html[data-specx-theme='dark']) .x-body {
    fill: #e9edf3;
  }

  :global(html[data-specx-theme='dark']) .x-detail,
  :global(html[data-specx-theme='dark']) .circuit {
    stroke: #95a6b9;
  }

  :global(html[data-specx-theme='dark']) .x-core,
  :global(html[data-specx-theme='dark']) .circuit-dot {
    fill: #65c7ce;
  }

  :global(html[data-specx-theme='dark']) .wordmark {
    color: #f0f3f7;
  }

  :global(html[data-specx-theme='dark']) .wordmark > span {
    color: #65c7ce;
  }

  @media (max-width: 500px) {
    .wordmark {
      font-size: 22px;
    }

    .specx-brand {
      gap: 8px;
    }
  }
</style>
