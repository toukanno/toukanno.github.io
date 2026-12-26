const items=[
['MemoColor Clipboard','Apps','MemoColor','Windows · C# · WPF · SQLite','コピー履歴を最大300件保存し、定型文・高速検索・自動貼り付けでコピペ作業を効率化。Microsoft Storeで無料配信中。','Save up to 300 clipboard entries, find snippets quickly and paste automatically. Free on Microsoft Store.','https://apps.microsoft.com/detail/9P11QXJR3DQ9','memocolor','https://raw.githubusercontent.com/toukanno/MemoColor/main/MemoColor.App/Assets/Wide310x150Logo.png','Microsoft Store'],
['AI Usage Bar','Apps AI','ai-usage-bar','macOS · Electron','ClaudeとCodexの残り利用枠をMacのメニューバーで確認。','Check Claude and Codex quotas from the macOS menu bar.','https://toukanno.github.io/ai-usage-bar/','usage'],
['RainbowMD','Apps','rainbowmd-pages','Electron · Markdown','左で書いて、右で確認。入力と同時にプレビューが更新されるエディタ。','Write Markdown on the left and see the formatted page on the right.','https://landing-tau-woad.vercel.app/','rainbow'],
['ダンジョン人狼','Games AI',null,'React · TypeScript','仲間と焚き火を囲み、誰を信じるか決めよう。灯りが尽きる前に裏切り者を見抜き、最深部へ。','Decide whom to trust around the campfire. Expose the traitors and reach the deepest floor before your torch goes out.','https://dungeon-jinrou.vercel.app/','dungeon'],
['Rhythm Striker ★','Games','rhythm-game-001','TypeScript · Canvas · Web Audio','7レーンの落下型リズムゲーム。キーボードやタッチ操作で遊べます。','A seven-lane rhythm game with keyboard and touch controls.','https://rhythm-game-001.vercel.app/','rhythm'],
['Maze Runner','Games','maze-runner','JavaScript · Canvas','毎回変わる迷路を矢印キーやスワイプで攻略。最短タイムを目指そう。','Race the clock in a new maze on every run. Use arrow keys or swipe.','https://toukanno.github.io/maze-runner/','maze'],
['Video Auto Editor','Apps AI','video-auto-editor-2','React · Electron · FFmpeg','台本作成、画像生成、読み上げ、動画の書き出しからYouTube投稿までを自動化。','Turn a topic into a script, imagery, narration and a finished video for YouTube.','','video'],
['AI UI Kit','Web AI','ai-ui-kit','TypeScript · React','複数のアプリで共通のモデル選択やAPIキー設定を使えるReactコンポーネント集。','Reusable React controls for selecting AI models and managing API keys.','','kit'],
['Werewolf AI','Games AI','werewolf-judgment-ai-web','JavaScript · Vercel','AIの村人たちと議論し、投票で人狼を見つけるブラウザゲーム。','Debate with AI villagers and vote to uncover the werewolf.','https://werewolf-judgment-ai-web.vercel.app/','wolf'],
['AI App Factory','Web AI','ai-app-factory','JavaScript · Node.js','ブラウザ拡張やデスクトップツールなど、AIと一緒に作ったアプリをまとめて管理。','A collection of browser extensions, desktop tools and web utilities built with AI.','','factory'],
['Battle Simulator','Games','pokemon-custom-battle-simulator','JavaScript · Vercel','ポケモンの種族値を変えて、タイプ相性や状態異常が対戦に与える影響を試せます。','Customize base stats and test type matchups and status effects in turn-based battles.','https://pokemon-custom-battle-simulator.vercel.app/','battle'],
['Report Manager','Apps','electron-business-app-template','Electron · TypeScript · SQLite','業務用の帳票管理アプリを作るためのデスクトップ開発テンプレート。','A desktop starter project for building business reporting tools with SQLite.','','report'],
['AI App Ideas','AI Web','ai-app-idea-generator','OpenRouter · GitHub Actions','毎日新しいアプリのアイデアを生成し、Webに公開する仕組み。','An automated workflow that generates and publishes a fresh app idea each day.','https://toukanno.github.io/ai-app-idea-generator/','idea']
];
const $=id=>document.getElementById(id);
let en=false,category='All',expanded=false;
try{en=localStorage.getItem('language')==='en'}catch{}
const labels=[...document.querySelectorAll('[data-en]')];
labels.forEach(el=>el.dataset.ja=el.textContent);
function render(){
 document.documentElement.lang=en?'en':'ja';
 labels.forEach(el=>el.textContent=el.dataset[en?'en':'ja']);
 $('lang').setAttribute('aria-label',en?'日本語に切り替え':'Switch to English');
 const matches=items.filter(p=>category==='All'||p[1].includes(category));
 $('grid').innerHTML=matches.slice(0,expanded?items.length:6).map(([name,type,repo,stack,ja,eng,url,pic,coverUrl,storeName])=>{
 if(en && pic==='dungeon') name='Dungeon Jinrou';
 const code=repo && 'https://github.com/toukanno/'+repo;
 return `<article><a class="cover ${pic}" href="${url||code}" aria-label="${name}"><img src="${coverUrl||`art/${pic}.svg`}" alt="" width="400" height="224"${coverUrl?' style="aspect-ratio:400/224;object-fit:contain;background:#101528"':''}></a>
 <div class="body"><small>${stack}</small><h3><a href="${url||code}">${name} ↗</a></h3>
 <p>${en?eng:ja}</p><div class="go">${url?`<a href="${url}">${storeName?(en?'Get on '+storeName+' (free)':storeName+'（無料）'):type.includes('Games')?(en?'Play':'遊ぶ'):(en?'Website':'サイトを見る')} ↗</a>`:''}${code?`<a href="${code}"><svg><use href="#github"/></svg> GitHub</a>`:''}</div></div></article>`;
 }).join('');
 if(matches.length>6){
 const more=document.createElement('button');
 more.className='more';
 more.textContent=expanded?(en?'Show less ↑':'閉じる ↑'):(en?'Show all projects ↓':'すべての作品を見る ↓');
 more.onclick=()=>{expanded=!expanded;render();if(!expanded)$('projects').scrollIntoView();else $('grid').children[6].querySelector('a').focus({preventScroll:true})};
 $('grid').append(more);
 }
}
for(const name of ['All','Apps','AI','Web','Games']){
 const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',name===category);
 b.onclick=()=>{category=name;expanded=false;for(const el of $('filters').children)el.setAttribute('aria-pressed',el===b);render()};
 $('filters').append(b);
}
$('lang').onclick=()=>{en=!en;render();try{localStorage.setItem('language',en?'en':'ja')}catch{}};
function menu(open){document.querySelector('.links').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open);$('menu').textContent=open?'×':'☰'}
$('menu').onclick=()=>menu($('menu').getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
render();
