const {readFileSync}=require('fs');const vm=require('vm');const assert=require('assert/strict');
const code=readFileSync(require('path').join(__dirname,'../site.js'),'utf8');
const release=JSON.parse(readFileSync(require('path').join(__dirname,'../release.json'),'utf8'));
async function scenario(live,fallback=release){
 const nodes={};for(const id of ['release-version','release-state','release-copy','release-link','release-notes','quick-setup-availability'])nodes[id]={textContent:'fallback',href:''};
 const ctx={document:{getElementById:id=>nodes[id]},window:{fetch:true},fetch:async url=>{const r=url==='release.json'?fallback:live;if(r instanceof Error)throw r;return{ok:true,json:async()=>r};}};
 vm.runInNewContext(code,ctx);await new Promise(r=>setImmediate(r));return nodes;
}
(async()=>{
 let n=await scenario(release);assert.equal(n['release-version'].textContent,'v1.'+release.tag_name.slice(9)+'.0');assert.ok(n['release-copy'].textContent);assert.doesNotMatch(n['release-notes'].textContent,/LinguaFast v1.41.0/);
 const future={...release,tag_name:'android-v9999',body:'LinguaFast v1.9999.0 (build 9999)\n\n• New icons <script>evil()</script>\n\nLinguaFast v1.42.0 (build 42)\n• old',assets:[{name:'LinguaFast_v9999_Update.apk',size:123}]};
 n=await scenario(future);assert.equal(n['release-version'].textContent,'v1.9999.0');assert.equal(n['release-link'].href,'https://github.com/madbit1/linguafast-updates/releases/tag/android-v9999');assert.match(n['release-notes'].textContent,/<script>/);assert.doesNotMatch(n['release-notes'].textContent,/• old/);
 n=await scenario({...future,draft:true});assert.equal(n['release-version'].textContent,'v1.'+release.tag_name.slice(9)+'.0');
 n=await scenario({...future,assets:[]});assert.equal(n['release-version'].textContent,'v1.'+release.tag_name.slice(9)+'.0');
 n=await scenario(new Error('offline'));assert.equal(n['release-version'].textContent,'v1.'+release.tag_name.slice(9)+'.0');
 n=await scenario({...release,tag_name:'android-v41',assets:[{name:'LinguaFast_v41_Update.apk',size:1}]});assert.equal(n['release-version'].textContent,'v1.'+release.tag_name.slice(9)+'.0');
 console.log('PASS website: current/future notes, APK check, drafts rejected, outage fallback, stale release rejection, text-only rendering');
})();
