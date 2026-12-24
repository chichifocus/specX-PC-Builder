
<script>
  import { tick, getContext } from 'svelte';
  import { page } from '$app/state';

  import PartCard from '../../lib/components/PartCard.svelte';

  import {
    TYPES,
    typeInfo,
    allFields,
    partId,
    baht
  } from '../../lib/catalog.js';

  import {
    getProductImage
  } from '../../lib/productImages.js';

  let { data, form } = $props();

  /* =====================================
     LANGUAGE
  ===================================== */

  const locale = getContext('pccraft_i18n');

  let lang = $derived(
    locale?.language === 'th' ? 'th' : 'en'
  );

  const words = {
    en: {
      hero1: 'Find your',
      hero2: 'perfect parts.',
      subtitle:
        'Discover computer hardware, explore specifications and find the right components for your build.',
      explore: 'Explore components.',
      description:
        'Find, compare and examine hardware in detail.',

      add: 'Add Component',
      search: 'Search brand or model...',
      brand: 'Brand',
      allBrands: 'All brands',
      allOptions: 'All options',
      price: 'Price Range (THB)',
      min: 'Min price',
      max: 'Max price',
      stockOnly: 'In stock only',
      sort: 'Sort by',
      default: 'Default order',
      low: 'Price: Low to High',
      high: 'Price: High to Low',
      az: 'Name: A to Z',
      za: 'Name: Z to A',
      filters: 'FILTER & SORT',
      reset: 'Clear filters',
      results: 'RESULTS',
      products: 'PRODUCTS',

      details: 'View Full Specifications',
      productDetails: 'Product Details',
      technical: 'Technical Specifications',
      descriptionTitle: 'Product Description',
      overview: 'Overview',
      specifications: 'Specifications',
      warranty: 'Warranty',
      years: 'years',
      availability: 'Availability',
      available: 'In Stock',
      unavailable: 'Out of Stock',
      units: 'units available',
      productId: 'Product ID',

      compare: 'Compare Specs',
      selected: 'Added to Compare',
      compareNow: 'Compare Now',
      compareTitle: 'Specification Comparison',
      differences: 'Show differences only',
      clear: 'Clear',
      remove: 'Remove',
      close: 'Close',

      build: 'Go to Build My PC',
      buildNote:
        'Choose this component when creating or editing your PC build.',
      purchaseNote:
        'Online ordering and payment are not available in this version of specX.',
      noImage: 'Product image unavailable',

      empty: 'No components found',
      emptyDesc:
        'Try changing your filters or clearing the price range.',

      addTitle: 'Add New Component',
      cancel: 'Cancel',
      save: 'Save Component',
      saved: 'Component saved successfully.',
      compareHint:
        'Select 2–3 products to compare their specifications side by side.',
      yes: 'Yes',
      no: 'No'
    },

    th: {
      hero1: 'ค้นหาอุปกรณ์',
      hero2: 'ที่ใช่สำหรับคุณ',
      subtitle:
        'สำรวจอุปกรณ์คอมพิวเตอร์ ดูรายละเอียดสเปก และเลือกชิ้นส่วนที่เหมาะกับคอมของคุณ',
      explore: 'สำรวจอุปกรณ์',
      description:
        'ค้นหา เปรียบเทียบ และดูข้อมูลฮาร์ดแวร์แบบละเอียด',

      add: 'เพิ่มอุปกรณ์',
      search: 'ค้นหายี่ห้อหรือรุ่น...',
      brand: 'แบรนด์',
      allBrands: 'ทุกแบรนด์',
      allOptions: 'ทั้งหมด',
      price: 'ช่วงราคา (บาท)',
      min: 'ราคาต่ำสุด',
      max: 'ราคาสูงสุด',
      stockOnly: 'เฉพาะสินค้าที่มี',
      sort: 'เรียงลำดับ',
      default: 'ลำดับเริ่มต้น',
      low: 'ราคา: ต่ำไปสูง',
      high: 'ราคา: สูงไปต่ำ',
      az: 'ชื่อ: A ถึง Z',
      za: 'ชื่อ: Z ถึง A',
      filters: 'กรองและเรียงสินค้า',
      reset: 'ล้างตัวกรอง',
      results: 'ผลลัพธ์',
      products: 'สินค้า',

      details: 'ดูรายละเอียดสเปกทั้งหมด',
      productDetails: 'รายละเอียดสินค้า',
      technical: 'ข้อมูลสเปกทั้งหมด',
      descriptionTitle: 'รายละเอียดเพิ่มเติม',
      overview: 'ภาพรวม',
      specifications: 'สเปก',
      warranty: 'การรับประกัน',
      years: 'ปี',
      availability: 'สถานะสินค้า',
      available: 'มีสินค้า',
      unavailable: 'สินค้าหมด',
      units: 'ชิ้นในสต็อก',
      productId: 'รหัสสินค้า',

      compare: 'เปรียบเทียบสเปก',
      selected: 'เลือกเปรียบเทียบแล้ว',
      compareNow: 'เปรียบเทียบ',
      compareTitle: 'ตารางเปรียบเทียบสเปก',
      differences: 'แสดงเฉพาะความแตกต่าง',
      clear: 'ล้าง',
      remove: 'นำออก',
      close: 'ปิด',

      build: 'ไปหน้า Build My PC',
      buildNote:
        'สามารถเลือกอุปกรณ์รุ่นนี้ได้เมื่อสร้างหรือแก้ไข Build ของคุณ',
      purchaseNote:
        'specX เวอร์ชันนี้ยังไม่มีระบบสั่งซื้อและชำระเงินออนไลน์',
      noImage: 'ไม่มีรูปภาพสินค้า',

      empty: 'ไม่พบอุปกรณ์',
      emptyDesc:
        'ลองปรับตัวกรองหรือช่วงราคาใหม่',

      addTitle: 'เพิ่มอุปกรณ์ใหม่',
      cancel: 'ยกเลิก',
      save: 'บันทึกอุปกรณ์',
      saved: 'บันทึกอุปกรณ์สำเร็จ',
      compareHint:
        'เลือกสินค้า 2–3 รุ่นเพื่อเปรียบเทียบรายละเอียดสเปก',
      yes: 'มี',
      no: 'ไม่มี'
    }
  };

  // @ts-ignore
  let t = $derived(words[lang]);

  /* =====================================
     DATA FROM EXISTING FASTAPI BACKEND
  ===================================== */

  let items = $derived(
    Array.isArray(data.items) ? data.items : []
  );

  let fields = $derived(allFields(data.type));

  /* =====================================
     ADVANCED FILTER & SORT
  ===================================== */

  let search = $state('');
  let brand = $state('all');
  let specific = $state('all');
  let minPrice = $state('');
  let maxPrice = $state('');
  let inStock = $state(false);
  let sortBy = $state('default');

  const specificFields = {
    CPU: {
      name: 'socket',
      label: 'Socket'
    },
    Mainboard: {
      name: 'socket',
      label: 'Socket'
    },
    GPU: {
      name: 'chipset',
      label: 'Chipset'
    },
    RAM: {
      name: 'memory_type',
      label: 'Memory Type'
    },
    Storage: {
      name: 'interface',
      label: 'Interface'
    },
    PSU: {
      name: 'efficiency_rating',
      label: 'Efficiency'
    },
    Case: {
      name: 'case_type',
      label: 'Case Type'
    },
    'CPU Cooler': {
      name: 'cooler_type',
      label: 'Cooler Type'
    }
  };

  // @ts-ignore
  let feature = $derived(specificFields[data.type]);

  let brands = $derived(
    [...new Set(
      items
        .map((p) => String(p.brand ?? '').trim())
        .filter(Boolean)
    )].sort((a, b) => a.localeCompare(b))
  );

  let specificValues = $derived(
    feature
      ? [...new Set(
          items
            .map((p) =>
              String(p[feature.name] ?? '').trim()
            )
            .filter(Boolean)
        )].sort((a, b) =>
          a.localeCompare(b, undefined, {
            numeric: true
          })
        )
      : []
  );

  let filtered = $derived.by(() => {
    const keyword = search.trim().toLowerCase();

    const min = (
      minPrice === '' || minPrice == null
    ) ? null : Number(minPrice);

    const max = (
      maxPrice === '' || maxPrice == null
    ) ? null : Number(maxPrice);

    const result = items.filter((part) => {
      const name =
        `${part.brand ?? ''} ${part.model ?? ''}`
          .toLowerCase();

      const price = Number(part.price);

      if (keyword && !name.includes(keyword)) {
        return false;
      }

      if (
        brand !== 'all' &&
        String(part.brand ?? '') !== brand
      ) {
        return false;
      }

      if (
        feature &&
        specific !== 'all' &&
        String(part[feature.name] ?? '') !== specific
      ) {
        return false;
      }

      if (
        inStock &&
        Number(part.stock) <= 0
      ) {
        return false;
      }

      if (
        min !== null &&
        Number.isFinite(min) &&
        price < min
      ) {
        return false;
      }

      if (
        max !== null &&
        Number.isFinite(max) &&
        price > max
      ) {
        return false;
      }

      return true;
    });

    if (sortBy === 'low') {
      result.sort(
        (a, b) => Number(a.price) - Number(b.price)
      );
    }

    if (sortBy === 'high') {
      result.sort(
        (a, b) => Number(b.price) - Number(a.price)
      );
    }

    if (sortBy === 'az') {
      result.sort((a, b) =>
        `${a.brand} ${a.model}`.localeCompare(
          `${b.brand} ${b.model}`
        )
      );
    }

    if (sortBy === 'za') {
      result.sort((a, b) =>
        `${b.brand} ${b.model}`.localeCompare(
          `${a.brand} ${a.model}`
        )
      );
    }

    return result;
  });

  let hasFilters = $derived(
    !!search.trim() ||
    brand !== 'all' ||
    specific !== 'all' ||
    minPrice !== '' && minPrice != null ||
    maxPrice !== '' && maxPrice != null ||
    inStock ||
    sortBy !== 'default'
  );

  function clearFilters() {
    search = '';
    brand = 'all';
    specific = 'all';
    minPrice = '';
    maxPrice = '';
    inStock = false;
    sortBy = 'default';
  }

  /* =====================================
     PRODUCT DETAILS
  ===================================== */

  let detail = $state(null);
  let detailImageFailed = $state(false);
  // @ts-ignore
  let detailCloseButton;

  let detailFields = $derived(
    fields.filter((field) =>
      ![
        'brand',
        'model',
        'price',
        'stock',
        'description'
      ].includes(field.name)
    )
  );

  // @ts-ignore
  function valueOf(part, field) {
    const value = part?.[field.name];

    if (
      value === null ||
      value === undefined ||
      value === ''
    ) {
      return '—';
    }

    if (field.kind === 'boolean') {
      return value ? t.yes : t.no;
    }

    if (field.name === 'price') {
      return baht(value);
    }

    if (field.name === 'warranty_years') {
      return `${value} ${t.years}`;
    }

    return String(value);
  }

  // @ts-ignore
  async function openDetails(part) {
    detail = part;
    detailImageFailed = false;

    await tick();

    // @ts-ignore
    detailCloseButton?.focus();
  }

  function closeDetails() {
    detail = null;
  }

  // @ts-ignore
  function handleEscape(event) {
    if (event.key !== 'Escape') return;

    if (detail) {
      closeDetails();
    } else if (addOpen) {
      addOpen = false;
    } else if (compareOpen) {
      compareOpen = false;
    }
  }

  /* =====================================
     COMPARE SPECS
  ===================================== */

  let comparison = $state({
    type: '',
    ids: []
  });

  let compareOpen = $state(false);
  let differencesOnly = $state(false);

  // @ts-ignore
  let ids = $derived(
    comparison.type === data.type
      ? comparison.ids
      : []
  );

  let selected = $derived(
    items.filter((part) =>
      ids.includes(
        String(partId(data.type, part))
      )
    )
  );

  let visibleFields = $derived(
    fields.filter((field) =>
      !differencesOnly ||
      selected.length < 2 ||
      new Set(
        selected.map((part) =>
          String(part[field.name] ?? '')
        )
      ).size > 1
    )
  );

  // @ts-ignore
  function toggleCompare(part) {
    const id = String(
      partId(data.type, part)
    );

    // @ts-ignore
    const current =
      comparison.type === data.type
        ? comparison.ids
        : [];

    if (current.includes(id)) {
      comparison = {
        type: data.type,
        // @ts-ignore
        ids: current.filter((x) => x !== id)
      };
    } else if (current.length < 3) {
      comparison = {
        type: data.type,
        // @ts-ignore
        ids: [...current, id]
      };
    }

    if (comparison.ids.length < 2) {
      compareOpen = false;
    }
  }

  function clearComparison() {
    comparison = {
      type: data.type,
      ids: []
    };

    compareOpen = false;
    differencesOnly = false;
  }

  async function revealComparison() {
    if (selected.length < 2) return;

    detail = null;
    compareOpen = true;

    await tick();

    document
      .getElementById('comparison')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
  }

  /* =====================================
     ADD COMPONENT
  ===================================== */

  let addOpen = $state(false);
