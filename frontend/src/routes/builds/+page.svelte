
<script>
  import { getContext } from 'svelte';
  import { page } from '$app/state';

  import {
    TYPES,
    baht,
    totalPrice
  } from '../../lib/catalog.js';

  import {
    getProductImage
  } from '../../lib/productImages.js';

  let { data, form } = $props();

  const locale = getContext('pccraft_i18n');

  let lang = $derived(
    locale?.language === 'th' ? 'th' : 'en'
  );

  let tab = $state(
    page.url.searchParams.get('view') === 'mine'
      ? 'mine'
      : 'community'
  );

  let search = $state('');
  let selectedBuild = $state(null);
  let modalMode = $state('details');

  let builds = $derived(data.builds ?? []);

  let myBuilds = $derived(
    data.customer
      ? builds.filter(
          (build) =>
            Number(build.customer_id) ===
            // @ts-ignore
            Number(data.customer.customer_id)
        )
      : []
  );

  let visible = $derived(
    (tab === 'mine' ? myBuilds : builds).filter(
      (build) =>
        `${build.name ?? ''} ${build.owner?.name ?? ''}`
          .toLowerCase()
          .includes(search.trim().toLowerCase())
    )
  );

  const words = {
    en: {
      eyebrow: 'THE SPECX COMMUNITY',
      hero1: 'Built by the community.',
      hero2: 'Inspired by you.',
      intro:
        'Explore PC configurations, discover hardware combinations and make your next build even better.',
      explore: 'Explore Builds',
      build: 'Build My PC',
      title: 'Discover new possibilities.',
      description:
        'View specifications, copy configurations and make them your own.',
      community: 'Explore Community',
      mine: 'My Builds',
      search: 'Search builds or creators...',
      new: 'New PC Build',
      by: 'Created by',
      unknown: 'Community Member',
      parts: 'components selected',
      price: 'ESTIMATED TOTAL',
      view: 'View Specs',
      edit: 'Edit My Build',
      copy: 'Copy Build',
      login: 'Sign In',
      mineLabel: 'MY BUILD',
      no: 'No builds found',
      noDesc:
        'Try a different search or create a new configuration.',
      need: 'Sign in to see your builds.',
      needDesc:
        'Saved PC configurations are connected to your account.',
      unselected: 'Not selected',
      total: 'Estimated total',
      copyTitle: 'Make this build yours.',
      copyDesc:
        'Create a personal copy of this configuration without changing the original.',
      copyName: 'New build name',
      confirm: 'Copy to My Builds',
      close: 'Close',
      finish: 'Your next idea starts here.',
      finishDesc:
        'Explore hardware or create a custom PC.'
    },

    th: {
      eyebrow: 'ชุมชน specX',
      hero1: 'สร้างโดยชุมชน',
      hero2: 'ต่อยอดในแบบคุณ',
      intro:
        'สำรวจการจัดสเปกคอมจากสมาชิก แล้วนำไอเดียมาสร้างคอมในแบบของคุณ',
      explore: 'สำรวจชุดคอม',
      build: 'ประกอบคอม',
      title: 'ค้นพบไอเดียใหม่ ๆ',
      description:
        'ดูสเปก คัดลอกชุดคอม และปรับแต่งให้เหมาะกับคุณ',
      community: 'คอมจากชุมชน',
      mine: 'คอมของฉัน',
      search: 'ค้นหาชุดคอมหรือผู้สร้าง...',
      new: 'สร้างคอมใหม่',
      by: 'สร้างโดย',
      unknown: 'สมาชิกชุมชน',
      parts: 'ชิ้นส่วนที่เลือก',
      price: 'ราคารวมโดยประมาณ',
      view: 'ดูสเปก',
      edit: 'แก้ไขคอมของฉัน',
      copy: 'คัดลอกชุดคอม',
      login: 'เข้าสู่ระบบ',
      mineLabel: 'คอมของฉัน',
      no: 'ไม่พบชุดคอม',
      noDesc: 'ลองค้นหาใหม่หรือสร้างคอมเครื่องใหม่',
      need: 'เข้าสู่ระบบเพื่อดูคอมของคุณ',
      needDesc: 'ชุดคอมที่บันทึกจะเชื่อมกับบัญชีของคุณ',
      unselected: 'ยังไม่ได้เลือก',
      total: 'ราคารวมโดยประมาณ',
      copyTitle: 'สร้างเวอร์ชันของคุณเอง',
      copyDesc:
        'คัดลอกชุดคอมนี้มาปรับแต่งโดยไม่เปลี่ยนต้นฉบับ',
      copyName: 'ชื่อชุดคอมใหม่',
      confirm: 'คัดลอกไปยังคอมของฉัน',
      close: 'ปิด',
      finish: 'ไอเดียต่อไป เริ่มต้นที่นี่',
      finishDesc:
        'สำรวจฮาร์ดแวร์หรือสร้างคอมในแบบคุณ'
    }
  };

  // @ts-ignore
  let t = $derived(words[lang]);

  // @ts-ignore
  function mine(build) {
    return (
      !!data.customer &&
      Number(build.customer_id) ===
        Number(data.customer.customer_id)
    );
  }

  // @ts-ignore
  function cover(build) {
    const part = build.components?.find(
      // @ts-ignore
      (item) => item.component_type === 'Case'
    );

    return part?.component
      ? getProductImage(part.component)
      : '';
  }

  // @ts-ignore
  function show(build) {
    selectedBuild = build;
    modalMode = 'details';
  }

  // @ts-ignore
  function copy(build) {
    selectedBuild = build;
    modalMode = 'copy';
  }

  function closeModal() {
    selectedBuild = null;
  }
