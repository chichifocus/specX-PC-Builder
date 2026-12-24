<script>
  import { getContext } from 'svelte';
  import Brand from '#lib/components/Brand.svelte';
  let { data } = $props();
  const shared = getContext('specx_i18n');
  let language = $derived(shared?.language === 'th' ? 'th' : 'en');
  const words = {
    en: { label:'CUSTOM PC DESIGN', title1:'Built for',title2:'your world.', desc:'Discover powerful hardware, compare every detail and create a PC configuration that feels entirely your own.', build:'Build My PC', explore:'Explore Components', features:'Everything you need.', features2:'Nothing you don’t.', fDesc:'Find the hardware you love and build with confidence.', f1:'Explore Hardware',f1d:'Browse all eight PC component categories.',f2:'Compare Specifications',f2d:'Select two or three parts to compare them side by side.',f3:'Build Your PC',f3d:'Choose components and check compatibility.',f4:'Community Builds',f4d:'Explore, copy and customize community configurations.',ready:'Your Vision. Our Precision.', cta:'Start building', photo:'DESIGNED AROUND YOUR PERFORMANCE' },
    th: { label:'สร้างคอมพิวเตอร์ในแบบคุณ', title1:'สร้างคอม',title2:'ในแบบของคุณ', desc:'สำรวจอุปกรณ์ เปรียบเทียบทุกสเปก และสร้างชุดคอมที่ตอบโจทย์ของคุณเอง', build:'ประกอบคอม', explore:'สำรวจอุปกรณ์', features:'ครบทุกสิ่งที่ต้องการ',features2:'ในที่เดียว', fDesc:'เลือกฮาร์ดแวร์ที่ชอบและประกอบคอมอย่างมั่นใจ', f1:'สำรวจอุปกรณ์',f1d:'เลือกชิ้นส่วนคอมพิวเตอร์ได้ครบ 8 หมวด',f2:'เปรียบเทียบสเปก',f2d:'เลือกอุปกรณ์ 2–3 รุ่นมาเปรียบเทียบกันได้',f3:'ประกอบคอม',f3d:'เลือกชิ้นส่วนและตรวจสอบความเข้ากันได้',f4:'คอมจากชุมชน',f4d:'ดู คัดลอก และปรับแต่งคอมของสมาชิก',ready:'วิสัยทัศน์ของคุณ ความแม่นยำของเรา',cta:'เริ่มประกอบคอม', photo:'ออกแบบเพื่อประสิทธิภาพที่คุณต้องการ' }
  };
  // @ts-ignore
  let t = $derived(words[language]);
  const features = [
    { icon:'◉',href:'/components',key:'f1',desc:'f1d' },{ icon:'⇄',href:'/components',key:'f2',desc:'f2d' },
    { icon:'▣',href:'/builder',key:'f3',desc:'f3d' },{ icon:'◇',href:'/builds',key:'f4',desc:'f4d' }
  ];
