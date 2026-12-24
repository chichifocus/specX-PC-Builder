<script>
  import { getContext } from 'svelte';
  import Brand from '#lib/components/Brand.svelte';
  let { data, form } = $props();
  const locale = getContext('pccraft_i18n');
  let language = $derived(locale?.language === 'th' ? 'th' : 'en');
  let mode = $state(form?.mode === 'login' ? 'login' : 'register');
  const strings = {
    en: { eye:'YOUR PC. YOUR WAY.', title:'Your build.', title2:'Your identity.', desc:'Explore performance hardware, save configurations and make every component yours.', ready:'Your specX account is ready.', welcome:'Welcome back', register:'Register', login:'Login', create:'Create your account', loginTitle:'Sign in to specX', join:'Join the community and create your next custom PC.', intro:'Your personal PC workspace is waiting.', name:'Full Name',email:'Email Address',phone:'Phone Number',password:'Password',confirm:'Confirm Password',hint:'At least 8 characters',submit:'Create My Account',signin:'Sign In',already:'Already have an account?',no:'New to specX?', loginNow:'Log in', registerNow:'Register now',account:'ACCOUNT HOLDER', build:'Build My PC', community:'Community Builds', logout:'Log out',tag:'BUILT AROUND YOU', placeholderName:'Enter your full name',placeholderPhone:'Enter your phone number' },
    th: { eye:'คอมของคุณ ในแบบของคุณ', title:'คอมที่ใช่',title2:'ในแบบของคุณ',desc:'สำรวจฮาร์ดแวร์ บันทึกชุดคอม และสร้างคอมพิวเตอร์ที่ตอบโจทย์การใช้งาน',ready:'บัญชี specX ของคุณพร้อมใช้งานแล้ว',welcome:'ยินดีต้อนรับกลับ',register:'สมัครสมาชิก',login:'เข้าสู่ระบบ',create:'สร้างบัญชีของคุณ',loginTitle:'เข้าสู่ระบบ specX',join:'สมัครสมาชิกแล้วเริ่มประกอบคอมพิวเตอร์ในแบบของคุณ',intro:'พื้นที่ประกอบคอมส่วนตัวของคุณพร้อมแล้ว',name:'ชื่อ-นามสกุล',email:'อีเมล',phone:'เบอร์โทรศัพท์',password:'รหัสผ่าน',confirm:'ยืนยันรหัสผ่าน',hint:'อย่างน้อย 8 ตัวอักษร',submit:'สร้างบัญชีของฉัน',signin:'เข้าสู่ระบบ',already:'มีบัญชีอยู่แล้ว?',no:'ยังไม่มีบัญชี?',loginNow:'เข้าสู่ระบบ',registerNow:'สมัครสมาชิก',account:'เจ้าของบัญชี',build:'ประกอบคอมของฉัน',community:'คอมจากชุมชน',logout:'ออกจากระบบ',tag:'สร้างมาเพื่อคุณ',placeholderName:'กรอกชื่อและนามสกุล',placeholderPhone:'กรอกเบอร์โทรศัพท์' }
  };
  let t = $derived(strings[language]);
