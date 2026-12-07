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

  /* 从码头一路玩到塔顶点灯：每一步都走真实的点击逻辑 */
  function playToEnd() {
    clickHotspot('crate');
    clickHotspot('oilBarrel');
    clickItem('oil');
    clickItem('lamp');
    clickHotspot('door');
    click('#nextBtn');
    clickHotspot('darkHall');
    clickHotspot('diary');
    clickHotspot('drawer');
    pressKeypad(D.DRAWER_CODE);
    clickHotspot('stairs');
    click('#nextBtn');
    clickHotspot('cabinet');
    clickHotspot('generator');
    clickHotspot('generator');
    clickHotspot('lampDoor');
    click('#nextBtn');
    clickHotspot('lensMount');
    clickHotspot('wick');
  }

  function playToMachine() {
    clickHotspot('crate');
    clickHotspot('oilBarrel');
    clickItem('oil');
    clickItem('lamp');
    clickHotspot('door');
    click('#nextBtn');
    clickHotspot('darkHall');
    clickHotspot('diary');
    clickHotspot('drawer');
    pressKeypad(D.DRAWER_CODE);
    clickHotspot('stairs');
    click('#nextBtn');
    clickHotspot('cabinet');
    clickHotspot('generator');
    clickHotspot('generator');
  }

  function playToHall() {
    clickHotspot('crate');
    clickHotspot('oilBarrel');
    clickItem('oil');
    clickItem('lamp');
    clickHotspot('door');
    click('#nextBtn');
    clickHotspot('darkHall');
    clickHotspot('diary');
    clickHotspot('drawer');
    pressKeypad(D.DRAWER_CODE);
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
    R.say('守夜人', D.SCENES[0].intro);
    var params = new URLSearchParams(window.location.search);
    var shot = params.get('shot');
    if (shot) {
      /* 给首屏一次渲染机会，再按剧本自动玩 */
      setTimeout(function () { driveShot(shot); }, 300);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
