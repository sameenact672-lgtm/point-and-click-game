/* 午夜灯塔：故事数据。场景、物品、热点、台词、谜题链都写在这里，逻辑在别的文件。 */
(function (global) {
  'use strict';

  /* 灯塔建成的年份，也是抽屉密码 */
  var DRAWER_CODE = '1897';
  var DAWN_MINUTES = 5 * 60; /* 天亮是 05:00，游戏从 00:00 开始 */

  var ITEMS = {
    lamp:   { id: 'lamp',   name: '油灯',   icon: '🏮', desc: '守夜人的油灯，灯芯还在，就是没油了。' },
    lampFull: { id: 'lampFull', name: '油灯（满油）', icon: '🏮', desc: '加满了煤油，随时能点亮。' },
    match:  { id: 'match',  name: '火柴',   icon: '🕯️', desc: '一盒火柴，擦一下就能生火。' },
    oil:    { id: 'oil',    name: '煤油',   icon: '🛢️', desc: '一小罐煤油，灯和机器都用得上。' },
    key:    { id: 'key',    name: '铁钥匙', icon: '🗝️', desc: '沉甸甸的铁钥匙，上面刻着一座小灯塔。' },
    gear:   { id: 'gear',   name: '齿轮',   icon: '⚙️', desc: '黄铜齿轮，边缘还带着机油味。' },
    lens:   { id: 'lens',   name: '透镜',   icon: '🔍', desc: '灯室的大透镜，擦亮了能把光送到很远。' }
  };

  /* 物品 + 物品的组合 */
  var COMBINATIONS = [
    { a: 'oil', b: 'lamp', result: 'lampFull', line: '煤油咕嘟咕嘟倒进油灯。好了，这下能亮了。' },
    { a: 'lamp', b: 'oil', result: 'lampFull', line: '煤油咕嘟咕嘟倒进油灯。好了，这下能亮了。' }
  ];

  /* 每个场景：名字、任务提示、热点。x/y 是舞台百分比坐标。 */
  var SCENES = [
    {
      id: 'dock', name: '码头 · 灯塔外', art: 'dock',
      keeper: { x: 47, y: 76 },
      task: '在码头找找进塔的办法：箱子、油桶都值得翻一翻',
      intro: '午夜了，灯塔熄了。船还在海上等光——天亮前，我得把它点亮。',
      hotspots: [
        { id: 'crate', label: '木箱', icon: '📦', x: 16, y: 80,
          line: '木箱半掩着，里面有东西。',
          act: 'crate' },
        { id: 'oilBarrel', label: '油桶', icon: '🛢️', x: 36, y: 82,
          line: '油桶还剩小半桶煤油，正好给灯用。',
          act: 'oilBarrel' },
        { id: 'door', label: '铁门', icon: '🚪', x: 71, y: 70,
          line: '铁门锁着，钥匙孔里有海风的咸味。',
          act: 'door' },
        { id: 'ship', label: '海上的船', icon: '⛵', x: 14, y: 60,
          line: '一艘船在雾里打转，桅灯一闪一闪，像在问：灯呢？',
          act: 'flavor' }
      ]
    },
    {
      id: 'hall', name: '一层 · 大厅', art: 'hall',
      keeper: { x: 47, y: 66 },
      task: '大厅黑着灯：先把油灯点起来，再找抽屉和楼上的路',
      intro: '塔里比外面还黑。没有光，我什么都看不见。',
      hotspots: [
        { id: 'darkHall', label: '点亮油灯', icon: '🏮', x: 50, y: 55,
          line: '黑着灯的大厅，伸手不见五指。',
          act: 'lightHall' },
        { id: 'diary', label: '日记本', icon: '📖', x: 28, y: 62,
          line: '桌上摊着守夜人的日记。', needsLit: true,
          act: 'diary' },
        { id: 'drawer', label: '抽屉', icon: '🗄️', x: 63, y: 66,
          line: '抽屉上了密码锁，四个数字。', needsLit: true,
          act: 'drawer' },
        { id: 'stairs', label: '上楼的门', icon: '🪜', x: 88, y: 50,
          line: '楼梯门通向机械室，门轴轻轻响了一声。', needsLit: true,
          act: 'stairs' },
        { id: 'portrait', label: '老照片', icon: '🖼️', x: 50, y: 34,
          line: '墙上的老照片：1897 年，灯塔落成那天，全村人都站在塔下笑。', needsLit: true,
          act: 'flavor' },
        { id: 'wallClock', label: '挂钟', icon: '🕰️', x: 11, y: 29,
          line: '挂钟停在十二点零五分——灯灭的那一刻，它就停在那儿了。', needsLit: true,
          act: 'flavor' }
      ]
    },
    {
      id: 'machine', name: '二层 · 机械室', art: 'machine',
      keeper: { x: 30, y: 66 },
      task: '发电机缺了个齿轮：装上它，再拉闸送电',
      intro: '机械室里一股机油味。发电机张着嘴，像在等一颗齿轮。',
      hotspots: [
        { id: 'cabinet', label: '工具柜', icon: '🧰', x: 18, y: 64,
          line: '工具柜里整整齐齐，扳手、油布，还有一件东西在反光。',
          act: 'cabinet' },
        { id: 'generator', label: '发电机', icon: '⚙️', x: 52, y: 56,
          line: '发电机锈住了，齿轮槽空着，拉杆也垂着。',
          act: 'generator' },
        { id: 'gauge', label: '仪表盘', icon: '🎛️', x: 85, y: 34,
          line: '仪表盘的指针停在零上。没电，什么都动不了。',
          act: 'flavor' },
        { id: 'poster', label: '旧海报', icon: '📜', x: 35, y: 28,
          line: '墙上贴着张旧海报，是守塔人守则：「灯灭之时，人不离塔。」字都褪色了，话还管用。',
          act: 'flavor' },
        { id: 'lampDoor', label: '灯室的门', icon: '🚪', x: 89, y: 67,
          line: '这扇门通向灯室，门后就是塔顶。',
          act: 'lampDoor' }
      ]
    },
    {
      id: 'lampRoom', name: '塔顶 · 灯室', art: 'lampRoom',
      keeper: { x: 22, y: 68 },
      task: '最后一步：装上透镜，用火柴点亮灯芯',
      intro: '塔顶的风很大。灯座空着，透镜还没装，灯芯还冷着。',
      hotspots: [
        { id: 'lensMount', label: '透镜座', icon: '🔍', x: 50, y: 42,
          line: '透镜座空着，没有它，光聚不起来。',
          act: 'lensMount' },
        { id: 'wick', label: '灯芯', icon: '🕯️', x: 50, y: 55,
          line: '灯芯冷冰冰的，等着一星火。',
          act: 'wick' },
        { id: 'seaView', label: '窗外的海', icon: '🌊', x: 84, y: 72,
          line: '从塔顶望出去，整片海都是黑的，只有那艘船的桅灯还在闪。',
          act: 'flavor' }
      ]
    }
  ];

  /* 守夜人点一下说什么：按进度给提示，他记得你做到哪了 */
  function keeperHint(state) {
    if (state.won) return '灯亮了，海也亮了。今晚可以睡个好觉了。';
    if (state.scene === 'lampRoom') {
      if (!state.lensInstalled) return '透镜还没装。回机械室的工具柜找找，我记得有一块备用的。';
      return '透镜装好了！就差一星火——火柴，擦一下，点灯芯。';
    }
    if (state.scene === 'machine') {
      if (!state.gearInstalled) return '发电机缺个齿轮。抽屉里那个黄铜的，就是它。';
      if (!state.powerOn) return '齿轮装好了，拉杆拉下来，电就来了。';
      return '电来了！灯室的门开了，上去吧，塔顶等着你。';
    }
    if (state.scene === 'hall') {
      if (!state.hallLit) return '黑灯瞎火的，什么也干不了。油灯加满油，点起来再说。';
      if (!state.drawerOpen) return '抽屉有密码锁。日记里写着灯塔建成的年份，翻翻看。';
      return '齿轮到手了。机械室在楼上，门开了，去吧。';
    }
    if (!state.hasKey) return '铁门锁着，钥匙多半在木箱里。码头上再翻翻。';
    if (!state.doorUnlocked) return '钥匙有了？开铁门，进塔。';
    return '进塔吧。大厅黑着，记得先把油灯点起来。';
  }

  /* 第 8 轮：同一进度下第二次问，给更具体的一句（直接说清点哪、用啥） */
  function keeperHint2(state) {
    if (state.won) return '灯亮了，海也亮了。今晚可以睡个好觉了。';
    if (state.scene === 'lampRoom') {
      if (!state.lensInstalled) return '透镜就在背包里的话，直接点透镜座装上；背包里没有，就回机械室点工具柜，透镜在柜子里。';
      return '点灯芯就行，火柴会自己擦着，灯一亮就成了。';
    }
    if (state.scene === 'machine') {
      if (!state.gearInstalled) return '直接点发电机，它会自己把背包里的齿轮装上，不用先选齿轮。';
      if (!state.powerOn) return '再点一次发电机，拉杆就拉下来了，电就通了。';
      return '点灯室的门，再点右下角的「进入」，就到塔顶了。';
    }
    if (state.scene === 'hall') {
      if (!state.hallLit) return '先点背包里的煤油，再点油灯，油就加满了；然后点大厅中央，把灯点起来。';
      if (!state.drawerOpen) return '先点墙上的日记看年份，再点抽屉输密码——密码就是日记里那个年份。';
      return '齿轮已经在背包里了，点楼梯口，再点「进入」上机械室。';
    }
    if (!state.hasKey) return '木箱就在码头边上，点它掀开盖子——钥匙压在油布底下。';
    if (!state.doorUnlocked) return '钥匙已经在手里了，直接点铁门就能开，不用先选钥匙。';
    return '铁门开着，点右下角的「进入」就进大厅了。';
  }

  global.LighthouseData = {
    DRAWER_CODE: DRAWER_CODE,
    DAWN_MINUTES: DAWN_MINUTES,
    ITEMS: ITEMS,
    COMBINATIONS: COMBINATIONS,
    SCENES: SCENES,
    keeperHint: keeperHint,
    keeperHint2: keeperHint2
  };
})(window);