</script>

<svelte:window onkeydown={handleEscape} />

<svelte:head>
  <title>Explore Components | specX</title>
  <meta
    name="description"
    content="Explore PC components, view complete specifications and compare hardware with specX."
  />
</svelte:head>

<div class="catalog-page">

  <!-- HERO -->
  <section class="hero">
    <div class="container">
      <p class="eyebrow">specX / HARDWARE</p>

      <h1>
        {t.hero1}
        <span class="sx-gradient">{t.hero2}</span>
      </h1>

      <p class="sx-lead">
        {t.subtitle}
      </p>

      <a href="/builder" class="sx-btn">
        Build My PC ↗
      </a>
    </div>
  </section>

  <div class="container catalog-body">

    <!-- TITLE -->
    <div class="heading">
      <div>
        <h2>{t.explore}</h2>
        <p>{t.description}</p>
      </div>

      <button
        type="button"
        class="sx-btn"
        onclick={() => addOpen = true}
      >
        + {t.add}
      </button>
    </div>

    {#if form?.message}
      <div class="sx-error" role="alert">
        {form.message}
      </div>
    {/if}

    {#if page.url.searchParams.has('saved')}
      <div class="sx-success">
        {t.saved}
      </div>
    {/if}

    <!-- CATEGORIES -->
    <nav
      class="tabs"
      aria-label="Hardware categories"
    >
      {#each TYPES as type}
        <a
          href={`/components?type=${encodeURIComponent(type.key)}`}
          data-sveltekit-noscroll
          class:current={data.type === type.key}
          aria-current={data.type === type.key ? 'page' : undefined}
          onclick={() => {
            clearFilters();
            clearComparison();
            closeDetails();
          }}
        >
          {type.key}
        </a>
      {/each}
    </nav>

    <!-- CATEGORY HEADER -->
    <div class="category-title">
      <div>
        <h3>{data.type}</h3>
        <p>{typeInfo(data.type)?.subtitle}</p>
      </div>

      <span>
        {items.length} {t.products}
      </span>
    </div>

    <!-- ADVANCED FILTER & SORT -->
    <section
      class="filter-panel"
      aria-label={t.filters}
    >
      <div class="filter-head">
        <strong>◈ {t.filters}</strong>

        <button
          type="button"
          class="reset"
          disabled={!hasFilters}
          onclick={clearFilters}
        >
          ↺ {t.reset}
        </button>
      </div>

      <div class="filter-grid">

        <label class="field field-search">
          <span>{t.search}</span>

          <input
            type="search"
            bind:value={search}
            placeholder={t.search}
          />
        </label>

        <label class="field">
          <span>{t.brand}</span>

          <select bind:value={brand}>
            <option value="all">
              {t.allBrands}
            </option>

            {#each brands as value}
              <option value={value}>
                {value}
              </option>
            {/each}
          </select>
        </label>

        {#if feature}
          <label class="field">
            <span>{feature.label}</span>

            <select bind:value={specific}>
              <option value="all">
                {t.allOptions}
              </option>

              {#each specificValues as value}
                <option value={value}>
                  {value}
                </option>
              {/each}
            </select>
          </label>
        {/if}

        <label class="field">
          <span>{t.sort}</span>

          <select bind:value={sortBy}>
            <option value="default">
              {t.default}
            </option>
            <option value="low">
              {t.low}
            </option>
            <option value="high">
              {t.high}
            </option>
            <option value="az">
              {t.az}
            </option>
            <option value="za">
              {t.za}
            </option>
          </select>
        </label>

      </div>

      <div class="filter-bottom">
        <div class="price-group">
          <span class="price-label">
            {t.price}
          </span>

          <div class="price-inputs">
            <input
              type="number"
              min="0"
              bind:value={minPrice}
              placeholder={t.min}
              aria-label={t.min}
            />

            <span>—</span>

            <input
              type="number"
              min="0"
              bind:value={maxPrice}
              placeholder={t.max}
              aria-label={t.max}
            />
          </div>
        </div>

        <label class="stock">
          <input
            type="checkbox"
            bind:checked={inStock}
          />
          {t.stockOnly}
        </label>
      </div>
    </section>

    <!-- PRODUCT COUNT -->
    <p class="hint">
      <strong>{filtered.length}</strong>
      {t.results} · {t.compareHint}
    </p>

    <!-- PRODUCT GRID -->
    {#if filtered.length > 0}

      <div class="grid">

        {#each filtered as part (partId(data.type, part))}

          <article class="product">

            <!-- CLICK ANYWHERE ON THIS AREA
                 TO OPEN PRODUCT DETAILS -->
            <button
              type="button"
              class="product-open"
              aria-label={`${t.details}: ${part.brand} ${part.model}`}
              onclick={() => openDetails(part)}
            >
              <PartCard
                type={data.type}
                item={part}
              />

              <span class="view-specs">
                {t.details}
                <span aria-hidden="true">↗</span>
              </span>
            </button>

            <!-- KEEP COMPARE AS A SEPARATE BUTTON -->
            <button
              type="button"
              class="compare-select"
              class:checked={ids.includes(String(partId(data.type, part)))}
              disabled={!ids.includes(String(partId(data.type, part))) && ids.length >= 3}
              onclick={() => toggleCompare(part)}
            >
              {ids.includes(String(partId(data.type, part)))
                ? `✓ ${t.selected}`
                : `+ ${t.compare}`}
            </button>

          </article>

        {/each}

      </div>

    {:else}

      <div class="empty sx-card">
        <h3>{t.empty}</h3>
        <p>{t.emptyDesc}</p>

        <button
          type="button"
          class="sx-btn sx-btn-outline"
          onclick={clearFilters}
        >
          {t.reset}
        </button>
      </div>

    {/if}

    <!-- COMPARE TABLE -->
    {#if compareOpen && selected.length >= 2}

      <section
        id="comparison"
        class="comparison"
      >
        <div class="heading">
          <div>
            <h2>{t.compareTitle}</h2>
            <p>
              {data.type} · {selected.length} products
            </p>
          </div>

          <button
            type="button"
            class="sx-btn sx-btn-outline"
            onclick={() => compareOpen = false}
          >
            {t.close} ×
          </button>
        </div>

        <label class="stock">
          <input
            type="checkbox"
            bind:checked={differencesOnly}
          />
          {t.differences}
        </label>

        <div class="compare-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">
                  {t.specifications}
                </th>

                {#each selected as part (partId(data.type, part))}
                  <th scope="col">
                    <div class="compare-part">

                      {#if getProductImage(part)}
                        <img
                          src={getProductImage(part)}
                          alt={`${part.brand} ${part.model}`}
                          loading="lazy"
                        />
                      {/if}

                      <small>{part.brand}</small>
                      <strong>{part.model}</strong>
                      <em>{baht(part.price)}</em>

                      <button
                        type="button"
                        onclick={() => toggleCompare(part)}
                      >
                        {t.remove} ×
                      </button>

                    </div>
                  </th>
                {/each}
              </tr>
            </thead>

            <tbody>
              {#each visibleFields as field}
                <tr>
                  <th scope="row">
                    {field.label}
                  </th>

                  {#each selected as part (partId(data.type, part))}
                    <td>{valueOf(part, field)}</td>
                  {/each}
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </section>

    {/if}

  </div>

  <!-- FLOATING COMPARE TRAY -->
  {#if ids.length > 0}

    <div class="compare-tray">
      <div class="tray-copy">
        <strong>{t.compare}</strong>
        <small>{ids.length} / 3</small>
      </div>

      <div class="tray-actions">
        <button
          type="button"
          class="clear"
          onclick={clearComparison}
        >
          {t.clear}
        </button>

        <button
          type="button"
          class="go"
          disabled={selected.length < 2}
          onclick={revealComparison}
        >
          {t.compareNow} ↗
        </button>
      </div>
    </div>

  {/if}

  <!-- ==================================
       PRODUCT DETAILS MODAL
       NEW FEATURE
  =================================== -->

  {#if detail}

    <div class="detail-overlay">

      <!-- CLICK OUTSIDE TO CLOSE -->
      <button
        type="button"
        class="detail-shade"
        aria-label={t.close}
        onclick={closeDetails}
      ></button>

      <!-- svelte-ignore a11y_no_noninteractive_element_to_interactive_role -->
      <section
        class="detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
      >

        <!-- MODAL HEADER -->
        <div class="detail-header">
          <div>
            <p class="eyebrow">
              specX / {data.type}
            </p>

            <h2 id="detail-title">
              {t.productDetails}
            </h2>
          </div>

          <button
            bind:this={detailCloseButton}
            type="button"
            class="detail-close"
            aria-label={t.close}
            onclick={closeDetails}
          >
            ×
          </button>
        </div>

        <!-- IMAGE + PRODUCT INFO -->
        <div class="detail-main">

          <div class="detail-photo">

            {#if getProductImage(detail) && !detailImageFailed}

              <img
                src={getProductImage(detail)}
                alt={`${detail.brand} ${detail.model}`}
                onerror={() => detailImageFailed = true}
              />

            {:else}

              <div class="detail-no-image">
                <span>◈</span>
                <p>{t.noImage}</p>
              </div>

            {/if}

          </div>

          <div class="detail-summary">

            <span class="detail-category">
              {data.type}
            </span>

            <p class="detail-brand">
              {detail.brand}
            </p>

            <h3>
              {detail.model}
            </h3>

            <div class="detail-product-id">
              {t.productId}:
              {partId(data.type, detail)}
            </div>

            <div class="detail-price">
              {baht(detail.price)}
            </div>

            <div
              class="detail-stock"
              class:out={Number(detail.stock) <= 0}
            >
              <span class="stock-dot"></span>

              {Number(detail.stock) > 0
                ? t.available
                : t.unavailable}
            </div>

            <p class="stock-count">
              {Number(detail.stock) > 0
                ? `${detail.stock} ${t.units}`
                : ''}
            </p>

            <div class="detail-actions">

              <a
                href="/builder"
                class="sx-btn detail-build-button"
              >
                {t.build} ↗
              </a>

              <button
                type="button"
                class="sx-btn sx-btn-outline detail-compare-button"
                onclick={() => {
                  toggleCompare(detail);
                  closeDetails();
                }}
              >
                + {t.compare}
              </button>

            </div>

            <p class="detail-note">
              {t.buildNote}
            </p>

          </div>

        </div>

        <!-- DESCRIPTION -->
        <div class="detail-section">
          <h3>
            {t.descriptionTitle}
          </h3>

          <p class="detail-description">
            {detail.description || '—'}
          </p>
        </div>

        <!-- COMPLETE TECHNICAL SPECS -->
        <div class="detail-section">

          <div class="detail-section-heading">
            <h3>
              {t.technical}
            </h3>

            <span>
              {data.type}
            </span>
          </div>

          <div class="detail-specs">

            {#each detailFields as field}

              <div class="detail-spec-row">

                <span class="spec-label">
                  {field.label}
                </span>

                <strong class="spec-value">
                  {valueOf(detail, field)}
                </strong>

              </div>

            {/each}

          </div>

        </div>

        <!-- PURCHASE CLARIFICATION -->
        <div class="purchase-notice">
          <span aria-hidden="true">ⓘ</span>
          <p>{t.purchaseNote}</p>
        </div>

      </section>

    </div>

  {/if}

  <!-- ==================================
       ADD COMPONENT MODAL
       EXISTING FEATURE
  =================================== -->

  {#if addOpen}

    <div class="backdrop">

      <section
        class="editor"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-title"
      >

        <div class="editor-header">
          <div>
            <p class="eyebrow">
              specX / CATALOG
            </p>

            <h2 id="add-title">
              {t.addTitle} — {data.type}
            </h2>
          </div>

          <button
            type="button"
            aria-label={t.close}
            onclick={() => addOpen = false}
          >
            ×
          </button>
        </div>

        <form method="POST" action="?/create">

          <input
            type="hidden"
            name="type"
            value={data.type}
          />

          <div class="form-grid">

            {#each fields as field}

              <label
                class:full={field.kind === 'textarea'}
              >
                <span>
                  {field.label}
                  {field.required ? ' *' : ''}
                </span>

                {#if field.kind === 'boolean'}

                  <select
                    class="sx-input"
                    name={field.name}
                  >
                    <option value="false">
                      No
                    </option>
                    <option value="true">
                      Yes
                    </option>
                  </select>

                {:else if field.kind === 'textarea'}

                  <textarea
                    class="sx-input"
                    name={field.name}
                    rows="3"
                    required={field.required}
                  ></textarea>

                {:else}

                  <input
                    class="sx-input"
                    name={field.name}
                    type={field.kind === 'number' ? 'number' : 'text'}
                    step={field.kind === 'number' ? field.step : undefined}
                    placeholder={field.example ?? ''}
                    required={field.required}
                  />

                {/if}

              </label>

            {/each}

          </div>

          <div class="form-actions">
            <button
              type="button"
              class="sx-btn sx-btn-outline"
              onclick={() => addOpen = false}
            >
              {t.cancel}
            </button>

            <button
              type="submit"
              class="sx-btn"
            >
              {t.save} ↗
            </button>
          </div>

        </form>

      </section>

    </div>

  {/if}

</div>

<style>
  /* =====================================
     PAGE FOUNDATION
  ===================================== */

  .catalog-page {
    min-height: 100vh;
    background: var(--sx-bg);
    color: var(--sx-text);
  }

  .hero {
    padding: 75px 0;
    background:
      radial-gradient(
        ellipse at 85% 20%,
        #627cbd29,
        transparent 50%
      ),
      var(--sx-hero);

    border-bottom: 1px solid var(--sx-border);
  }

  .hero h1 {
    font: 800 clamp(45px, 6vw, 75px)/1.08
      'Oxanium', sans-serif;
    letter-spacing: -2px;
    margin: 17px 0;
  }

  .hero h1 span {
    display: block;
  }

  .hero .sx-lead {
    font-size: 14px;
    margin-bottom: 25px;
  }

  .catalog-body {
    padding-block: 75px 110px;
  }

  .heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 22px;
    margin-bottom: 30px;
  }

  .heading h2 {
    font: 800 clamp(30px, 3.8vw, 47px)
      'Oxanium', sans-serif;
    letter-spacing: -1px;
    margin: 0 0 11px;
  }

  .heading p {
    margin: 0;
    color: var(--sx-muted);
    font-size: 13px;
    line-height: 1.8;
  }

  /* =====================================
     CATEGORY TABS
  ===================================== */

  .tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 9px;
    margin: 30px 0 40px;
  }

  .tabs a {
    padding: 11px 15px;
    border: 1px solid var(--sx-border);
    border-radius: 40px;

    background: var(--sx-surface);
    color: var(--sx-muted);

    font-size: 12px;
    font-weight: 800;
    text-decoration: none;

    transition:
      transform 220ms ease,
      color 220ms ease,
      background 220ms ease,
      border-color 220ms ease;
  }

  .tabs a.current,
  .tabs a:hover {
    background: var(--sx-accent);
    border-color: var(--sx-accent);
    color: var(--sx-accent-text);
  }

  .tabs a:hover {
    transform: translateY(-3px);
  }

  .category-title {
    display: flex;
    justify-content: space-between;
    align-items: end;
    gap: 22px;

    padding-bottom: 19px;
    margin-bottom: 21px;

    border-bottom: 1px solid var(--sx-border);
  }

  .category-title h3 {
    font: 800 37px 'Oxanium', sans-serif;
    margin: 0 0 7px;
  }

  .category-title p {
    margin: 0;
    color: var(--sx-muted);
    font-size: 12px;
  }

  .category-title > span {
    color: var(--sx-muted);
    font-size: 11px;
    font-weight: 800;
  }

  /* =====================================
     FILTER & SORT
  ===================================== */

  .filter-panel {
    padding: 23px;
    margin-bottom: 19px;

    border: 1px solid var(--sx-border);
    border-radius: 16px;

    background: var(--sx-surface);
    box-shadow: 0 8px 28px #00152209;
  }

  .filter-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    margin-bottom: 17px;
  }

  .filter-head strong {
    color: var(--sx-accent);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.5px;
  }

  .reset {
    border: 0;
    background: transparent;
    color: var(--sx-accent);

    font-size: 12px;
    font-weight: 800;
    cursor: pointer;
  }

  .reset:hover:not(:disabled) {
    text-decoration: underline;
  }

  .reset:disabled {
    opacity: 0.35;
    cursor: default;
  }

  .filter-grid {
    display: grid;
    grid-template-columns: 1.6fr 1fr 1fr 1.2fr;
    gap: 13px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }

  .field > span,
  .price-label {
    color: var(--sx-muted);
    font-size: 11px;
    font-weight: 800;
  }

  .field input,
  .field select,
  .price-inputs input {
    width: 100%;
    min-height: 46px;
    padding: 0 12px;

    border: 1px solid var(--sx-border);
    border-radius: 9px;

    background: var(--sx-surface-2);
    color: var(--sx-text);

    font-size: 12px;
    outline: none;

    transition:
      border-color 220ms ease,
      box-shadow 220ms ease;
  }

  .field select {
    cursor: pointer;
  }

  .field input:focus,
  .field select:focus,
  .price-inputs input:focus {
    border-color: var(--sx-accent);
    box-shadow: 0 0 0 3px #43c0bc19;
  }

  .filter-bottom {
    display: flex;
    justify-content: space-between;
    align-items: end;
    gap: 20px;

    padding-top: 18px;
    margin-top: 18px;

    border-top: 1px solid var(--sx-border);
  }

  .price-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .price-inputs {
    display: flex;
    align-items: center;
    gap: 9px;
  }

  .price-inputs input {
    width: 145px;
  }

  .stock {
    display: flex;
    align-items: center;
    gap: 8px;

    color: var(--sx-muted);
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
    cursor: pointer;
  }

  .stock input {
    accent-color: var(--sx-accent);
  }

  .hint {
    margin-bottom: 23px;
    color: var(--sx-muted);
    font-size: 11px;
    line-height: 1.8;
  }

  .hint strong {
    color: var(--sx-accent);
  }

  /* =====================================
     PRODUCT GRID
  ===================================== */

  .grid {
    display: grid;
    grid-template-columns:
      repeat(3, minmax(0, 1fr));
    gap: 19px;
  }

  .product {
    display: flex;
    flex-direction: column;
    min-width: 0;

    overflow: hidden;

    border: 1px solid var(--sx-border);
    border-radius: 16px;

    background: var(--sx-surface);

    transition:
      transform 300ms cubic-bezier(.22, 1, .36, 1),
      border-color 300ms ease,
      box-shadow 300ms ease;
  }

  .product:hover,
  .product:focus-within {
    transform: translateY(-7px);
    border-color: var(--sx-accent);
    box-shadow: 0 18px 38px #00182b24;
  }

  /* THIS BUTTON MAKES THE PRODUCT CLICKABLE */

  .product-open {
    display: flex;
    flex-direction: column;
    flex: 1;

    width: 100%;
    min-width: 0;
    padding: 0;

    text-align: left;

    color: inherit;
    background: transparent;
    border: 0;

    cursor: pointer;
  }

  .product-open :global(.part-card) {
    width: 100%;
    flex: 1;
  }

  .product-open :global(.product-photo img) {
    object-fit: contain;
    transition:
      transform 450ms cubic-bezier(.22, 1, .36, 1);
  }

  .product:hover
  .product-open :global(.product-photo img) {
    transform: scale(1.04);
  }

  .view-specs {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;

    width: calc(100% - 34px);
    margin: 0 17px 12px;
    padding: 11px 12px;

    border: 1px solid var(--sx-border);
    border-radius: 9px;

    color: var(--sx-accent);
    background: var(--sx-surface-2);

    font-size: 11px;
    font-weight: 800;

    transition:
      background 220ms ease,
      border-color 220ms ease,
      color 220ms ease;
  }

  .view-specs span {
    font-size: 16px;
  }

  .product-open:hover .view-specs {
    border-color: var(--sx-accent);
    background: var(--sx-accent);
    color: var(--sx-accent-text);
  }

  .compare-select {
    margin: 0 17px 17px;
    padding: 12px;

    border: 1px solid var(--sx-border);
    border-radius: 9px;

    background: var(--sx-surface-2);
    color: var(--sx-text);

    font-size: 11px;
    font-weight: 800;

    transition:
      background 220ms ease,
      color 220ms ease,
      border-color 220ms ease;
  }

  .compare-select:hover:not(:disabled),
  .compare-select.checked {
    background: var(--sx-accent);
    border-color: var(--sx-accent);
    color: var(--sx-accent-text);
  }

  .compare-select:disabled {
    opacity: 0.4;
  }

  .empty {
    padding: 60px;
    text-align: center;
  }

  .empty p {
    color: var(--sx-muted);
  }

  /* =====================================
     PRODUCT DETAILS MODAL
  ===================================== */

  .detail-overlay {
    position: fixed;
    z-index: 5000;
    inset: 0;

    display: grid;
    place-items: center;

    padding: 22px;
  }

  .detail-shade {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;

    border: 0;
    background: rgba(2, 8, 20, 0.84);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    cursor: default;
  }

  .detail-modal {
    position: relative;
    z-index: 1;

    width: min(1060px, 100%);
    max-height: 91vh;

    overflow-y: auto;
    overscroll-behavior: contain;

    border: 1px solid var(--sx-border);
    border-radius: 20px;

    background: var(--sx-surface);
    color: var(--sx-text);

    box-shadow: 0 30px 90px #0008;

    animation:
      detail-enter 350ms
      cubic-bezier(.22, 1, .36, 1) backwards;
  }

  @keyframes detail-enter {
    from {
      opacity: 0;
      transform:
        translateY(24px) scale(0.975);
    }

    to {
      opacity: 1;
      transform:
        translateY(0) scale(1);
    }
  }

  .detail-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;

    padding: 23px 30px;

    border-bottom: 1px solid var(--sx-border);
  }

  .detail-header h2 {
    margin: 7px 0 0;
    font: 800 25px 'Oxanium', sans-serif;
  }

  .detail-close {
    display: grid;
    place-items: center;

    flex-shrink: 0;

    width: 40px;
    height: 40px;

    border: 1px solid var(--sx-border);
    border-radius: 10px;

    background: var(--sx-surface-2);
    color: var(--sx-text);

    font-size: 27px;

    transition:
      transform 220ms ease,
      border-color 220ms ease,
      color 220ms ease;
  }

  .detail-close:hover {
    transform: rotate(90deg);
    color: var(--sx-accent);
    border-color: var(--sx-accent);
  }

  .detail-main {
    display: grid;
    grid-template-columns:
      minmax(0, 1fr) minmax(0, 1fr);

    gap: 32px;
    padding: 30px;
  }

  /* FULL IMAGE, NEVER CROP */

  .detail-photo {
    display: grid;
    place-items: center;

    width: 100%;
    min-height: 340px;
    padding: 28px;

    border: 1px solid var(--sx-border);
    border-radius: 14px;

    background: #ffffff;
    overflow: hidden;
  }

  .detail-photo img {
    display: block;

    width: 100%;
    height: 340px;

    max-width: 100%;
    max-height: 100%;

    object-fit: contain;
    object-position: center;

    transition: transform 350ms ease;
  }

  .detail-photo:hover img {
    transform: scale(1.035);
  }

  .detail-no-image {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;

    color: #7c8a9c;
    font-size: 12px;
    text-align: center;
  }

  .detail-no-image span {
    font-size: 75px;
    color: #839ea9;
  }

  .detail-summary {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    min-width: 0;
  }

  .detail-category {
    display: inline-flex;
    padding: 7px 11px;

    border: 1px solid var(--sx-border);
    border-radius: 30px;

    color: var(--sx-accent);
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .detail-brand {
    margin: 18px 0 6px;

    color: var(--sx-muted);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .detail-summary h3 {
    margin: 0 0 12px;

    font: 800 clamp(23px, 3vw, 34px)/1.25
      'Oxanium', sans-serif;

    overflow-wrap: anywhere;
  }

  .detail-product-id {
    color: var(--sx-muted);
    font-size: 11px;
  }

  .detail-price {
    margin-top: 25px;

    color: var(--sx-accent);

    font: 800 clamp(27px, 3vw, 39px)
      'Oxanium', sans-serif;
  }

  .detail-stock {
    display: flex;
    align-items: center;
    gap: 9px;

    margin-top: 16px;

    color: #1e9b79;
    font-size: 12px;
    font-weight: 800;
  }

  .detail-stock.out {
    color: #d5687a;
  }

  .stock-dot {
    width: 9px;
    height: 9px;

    border-radius: 50%;
    background: currentColor;
  }

  .stock-count {
    margin: 5px 0 0 18px;

    color: var(--sx-muted);
    font-size: 11px;
  }

  .detail-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;

    width: 100%;
    margin-top: 27px;
  }

  .detail-build-button,
  .detail-compare-button {
    min-height: 45px;
    font-size: 11px;
    text-align: center;
  }

  .detail-note {
    margin: 12px 0 0;
    color: var(--sx-muted);
    font-size: 11px;
    line-height: 1.7;
  }

  /* COMPLETE SPECIFICATIONS */

  .detail-section {
    padding: 25px 30px 30px;
    border-top: 1px solid var(--sx-border);
  }

  .detail-section h3 {
    margin: 0 0 18px;

    font: 800 21px 'Oxanium', sans-serif;
  }

  .detail-description {
    margin: 0;

    color: var(--sx-muted);
    font-size: 13px;
    line-height: 1.9;
    white-space: pre-line;
  }

  .detail-section-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
  }

  .detail-section-heading > span {
    margin-bottom: 18px;
    color: var(--sx-muted);
    font-size: 11px;
    font-weight: 800;
  }

  .detail-specs {
    overflow: hidden;

    border: 1px solid var(--sx-border);
    border-radius: 12px;
  }

  .detail-spec-row {
    display: grid;
    grid-template-columns: 45% 55%;
    min-height: 50px;

    border-bottom: 1px solid var(--sx-border);

    transition: background 180ms ease;
  }

  .detail-spec-row:last-child {
    border-bottom: 0;
  }

  .detail-spec-row:hover {
    background: var(--sx-surface-2);
  }

  .spec-label,
  .spec-value {
    display: flex;
    align-items: center;
    padding: 13px 17px;

    font-size: 12px;
    line-height: 1.6;
    overflow-wrap: anywhere;
  }

  .spec-label {
    background: var(--sx-surface-2);
    color: var(--sx-muted);
  }

  .spec-value {
    color: var(--sx-text);
    font-weight: 700;
  }

  .purchase-notice {
    display: flex;
    gap: 10px;
    align-items: flex-start;

    padding: 16px 30px 24px;

    color: var(--sx-muted);
  }

  .purchase-notice span {
    color: var(--sx-accent);
    font-size: 18px;
  }

  .purchase-notice p {
    margin: 0;
    font-size: 11px;
    line-height: 1.8;
  }

  /* =====================================
     FLOATING COMPARE TRAY
  ===================================== */

  .compare-tray {
    position: fixed;
    z-index: 150;

    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);

    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;

    width: min(550px, calc(100% - 26px));
    padding: 13px 17px;

    border: 1px solid #395071;
    border-radius: 14px;

    background: #11243b;
    color: #ffffff;

    box-shadow: 0 12px 40px #0005;
  }

  .tray-copy {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .tray-copy strong {
    font-size: 12px;
  }

  .tray-copy small {
    color: #a8c2d5;
    font-size: 11px;
  }

  .tray-actions {
    display: flex;
    gap: 11px;
  }

  .compare-tray button {
    padding: 10px 14px;

    border-radius: 8px;

    font-size: 11px;
    font-weight: 800;
  }

  .clear {
    border: 1px solid #ffffff45;
    background: transparent;
    color: white;
  }

  .go {
    border: 0;
    background: #83d8d7;
    color: #0a1d29;
  }

  .go:disabled {
    opacity: 0.5;
  }

  /* =====================================
     COMPARE TABLE
  ===================================== */

  .comparison {
    margin-top: 90px;
    scroll-margin-top: 100px;
  }

  .compare-scroll {
    margin-top: 22px;

    overflow: auto;

    border: 1px solid var(--sx-border);
    border-radius: 12px;
  }

  table {
    width: 100%;
    min-width: 670px;
    border-collapse: collapse;
  }

  th,
  td {
    padding: 16px;

    border-bottom: 1px solid var(--sx-border);

    font-size: 12px;
    text-align: center;
  }

  thead {
    background: var(--sx-surface-2);
  }

  thead th:first-child,
  tbody th {
    width: 20%;
    text-align: left;
  }

  tbody th {
    background: var(--sx-surface-2);
  }

  tbody td {
    overflow-wrap: anywhere;
  }

  .compare-part {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .compare-part img {
    width: 110px;
    height: 100px;
    object-fit: contain;
  }

  .compare-part small {
    color: var(--sx-muted);
  }

  .compare-part strong {
    font-size: 13px;
  }

  .compare-part em {
    color: var(--sx-accent);
    font-style: normal;
    font-weight: 800;
  }

  .compare-part button {
    border: 0;
    background: transparent;
    color: var(--sx-accent);
    font-size: 11px;
  }

  /* =====================================
     ADD COMPONENT MODAL
  ===================================== */

  .backdrop {
    position: fixed;
    z-index: 3000;
    inset: 0;

    display: grid;
    place-items: center;

    padding: 18px;

    background: #020914d9;
    backdrop-filter: blur(8px);
  }

  .editor {
    width: min(750px, 100%);
    max-height: 90vh;
    overflow: auto;

    padding: 29px;

    border: 1px solid var(--sx-border);
    border-radius: 18px;

    background: var(--sx-surface);
  }

  .editor-header {
    display: flex;
    justify-content: space-between;
    gap: 20px;

    margin-bottom: 25px;
    padding-bottom: 20px;

    border-bottom: 1px solid var(--sx-border);
  }

  .editor-header h2 {
    margin: 10px 0 0;
    font: 800 30px 'Oxanium', sans-serif;
  }

  .editor-header > button {
    width: 34px;
    height: 34px;

    border: 1px solid var(--sx-border);
    border-radius: 8px;

    background: var(--sx-surface-2);
    color: var(--sx-text);

    font-size: 23px;
  }

  .form-grid {
    display: grid;
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
    gap: 17px;
  }

  .form-grid label {
    display: flex;
    flex-direction: column;
    gap: 8px;

    font-size: 12px;
    font-weight: 800;
  }

  .form-grid label.full {
    grid-column: 1 / -1;
  }

  .form-grid .sx-input {
    font-size: 13px;
  }

  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;

    margin-top: 30px;
    padding-top: 22px;

    border-top: 1px solid var(--sx-border);
  }

  /* =====================================
     RESPONSIVE
  ===================================== */

  @media (max-width: 1050px) {
    .filter-grid {
      grid-template-columns:
        repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 920px) {
    .grid {
      grid-template-columns:
        repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 760px) {
    .detail-main {
      grid-template-columns: 1fr;
    }

    .detail-photo {
      min-height: 250px;
    }

    .detail-photo img {
      height: 260px;
    }

    .detail-summary {
      align-items: flex-start;
    }
  }

  @media (max-width: 630px) {
    .catalog-body {
      padding-block: 55px 80px;
    }

    .heading,
    .filter-bottom {
      align-items: flex-start;
      flex-direction: column;
    }

    .filter-panel {
      padding: 17px;
    }

    .filter-grid,
    .grid,
    .form-grid {
      grid-template-columns: 1fr;
    }

    .price-group,
    .price-inputs {
      width: 100%;
    }

    .price-inputs input {
      width: 100%;
      min-width: 0;
    }

    .detail-overlay {
      padding: 9px;
    }

    .detail-modal {
      max-height: 95vh;
      border-radius: 13px;
    }

    .detail-header,
    .detail-main,
    .detail-section {
      padding: 18px;
    }

    .detail-photo {
      padding: 16px;
    }

    .detail-photo img {
      height: 220px;
    }

    .detail-summary h3 {
      font-size: 24px;
    }

    .detail-actions {
      flex-direction: column;
    }

    .detail-actions > * {
      width: 100%;
    }

    .detail-spec-row {
      grid-template-columns: 42% 58%;
    }

    .spec-label,
    .spec-value {
      padding: 11px;
      font-size: 11px;
    }

    .purchase-notice {
      padding: 14px 18px 20px;
    }

    .form-grid label.full {
      grid-column: auto;
    }

    .editor {
      padding: 21px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .product,
    .product:hover,
    .detail-modal,
    .detail-photo img {
      animation: none;
      transition: none;
      transform: none;
    }
  }
</style>
