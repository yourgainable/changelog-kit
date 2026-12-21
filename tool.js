'use strict';
const $=id=>document.getElementById(id);
function notes(text,version){
 const groups={'Breaking changes':[],Features:[],Fixes:[],Performance:[],Documentation:[],Maintenance:[],Other:[]};
 const kinds={feat:'Features',fix:'Fixes',perf:'Performance',docs:'Documentation',chore:'Maintenance',test:'Maintenance',ci:'Maintenance',build:'Maintenance',style:'Maintenance',refactor:'Maintenance'};
 const seen=new Set();let skipped=0;
 const md=s=>s.replace(/[\\`*_<>\[\]~|]/g,'\\$&');
 for(const row of text.split(/\r?\n/)){
  const line=row.trim().replace(/^[-*]\s+/,'').replace(/^[0-9a-f]{7,40}\s+/i,'').trim();
  if(!line)continue;
  if(seen.has(line)||/^Merge (pull request|branch|remote-tracking branch)\b/.test(line)){skipped++;continue}
  seen.add(line);
  const parts=line.match(/^([a-z]+|BREAKING CHANGE)(?:\(([^)]+)\))?(!)?:\s+(.+)$/i);
  if(!parts){groups.Other.push(md(line));continue}
  const [,type,scope,breaking,title]=parts;
  const key=breaking||type.toLowerCase()==='breaking change'?'Breaking changes':kinds[type.toLowerCase()]||'Other';
  groups[key].push((scope?'**'+md(scope)+'** — ':'')+md(title));
 }
 const blocks=['# '+md(version.trim()||'Unreleased')];
 for(const [name,rows] of Object.entries(groups))if(rows.length)blocks.push('## '+name+'\n\n'+rows.map(s=>'- '+s).join('\n'));
 return {text:seen.size?blocks.join('\n\n')+'\n':'',count:seen.size,skipped};
}
function init(){
 const message=s=>$('status').textContent=s;
 const generate=()=>{
  const result=notes($('input').value,$('version').value);
  $('output').value=result.text;
  message(result.count?result.count+' changes included · '+result.skipped+' skipped':'Add at least one non-merge commit subject.');
 };
 $('sample').onclick=()=>{if(($('input').value||$('output').value)&&!confirm('Replace the current text with an example?'))return;
 $('input').value='a4b39ac feat(export): download JSON reports\n102abfe fix: preserve Unicode filenames\nfeat(api)!: rename the date field\ndocs: add quick start\nfix: preserve Unicode filenames\nMerge pull request #12 from demo/main';generate()};
 $('clear').onclick=()=>{if(($('input').value||$('output').value)&&!confirm('Clear the current messages and notes?'))return;$('input').value='';$('output').value='';message('')};
 $('make').onclick=generate;
 $('copy').onclick=async()=>{if(!$('output').value)return message('Generate notes first.');
 try{await navigator.clipboard.writeText($('output').value);message('Markdown copied.')}catch{$('output').select();message('Text selected. Use your keyboard to copy it.')}};
 $('save').onclick=()=>{if(!$('output').value)return message('Generate notes first.');
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([$('output').value],{type:'text/markdown;charset=utf-8'}));
 link.download='changelog-'+($('version').value.replace(/[^a-zA-Z0-9.-]/g,'-')||'unreleased')+'.md';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),15000)};
}
if(typeof module!=='undefined')module.exports={notes};else init();