</script>
<svelte:head><title>My Account | specX</title></svelte:head>
<div class="account-page">
  <div class="account-shell">
    <aside class="showcase">
      <a class="showcase-logo" href="/" aria-label="specX home"><Brand size={47}/></a>
      <div class="showcase-copy">
        <p class="eyebrow">{t.eye}</p>
        <h1>{t.title}<br/><span class="sx-gradient">{t.title2}</span></h1>
        <p>{t.desc}</p>
      </div>
      <img class="showcase-pc" src="https://images.unsplash.com/photo-1754928200374-2e6e869d6c58?auto=format&fit=crop&w=900&q=80" alt="" loading="lazy" />
      <div class="showcase-bottom"><span>specX</span><span>{t.tag}</span></div>
    </aside>
    <section class="form-side">
      <div class="form-wrap">
        <p class="eyebrow">specX / {data.user ? 'MY ACCOUNT' : 'ACCESS'}</p>
        {#if data.user}
          <h2>{t.welcome}<span>.</span></h2>
          <p class="intro">{t.ready}</p>
          <div class="profile sx-card">
            <div class="avatar" aria-hidden="true">{data.user.name?.charAt(0).toUpperCase() || 'U'}</div>
            <div class="profile-copy"><small>{t.account}</small><h3>{data.user.name}</h3><p>{data.user.email}</p><p>{data.user.phone}</p></div>
          </div>
          <div class="profile-buttons"><a class="sx-btn" href="/builder">{t.build} ↗</a><a class="sx-btn sx-btn-outline" href="/builds">{t.community} ↗</a></div>
          <form method="POST" action="?/logout"><button class="logout" type="submit">{t.logout} ↗</button></form>
        {:else}
          <h2>{mode === 'register' ? t.create : t.loginTitle}<span>.</span></h2>
          <p class="intro">{mode === 'register' ? t.join : t.intro}</p>
          <div class="auth-tabs" role="group" aria-label="Account access">
            <button type="button" class:active={mode === 'register'} onclick={() => mode = 'register'}>{t.register}</button>
            <button type="button" class:active={mode === 'login'} onclick={() => mode = 'login'}>{t.login}</button>
          </div>
          {#if form?.message && form?.mode === mode}<div class="sx-error" role="alert">{form.message}</div>{/if}
          {#if mode === 'register'}
            <form method="POST" action="?/register" class="auth-form">
              <label>{t.name}<input class="sx-input" type="text" name="name" value={form?.name ?? ''} placeholder={t.placeholderName} autocomplete="name" maxlength="100" required /></label>
              <label>{t.email}<input class="sx-input" type="email" name="email" value={form?.email ?? ''} placeholder="you@example.com" autocomplete="email" required /></label>
              <label>{t.phone}<input class="sx-input" type="tel" name="phone" value={form?.phone ?? ''} placeholder={t.placeholderPhone} autocomplete="tel" maxlength="30" required /></label>
              <label>{t.password}<input class="sx-input" type="password" name="password" placeholder={t.hint} autocomplete="new-password" minlength="8" maxlength="128" required /></label>
              <label>{t.confirm}<input class="sx-input" type="password" name="confirmPassword" autocomplete="new-password" minlength="8" maxlength="128" required /></label>
              <button class="sx-btn form-submit" type="submit">{t.submit} ↗</button>
            </form>
          {:else}
            <form method="POST" action="?/login" class="auth-form">
              <label>{t.email}<input class="sx-input" type="email" name="email" value={form?.email ?? ''} placeholder="you@example.com" autocomplete="email" required /></label>
              <label>{t.password}<input class="sx-input" type="password" name="password" autocomplete="current-password" required /></label>
              <button class="sx-btn form-submit" type="submit">{t.signin} ↗</button>
            </form>
          {/if}
          <p class="switcher">{mode === 'register' ? t.already : t.no}
            <button type="button" onclick={() => mode = mode === 'register' ? 'login' : 'register'}>{mode === 'register' ? t.loginNow : t.registerNow}</button>
          </p>
        {/if}
      </div>
    </section>
  </div>
</div>
<style>
  .account-page{padding:54px 20px 90px;min-height:100vh;background:var(--sx-bg)}
  .account-shell{width:min(1150px,100%);margin:auto;display:grid;grid-template-columns:.94fr 1.06fr;border:1px solid var(--sx-border);border-radius:20px;overflow:hidden;background:var(--sx-surface);box-shadow:0 25px 70px #0000001a}
  .showcase{min-height:690px;position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;padding:37px;background:linear-gradient(145deg,#0b182d,#142b4c 52%,#17182e);color:#fff}
  .showcase:before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 80% 40%,#776bad35,transparent 50%);z-index:-1}
  .showcase-logo{align-self:flex-start;text-decoration:none;position:relative;z-index:2}
  .showcase-copy{position:relative;z-index:2;margin-top:40px}
  .showcase-copy .eyebrow{color:#91d2d3}
  .showcase h1{font:800 clamp(41px,4.4vw,61px)/1.1 'Oxanium',sans-serif;letter-spacing:-2px;margin:25px 0;color:#fff}
  .showcase-copy>p:last-child{color:#bdcfe3;font-size:13px;line-height:1.95;max-width:390px}
  .showcase-pc{position:absolute;inset:auto 0 38px;width:100%;height:300px;object-fit:cover;opacity:.3;mask-image:linear-gradient(transparent,black 45%,black 75%,transparent)}
  .showcase-bottom{z-index:2;position:relative;display:flex;justify-content:space-between;gap:15px;border-top:1px solid #ffffff30;padding-top:19px;color:#a9bfd8;font-size:10px;font-weight:800;letter-spacing:1px}
  .form-side{display:flex;align-items:center;padding:55px clamp(25px,5vw,68px)}
  .form-wrap{width:100%}.form-wrap h2{font:800 clamp(30px,3.5vw,43px)/1.2 'Oxanium',sans-serif;letter-spacing:-1px;margin:17px 0 11px}.form-wrap h2 span{color:var(--sx-accent)}
  .intro{color:var(--sx-muted);line-height:1.85;font-size:13px;margin:0 0 28px}
  .auth-tabs{display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:5px;border:1px solid var(--sx-border);background:var(--sx-surface-2);border-radius:10px;margin-bottom:26px}
  .auth-tabs button{background:none;border:0;border-radius:8px;color:var(--sx-muted);padding:12px;font-weight:750;font-size:13px}.auth-tabs button.active{background:var(--sx-surface);color:var(--sx-accent)}
  .auth-form{display:flex;flex-direction:column;gap:16px}.auth-form label{display:flex;flex-direction:column;gap:9px;font-size:12px;font-weight:750}.auth-form input{font-size:13px}.form-submit{justify-content:space-between;margin-top:9px;width:100%}
  .switcher{text-align:center;color:var(--sx-muted);font-size:12px;line-height:1.8;margin-top:25px}.switcher button{border:0;background:none;color:var(--sx-accent);font-weight:800;font-size:12px;margin-left:6px}
  .profile{display:flex;align-items:center;gap:18px;padding:21px;margin:27px 0}.avatar{flex-shrink:0;display:grid;place-items:center;width:60px;height:60px;border:1px solid var(--sx-border);border-radius:50%;color:var(--sx-text);font:700 23px 'Oxanium',sans-serif;background:var(--sx-surface-2)}
  .profile-copy{min-width:0}.profile-copy small{font-size:10px;letter-spacing:1px;font-weight:800;color:var(--sx-accent)}.profile-copy h3{margin:8px 0;color:var(--sx-text)}.profile-copy p{margin:4px 0;overflow-wrap:anywhere;color:var(--sx-muted);font-size:12px}
  .profile-buttons{display:flex;flex-direction:column;gap:10px}.logout{margin-top:20px;background:none;border:0;color:#dc8596;font-size:12px;font-weight:800}
  @media(max-width:760px){.account-page{padding:18px 12px 60px}.account-shell{grid-template-columns:1fr}.showcase{min-height:275px;padding:25px}.showcase-copy{margin-top:33px}.showcase h1{font-size:40px}.showcase-pc{height:140px}.form-side{padding:38px 25px}}
</style>