</script>
<svelte:head><title>specX | Build Beyond Limits</title><meta name="description" content="specX custom PC builder, component catalog, comparisons and community builds." /></svelte:head>
<div class="home">
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-photo">
        <img src="https://images.unsplash.com/photo-1754928200374-2e6e869d6c58?auto=format&fit=crop&w=1400&q=85" alt="Modern custom-built desktop PC" />
        <div class="photo-shade"></div>
        <p>{t.photo}</p>
        <div class="photo-brand"><Brand size={32} /></div>
      </div>
      <div class="hero-copy">
        <p class="eyebrow">{t.label}</p>
        <h1>{t.title1}<br /><span class="sx-gradient">{t.title2}</span></h1>
        <p class="sx-lead">{t.desc}</p>
        <div class="hero-buttons"><a href="/builder" class="sx-btn">{t.build} ↗</a><a href="/components" class="sx-btn sx-btn-outline">{t.explore} →</a></div>
        <div class="line"><span>specX</span><span>BUILD BEYOND LIMITS</span></div>
      </div>
    </div>
  </section>
  <section class="features container">
    <div class="feature-head"><div><h2 class="sx-title">{t.features}<br /><span class="sx-gradient">{t.features2}</span></h2><p class="sx-lead">{t.fDesc}</p></div>
      <div class="stats">{#if data.partCount !== null}<strong>{data.partCount}+</strong><span>COMPONENTS</span>{/if}{#if data.buildCount !== null}<strong>{data.buildCount}</strong><span>BUILDS</span>{/if}</div>
    </div>
    <div class="cards">
      {#each features as f}<a href={f.href} class="card sx-card"><span class="glyph">{f.icon}</span><h3>{t[f.key]}</h3><p>{t[f.desc]}</p><span class="arrow">↗</span></a>{/each}
    </div>
  </section>
  <section class="cta-area container"><div class="cta"><div><p class="eyebrow">specX / CUSTOM PC BUILDER</p><h2>{t.ready}</h2></div><a class="sx-btn" href="/builder">{t.cta} ↗</a></div></section>
</div>
<style>
  .home { background: var(--sx-bg); color: var(--sx-text); }
  .hero { padding: 72px 0 88px; background: radial-gradient(ellipse at 20% 30%, #6e7bba1b, transparent 47%), var(--sx-bg); border-bottom: 1px solid var(--sx-border); }
  .hero-grid { display: grid; grid-template-columns: 1fr 1.05fr; align-items: center; gap: clamp(35px, 5vw, 80px); }
  .hero-photo { height: clamp(370px, 45vw, 550px); position: relative; overflow: hidden; border-radius: 23px; background: #111e32; border: 1px solid #758ca566; }
  .hero-photo > img { width: 100%; height: 100%; object-fit: cover; }
  .photo-shade { position: absolute; inset: 0; background: linear-gradient(180deg, #07101b15, #07101bdd); }
  .hero-photo > p { position: absolute; left: 24px; top: 20px; color: #fff; font-size: 11px; letter-spacing: 1px; font-weight: 800; }
  .photo-brand { position: absolute; bottom: 25px; left: 25px; filter: drop-shadow(0 1px 6px #000); }
  .hero-copy .eyebrow { margin-bottom: 22px; }
  .hero-copy h1 { font: 800 clamp(48px, 6.8vw, 90px)/1.12 'Oxanium', sans-serif; letter-spacing: -2px; margin: 0 0 25px; }
  .hero-copy .sx-lead { font-size: 15px; }
  .hero-buttons { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
  .line { display: flex; justify-content: space-between; gap: 15px; border-top: 1px solid var(--sx-border); margin-top: 65px; padding-top: 20px; color: var(--sx-muted); font: 700 10px 'Oxanium', sans-serif; letter-spacing: 1px; }
  .features { padding: 98px 0; }
  .feature-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 25px; margin-bottom: 33px; }
  .stats { display: flex; flex-direction: column; align-items: flex-end; color: var(--sx-muted); font-size: 10px; letter-spacing: 1px; }
  .stats strong { font: 800 30px 'Oxanium', sans-serif; color: var(--sx-accent); }
  .cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
  .card { text-decoration: none; display: flex; flex-direction: column; padding: 25px; min-height: 270px; transition: transform .2s ease; }
  .card:hover { transform: translateY(-4px); border-color: var(--sx-accent); }
  .card .glyph { font-size: 28px; color: var(--sx-accent); }
  .card h3 { font-size: 16px; margin: 32px 0 10px; }
  .card p { font-size: 12px; line-height: 1.8; color: var(--sx-muted); }
  .card .arrow { margin-top: auto; align-self: flex-end; color: var(--sx-accent); }
  .cta-area { padding-bottom: 90px; }
  .cta { background: linear-gradient(118deg,#13243f,#24203c); border-radius: 18px; border: 1px solid #394d6a; color: white; display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 42px; }
  .cta h2 { font: 800 clamp(27px, 3vw, 43px) 'Oxanium', sans-serif; margin: 10px 0; }
  @media(max-width: 900px) { .hero-grid { grid-template-columns:1fr; } .hero-copy { order: -1; } .cards { grid-template-columns:repeat(2,1fr); } }
  @media(max-width: 560px) { .hero { padding: 40px 0; } .hero-photo { height: 360px; } .feature-head { flex-direction: column; align-items: flex-start; } .cards { grid-template-columns:1fr; } .card { min-height: 205px; } .features { padding: 65px 0; } .cta { flex-direction: column; align-items: flex-start; padding: 27px; } }
</style>