</script>

<svelte:head>
  <title>Community Builds | specX</title>
</svelte:head>

<div class="community-page">

  <!-- HERO -->
  <section class="hero">
    <div class="container hero-inner">

      <div class="hero-copy">
        <p class="eyebrow">{t.eyebrow}</p>

        <h1>
          {t.hero1}
          <br />
          <span class="sx-gradient">{t.hero2}</span>
        </h1>

        <p class="sx-lead">{t.intro}</p>

        <div class="hero-buttons">
          <a href="#gallery" class="sx-btn">
            {t.explore} ↘
          </a>

          <a href="/builder" class="sx-btn sx-btn-outline">
            {t.build} ↗
          </a>
        </div>
      </div>

      <div class="hero-image">
        <img
          src="https://images.unsplash.com/photo-1754928200374-2e6e869d6c58?auto=format&fit=crop&w=1200&q=85"
          alt="Custom gaming PC"
        />

        <div class="hero-shade"></div>

        <strong>spec<span>X</span></strong>
      </div>

    </div>
  </section>

  <!-- COMMUNITY GALLERY -->
  <main class="container gallery" id="gallery">

    <div class="heading">
      <div>
        <h2>{t.title}</h2>
        <p>{t.description}</p>
      </div>

      <a class="sx-btn" href="/builder">
        + {t.new}
      </a>
    </div>

    {#if form?.message}
      <div class="sx-error" role="alert">
        {form.message}
      </div>
    {/if}

    <!-- SEARCH & TABS -->
    <div class="toolbar">

      <div class="tabs">

        <button
          type="button"
          class:active={tab === 'community'}
          onclick={() => {
            tab = 'community';
            search = '';
          }}
        >
          {t.community}
          <small>{builds.length}</small>
        </button>

        <button
          type="button"
          class:active={tab === 'mine'}
          onclick={() => {
            tab = 'mine';
            search = '';
          }}
        >
          {t.mine}
          <small>{myBuilds.length}</small>
        </button>

      </div>

      <label class="search">
        <span aria-hidden="true">⌕</span>

        <input
          type="search"
          bind:value={search}
          placeholder={t.search}
          aria-label={t.search}
        />
      </label>

    </div>

    <!-- EMPTY STATES -->
    {#if tab === 'mine' && !data.customer}

      <div class="empty sx-card">
        <h3>{t.need}</h3>
        <p>{t.needDesc}</p>

        <a class="sx-btn" href="/account">
          {t.login} ↗
        </a>
      </div>

    {:else if visible.length === 0}

      <div class="empty sx-card">
        <h3>{t.no}</h3>
        <p>{t.noDesc}</p>

        <a class="sx-btn" href="/builder">
          {t.build} ↗
        </a>
      </div>

    {:else}

      <!-- BUILD CARDS -->
      <div class="build-grid">

        {#each visible as build (build.computer_set_id)}

          <article class="build-card sx-card">

            <!-- FIXED IMAGE AREA -->
            <div class="photo">

              {#if cover(build)}
                <img
                  class="case-image"
                  src={cover(build)}
                  alt={`PC case for ${build.name}`}
                  loading="lazy"
                />
              {:else}
                <span class="photo-placeholder" aria-hidden="true">
                  ▣
                </span>
              {/if}

              <small class="build-number">
                BUILD #{build.computer_set_id}
              </small>

              {#if mine(build)}
                <span class="own">
                  {t.mineLabel}
                </span>
              {/if}

            </div>

            <!-- BUILD INFORMATION -->
            <div class="card-body">

              <p class="creator">
                {t.by}
                {build.owner?.name ?? t.unknown}
              </p>

              <h3>{build.name}</h3>

              <p class="muted">
                {build.components?.length ?? 0}
                {t.parts}
              </p>

              <div class="tags">
                {#each TYPES as type}
                  {#if build.components?.some(
                    (part) =>
                      part.component_type === type.key
                  )}
                    <span>{type.key}</span>
                  {/if}
                {/each}
              </div>

              <!-- TOTAL PRICE -->
              <div class="price">
                <small>{t.price}</small>

                <strong>
                  {baht(totalPrice(build.components))}
                </strong>
              </div>

              <!-- ACTION BUTTONS -->
              <div class="actions">

                <button
                  type="button"
                  class="sx-btn"
                  onclick={() => show(build)}
                >
                  {t.view} ↗
                </button>

                {#if mine(build)}

                  <a
                    class="sx-btn sx-btn-outline"
                    href={`/builder/${build.computer_set_id}`}
                  >
                    {t.edit}
                  </a>

                {:else if data.customer}

                  <button
                    type="button"
                    class="sx-btn sx-btn-outline"
                    onclick={() => copy(build)}
                  >
                    {t.copy}
                  </button>

                {:else}

                  <a
                    class="sx-btn sx-btn-outline"
                    href="/account"
                  >
                    {t.login}
                  </a>

                {/if}

              </div>

            </div>

          </article>

        {/each}

      </div>

    {/if}

    <!-- BOTTOM CTA -->
    <section class="cta">

      <div>
        <span class="eyebrow">specX</span>
        <h2>{t.finish}</h2>
        <p>{t.finishDesc}</p>
      </div>

      <a class="sx-btn" href="/builder">
        {t.build} ↗
      </a>

    </section>

  </main>

  <!-- BUILD DETAILS / COPY MODAL -->
  {#if selectedBuild}

    <div class="backdrop">

      <section
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="build-dialog-title"
      >

        <div class="modal-head">

          <h2 id="build-dialog-title">
            {modalMode === 'copy'
              ? t.copyTitle
              : selectedBuild.name}
          </h2>

          <button
            type="button"
            aria-label={t.close}
            onclick={closeModal}
          >
            ×
          </button>

        </div>

        {#if modalMode === 'details'}

          <p class="sx-muted">
            {t.view} ·
            BUILD #{selectedBuild.computer_set_id}
          </p>

          <div class="spec-list">

            {#each TYPES as type}

              {@const selected = selectedBuild.components?.find(
                (part) =>
                  part.component_type === type.key
              )}

              <div class="spec-row">

                <span>{type.key}</span>

                <div>
                  {#if selected?.component}

                    <strong>
                      {selected.component.brand}
                      {selected.component.model}
                    </strong>

                    <small>
                      {baht(selected.component.price)}
                    </small>

                  {:else}

                    <small>{t.unselected}</small>

                  {/if}
                </div>

              </div>

            {/each}

          </div>

          <div class="total">
            <span>{t.total}</span>

            <strong>
              {baht(totalPrice(selectedBuild.components))}
            </strong>
          </div>

          {#if mine(selectedBuild)}

            <a
              class="sx-btn full"
              href={`/builder/${selectedBuild.computer_set_id}`}
            >
              {t.edit} ↗
            </a>

          {:else if data.customer}

            <button
              type="button"
              class="sx-btn full"
              onclick={() => modalMode = 'copy'}
            >
              {t.copy} ↗
            </button>

          {:else}

            <a
              class="sx-btn full"
              href="/account"
            >
              {t.login} ↗
            </a>

          {/if}

        {:else}

          <p class="sx-muted">{t.copyDesc}</p>

          <form
            method="POST"
            action="?/copy"
            class="copy-form"
          >

            <input
              type="hidden"
              name="set_id"
              value={selectedBuild.computer_set_id}
            />

            <label for="copy-name">
              {t.copyName}
            </label>

            <input
              class="sx-input"
              id="copy-name"
              name="name"
              type="text"
              value={`${selectedBuild.name} - My Version`}
              maxlength="100"
              required
            />

            <button
              type="submit"
              class="sx-btn full"
            >
              {t.confirm} ↗
            </button>

          </form>

        {/if}

      </section>

    </div>

  {/if}

</div>

<style>
  /* =====================================
     PAGE
  ===================================== */

  .community-page {
    min-height: 100vh;
    background: var(--sx-bg);
    color: var(--sx-text);
  }

  /* =====================================
     HERO
  ===================================== */

  .hero {
    padding: 72px 0;
    background:
      radial-gradient(
        ellipse at 20% 25%,
        #7183bd28,
        transparent 45%
      ),
      var(--sx-hero);
    border-bottom: 1px solid var(--sx-border);
  }

  .hero-inner {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 55px;
    align-items: center;
  }

  .hero h1 {
    font: 800 clamp(43px, 5.5vw, 73px)/1.09
      'Oxanium', sans-serif;
    letter-spacing: -2px;
    margin: 0 0 25px;
  }

  .hero .sx-lead {
    font-size: 14px;
  }

  .hero-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }

  .hero-image {
    height: 360px;
    position: relative;
    overflow: hidden;
    border-radius: 19px;
    background: #132742;
    border: 1px solid #556a8a;
  }

  .hero-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .hero-shade {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(transparent, #050b1de8);
  }

  .hero-image strong {
    position: absolute;
    bottom: 23px;
    left: 25px;
    font: 800 49px 'Oxanium', sans-serif;
    color: #ffffff;
  }

  .hero-image strong span {
    color: #91d4d4;
  }

  /* =====================================
     GALLERY
  ===================================== */

  .gallery {
    padding-block: 78px 105px;
    scroll-margin-top: 95px;
  }

  .heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-bottom: 30px;
  }

  .heading h2 {
    font: 800 clamp(30px, 4vw, 47px)
      'Oxanium', sans-serif;
    margin: 0 0 10px;
  }

  .heading p {
    color: var(--sx-muted);
    font-size: 13px;
    line-height: 1.8;
  }

  /* =====================================
     SEARCH AND TABS
  ===================================== */

  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
    margin-bottom: 30px;
  }

  .tabs {
    display: flex;
    gap: 5px;
    padding: 5px;
    border: 1px solid var(--sx-border);
    border-radius: 10px;
    background: var(--sx-surface-2);
  }

  .tabs button {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 12px 14px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: var(--sx-muted);
    font-size: 12px;
    font-weight: 800;
    transition:
      background 220ms ease,
      color 220ms ease,
      transform 220ms ease;
  }

  .tabs button:hover {
    transform: translateY(-2px);
    color: var(--sx-accent);
  }

  .tabs button.active {
    color: var(--sx-accent);
    background: var(--sx-surface);
  }

  .tabs small {
    font-size: 10px;
  }

  .search {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 260px;
    padding: 0 15px;
    border: 1px solid var(--sx-border);
    border-radius: 9px;
    background: var(--sx-surface);
  }

  .search:focus-within {
    border-color: var(--sx-accent);
  }

  .search span {
    color: var(--sx-accent);
    font-size: 25px;
  }

  .search input {
    width: 100%;
    padding: 13px 0;
    border: 0;
    outline: none;
    background: transparent;
    color: var(--sx-text);
    font-size: 12px;
  }

  .search input::placeholder {
    color: var(--sx-muted);
  }

  /* =====================================
     BUILD CARDS
  ===================================== */

  .build-grid {
    display: grid;
    grid-template-columns:
      repeat(3, minmax(0, 1fr));
    align-items: stretch;
    gap: 19px;
  }

  .build-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;

    border: 1px solid var(--sx-border);
    border-radius: 18px;
    background: var(--sx-surface);

    transition:
      transform 300ms cubic-bezier(.22, 1, .36, 1),
      box-shadow 300ms ease,
      border-color 300ms ease;
  }

  .build-card:hover {
    transform: translateY(-7px);
    border-color: var(--sx-accent);
    box-shadow: 0 18px 38px #00182b28;
  }

  /* =====================================
     IMPORTANT IMAGE FIX

     Image always stays inside .photo.
     No overlap with title or description.
  ===================================== */

  .photo {
    position: relative;

    display: block;
    flex: 0 0 230px;

    width: 100%;
    height: 230px;
    min-height: 230px;
    max-height: 230px;

    overflow: hidden;
    isolation: isolate;

    background: var(--sx-surface-2);
    border-bottom: 1px solid var(--sx-border);
  }

  .photo .case-image {
    position: absolute;

    top: 18px;
    right: 0;
    bottom: 24px;
    left: 0;

    display: block;

    width: 76%;
    height: calc(100% - 42px);
    max-width: 76%;
    max-height: calc(100% - 42px);

    margin: auto;
    padding: 0;

    object-fit: contain;
    object-position: center;

    border: 0;

    transition:
      transform 400ms cubic-bezier(.22, 1, .36, 1),
      filter 400ms ease;
  }

  .build-card:hover .photo .case-image {
    transform: scale(1.045);
    filter: drop-shadow(
      0 10px 13px rgba(0, 0, 0, 0.16)
    );
  }

  .photo-placeholder {
    position: absolute;
    inset: 0;

    display: grid;
    place-items: center;

    font-size: 75px;
    color: var(--sx-accent);
    opacity: 0.4;
  }

  /* LABELS STAY INSIDE IMAGE AREA */

  .build-number {
    position: absolute;
    z-index: 2;
    left: 16px;
    bottom: 13px;

    color: var(--sx-muted);
    font-size: 10px;
    font-weight: 800;
  }

  .own {
    position: absolute;
    z-index: 2;
    right: 13px;
    bottom: 11px;

    padding: 6px 9px;

    border-radius: 12px;
    background: var(--sx-accent);
    color: var(--sx-accent-text);

    font-size: 10px;
    font-weight: 800;
  }

  /* =====================================
     CARD CONTENT
  ===================================== */

  .card-body {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;

    padding: 22px;
  }

  .creator,
  .muted {
    color: var(--sx-muted);
    font-size: 12px;
    line-height: 1.7;
  }

  .creator {
    margin: 0 0 12px;
  }

  .card-body h3 {
    margin: 0 0 12px;

    font: 800 23px/1.3
      'Oxanium', sans-serif;

    overflow-wrap: anywhere;
  }

  .muted {
    margin: 0;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: 6px;

    min-height: 40px;
    margin: 20px 0;
  }

  .tags span {
    padding: 5px 8px;
    border-radius: 5px;

    background: var(--sx-surface-2);
    color: var(--sx-muted);

    font-size: 10px;
  }

  /* PRICE AT THE BOTTOM OF THE CARD */

  .price {
    display: flex;
    flex-direction: column;
    gap: 8px;

    margin-top: auto;
    padding-top: 17px;

    border-top: 1px solid var(--sx-border);
  }

  .price small {
    color: var(--sx-muted);
    font-size: 10px;
    letter-spacing: 1px;
  }

  .price strong {
    color: var(--sx-accent);
    font-size: 24px;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 21px;
  }

  .actions .sx-btn {
    flex: 1;
    padding: 12px;
    font-size: 11px;
    white-space: nowrap;
  }

  /* =====================================
     EMPTY STATE
  ===================================== */

  .empty {
    padding: 65px 24px;
    text-align: center;
  }

  .empty h3 {
    font: 800 25px 'Oxanium', sans-serif;
  }

  .empty p {
    color: var(--sx-muted);
    font-size: 13px;
    margin-bottom: 23px;
  }

  /* =====================================
     BOTTOM CTA
  ===================================== */

  .cta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 25px;

    margin-top: 80px;
    padding: 42px;

    border: 1px solid #445575;
    border-radius: 18px;

    background:
      linear-gradient(115deg, #122340, #1d1d38);

    color: #ffffff;
  }

  .cta h2 {
    margin: 12px 0;

    font: 800 clamp(27px, 3.5vw, 38px)
      'Oxanium', sans-serif;

    color: #ffffff;
  }

  .cta p {
    color: #b9c8d9;
    font-size: 12px;
  }

  .cta .eyebrow {
    color: #8cd7d6;
  }

  /* =====================================
     MODAL
  ===================================== */

  .backdrop {
    position: fixed;
    z-index: 2000;
    inset: 0;

    display: grid;
    place-items: center;
    padding: 20px;

    background: #030815da;
    backdrop-filter: blur(8px);
  }

  .modal {
    width: min(560px, 100%);
    max-height: 90vh;
    overflow: auto;

    padding: 29px;

    border: 1px solid var(--sx-border);
    border-radius: 16px;

    background: var(--sx-surface);

    animation:
      modal-enter 300ms
      cubic-bezier(.22, 1, .36, 1)
      backwards;
  }

  @keyframes modal-enter {
    from {
      opacity: 0;
      transform: translateY(20px) scale(0.98);
    }

    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .modal-head {
    display: flex;
    justify-content: space-between;
    gap: 20px;
  }

  .modal-head h2 {
    margin: 0;

    font: 800 28px 'Oxanium', sans-serif;

    overflow-wrap: anywhere;
  }

  .modal-head button {
    flex-shrink: 0;
    width: 35px;
    height: 35px;

    border: 1px solid var(--sx-border);
    border-radius: 8px;

    background: var(--sx-surface-2);
    color: var(--sx-text);

    font-size: 23px;

    transition:
      border-color 220ms ease,
      transform 220ms ease;
  }

  .modal-head button:hover {
    border-color: var(--sx-accent);
    transform: rotate(90deg);
  }

  .modal > p {
    font-size: 13px;
    line-height: 1.8;
  }

  .spec-list {
    margin-top: 20px;
    border-top: 1px solid var(--sx-border);
  }

  .spec-row {
    display: flex;
    justify-content: space-between;
    gap: 15px;

    padding: 13px 0;

    border-bottom: 1px solid var(--sx-border);
  }

  .spec-row > span {
    color: var(--sx-accent);
    font-size: 12px;
    font-weight: 800;
  }

  .spec-row div {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;

    max-width: 67%;
    text-align: right;
  }

  .spec-row strong {
    font-size: 12px;
    overflow-wrap: anywhere;
  }

  .spec-row small {
    color: var(--sx-muted);
    font-size: 11px;
  }

  .total {
    display: flex;
    justify-content: space-between;
    gap: 20px;

    margin: 23px 0;

    color: var(--sx-muted);
    font-size: 13px;
  }

  .total strong {
    color: var(--sx-accent);
    font-size: 21px;
  }

  .full {
    width: 100%;
  }

  .copy-form {
    display: flex;
    flex-direction: column;
    gap: 17px;
  }

  .copy-form label {
    font-size: 12px;
    font-weight: 800;
  }

  /* =====================================
     RESPONSIVE
  ===================================== */

  @media (max-width: 1000px) {
    .build-grid {
      grid-template-columns:
        repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 790px) {
    .hero-inner {
      grid-template-columns: 1fr;
    }

    .hero-image {
      height: 290px;
    }
  }

  @media (max-width: 620px) {
    .hero {
      padding: 50px 0;
    }

    .gallery {
      padding-block: 55px 80px;
    }

    .heading,
    .cta {
      align-items: flex-start;
      flex-direction: column;
    }

    .build-grid {
      grid-template-columns: 1fr;
    }

    .toolbar {
      align-items: stretch;
    }

    .search {
      width: 100%;
      min-width: 0;
    }

    .tabs {
      width: 100%;
    }

    .tabs button {
      flex: 1;
    }

    .cta {
      padding: 28px;
    }

    .photo {
      flex-basis: 220px;
      height: 220px;
      min-height: 220px;
      max-height: 220px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .build-card,
    .build-card:hover,
    .case-image,
    .modal {
      animation: none;
      transition: none;
      transform: none;
    }
  }
</style>
