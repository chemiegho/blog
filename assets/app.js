const seeded = [{slug:'why-local-first',title:'로컬 퍼스트로 기록하기',date:'2026.12.04',summary:'외부 서비스에 기대지 않고, 내가 소유한 파일로 오래 남기는 글쓰기 시스템.',file:'posts/why-local-first.html'},{slug:'small-systems',title:'작은 시스템의 힘',date:'2026.11.19',summary:'복잡한 도구보다 지속 가능한 습관이 더 강할 때가 있다.',file:'posts/small-systems.html'}];
const custom = JSON.parse(localStorage.getItem('archive.posts') || '[]');
function renderPosts(manifest){
  const posts=[...custom,...(manifest?.length?manifest:seeded)].filter((p,i,a)=>a.findIndex(x=>x.slug===p.slug)===i);
  document.getElementById('note-count').textContent=`${posts.length} NOTES`;
  document.getElementById('notes').innerHTML=posts.map(p=>`<a class="note-card" href="${p.file}"><span class="meta">${p.date} · NOTE</span><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.summary||'')}</p><span class="read">READ NOTE →</span></a>`).join('');
}
fetch('posts/index.json').then(r=>r.ok?r.json():Promise.reject()).then(renderPosts).catch(()=>renderPosts());
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]))}
