
<script>
  import { partHighlights, baht } from '#lib/catalog.js';
  import { getProductImage } from '#lib/productImages.js';

  let {
    type,
    item,
    imageUrl = ''
  } = $props();

  let image = $derived(
    imageUrl || getProductImage(item)
  );

  let imageFailed = $state(false);

  $effect(() => {
    image;
    imageFailed = false;
  });

  const icons = {
    CPU: '◈',
    Mainboard: '▦',
    GPU: '▰',
    RAM: '▥',
    Storage: '▤',
    PSU: '⬡',
    Case: '▣',
    'CPU Cooler': '◉'
  };
</script>

<div class="part-card">

  <!-- PRODUCT IMAGE -->
  <div class="product-photo">

    {#if image && !imageFailed}
      <div class="image-container">
        <img
          src={image}
          alt={`${item.brand} ${item.model}`}
          loading="lazy"
          onerror={() => imageFailed = true}
        />
      </div>
    {:else}
      <div class="image-placeholder">
        <span>{icons[type] || '◉'}</span>
        <small>{type}</small>
      </div>
    {/if}

    <!-- SUBTLE HOVER LIGHT -->
    <div class="photo-shine" aria-hidden="true"></div>

  </div>

  <!-- PRODUCT DETAILS -->
  <div class="part-content">

    <p class="brand">{item.brand}</p>

    <h3>{item.model}</h3>

    <div class="specs">
      {#each partHighlights(type, item).slice(0, 3) as pair}
        <span>{pair[0]} {pair[1]}</span>
      {/each}
    </div>

    <div class="meta">
      <strong>{baht(item.price)}</strong>

      <small class:out={Number(item.stock) <= 0}>
        {#if Number(item.stock) > 0}
          {item.stock} in stock
        {:else}
          Out of stock
        {/if}
      </small>
    </div>

  </div>

</div>

<style>
  .part-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-width: 0;
    position: relative;
    background: var(--sx-surface, #ffffff);
    transition:
      background 0.3s ease,
      box-shadow 0.3s ease,
      transform 0.3s ease;
  }

  /* PRODUCT IMAGE */

  .product-photo {
    position: relative;
    width: 100%;
    height: 270px;
    min-height: 270px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    overflow: hidden;
    box-sizing: border-box;
    background: #f2f5f9;
    border-bottom: 1px solid var(--sx-border, #d5e0eb);
    transition:
      background 0.4s ease,
      border-color 0.3s ease;
  }

  .image-container {
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 1;
  }

  .image-container img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    object-position: center;
    border: none;
    padding: 0;
    margin: 0;

    /* RESTORED HOVER ANIMATION */
    transform: scale(1);
    transform-origin: center;
    transition:
      transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
      filter 0.45s ease;
  }

  .photo-shine {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    background:
      radial-gradient(
        circle at 50% 55%,
        rgba(0, 180, 190, 0.09),
        transparent 67%
      );
    transition: opacity 0.4s ease;
  }

  /* RESTORED HOVER EFFECTS */

  .part-card:hover .image-container img {
    transform: scale(1.065) translateY(-4px);
    filter: drop-shadow(0 13px 12px rgba(10, 35, 65, 0.13));
  }

  .part-card:hover .photo-shine {
    opacity: 1;
  }

  .part-card:hover .product-photo {
    background: #eaf2f8;
    border-color: #8bcbd1;
  }

  .part-card:hover h3 {
    color: #087f88;
  }

  .part-card:hover .specs span {
    border-color: #b3d9de;
  }

  /* CARD HOVER FROM PARENT IN COMPONENTS PAGE */

  :global(.product-cell:hover) .image-container img {
    transform: scale(1.065) translateY(-4px);
    filter: drop-shadow(0 13px 12px rgba(10, 35, 65, 0.13));
  }

  :global(.product-cell:hover) .photo-shine {
    opacity: 1;
  }

  :global(.product-cell:hover) .product-photo {
    background: #eaf2f8;
    border-color: #8bcbd1;
  }

  :global(.product-cell:hover) h3 {
    color: #087f88;
  }

  /* FALLBACK IMAGE */

  .image-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: var(--sx-muted, #708398);
    transition: transform 0.35s ease;
  }

  .image-placeholder span {
    color: #178b98;
    font-size: 65px;
  }

  .image-placeholder small {
    font-size: 12px;
    font-weight: 700;
  }

  .part-card:hover .image-placeholder {
    transform: translateY(-4px);
  }

  /* PRODUCT DETAILS */

  .part-content {
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 22px;
    background: var(--sx-surface, #ffffff);
    transition: background 0.3s ease;
  }

  .brand {
    margin: 0;
    color: var(--sx-muted, #72849a);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  h3 {
    margin: 9px 0 14px;
    color: var(--sx-text, #183048);
    font-size: 17px;
    font-weight: 800;
    line-height: 1.5;
    overflow-wrap: anywhere;
    transition: color 0.25s ease;
  }

  /* SPEC TAGS */

  .specs {
    display: flex;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: 6px;
    margin-bottom: 18px;
  }

  .specs span {
    padding: 5px 8px;
    border: 1px solid transparent;
    border-radius: 6px;
    background: var(--sx-surface-2, #eef3f8);
    color: var(--sx-muted, #72849a);
    font-size: 10px;
    line-height: 1.5;
    transition:
      border-color 0.25s ease,
      background 0.25s ease;
  }

  /* PRICE & STOCK */

  .meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: auto;
    padding-top: 16px;
    border-top: 1px solid var(--sx-border, #d5e0eb);
  }

  .meta strong {
    color: var(--sx-accent, #087f88);
    font-size: 18px;
    font-weight: 800;
  }

  .meta small {
    color: var(--sx-muted, #72849a);
    font-size: 11px;
    text-align: right;
  }

  .meta small.out {
    color: #d67a88;
  }

  /* DARK MODE */

  :global(html[data-specx-theme='dark']) .part-card {
    background: #101d33;
  }

  :global(html[data-specx-theme='dark']) .part-content {
    background: #101d33;
  }

  :global(html[data-specx-theme='dark']) .product-photo {
    background: #18253a;
    border-color: #2b3b56;
  }

  :global(html[data-specx-theme='dark']) .part-card:hover .product-photo {
    background: #21334b;
    border-color: #3b8e9f;
  }

  :global(html[data-specx-theme='dark']) .brand {
    color: #a7b9d1;
  }

  :global(html[data-specx-theme='dark']) h3 {
    color: #f1f6ff;
  }

  :global(html[data-specx-theme='dark']) .part-card:hover h3 {
    color: #79dfdf;
  }

  :global(html[data-specx-theme='dark']) .specs span {
    background: #20304a;
    color: #b4c8de;
  }

  :global(html[data-specx-theme='dark']) .meta {
    border-color: #2b3b56;
  }

  :global(html[data-specx-theme='dark']) .meta strong {
    color: #79dfdf;
  }

  :global(html[data-specx-theme='dark']) .meta small {
    color: #a7b9d1;
  }

  @media (max-width: 650px) {
    .product-photo {
      height: 245px;
      min-height: 245px;
      padding: 20px;
    }

    .part-content {
      padding: 19px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .part-card,
    .part-card *,
    .part-card *::before,
    .part-card *::after {
      transition: none !important;
    }

    .part-card:hover .image-container img,
    :global(.product-cell:hover) .image-container img {
      transform: none !important;
    }
  }
</style>
