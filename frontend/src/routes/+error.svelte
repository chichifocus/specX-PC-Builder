<script>
  import { page } from '$app/state';
</script>
<svelte:head><title>Page unavailable | specX</title></svelte:head>
<section class="container" style="min-height:55vh;padding-block:100px">
  <p class="eyebrow">specX / ERROR</p>
  <h1 class="sx-title">Page unavailable.</h1>
  <p class="sx-lead">{page.error?.message || 'Unable to load the page. Check that your original FastAPI server is running.'}</p>
  <a href="/" class="sx-btn">Return to Home ↗</a>
</section>
