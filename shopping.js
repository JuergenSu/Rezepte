/* Lokale Einkaufsliste; reine Mengenfunktionen sind auch mit Node prüfbar. */
(() => {
  'use strict';
  const aliases = {
    'butter, kalt': 'Butter', 'butter, ersatzweise margarine': 'Butter',
    'eier': 'Eier', 'ei': 'Eier', 'eier, getrennt': 'Eier',
    'milch, lauwarm': 'Milch', 'lauwarme milch': 'Milch',
    'sahne': 'Schlagsahne', 'schlagsahne': 'Schlagsahne',
    'zwiebeln': 'Zwiebeln', 'zwiebel': 'Zwiebeln', 'avocados': 'Avocado'
  };
  const unitMap = {g:['g',1],kg:['g',1000],ml:['ml',1],cl:['ml',10],l:['ml',1000],tl:['TL',1],el:['EL',1],stück:['Stück',1],packung:['Packung',1],packungen:['Packung',1],päckchen:['Päckchen',1],bund:['Bund',1],blatt:['Blatt',1],blätter:['Blatt',1],scheibe:['Scheiben',1],scheiben:['Scheiben',1],prise:['Prise',1],tropfen:['Tropfen',1]};
  function nameOf(name) { const clean = name.trim().replace(/\s+/g,' '); return aliases[clean.toLocaleLowerCase('de')] || clean; }
  function quantity(text) {
    const fractions = {'½':'.5','¼':'.25','¾':'.75','⅓':'.3333333333','⅔':'.6666666667'};
    const value = text.trim().replace(/(\d)\s+([½¼¾⅓⅔])/g,'$1$2').replace(/[½¼¾⅓⅔]/g,c=>fractions[c]).replace(/,/g,'.');
    // Nur vollständige eindeutige Mengen umrechnen. Bereiche/Alternativen bleiben im Original.
    const match = value.match(/^(\d+(?:\.\d+)?|\d+\/\d+)\s*([a-zäüöß]*)$/i);
    if (!match) return null;
    const number = match[1].includes('/') ? match[1].split('/').map(Number).reduce((a,b)=>a/b) : Number(match[1]);
    const unit = match[2] ? unitMap[match[2].toLocaleLowerCase('de')] : ['Stück',1];
    return unit && Number.isFinite(number) ? {number:number*unit[1],unit:unit[0]} : null;
  }
  const numberText = n => new Intl.NumberFormat('de-DE',{maximumFractionDigits:3}).format(n);
  function aggregate(entries) {
    const rows = new Map();
    entries.forEach(entry => entry.ingredients.forEach(ingredient => {
      const name = nameOf(ingredient.name), key = name.toLocaleLowerCase('de');
      if (!rows.has(key)) rows.set(key,{key,name,totals:new Map(),notes:[],sources:[]});
      const row = rows.get(key), amount = quantity(ingredient.amount);
      if (amount) row.totals.set(amount.unit,(row.totals.get(amount.unit)||0)+amount.number*entry.factor);
      else row.notes.push(`${entry.factor===1?'':numberText(entry.factor)+' × '}${ingredient.amount || 'Menge nicht angegeben'}`);
      const source = `${entry.title}${ingredient.group?' · '+ingredient.group:''}`;
      if (!row.sources.includes(source)) row.sources.push(source);
    }));
    return [...rows.values()].sort((a,b)=>a.name.localeCompare(b.name,'de')).map(row => {
      const amounts = [...row.totals].map(([unit,n])=>{
        if (unit==='g' && n>=1000) return `${numberText(n/1000)} kg`;
        if (unit==='ml' && n>=1000) return `${numberText(n/1000)} l`;
        return `${numberText(n)} ${unit}`;
      }).concat(row.notes);
      return {key:row.key,name:row.name,amount:amounts.join(' + '),sources:row.sources};
    });
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports={quantity,aggregate}; return; }
  const $ = id=>document.getElementById(id), storageKey='unser-kochbuch:shopping:v1';
  let entries=[], checked=new Set(), storageOK=true;
  try {
    const saved=JSON.parse(localStorage.getItem(storageKey)||'{}');
    if (Array.isArray(saved.entries)) entries=saved.entries.filter(e=>typeof e.id==='string' && typeof e.title==='string' && Number.isFinite(e.factor) && e.factor>0 && e.factor<=100 && Array.isArray(e.ingredients) && e.ingredients.every(i=>typeof i.name==='string' && typeof i.amount==='string'));
    if (Array.isArray(saved.checked)) checked=new Set(saved.checked.filter(s=>typeof s==='string'));
  } catch { storageOK=false; }
  function el(tag,text,className) { const n=document.createElement(tag); if(text!==undefined)n.textContent=text; if(className)n.className=className;return n; }
  function signature(row) { return JSON.stringify([row.key,row.amount]); }
  function persist() {
    try { localStorage.setItem(storageKey,JSON.stringify({entries,checked:[...checked]}));storageOK=true; }
    catch { storageOK=false; }
    $('shopping-storage').textContent=storageOK?'Nur auf diesem Gerät und in diesem Browser gespeichert. Keine Übertragung an einen Server.':'Der Browser erlaubt keine dauerhafte Speicherung. Die Liste bleibt nur bis zum Neuladen erhalten.';
  }
  function render() {
    const rows=aggregate(entries);
    checked=new Set([...checked].filter(key=>rows.some(row=>signature(row)===key)));
    $('shopping-count').textContent=entries.length;
    $('shopping-empty').hidden=entries.length>0;
    $('shopping-clear').disabled=!entries.length;
    $('shopping-items').replaceChildren(...rows.map(row=>{
      const li=el('li'),label=el('label'),box=el('input');box.type='checkbox';box.checked=checked.has(signature(row));
      box.addEventListener('change',()=>{box.checked?checked.add(signature(row)):checked.delete(signature(row));li.classList.toggle('is-checked',box.checked);persist();});
      li.classList.toggle('is-checked',box.checked);
      const content=el('span');content.append(el('strong',row.name),el('span',row.amount,'shopping-amount'),el('small',row.sources.join('; ')));
      label.append(box,content);li.append(label);return li;
    }));
    $('shopping-recipes').replaceChildren(...entries.map(entry=>{
      const li=el('li'),label=el('label',entry.title),input=el('input');input.type='number';input.min='0.5';input.max='100';input.step='0.5';input.value=entry.factor;input.setAttribute('aria-label',`Rezeptmenge für ${entry.title}`);
      input.addEventListener('change',()=>{const n=Number(input.value);if(!Number.isFinite(n)||n<0.5||n>100||n*2%1){input.value=entry.factor;return;}entry.factor=n;render();persist();});
      label.append(el('small',entry.servings||'1 Rezeptmenge'));const control=el('span',undefined,'shopping-factor');control.append(input,el('span','× Rezept'));
      const remove=el('button','Entfernen','page-button');remove.setAttribute('aria-label',`${entry.title} entfernen`);remove.addEventListener('click',()=>{entries=entries.filter(e=>e.id!==entry.id);render();persist();});
      li.append(label,control,remove);return li;
    }));
    const current=(window.RECIPES||[]).find(r=>`#${encodeURIComponent(r.id)}`===location.hash || `#${r.id}`===location.hash);
    $('add-shopping').hidden=!current;
    $('add-shopping').disabled=!!current&&entries.some(e=>e.id===current.id);
    $('add-shopping').textContent=$('add-shopping').disabled?'Auf der Einkaufsliste':'Auf die Einkaufsliste';
    $('shopping-storage').textContent=storageOK?'Nur auf diesem Gerät und in diesem Browser gespeichert. Keine Übertragung an einen Server.':'Der Browser erlaubt keine dauerhafte Speicherung. Die Liste bleibt nur bis zum Neuladen erhalten.';
  }
  $('add-shopping').addEventListener('click',()=>{
    const recipe=(window.RECIPES||[]).find(r=>`#${encodeURIComponent(r.id)}`===location.hash || `#${r.id}`===location.hash);
    if(!recipe||entries.some(e=>e.id===recipe.id))return;
    entries.push({id:recipe.id,title:recipe.title.replace(/\n/g,' '),servings:recipe.servings,factor:1,ingredients:recipe.ingredients.map(i=>({...i}))});render();persist();
    $('shopping-feedback').textContent=`${recipe.title.replace(/\n/g,' ')} wurde zur Einkaufsliste hinzugefügt.`;
  });
  $('open-shopping').addEventListener('click',()=>{render();$('shopping-dialog').showModal();});
  $('close-shopping').addEventListener('click',()=>$('shopping-dialog').close());
  $('shopping-clear').addEventListener('click',()=>{$('shopping-confirm').hidden=false;$('shopping-confirm-yes').focus();});
  $('shopping-confirm-no').addEventListener('click',()=>{$('shopping-confirm').hidden=true;$('shopping-clear').focus();});
  $('shopping-confirm-yes').addEventListener('click',()=>{entries=[];checked.clear();$('shopping-confirm').hidden=true;render();persist();$('close-shopping').focus();});
  $('shopping-dialog').addEventListener('close',()=>{$('shopping-confirm').hidden=true;});
  window.addEventListener('hashchange',render);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(items=>document.documentElement.style.setProperty('--masthead-height',`${items[0].target.getBoundingClientRect().height}px`)).observe(document.querySelector('.masthead'));
  render();
})();
