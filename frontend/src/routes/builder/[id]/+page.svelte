<script>
  import { getContext } from 'svelte';
  import { page } from '$app/state';
  import { TYPES, partId, partHighlights, baht, totalPrice } from '#lib/catalog.js';
  import { chosenParts, compatibilityIssue } from '#lib/compatibility.js';
  import { getProductImage } from '#lib/productImages.js';
  let { data, form } = $props();
  const locale=getContext('pccraft_i18n');
  let lang=$derived(locale?.language==='th'?'th':'en');
  let renaming=$state(false);
  let search=$state('');
  let showIncompatible=$state(false);
  let selected=$derived(chosenParts(data.selected));
  let type=$derived(data.activeType);
  let count=$derived(Object.keys(selected).length);
  let choices=$derived((data.catalog[type]??[]).filter((item)=>
    `${item.brand??''} ${item.model??''}`.toLowerCase().includes(search.trim().toLowerCase()) &&
    (showIncompatible || (Number(item.stock)>0 && !compatibilityIssue(type,item,selected)))
  ));
  const words={
    en:{back:'My Builds',title:'Customize your configuration',rename:'Rename Build',cancel:'Cancel',save:'Save Name',customer:'ACCOUNT OWNER',choose:'Select components',select:'Select one compatible component for each of the eight categories.',progress:'categories selected',hardware:'CHOOSE HARDWARE',helper:'Only compatible and in-stock options are shown by default.',search:'Search components...',show:'Show incompatible or out-of-stock options',unavailable:'Out of stock',empty:'No matching components',emptyDesc:'Try another part or enable incompatible options to see more choices.',replace:'Replace',pick:'Select',chosen:'Selected',summary:'Your build',live:'SAVED',total:'Estimated total',no:'No parts selected yet.',remove:'Remove',success:'Changes were saved.',view:'Explore My Builds'},
    th:{back:'คอมของฉัน',title:'ปรับแต่งชุดคอมของคุณ',rename:'เปลี่ยนชื่อชุดคอม',cancel:'ยกเลิก',save:'บันทึกชื่อ',customer:'เจ้าของบัญชี',choose:'เลือกชิ้นส่วน',select:'เลือกอุปกรณ์ที่เข้ากันได้จากทั้งหมด 8 หมวด',progress:'หมวดที่เลือกแล้ว',hardware:'เลือกอุปกรณ์',helper:'ระบบจะแสดงอุปกรณ์ที่เข้ากันได้และมีสินค้าเป็นค่าเริ่มต้น',search:'ค้นหาอุปกรณ์...',show:'แสดงอุปกรณ์ที่ไม่เข้ากันหรือหมดสต็อก',unavailable:'สินค้าหมด',empty:'ไม่พบอุปกรณ์',emptyDesc:'ลองเลือกหมวดอื่นหรือเปิดแสดงอุปกรณ์ที่เข้ากันไม่ได้',replace:'เปลี่ยน',pick:'เลือก',chosen:'เลือกแล้ว',summary:'ชุดคอมของคุณ',live:'บันทึกแล้ว',total:'ราคารวมโดยประมาณ',no:'ยังไม่ได้เลือกอุปกรณ์',remove:'นำออก',success:'บันทึกการเปลี่ยนแปลงแล้ว',view:'ดูชุดคอมของฉัน'}
  };
  let t=$derived(words[lang]);
