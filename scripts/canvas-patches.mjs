import fs from 'node:fs';
const catalog=JSON.parse(fs.readFileSync(new URL('../src/catalog.json',import.meta.url),'utf8'));
const root=new URL('../canvas/',import.meta.url);
const ix=process.argv.indexOf('--base');
const base=ix>=0?process.argv[ix+1]:null;
if(base){const url=new URL(base);if(url.protocol!=='https:'||url.username||url.password)throw Error('Use the approved HTTPS Toolkit address.');}
const manifest=[];
for(const c of catalog.courses){for(const m of c.modules){
  let href='{{APPROVED_TOOLKIT_BASE_URL}}?course='+c.id+'&module='+m.id;
  if(base){const url=new URL(base);url.searchParams.set('course',c.id);url.searchParams.set('module',m.id);href=url.href;}
  const id=c.id+'-'+m.id;
  const html=`<section style="background:#EEE8F5;padding:18px;border-radius:8px;margin:22px 0;" aria-label="Toolkit planning workspace"><h3 style="color:#34204F;">Develop this resource in your Toolkit</h3><p><a style="color:#4F2D7F;text-decoration:underline;" href="${href.replaceAll('&','&amp;')}" target="_blank" rel="noopener">Open the ${m.title.replaceAll('&','&amp;')} interactive workspace</a>.</p><p>Use the prompts to develop the work you already began. Review the complete resource and include all materials required below. ${c.submission}</p>${m.wise?'<p>The WISE video-lab tab provides planning prompts and a text alternative. Reuse useful notes in this resource; no separate lab upload is required.</p>':''}<p>Browser drafts stay on this device. Download a portable draft for reopening. Choose the Word-compatible document or Print / Save as PDF to prepare the artifact. If you use the university Apps Script version, Drive saving is a separate action; it does not submit to Canvas.</p></section>`;
  fs.writeFileSync(new URL(id+'.html',root),html+'\n');manifest.push({course:c.id,module:m.id,title:m.title,assignment:m.assignment,snippet:id+'.html',status:base?'Ready for instructor link review; not applied':'Prepared; final hosted address pending'});
}}
fs.writeFileSync(new URL('assignment-link-manifest.json',root),JSON.stringify(manifest,null,2)+'\n');
console.log(`Prepared ${manifest.length} assignment integration sections. No Canvas writes performed.`);
