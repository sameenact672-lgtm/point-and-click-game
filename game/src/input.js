/* 午夜灯塔：输入处理。点热点、选物品、用物品、组合、密码锁、导航都在这里接线。 */
(function (global) {
  'use strict';

  var D = global.LighthouseData;
  var S = global.LighthouseState;
  var R = global.LighthouseRender;

  var audioCtx = null;
  function blip(kind) {
    var st = S.state;
    if (st.soundOn === false) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      var freq = kind === 'good' ? 880 : kind === 'bad' ? 200 : 620;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + 0.2);
    } catch (e) { /* 没声音也能玩 */ }
  }

  function bump(el) {
    if (!el) return;
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  }

  function findHotspot(id) {
    var def = R.sceneDef();
    for (var i = 0; i < def.hotspots.length; i++) {
      if (def.hotspots[i].id === id) return def.hotspots[i];
    }
    return null;
  }

  /* ---- 物品用在热点上 ---- */
  function useItemOn(itemId, hot) {
    var st = S.state;
    var item = D.ITEMS[itemId];
    /* 油灯点亮大厅 */
    if (hot.id === 'darkHall' || hot.id === 'diary' || hot.id === 'drawer' || hot.id === 'stairs' || hot.id === 'portrait') {
      if (st.scene === 'hall' && !st.hallLit) {
        if (itemId === 'lampFull') {
          st.hallLit = true;
          S.advanceClock();
          R.say('守夜人', '油灯点起来了！暖黄的光漫开，大厅一下子看清了：日记、抽屉，还有上楼的门。');
          blip('good'); R.renderAll(); return;
        }
        if (itemId === 'lamp') {
          R.say('守夜人', '油灯是空的，点不着。先加煤油——码头油桶里有。');
          blip('bad'); return;
        }
      }
    }
    if (hot.id === 'door' && itemId === 'key') { unlockDoor(); return; }
    if (hot.id === 'generator' && itemId === 'gear') { installGear(); return; }
    if (hot.id === 'lensMount' && itemId === 'lens') { installLens(); return; }
    if (hot.id === 'wick' && itemId === 'match') { lightLamp(); return; }
    /* 第 10 轮：4 句专属近似台词（差一点用对地方的方向句）；火柴点未装透镜的灯芯走 lightLamp 里已有的专属句 */
    if (hot.id === 'lensMount' && itemId === 'gear') { R.say('守夜人', '齿轮是给发电机咬合的，灯座上没有它咬的齿口。'); blip('bad'); return; }
    if (hot.id === 'generator' && itemId === 'lens') { R.say('守夜人', '透镜是灯室的眼睛，装在发电机上，它可看不见海。'); blip('bad'); return; }
    if (hot.id === 'wick' && itemId === 'oil') { R.say('守夜人', '煤油得先倒进油灯里，干灯芯直接浇油，只会冒烟点不着。'); blip('bad'); return; }
    R.say('守夜人', '把「' + item.name + '」用在「' + hot.label + '」上，没什么反应。换个地方试试。');
    blip('bad');
  }

  function unlockDoor() {
    var st = S.state;
    if (st.doorUnlocked) { R.say('守夜人', '门已经开了，进去吧。'); return; }
    st.doorUnlocked = true;
    st.unlockedScene = Math.max(st.unlockedScene, 1);
    S.removeItem('key');
    S.advanceClock();
    R.say('守夜人', '咔哒——钥匙转开了！铁门吱呀一声让开一条缝，塔里的暖气扑出来。');
    blip('good'); R.renderAll();
  }

  function installGear() {
    var st = S.state;
    if (st.gearInstalled) { R.say('守夜人', '齿轮已经装好了。'); return; }
    st.gearInstalled = true;
    S.removeItem('gear');
    S.advanceClock();
    R.say('守夜人', '齿轮严丝合缝地卡进槽里。发电机像打了个哈欠，等着人拉它一把。');
    blip('good'); R.renderAll();
  }

  function installLens() {
    var st = S.state;
    if (st.lensInstalled) { R.say('守夜人', '透镜装好了，擦得发亮。'); return; }
    st.lensInstalled = true;
    S.removeItem('lens');
    S.advanceClock();
    R.say('守夜人', '透镜稳稳卡进座里。月光穿过它，在地上投出一块亮斑——就差点火了。');
    blip('good'); R.renderAll();
  }

  function lightLamp() {
    var st = S.state;
    if (st.won) return;
    if (!st.lensInstalled) { R.say('守夜人', '先装透镜，不然光聚不起来，白白烧了火柴。'); blip('bad'); return; }
    if (!st.powerOn) { R.say('守夜人', '发电机还没修好，灯室没通电，点了也亮不久。'); blip('bad'); return; }
    st.lampLit = true;
    st.won = true;
    S.advanceClock();
    R.say('守夜人', '火柴划亮了——灯芯“噗”地着了，光一下子满了整个灯室！');
    blip('good');
    R.renderAll();
    R.showWin();
  }

  /* ---- 热点默认动作（没选中物品时点它） ---- */
  function actHotspot(hot, el) {
    var st = S.state;
    st.clicks += 1;
    bump(el);
    if (st.selectedItem) {
      var itemId = st.selectedItem;
      st.selectedItem = null;
      R.renderInventory();
      useItemOn(itemId, hot);
      return;
    }
    switch (hot.act) {
      case 'lightHall':
        if (S.hasItem('lampFull')) {
          st.hallLit = true;
          S.advanceClock();
          R.say('守夜人', '油灯点起来了！暖黄的光漫开，大厅一下子看清了：日记、抽屉，还有上楼的门。');
          blip('good');
        } else if (S.hasItem('lamp')) {
          R.say('守夜人', '油灯是空的，点不着。先加煤油——码头油桶里有，点油灯再点煤油就能合起来。');
          blip('bad');
        } else {
          R.say('守夜人', '太黑了，什么都看不见。得先找盏灯。');
          blip('bad');
        }
        break;
      case 'crate':
        if (!st.crateOpened) {
          st.crateOpened = true;
          st.hasKey = true;
          S.addItem('key');
          S.advanceClock();
          R.say('守夜人', '木箱里躺着一把铁钥匙，上面刻着一座小灯塔。就是它了。');
          blip('good');
        } else {
          R.say('守夜人', '木箱空了，只剩几根干稻草。');
          blip('click');
        }
        break;
      case 'oilBarrel':
        if (!st.barrelTaken) {
          st.barrelTaken = true;
          S.addItem('oil');
          R.say('守夜人', '接了小半罐煤油。油灯正饿着呢。');
          blip('good');
        } else {
          R.say('守夜人', '油桶空了。');
          blip('click');
        }
        break;
      case 'door':
        if (!st.hasKey && !st.doorUnlocked) {
          R.say('守夜人', '锁着，纹丝不动。钥匙多半还在码头上——木箱值得翻一翻。');
          blip('bad');
        } else if (!st.doorUnlocked) {
          unlockDoor();
        } else {
          R.say('守夜人', '门开着，塔里等着你呢。');
          blip('click');
        }
        break;
      case 'diary':
        if (!st.diaryRead) {
          st.diaryRead = true;
          R.say('守夜人', '日记写着：“灯塔落成那年是 1897，抽屉密码就用这个，谁也忘不了。”记下了：1897。');
          blip('good');
        } else {
          R.say('守夜人', '日记上写着：抽屉密码是灯塔建成的年份，1897。');
          blip('click');
        }
        break;
      case 'drawer':
        if (!st.drawerOpen) {
          R.openKeypad();
          R.say('守夜人', '密码锁，四个数字。日记里应该写着答案。');
          blip('click');
        } else {
          R.say('守夜人', '抽屉开着，里面空了。');
          blip('click');
        }
        break;
      case 'stairs':
        if (!st.drawerOpen) {
          R.say('守夜人', '上楼的门虚掩着，可我现在上去也没用——先把抽屉打开，拿到里面的东西。');
          blip('bad');
        } else {
          st.unlockedScene = Math.max(st.unlockedScene, 2);
          S.advanceClock();
          R.say('守夜人', '齿轮在手，该上楼了。机械室的门在等我。');
          blip('good');
        }
        break;
      case 'cabinet':
        if (!st.cabinetOpened) {
          st.cabinetOpened = true;
          st.hasLens = true;
          S.addItem('lens');
          R.say('守夜人', '工具柜里有一块备用的大透镜，用油布包得好好的。灯室正缺它。');
          blip('good');
        } else {
          R.say('守夜人', '工具柜里只剩扳手和油布了。');
          blip('click');
        }
        break;
      case 'generator':
        if (!st.gearInstalled) {
          if (S.hasItem('gear')) installGear();
          else {
            R.say('守夜人', '齿轮槽空着，机器转不起来。得找个齿轮——抽屉里那个黄铜的。');
            blip('bad');
          }
        } else if (!st.powerOn) {
          st.powerOn = true;
          S.advanceClock();
          R.say('守夜人', '拉杆拉下来了！发电机咳了两声，转起来了——灯亮了，仪表盘的指针爬上去了。');
          blip('good');
        } else {
          R.say('守夜人', '发电机转得正欢，电稳稳地送往塔顶。');
          blip('click');
        }
        break;
      case 'lampDoor':
        if (!st.powerOn) {
          R.say('守夜人', '门后一片黑，也没电。先把发电机修好，拉上闸。');
          blip('bad');
        } else {
          st.unlockedScene = Math.max(st.unlockedScene, 3);
          S.advanceClock();
          R.say('守夜人', '灯室的门开了。风从塔顶灌下来，带着海的味道。');
          blip('good');
        }
        break;
      case 'lensMount':
        if (!st.lensInstalled) {
          if (S.hasItem('lens')) installLens();
          else {
            R.say('守夜人', '透镜座空着，没有它，光聚不起来。工具柜里有一块备用的。');
            blip('bad');
          }
        } else {
          R.say('守夜人', '透镜装好了，擦得发亮。');
          blip('click');
        }
        break;
      case 'wick':
        if (!st.lensInstalled) {
          R.say('守夜人', '灯芯冷冰冰的。先把透镜装上，再点火。');
          blip('bad');
        } else {
          lightLamp();
        }
        break;
      default: /* flavor */
        R.say('守夜人', hot.line);
        blip('click');
        break;
    }
    R.renderAll();
  }

  /* ---- 物品栏：选中、组合 ---- */
  function clickItem(itemId) {
    var st = S.state;
    /* 点击口径（第 5 轮与 muse 定准）：只计场景热点点击和物品组合，单纯选中物品不计 */
    if (st.selectedItem === itemId) {
      st.selectedItem = null;
      R.renderInventory();
      return;
    }
    if (st.selectedItem) {
      st.clicks += 1;
      var first = st.selectedItem;
      var second = itemId;
      st.selectedItem = null;
      var combo = null;
      for (var i = 0; i < D.COMBINATIONS.length; i++) {
        var c = D.COMBINATIONS[i];
        if ((c.a === first && c.b === second) || (c.a === second && c.b === first)) { combo = c; break; }
      }
      if (combo) {
        S.removeItem(combo.a);
        S.removeItem(combo.b);
        S.addItem(combo.result);
        R.say('守夜人', combo.line);
        blip('good');
      } else {
        R.say('守夜人', '「' + D.ITEMS[first].name + '」和「' + D.ITEMS[second].name + '」合不到一块儿。');
        blip('bad');
      }
      R.renderInventory();
      return;
    }
    st.selectedItem = itemId;
    R.say('守夜人', '拿起「' + D.ITEMS[itemId].name + '」：' + D.ITEMS[itemId].desc);
    blip('click');
    R.renderInventory();
  }

  /* ---- 场景切换 ---- */
  var sceneSwitching = false;
  function goScene(index) {
    var st = S.state;
    /* 第 7 轮：切换中防连点，连点不再跳场景 */
    if (sceneSwitching) return;
    if (index < 0 || index > st.unlockedScene || index >= D.SCENES.length) return;
    sceneSwitching = true;
    /* 第 6 轮：场景切换先淡出再淡入 */
    var stage = document.getElementById('stage');
    stage.classList.add('scene-leaving');
    setTimeout(function () {
      st.sceneIndex = index;
      st.scene = D.SCENES[index].id;
      st.selectedItem = null;
      R.renderAll();
      R.say('守夜人', D.SCENES[index].intro);
      blip('click');
      stage.classList.remove('scene-leaving');
      /* 第 8 轮：锁延到淡入结束（再 450ms），淡入期间连点也不跳场景 */
      setTimeout(function () { sceneSwitching = false; }, 450);
    }, 180);
  }

  /* ---- 接线 ---- */
  /* 第 6 轮：同场景 30 秒无进展，守夜人按钮闪一下并主动给提示 */
  var lastProgressSig = null;
  var lastProgressAt = Date.now();
  function progressSig() {
    var st = S.state;
    return [st.scene, st.minutes, st.inventory.join(','), st.hasKey, st.doorUnlocked,
      st.hallLit, st.diaryRead, st.drawerOpen, st.hasGear, st.gearInstalled, st.powerOn,
      st.hasLens, st.lensInstalled, st.lampLit, st.won].join('|');
  }
  function startIdleWatcher() {
    lastProgressSig = progressSig();
    lastProgressAt = Date.now();
    setInterval(function () {
      var st = S.state;
      if (st.won) return;
      var sig = progressSig();
      if (sig !== lastProgressSig) {
        lastProgressSig = sig;
        lastProgressAt = Date.now();
        return;
      }
      /* 第 8 轮（新清单）：90 秒无进展只闪守夜人按钮，不自动出文字 */
      if (Date.now() - lastProgressAt >= 90000) {
        lastProgressAt = Date.now();
        var kb = document.getElementById('keeperBtn');
        kb.classList.add('hint-flash');
        setTimeout(function () { kb.classList.remove('hint-flash'); }, 2600);
      }
    }, 1000);
  }

  function hideMoreHint() {
    var mb = document.getElementById('moreHintBtn');
    if (mb) mb.hidden = true;
  }
  function bindEvents() {
    startIdleWatcher();
    document.getElementById('startBtn').addEventListener('click', function () {
      var so = document.getElementById('startOverlay');
      if (so) {
        so.classList.add('leaving');
        setTimeout(function () { so.hidden = true; }, 650);
      }
      R.say('守夜人', D.SCENES[0].intro);
      blip('click');
      /* 第 10 轮：教学位——开场白后船的热点闪两下，守夜人点名第一步 */
      setTimeout(function () {
        var st = S.state;
        if (st.scene !== 'dock' || st.crateOpened || st.won) return;
        var ship = document.querySelector('[data-hotspot="ship"]');
        if (ship) {
          ship.classList.add('teach');
          setTimeout(function () { ship.classList.remove('teach'); }, 1900);
        }
        R.say('守夜人', '先看看那艘船，它在等光。');
      }, 2400);
    });
    document.getElementById('hotspots').addEventListener('click', function (e) {
      var t = e.target.closest('.hotspot');
      if (!t) return;
      hideMoreHint();
      var hot = findHotspot(t.dataset.hotspot);
      if (hot) actHotspot(hot, t);
    });
    document.getElementById('invSlots').addEventListener('click', function (e) {
      var t = e.target.closest('.inv-slot.filled');
      if (!t) return;
      hideMoreHint();
      clickItem(t.dataset.item);
    });
    document.getElementById('keeperBtn').addEventListener('click', function () {
      var st = S.state;
      /* 第 6 轮口径：点守夜人问提示不计点击数 */
      /* 第 8 轮（新清单）：分级提示——第一次给方向，并亮出「再具体一点」；点了才给具体做法 */
      R.say('守夜人', D.keeperHint(st));
      var mb = document.getElementById('moreHintBtn');
      if (mb) mb.hidden = false;
      blip('click');
    });
    document.getElementById('moreHintBtn').addEventListener('click', function () {
      R.say('守夜人', D.keeperHint2(S.state));
      this.hidden = true;
      blip('click');
    });
    document.getElementById('backBtn').addEventListener('click', function () {
      goScene(S.state.sceneIndex - 1);
    });
    document.getElementById('nextBtn').addEventListener('click', function () {
      goScene(S.state.sceneIndex + 1);
    });
    document.getElementById('restartBtn').addEventListener('click', function () {
      S.resetGame();
      R.hideWin();
      R.closeKeypad();
      R.renderAll();
      R.say('守夜人', D.SCENES[0].intro);
      blip('click');
    });
    document.getElementById('playAgainBtn').addEventListener('click', function () {
      S.resetGame();
      R.hideWin();
      R.renderAll();
      R.say('守夜人', D.SCENES[0].intro);
      blip('good');
    });
    document.getElementById('soundBtn').addEventListener('click', function () {
      var st = S.state;
      st.soundOn = st.soundOn === false ? true : false;
      this.textContent = st.soundOn ? '音效：开' : '音效：关';
      this.setAttribute('aria-pressed', String(st.soundOn));
      if (st.soundOn) blip('click');
    });
    /* 密码锁 */
    var keys = document.getElementById('keypadKeys');
    for (var d = 1; d <= 9; d++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = String(d);
      b.dataset.digit = String(d);
      keys.appendChild(b);
    }
    var zero = document.createElement('button');
    zero.type = 'button'; zero.textContent = '0'; zero.dataset.digit = '0';
    keys.appendChild(zero);
    keys.addEventListener('click', function (e) {
      var t = e.target.closest('button[data-digit]');
      if (!t) return;
      R.keypadPress(t.dataset.digit);
      blip('click');
    });
    document.getElementById('keypadClear').addEventListener('click', function () { R.keypadClear(); });
    document.getElementById('keypadClose').addEventListener('click', function () { R.closeKeypad(); blip('click'); });
    document.getElementById('keypadOk').addEventListener('click', function () {
      if (R.keypadSubmit()) {
        var st = S.state;
        st.drawerOpen = true;
        st.hasGear = true;
        S.addItem('gear');
        S.advanceClock();
        R.closeKeypad();
        R.say('守夜人', '锁开了！抽屉里躺着一个黄铜齿轮，沉甸甸的——发电机正缺它。');
        blip('good');
        R.renderAll();
      } else {
        blip('bad');
      }
    });
    /* 键盘：Esc 关密码锁，数字键 1-6 选物品 */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { R.closeKeypad(); return; }
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= 6) {
        var id = S.state.inventory[n - 1];
        if (id) clickItem(id);
      }
    });
  }

  global.LighthouseInput = {
    bindEvents: bindEvents,
    actHotspot: actHotspot,
    clickItem: clickItem,
    goScene: goScene,
    blip: blip
  };
})(window);