</script>
<svelte:head><title>{data.set.name} | specX</title></svelte:head>
<div class="config-page">
  <div class="container config-container">
    <a href="/builds?view=mine" class="back">← {t.back}</a>
    <header class="config-header"><div><p class="eyebrow">specX / BUILD #{data.set.computer_set_id}</p><h1>{data.set.name}<span>.</span></h1><p>{t.title} · {t.customer}: {data.people?.[0]?.name??'User'}</p></div><button type="button" class="sx-btn sx-btn-outline" onclick={() => renaming=!renaming}>{renaming?t.cancel:t.rename}</button></header>
    {#if renaming}<form class="rename sx-card" action="?/rename" method="POST"><input class="sx-input" name="name" value={data.set.name} maxlength="100" required/><button class="sx-btn" type="submit">{t.save} ↗</button></form>{/if}
    {#if form?.message}<div class="sx-error" role="alert">{form.message}</div>{/if}
    {#if page.url.searchParams.has('saved')}<div class="sx-success">{t.success}</div>{/if}
    <div class="config-grid">
      <aside class="parts-menu sx-card"><div class="menu-head"><h2>{t.choose}</h2><span class="sx-pill">{count}/8</span></div><p class="sx-muted">{t.select}</p>
        <nav aria-label="Component categories">{#each TYPES as item}<a href={`/builder/${data.set.computer_set_id}?type=${encodeURIComponent(item.key)}`} data-sveltekit-noscroll class:current={type===item.key}><span class="number">{selected[item.key]?'✓':item.number}</span><span>{item.key}</span><span>›</span></a>{/each}</nav>
        <div class="progress"><div style={`width:${count/8*100}%`}></div></div><small class="sx-muted">{count} / 8 {t.progress}</small>
      </aside>
      <section class="selector"><div class="selector-head"><p class="eyebrow">{t.hardware}</p><h2>{type}</h2><p>{t.helper}</p></div>
        <div class="tools"><input class="sx-input" type="search" bind:value={search} placeholder={t.search} aria-label={t.search}/><label><input type="checkbox" bind:checked={showIncompatible}/>{t.show}</label></div>
        {#if !choices.length}<div class="sx-card empty"><h3>{t.empty}</h3><p>{t.emptyDesc}</p></div>{/if}
        {#each choices as part (partId(type,part))}
          {@const issue=compatibilityIssue(type,part,selected)}
          {@const active=selected[type] && Number(partId(type,selected[type]))===Number(partId(type,part))}
          <article class="option sx-card" class:blocked={Boolean(issue)||Number(part.stock)<=0}>
            <div class="part-image">{#if getProductImage(part)}<img src={getProductImage(part)} alt={`${part.brand} ${part.model}`} loading="lazy"/>{:else}<span>▣</span>{/if}</div>
            <div class="part-desc"><small>{part.brand}</small><h3>{part.model}</h3><div class="tags">{#each partHighlights(type,part).slice(0,3) as pair}<span>{pair[0]} {pair[1]}</span>{/each}</div>{#if issue}<p class="warning">{issue}</p>{:else if Number(part.stock)<=0}<p class="warning">{t.unavailable}</p>{/if}</div>
            <div class="option-actions"><strong>{baht(part.price)}</strong>{#if active}<span class="sx-pill">✓ {t.chosen}</span>{:else}<form method="POST" action={selected[type]?'?/replacePart':'?/addPart'}><input type="hidden" name="type" value={type}/><input type="hidden" name="new_id" value={partId(type,part)}/>{#if selected[type]}<input type="hidden" name="old_id" value={partId(type,selected[type])}/>{/if}<button type="submit" class="sx-btn" disabled={Boolean(issue)||Number(part.stock)<=0}>{selected[type]?t.replace:t.pick} ↗</button></form>{/if}</div>
          </article>
        {/each}
      </section>
      <aside class="summary sx-card"><div class="summary-head"><h2>{t.summary}</h2><small>{t.live}</small></div><div class="progress"><div style={`width:${count/8*100}%`}></div></div><p class="sx-muted">{count} / 8</p>
        {#each TYPES as item}{#if selected[item.key]}<div class="chosen-row"><div><small>{item.key}</small><strong>{selected[item.key].brand} {selected[item.key].model}</strong><span>{baht(selected[item.key].price)}</span></div><form method="POST" action="?/removePart"><input type="hidden" name="type" value={item.key}/><input type="hidden" name="id" value={partId(item.key,selected[item.key])}/><button type="submit" aria-label={`${t.remove} ${item.key}`}>×</button></form></div>{/if}{/each}
        {#if count===0}<div class="summary-empty">{t.no}</div>{/if}
        <div class="total"><span>{t.total}</span><strong>{baht(totalPrice(data.selected))}</strong></div><a class="sx-btn full" href="/builds?view=mine">{t.view} ↗</a>
      </aside>
    </div>
  </div>
</div>
<style>
  .config-page{min-height:100vh;background:var(--sx-bg);color:var(--sx-text)}.config-container{padding-block:45px 95px}.back{display:inline-block;color:var(--sx-accent);font-size:12px;font-weight:800;text-decoration:none;margin-bottom:28px}.config-header{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:33px}.config-header h1{font:800 clamp(32px,4.5vw,55px)/1.15 'Oxanium',sans-serif;margin:10px 0;overflow-wrap:anywhere}.config-header h1 span{color:var(--sx-accent)}.config-header p:last-child{color:var(--sx-muted);font-size:13px;line-height:1.7}.rename{padding:18px;display:flex;gap:12px;margin-bottom:21px}
  .config-grid{display:grid;grid-template-columns:232px minmax(0,1fr) 253px;gap:20px;align-items:start}.parts-menu,.summary{padding:20px}.menu-head,.summary-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.menu-head h2,.summary-head h2{font:800 19px 'Oxanium',sans-serif;margin:0}.parts-menu>p{font-size:11px;line-height:1.7;margin:14px 0}.parts-menu nav{display:flex;flex-direction:column;gap:4px;margin:18px 0}.parts-menu nav a{display:flex;align-items:center;gap:10px;text-decoration:none;padding:10px 7px;border:1px solid transparent;border-radius:8px;font-size:12px;font-weight:700}.parts-menu nav a.current{color:var(--sx-accent);border-color:var(--sx-border);background:var(--sx-surface-2)}.parts-menu nav a>span:nth-child(2){flex:1}.number{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:var(--sx-surface-2);color:var(--sx-accent);font-size:11px}.progress{height:6px;border-radius:5px;background:var(--sx-surface-2);overflow:hidden;margin:17px 0}.progress div{height:100%;background:var(--sx-accent);border-radius:5px}.parts-menu>small{font-size:11px}
  .selector-head h2{font:800 36px 'Oxanium',sans-serif;margin:10px 0}.selector-head>p:last-child{color:var(--sx-muted);font-size:12px;line-height:1.7}.tools{margin:25px 0;display:flex;flex-wrap:wrap;gap:14px}.tools .sx-input{flex:1;min-width:180px}.tools label{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--sx-muted)}.tools input[type=checkbox]{accent-color:var(--sx-accent)}
  .option{display:flex;align-items:center;gap:13px;padding:15px;margin-bottom:12px;min-width:0}.option.blocked{opacity:.78}.part-image{display:grid;place-items:center;width:90px;height:95px;flex-shrink:0;border-radius:9px;background:var(--sx-surface-2)}.part-image img{max-width:85%;max-height:85%;object-fit:contain}.part-image>span{color:var(--sx-accent);font-size:35px}.part-desc{flex:1;min-width:0}.part-desc small{font-size:10px;color:var(--sx-accent);text-transform:uppercase}.part-desc h3{font-size:14px;margin:6px 0 9px;overflow-wrap:anywhere}.tags{display:flex;flex-wrap:wrap;gap:5px}.tags span{font-size:10px;padding:5px;border-radius:5px;background:var(--sx-surface-2);color:var(--sx-muted)}.warning{color:#d78794;font-size:11px;line-height:1.6}.option-actions{display:flex;flex-direction:column;align-items:flex-end;gap:10px}.option-actions strong{font-size:14px;color:var(--sx-accent);white-space:nowrap}.option-actions .sx-btn{font-size:11px;padding:10px 13px}.option-actions .sx-pill{font-size:10px}
  .summary-head small{font-size:9px;color:var(--sx-accent);letter-spacing:1px}.summary>p{font-size:11px}.chosen-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:13px 0;border-bottom:1px solid var(--sx-border)}.chosen-row>div{display:flex;flex-direction:column;gap:6px;min-width:0}.chosen-row small{color:var(--sx-accent);font-weight:800;font-size:10px}.chosen-row strong{font-size:11px;overflow-wrap:anywhere}.chosen-row span{color:var(--sx-muted);font-size:11px}.chosen-row button{border:1px solid var(--sx-border);background:var(--sx-surface-2);color:var(--sx-muted);font-size:18px;border-radius:7px}.summary-empty{color:var(--sx-muted);padding:25px 0;font-size:11px;line-height:1.7}.total{display:flex;justify-content:space-between;gap:12px;margin:23px 0;font-size:12px}.total strong{color:var(--sx-accent)}.full{width:100%;text-align:center}
  .empty{padding:35px;text-align:center}.empty h3{font:800 20px 'Oxanium',sans-serif}.empty p{color:var(--sx-muted);font-size:12px;line-height:1.8}
  @media(max-width:1150px){.config-grid{grid-template-columns:205px minmax(0,1fr)}.summary{grid-column:1/-1}}@media(max-width:750px){.config-grid{grid-template-columns:1fr}.summary{grid-column:auto}.config-header{align-items:flex-start;flex-direction:column}.parts-menu nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.option{flex-wrap:wrap}.option-actions{width:100%;flex-direction:row;align-items:center;justify-content:space-between}.rename{flex-direction:column}}@media(max-width:450px){.parts-menu nav{grid-template-columns:1fr}}
</style>
