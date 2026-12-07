/* 午夜灯塔：启动。画第一屏、接线，并支持 ?shot= 截图态：用游戏自己的逻辑自动玩到指定画面，截图是真实渲染。 */
(function (global) {
  'use strict';

  var R = global.LighthouseRender;
  var I = global.LighthouseInput;
  var D = global.LighthouseData;
  var S = global.LighthouseState;

  function $(id) { return document.getElementById(id); }
  function click(sel) {
    var el = document.querySelector(sel);
    if (el) el.click();
    return !!el;
  }
  function clickHotspot(id) { return click('[data-hotspot="' + id + '"]'); }
  function clickItem(id) { return click('[data-item="' + id + '"]'); }
  function pressKeypad(code) {
    var keys = document.querySelectorAll('#keypadKeys button[data-digit]');
    var byDigit = {};
    for (var i = 0; i < keys.length; i++) byDigit[keys[i].dataset.digit] = keys[i];
    for (var j = 0; j < code.length; j++) {
      if (byDigit[code[j]]) byDigit[code[j]].click();
    }
    click('#keypadOk');
  }

  /* 剧本分步跑：场景切换有 180ms 淡出，每步间隔 260ms 等切换落地 */
  function runSteps(steps) {
    var i = 0;
    function next() {
      if (i >= steps.length) return;
      steps[i++]();
      setTimeout(next, 260);
    }
    next();
  }
  function hs(id) { return function () { clickHotspot(id); }; }
  function it(id) { return function () { clickItem(id); }; }
  function nav() { return function () { click('#nextBtn'); }; }
  function keypad() { return function () { pressKeypad(D.DRAWER_CODE); }; }

  /* 从码头一路玩到塔顶点灯：每一步都走真实的点击逻辑。第一下先点海上的船——守夜人开工先看船，这是标准通关的第一步 */
  function playToEnd() {
    runSteps([
      hs('ship'), hs('crate'), hs('oilBarrel'), it('oil'), it('lamp'), hs('door'), nav(),
      hs('darkHall'), hs('diary'), hs('drawer'), keypad(), hs('stairs'), nav(),
      hs('cabinet'), hs('generator'), hs('generator'), hs('lampDoor'), nav(),
      hs('lensMount'), hs('wick')
    ]);
  }

  function playToMachine() {
    runSteps([
      hs('ship'), hs('crate'), hs('oilBarrel'), it('oil'), it('lamp'), hs('door'), nav(),
      hs('darkHall'), hs('diary'), hs('drawer'), keypad(), hs('stairs'), nav(),
      hs('cabinet'), hs('generator'), hs('generator')
    ]);
  }

  function playToHall() {
    runSteps([
      hs('ship'), hs('crate'), hs('oilBarrel'), it('oil'), it('lamp'), hs('door'), nav(),
      hs('darkHall'), hs('diary'), hs('drawer'), keypad(),
      it('gear') /* 第 10 轮：截图里带上物品选中态 */
    ]);
  }

  function driveShot(shot) {
    if (shot === 'play') playToHall();
    else if (shot === 'machine') playToMachine();
    else if (shot === 'end') playToEnd();
    /* start：什么都不做，就是开局第一屏 */
  }

  function init() {
    I.bindEvents();
    R.renderAll();
    var params = new URLSearchParams(window.location.search);
    var shot = params.get('shot');
    if (shot) {
      R.say('守夜人', D.SCENES[0].intro);
      /* 截图态里只有封面留着开场卡，其余先撤卡再自动玩 */
      if (shot !== 'cover') {
        var so = document.getElementById('startOverlay');
        if (so) so.hidden = true;
      }
      /* 给首屏一次渲染机会，再按剧本自动玩 */
      setTimeout(function () { driveShot(shot); }, 300);
    }
    /* 无 shot：开场卡盖着第一屏，点「开始守夜」后才说开场白 */
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
