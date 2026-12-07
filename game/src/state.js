/* 午夜灯塔：游戏状态。一局的所有进度都在这里，重新开始就重置它。 */
(function (global) {
  'use strict';

  var START_ITEMS = ['lamp', 'match']; /* 开局自带：油灯（空）、火柴 */

  function freshState() {
    return {
      scene: 'dock',
      sceneIndex: 0,
      unlockedScene: 0, /* 已解锁到的最远场景下标 */
      inventory: START_ITEMS.slice(),
      selectedItem: null,
      minutes: 0, /* 游戏内时间：从 00:00 起，每解一步推进 */
      clicks: 0,
      soundOn: true,
      /* 谜题进度 */
      hasKey: false,
      doorUnlocked: false,
      hallLit: false,
      diaryRead: false,
      drawerOpen: false,
      hasGear: false,
      gearInstalled: false,
      powerOn: false,
      hasLens: false,
      lensInstalled: false,
      lampLit: false,
      won: false,
      /* 一次性拾取 */
      crateOpened: false,
      barrelTaken: false,
      cabinetOpened: false
    };
  }

  var state = freshState();

  function hasItem(id) { return state.inventory.indexOf(id) !== -1; }

  function addItem(id) {
    if (!hasItem(id)) state.inventory.push(id);
  }

  function removeItem(id) {
    var i = state.inventory.indexOf(id);
    if (i !== -1) state.inventory.splice(i, 1);
    if (state.selectedItem === id) state.selectedItem = null;
  }

  /* 解开一步，时钟往前走 35 分钟：整局约 10 分钟现实时间，游戏里走到天亮前 */
  function advanceClock() {
    state.minutes += 35;
    var dawn = global.LighthouseData.DAWN_MINUTES;
    if (state.minutes > dawn - 20) state.minutes = dawn - 20;
  }

  function clockText() {
    var total = state.minutes;
    var h = Math.floor(total / 60);
    var m = total % 60;
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
  }

  function timeLeftText() {
    var left = global.LighthouseData.DAWN_MINUTES - state.minutes;
    var h = Math.floor(left / 60);
    var m = left % 60;
    return '距天亮 ' + h + ':' + (m < 10 ? '0' : '') + m;
  }

  function resetGame() {
    var keepSound = state.soundOn;
    state = freshState();
    state.soundOn = keepSound;
    return state;
  }

  global.LighthouseState = {
    get state() { return state; },
    set state(v) { state = v; },
    freshState: freshState,
    hasItem: hasItem,
    addItem: addItem,
    removeItem: removeItem,
    advanceClock: advanceClock,
    clockText: clockText,
    timeLeftText: timeLeftText,
    resetGame: resetGame
  };
})(window);
