const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
const modelSource = html.match(/<script id="model">([\s\S]*?)<\/script>/)[1];
const create = vm.runInNewContext(modelSource + '\ncreateBusyMarsModel');
test('P01: initial example has all required content', () => {
  const m=create(); assert.equal(Object.keys(m.errors()).length,0);
  assert.equal(m.snapshot().sample,true);
});
test('P02/P03: text, image, logo, and alt description survive all layout and size changes', () => {
 const m=create();
 for(const [key,value] of Object.entries({title:'Ein sehr langer Titel / 전시 제목',sender:'Test Studio',date:'14. Mai · 19:30',place:'Berlin'})) assert.equal(m.set(key,value),true);
 m.setMedia('image','blob:image');m.set('alt','Abstraktes Werk');m.setMedia('logo','blob:logo');m.set('geometry',false);
 const original=m.snapshot();
 for(const layout of ['minimal','editorial','image']){
   assert.equal(m.set('layout',layout),true);
   for(const device of ['mobile','desktop']){
     m.set('device',device);const s=m.snapshot();
     for(const key of ['title','sender','date','place','image','logo','alt','geometry']) assert.equal(s[key],original[key]);
   }
 }
});
test('P05: empty and whitespace values are rejected and correction preserves other values', () => {
 const m=create();m.set('title','  ');m.set('date','');m.set('place','');m.set('sender','');
 assert.equal(Object.keys(m.errors()).sort().join(','),'date,place,sender,title');
 m.set('title','Neuer Titel'); assert.equal(m.errors().title,undefined);assert.equal(m.errors().place,'Bitte ergänzen.');
});
test('image description is required for uploaded artwork and cleared upon replacement/removal', () => {
 const m=create();m.setMedia('image','blob:first');assert.ok(m.errors().alt);m.set('alt','Werk');assert.equal(m.errors().alt,undefined);
 m.setMedia('image','blob:second');assert.ok(m.errors().alt);m.setMedia('image',null);assert.equal(m.errors().alt,undefined);assert.equal(m.snapshot().sample,false);
});
test('invalid values and prototype pollution keys are ignored', () => {
 const m=create();assert.equal(m.set('layout','unknown'),false);assert.equal(m.set('__proto__','x'),false);assert.equal(m.setMedia('other','blob:x'),false);assert.equal(m.snapshot().layout,'editorial');
});
test('both inline scripts parse, UI is offline and unique IDs are present', () => {
 assert.equal(scripts.length,2);for(const script of scripts)new vm.Script(script[1]);
 assert.equal(/https?:\/\/|fetch\(|XMLHttpRequest|WebSocket/.test(html),false);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
 for(const id of ['paper','review','event','image-file','logo-file','status','alt','paper-err-title','paper-err-date','paper-err-place','paper-err-sender','panel-toggle','content-panel','zoom-fit','zoom-in','zoom-out','geometry-toggle'])assert.ok(ids.includes(id));
 assert.equal(/<select[\s>]/.test(html),false);
 assert.match(html,/data-event-choice="opening"/);
 assert.match(html,/aria-label="Bild entfernen"/);
 assert.match(html,/aria-label="Logo entfernen"/);
});
