// 五个本地交互原型。输入只保留在当前页面，不请求外部接口。
(() => {
  const studios = window.studios = {};
  const find = (root, selector) => root.querySelector(selector);
  function panel(root, title, left, right) {
    root.innerHTML = `<header><b>${title}</b><span>交互原型</span></header>
      <div class="columns"><div>${left}</div><div>${right}</div></div>`;
    return selector => find(root, selector);
  }
  function download(name, text) {
    const anchor = document.createElement('a');
    anchor.href = URL.createObjectURL(new Blob([text], {type: 'text/markdown;charset=utf-8'}));
    anchor.download = name + '.md';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 10000);
  }
  function lines(parent, items) {
    parent.replaceChildren(...items.map(text => {
      const row = document.createElement('p');
      row.className = 'entry';
      row.textContent = text;
      return row;
    }));
  }

  studios.trace = root => {
    const notes = [
      ['01 · 店铺运营','我现在得一张张点下载，十几张图就要点十几次。','一次下载多张图片，打包为一个 ZIP 文件。'],
      ['02 · 视觉设计师','有些是测试废片，别把整页都发给客户。','默认只导出勾选的图片，提交前显示所选数量。'],
      ['03 · 品牌负责人','文件名都叫图片，我还得对着货号重新整理。','允许输入货号，按货号和序号命名文件。'],
      ['04 · 兼职店主','我用手机发单张图，解压反而不方便。','只选一张时直接下载原图，跳过打包。']
    ];
    const q = panel(root, '拾证 / 商品图导出', `<h2>访谈摘录</h2>
      ${notes.map(([who,quote], i) => `<label class="entry choice">
      <input type="checkbox" value="${i}" ${i < 2 ? 'checked':''}><span><small>${who}</small>${quote}</span></label>`).join('')}`,
      `<h2>需求草稿</h2><div aria-live="polite"><strong></strong><div class="rules"></div></div>
      <button class="primary">导出需求草稿</button>`);
    let spec = '';
    function update() {
      const selected = Array.from(root.querySelectorAll(':checked'), input => notes[input.value]);
      const rules = selected.map(([who,,rule]) => `[${who.slice(0,2)}] ${rule}`);
      q('strong').textContent = selected.length ? `${selected.length} 条验收条件` : '请先勾选左侧访谈摘录';
      q('button').disabled = !selected.length;
      lines(q('.rules'), rules);
      spec = ['# 商品图导出 · 需求草稿', '模拟访谈练习', '## 验收条件', ...rules,
        '## 访谈依据', ...selected.map(([who, quote]) => who + '　' + quote)].join('\n\n');
    }
    root.onchange = update;
    q('button').onclick = () => download('拾证-需求草稿',spec);
    update();
  };

  studios.echo = root => {
    const samples = [
      ['抖音','商品图导出太慢，等了半天。'],['小红书','同款换色后，瓶盖的颜色不准。'],
      ['抖音','想批量下载，不想挨张点。'],['小红书','希望保留原包装上的小字，细节别糊。'],
      ['抖音','导出到一半会卡住。'],['小红书','能不能先试用再订阅？'],
      ['抖音','这个价格包含几张图？'],['抖音','希望下载时能自定义文件名。'],
      ['小红书','一次等四张，有点慢。'],['小红书','有没有创作教程？'],
      ['抖音','同一组图光线很自然。'],['小红书','文字细节变形了。']
    ];
    const groups = [
      ['速度与稳定性',/慢|等待|卡|崩|超时|加载|速度/],['画面还原',/颜色|细节|模糊|变形|清晰|失真|色差|还原/],
      ['导出与下载',/导出|下载|保存|打包|批量/],['付费与试用',/价格|钱|贵|付费|订阅|试用|收费/],['其他',/.*/]
    ];
    const q = panel(root,'回声 / 商品图工具口碑',`<label>评论来源<select>
      <option>全部示例</option><option>抖音</option><option>小红书</option><option>粘贴评论</option></select></label>
      <label hidden>每行一条<textarea rows="4" maxlength="20000" placeholder="例如：选了三张，下载有点慢"></textarea></label>
      <div class="bars"></div>`,
      '<h2 aria-live="polite"></h2><div class="quotes"></div>');
    function update() {
      const source = q('select').value;
      const manual = source === '粘贴评论';
      q('textarea').parentElement.hidden = !manual;
      const input = manual ? q('textarea').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean).map(s=>['粘贴',s])
        : samples.filter(([tag]) => source === '全部示例' || tag === source);
      const buckets = groups.map(([topic])=>({topic, rows:[]}));
      for (const [tag,text] of input) {
        buckets[groups.findIndex(([,re])=>re.test(text))].rows.push(tag+' · '+text);
      }
      const sorted = buckets.sort((a,b) => b.rows.length-a.rows.length);
      const buttons = sorted.map(({topic,rows}, i) => {
        const button = document.createElement('button');
        button.disabled = !rows.length;
        button.innerHTML = `<span>${topic}</span><span>${rows.length} / ${input.length}</span>
          <i style="width:${100*rows.length/(input.length||1)}%"></i>`;
        button.onclick = () => {
          buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
          q('h2').textContent = topic+' · '+rows.length+' 条原文';
          lines(q('.quotes'), rows);
        };
        return button;
      });
      q('.bars').replaceChildren(...buttons);
      if (input.length) buttons[0].click();
      else {
        q('h2').textContent = '等待输入评论';
        q('.quotes').replaceChildren();
      }
    }
    q('select').onchange = update;
    q('textarea').oninput = update;
    update();
  };

  studios.relay = root => {
    const channels = ['抖音','小红书','YouTube','Reddit','X'];
    const q = panel(root,'织序 / 调研计划',`<label>调研问题<textarea maxlength="220" rows="3">商家在批量制作商品图时，最容易在哪一步放弃？</textarea></label>
      <h2>调研渠道</h2><div class="picks">${channels.map((s,i)=>`<label><input type="checkbox" ${i<2?'checked':''} value="${s}">${s}</label>`).join('')}</div>
      <label>各渠道样本上限　<output></output><input type="range" min="5" max="100" step="5" value="20"></label>`,
      `<h2>任务预览</h2><strong aria-live="polite"></strong><p class="goal"></p><div class="jobs"></div>
      <p class="footnote">只采用允许使用的公开材料，去除重复内容和个人标识，保留出处与日期。</p>
      <button class="primary">下载调研清单</button>`);
    let doc;
    function update() {
      const question = q('textarea').value.trim();
      const count = +q('input[type=range]').value;
      const selected = Array.from(root.querySelectorAll(':checked'),el=>el.value);
      q('output').textContent = count + ' 条';
      q('.goal').textContent = question;
      q('strong').textContent = !question ? '请填写调研问题' : !selected.length ? '请至少选择一个渠道'
        : `${selected.length} 个渠道 · 最多 ${selected.length*count} 条`;
      const jobs = selected.map((s,i) => `0${i+1}　${s}　最多 ${count} 条`);
      lines(q('.jobs'),jobs);
      q('button').disabled = !question || !selected.length;
      doc = ['# 调研清单',question,q('strong').textContent,...jobs.map(s => '- [ ] '+s),
        q('.footnote').textContent,'## 记录模板','| 渠道 | 来源 | 日期 | 原话摘录 | 遇到的问题 | 反例 |',
        '| --- | --- | --- | --- | --- | --- |','| | | | | | |'].join('\n');
    }
    root.oninput = update;
    q('button').onclick = ()=>download('织序-调研清单',doc);
    update();
  };

  studios.pulse = root => {
    // 预分组的模拟场次，每次推进一段，不接入实际直播。
    const topics = [
      ['续航多久？','单次播放约 7 小时，搭配充电盒约 28 小时，实际时长与音量有关。'],
      ['能同时连两台设备吗？','支持双设备连接，先在设置里打开双设备开关。'],
      ['今天有优惠吗？','请打开商品页领取直播券，最终价格以结算页为准。'],
      ['能戴着跑步吗？','耳机支持日常防汗，请勿浸水，充电前先擦干。']
    ];
    const rounds = [
      [[0,'单次能听多久'],[1,'手机电脑能一起连吗'],[0,'充满电能撑一天吗'],[2,'现在拍有券吗'],[0,'带盒子总续航呢']],
      [[1,'切设备需要断开重连吗'],[3,'跑步出汗没事吧'],[1,'能连两部手机吗'],[0,'刚进来，续航讲过了吗']],
      [[2,'券在哪里领'],[3,'防水等级怎么样'],[2,'到手多少钱'],[2,'下单还要领券吗'],[3,'能戴着游泳吗']]
    ];
    const q = panel(root, '听潮 / 耳机新品场',`<div class="line"><h2></h2><button class="step">下一段弹幕</button></div>
      <div class="inbox"></div>`,
      `<small>主播提词卡 · 示例商品</small><strong aria-live="polite"></strong>
      <div class="quotes"></div><label>建议口播<textarea maxlength="500" rows="3"></textarea></label>
      <button class="primary"></button>`);
    let round=0, current=0;
    const answered = new Map();
    function render() {
      const messages=rounds.slice(0,round+1).flat();
      const grouped=topics.map(([name],i)=>{
        const rows=messages.filter(([id])=>id===i).map(([,msg])=>msg);
        return {i,name,rows,pending:rows.length-(answered.get(i)||0)};
      });
      q('h2').textContent=`第 ${round+1} / 3 段 · ${messages.length} 条`;
      q('.step').textContent=round===2?'从头回放':'下一段弹幕';
      const queue=grouped.filter(t=>t.rows.length).sort((a,b)=>b.pending-a.pending);
      q('.inbox').replaceChildren(...queue.map(({i,name,pending})=>{
        const el=document.createElement('button');
        el.setAttribute('aria-pressed',String(current===i));
        el.textContent=name;
        const badge=document.createElement('span');
        badge.textContent=pending?pending+' 条待答':'已答';
        el.append(badge);
        el.onclick=()=>{current=i; render(); q('.inbox [aria-pressed=true]').focus({preventScroll:true});};
        return el;
      }));
      const card=grouped[current];
      q('strong').textContent=card.name;
      lines(q('.quotes'),card.rows.map((s,i)=>(i<(answered.get(current)||0)?'已答 · ':'')+s));
      q('textarea').value=topics[current][1];
      q('.primary').textContent=card.pending?'标记已答':'撤销已答';
    }
    q('textarea').oninput=e=>{topics[current][1]=e.target.value;};
    q('.step').onclick=()=>{
      round=(round+1)%3;
      if (!round) { answered.clear(); current=0; }
      render();
    };
    q('.primary').onclick=()=>{
      const count=rounds.slice(0,round+1).flat().filter(([id])=>id===current).length;
      if(answered.get(current)===count) answered.delete(current);
      else answered.set(current,count);
      render();
    };
    render();
  };

  studios.tiles = root => {
    const q=panel(root,'造境 / 星图迷宫',`<label>描述关卡<input type="text" maxlength="80" value="普通难度，收集两颗星"></label>
      <div class="line"><button class="generate">生成地图</button><button class="reset">恢复地图</button></div>
      <div class="editor"><h2>选好画笔，点击地图编辑</h2><div class="picks">
        <button data-tool="wall" aria-pressed="true">墙壁</button>
        <button data-tool="star" aria-pressed="false">星星</button>
        <button data-tool="erase" aria-pressed="false">擦除</button>
      </div></div>
      <p class="footnote">从圆点出发，收集所有星星后到达旗帜。试玩时可以按方向键，或点击地图下方的箭头。</p>
      <button class="primary">开始试玩</button>`,
      `<div class="board" aria-label="关卡地图"></div><div class="message" role="status"></div>
      <div class="moves" hidden>${['左','上','下','右'].map((d,i)=>`<button aria-label="向${d}移动">${'←↑↓→'[i]}</button>`).join('')}</div>`);
    const width=8, end=47, directions=[-1,-width,width,1];
    const levels = [
      [10,11,14,18,25,29,36,37],
      [2,5,10,13,15,20,21,25,26,28,33,38,43],
      [1,5,9,11,13,21,23,24,25,27,29,33,35,38,43,44]
    ];
    let walls, stars, remaining, player, turns, playing, tool='wall', initial, difficulty;
    function valid(pos,delta) {
      const n=pos+delta;
      return n>=0 && n<=end && !walls.has(n) &&
        (Math.abs(delta)===width || Math.floor(pos/width)===Math.floor(n/width));
    }
    function connected() {
      const reach=new Set([0]);
      for(const cell of reach) for (const d of directions) if(valid(cell,d)) reach.add(cell+d);
      return [end,...stars].every(pos=>reach.has(pos));
    }
    const cells=Array.from({length:end+1},(_,i)=>{
      const cell=document.createElement('button');
      cell.onclick=()=>{
        if(playing||i===0||i===end) return;
        const toggleOff=(tool==='wall'&&walls.has(i))||(tool==='star'&&stars.has(i));
        walls.delete(i); stars.delete(i);
        if(!toggleOff && tool!=='erase') (tool==='star'?stars:walls).add(i);
        draw();
      };
      q('.board').append(cell);
      return cell;
    });
    function draw(hint='') {
      const starSet=playing?remaining:stars;
      const won=playing && player===end && !remaining.size;
      const ok=playing||connected();
      cells.forEach((cell,i)=>{
        const type=i===player?'player':walls.has(i)?'wall':starSet.has(i)?'star':i===end?'finish':'empty';
        cell.className=type;
        cell.textContent=({star:'★',finish:'⚑',player:'●'})[type]||'';
        cell.setAttribute('aria-label',`${1+Math.floor(i/width)} 行 ${1+i%width} 列 ${({star:'星星',wall:'墙壁',finish:'出口',player:'玩家',empty:'空地'})[type]}`);
        cell.disabled=playing || i===0 || i===end;
      });
      q('.editor').hidden=playing;
      q('.moves').hidden=!playing||won;
      q('.primary').textContent=playing?'返回编辑':'开始试玩';
      q('.primary').disabled=!ok;
      q('.message').textContent=won?`通关！共走了 ${turns} 步，收集 ${stars.size} 颗星。`:
        playing?`${turns} 步 · 还剩 ${remaining.size} 颗星　${hint}`:
        !ok?'有星星或出口无法到达，请移开墙壁。':`${difficulty} · ${stars.size} 颗星 · 路线连通`;
    }
    function reset() {
      walls=new Set(initial.walls); stars=new Set(initial.stars);
      player=turns=0; playing=false; draw();
    }
    function generate() {
      const text=q('input').value;
      const mode=/困难|难关|复杂/.test(text)?2:/简单|容易|入门/.test(text)?0:1;
      difficulty=['简单','普通','困难'][mode];
      const count=text.match(/([1-5一二两三四五])\s*[颗个枚]?\s*星/);
      const n=count?Number(count[1])||({一:1,二:2,两:2,三:3,四:4,五:5})[count[1]]:mode+1;
      initial={walls:levels[mode],stars:[[7,32,19,42,28],[7,40,22,3,30],[40,7,12,31,26]][mode].slice(0,n)};
      reset();
    }
    function move(d) {
      if (!playing || (player===end&&!remaining.size)) return;
      if (!valid(player,d)) return draw('此路不通');
      player+=d; turns++; remaining.delete(player);
      draw(player===end&&remaining.size?'请先收集星星':'');
    }
    root.querySelectorAll('[data-tool]').forEach(btn=>btn.onclick=()=>{
      tool=btn.dataset.tool;
      root.querySelectorAll('[data-tool]').forEach(el=>el.setAttribute('aria-pressed',String(btn===el)));
    });
    q('.generate').onclick=generate;
    q('.reset').onclick=reset;
    q('input').onkeydown=e=>{if(e.key==='Enter') generate();};
    q('.primary').onclick=()=>{
      playing=!playing; player=turns=0; remaining=new Set(stars); draw();
      if(playing) q('.board').scrollIntoView({block:'nearest'});
    };
    root.querySelectorAll('.moves button').forEach((btn,i)=>btn.onclick=()=>move(directions[i]));
    document.addEventListener('keydown',e=>{
      if(!playing || e.target.matches('input,textarea') || e.altKey || e.ctrlKey || e.metaKey) return;
      const index=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].indexOf(e.key);
      if(index!==-1) {e.preventDefault();move(directions[index]);}
    });
    generate();
  };
})();
