/* 午夜灯塔：画面渲染。场景美术是内联 SVG 手绘，热点、物品栏、对话、时钟都由这里画出来。 */
(function (global) {
  'use strict';

  var D = global.LighthouseData;
  var S = global.LighthouseState;

  function $(id) { return document.getElementById(id); }

  /* ---- 守夜人：斗篷剪影 + 一盏提灯 ---- */
  function keeperSVG() {
    return '<svg viewBox="0 0 92 132" aria-hidden="true">' +
      '<ellipse cx="46" cy="126" rx="30" ry="5" fill="rgba(0,0,0,.45)"/>' +
      '<path d="M46 14 L62 44 L66 104 L58 118 L34 118 L26 104 L30 44 Z" fill="#2e3a68"/>' +
      '<path d="M30 44 L62 44 L66 104 L26 104 Z" fill="#26305a"/>' +
      '<circle cx="46" cy="26" r="17" fill="#2e3a68"/>' +
      '<path d="M32 28 Q46 8 60 28 Q56 20 46 19 Q36 20 32 28Z" fill="#3a4878"/>' +
      '<ellipse cx="46" cy="30" rx="9" ry="10" fill="#141a33"/>' +
      '<circle cx="42" cy="29" r="1.6" fill="#ffe1a1"/><circle cx="50" cy="29" r="1.6" fill="#ffe1a1"/>' +
      '<rect x="34" y="76" width="24" height="6" rx="3" fill="#6b5a2e"/>' +
      '<line x1="60" y1="52" x2="72" y2="66" stroke="#2e3a68" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="74" cy="74" r="13" fill="rgba(255,184,77,.25)"/>' +
      '<rect x="68" y="64" width="12" height="20" rx="3" fill="#ffb84d" stroke="#6b5a2e" stroke-width="1.5"/>' +
      '<rect x="70" y="61" width="8" height="4" rx="2" fill="#6b5a2e"/>' +
      '</svg>';
  }

  /* ---- 四个场景的 SVG 背景 ---- */
  function paintDock(state) {
    var crate = state.crateOpened
      ? '<g class="crate-open"><rect x="120" y="470" width="90" height="52" rx="4" fill="#4a3419" stroke="#2c1f0e" stroke-width="2"/>' +
        '<rect x="127" y="477" width="76" height="18" fill="#17100a"/>' +
        '<path d="M120 470 L94 440 L104 430 L130 462 Z" fill="#5e4423" stroke="#2c1f0e" stroke-width="2"/></g>'
      : '<g><rect x="120" y="470" width="90" height="52" rx="4" fill="#4a3419" stroke="#2c1f0e" stroke-width="2"/>' +
        '<line x1="120" y1="496" x2="210" y2="496" stroke="#2c1f0e" stroke-width="2"/></g>';
    var gate = state.doorUnlocked
      ? '<g class="door-open"><path d="M545 528 L650 528 L640 596 L556 596 Z" fill="#0a0f22"/>' +
        '<path d="M545 528 L650 528 L646 556 L549 556 Z" fill="rgba(255,210,122,.20)"/>' +
        '<path d="M650 528 L686 540 L678 600 L640 596 Z" fill="rgba(120,140,180,.30)" stroke="#6b7a9e" stroke-width="2"/></g>'
      : '<g><path d="M545 528 L650 528 L640 596 L556 596 Z" fill="rgba(120,140,180,.16)" stroke="#6b7a9e" stroke-width="2"/>' +
        '<g stroke="#6b7a9e" stroke-width="1.5"><line x1="570" y1="528" x2="576" y2="596"/><line x1="598" y1="528" x2="600" y2="596"/><line x1="624" y1="528" x2="622" y2="596"/><line x1="545" y1="550" x2="650" y2="550"/><line x1="548" y1="573" x2="646" y2="573"/></g></g>';
    return '<svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice">' +
      '<defs><linearGradient id="dkSky" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#0a1030"/><stop offset=".6" stop-color="#16224e"/><stop offset="1" stop-color="#1d2f5e"/>' +
      '</linearGradient><linearGradient id="dkSea" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#12264a"/><stop offset="1" stop-color="#0a1730"/>' +
      '</linearGradient></defs>' +
      '<rect width="960" height="600" fill="url(#dkSky)"/>' +
      '<g fill="#fff"><circle cx="90" cy="70" r="1.6"/><circle cx="180" cy="40" r="1.2"/><circle cx="260" cy="95" r="1.5"/><circle cx="360" cy="55" r="1.2"/><circle cx="470" cy="80" r="1.6"/><circle cx="560" cy="45" r="1.2"/><circle cx="60" cy="150" r="1.3"/><circle cx="330" cy="140" r="1.2"/><circle cx="880" cy="90" r="1.5"/><circle cx="920" cy="170" r="1.2"/><circle cx="36" cy="34" r="1.4"/><circle cx="215" cy="26" r="1.2"/></g>' +
      '<g><ellipse cx="130" cy="42" rx="75" ry="12" fill="rgba(190,200,255,.08)"/><ellipse cx="300" cy="58" rx="120" ry="26" fill="rgba(150,170,255,.13)"/><ellipse cx="335" cy="80" rx="80" ry="18" fill="rgba(190,200,255,.10)"/>' +
      '<g stroke="#c9d6e8" stroke-width="2" fill="none" opacity=".7"><path d="M340 130 q6 -8 12 0 q6 -8 12 0"/><path d="M420 100 q5 -7 10 0 q5 -7 10 0"/><path d="M500 140 q5 -7 10 0 q5 -7 10 0"/></g></g>' +
      '<circle cx="150" cy="110" r="34" fill="#f4ead0"/><circle cx="138" cy="102" r="30" fill="#efe3c2" opacity=".55"/>' +
      '<circle cx="140" cy="100" r="7" fill="#d8c9a4" opacity=".6"/><circle cx="162" cy="118" r="5" fill="#d8c9a4" opacity=".5"/>' +
      '<rect y="380" width="960" height="220" fill="url(#dkSea)"/>' +
      '<g stroke="#2c4a7a" stroke-width="3" fill="none" opacity=".8">' +
      '<path d="M0 420 Q60 408 120 420 T240 420 T360 420 T480 420 T600 420 T720 420 T840 420 T960 420"/>' +
      '<path d="M0 470 Q80 458 160 470 T320 470 T480 470 T640 470 T800 470 T960 470"/>' +
      '<path d="M0 520 Q70 510 140 520 T280 520 T420 520 T560 520 T700 520 T840 520 T960 520"/></g>' +
      '<g class="moon-shimmer" stroke="#c9d6e8" stroke-width="3" stroke-linecap="round" opacity=".5"><line x1="128" y1="404" x2="172" y2="404"/><line x1="118" y1="436" x2="182" y2="436"/><line x1="130" y1="468" x2="170" y2="468"/><line x1="122" y1="500" x2="178" y2="500"/></g>' +
      '<g class="ship-bob" opacity=".85"><path d="M90 372 L170 372 L158 384 L102 384 Z" fill="#0d1526"/><rect x="126" y="344" width="4" height="30" fill="#0d1526"/><path d="M130 346 L156 372 L130 372 Z" fill="#131f38"/><circle cx="128" cy="340" r="10" fill="rgba(255,184,77,.25)"/><circle cx="128" cy="340" r="3" fill="#ffb84d" opacity=".8"/></g>' +
      '<g class="fog-drift"><ellipse cx="300" cy="428" rx="270" ry="24" fill="rgba(200,215,245,.10)"/><ellipse cx="330" cy="452" rx="200" ry="18" fill="rgba(200,215,245,.07)"/></g>' +
      '<g class="fog-drift2"><ellipse cx="690" cy="468" rx="300" ry="28" fill="rgba(200,215,245,.08)"/></g>' +
      '<g><ellipse cx="685" cy="110" rx="95" ry="70" fill="rgba(190,205,255,.14)"/>' +
      '<rect x="610" y="150" width="150" height="16" rx="4" fill="#55639f"/>' +
      '<path d="M625 150 L635 470 L735 470 L745 150 Z" fill="#5a6aa8"/>' +
      '<path d="M625 150 L635 470 L655 470 L648 150 Z" fill="#7e8ec6"/>' +
      '<path d="M625 150 L635 470 L643 470 L636 150 Z" fill="#b9c6ee" opacity=".9"/>' +
      '<rect x="627" y="150" width="6" height="320" fill="#b9c6ee" opacity=".5"/>' +
      '<g stroke="#55649f" stroke-width="2" opacity=".8"><line x1="630" y1="230" x2="740" y2="230"/><line x1="632" y1="310" x2="738" y2="310"/><line x1="634" y1="390" x2="736" y2="390"/></g>' +
      '<g fill="#ffb84d" opacity=".30"><rect x="650" y="200" width="70" height="26" rx="4"/><rect x="650" y="260" width="70" height="26" rx="4"/><rect x="650" y="320" width="70" height="26" rx="4"/></g>' +
      '<rect x="640" y="96" width="90" height="54" rx="6" fill="#55639f"/>' +
      '<rect x="652" y="106" width="66" height="34" rx="4" fill="#1a2342" stroke="#7d8fc9" stroke-width="2"/>' +
      '<circle cx="685" cy="123" r="10" fill="#4a5578"/><ellipse cx="681" cy="119" rx="3" ry="2" fill="#8fa0d8" opacity=".7"/>' +
      '<path d="M632 96 L738 96 L726 78 L644 78 Z" fill="#5a6aa8"/>' +
      '<rect x="676" y="60" width="18" height="18" fill="#5a6aa8"/></g>' +
      '<g><rect x="0" y="520" width="960" height="80" fill="#241a10"/>' +
      '<g stroke="#3a2c17" stroke-width="2"><line x1="0" y1="545" x2="960" y2="545"/><line x1="0" y1="572" x2="960" y2="572"/>' +
      '<line x1="120" y1="520" x2="120" y2="600"/><line x1="300" y1="520" x2="300" y2="600"/><line x1="480" y1="520" x2="480" y2="600"/><line x1="660" y1="520" x2="660" y2="600"/><line x1="840" y1="520" x2="840" y2="600"/></g></g>' +
      crate +
      '<g><ellipse cx="345" cy="512" rx="26" ry="18" fill="#5e3d16"/><rect x="330" y="480" width="30" height="34" rx="6" fill="#7a5220" stroke="#3a2a10" stroke-width="2"/></g>' +
      '<g><path d="M830 480 L860 430 L890 480 Z" fill="#e8e4d8"/><rect x="856" y="400" width="4" height="34" fill="#8a7a45"/><circle cx="858" cy="392" r="5" fill="#ffb84d"/></g>' +
      '<g>' +
      '<ellipse cx="480" cy="578" rx="130" ry="9" fill="rgba(190,205,255,.13)"/>' +
      '<g fill="none" stroke="#8a7a45" stroke-width="3"><circle cx="66" cy="566" r="24"/><circle cx="66" cy="566" r="16"/><circle cx="66" cy="566" r="8"/></g>' +
      '<g><ellipse cx="128" cy="552" rx="20" ry="7" fill="#6b4a1e"/><rect x="108" y="552" width="40" height="26" rx="4" fill="#7a5220" stroke="#3a2a10" stroke-width="2"/><ellipse cx="128" cy="552" rx="20" ry="7" fill="#4a3419"/></g>' +
      gate +
      '<g transform="translate(-30,-4)"><rect x="908" y="528" width="14" height="66" rx="5" fill="#4a3419" stroke="#2c1f0e" stroke-width="2"/><circle cx="915" cy="528" r="9" fill="#3a2c17"/><g fill="none" stroke="#8a7a45" stroke-width="3"><circle cx="915" cy="588" r="12"/><circle cx="915" cy="588" r="6"/></g></g>' +
      '<g fill="#8a7a45"><circle cx="250" cy="536" r="2.5"/><circle cx="250" cy="586" r="2.5"/><circle cx="560" cy="536" r="2.5"/><circle cx="780" cy="536" r="2.5"/><circle cx="780" cy="586" r="2.5"/></g>' +
      '</g>' +
      '</svg>';
  }

  function paintHall(state) {
    var lit = state.hallLit;
    var veil = lit ? 0.06 : 0.62;
    var lampGlow = lit
      ? '<ellipse cx="480" cy="120" rx="190" ry="160" fill="url(#hlGlow)"/>'
      : '';
    return '<svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice">' +
      '<defs><linearGradient id="hlWall" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#241c12"/><stop offset="1" stop-color="#171208"/></linearGradient>' +
      '<radialGradient id="hlGlow" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="rgba(255,200,100,.42)"/><stop offset=".6" stop-color="rgba(255,190,90,.14)"/><stop offset="1" stop-color="rgba(255,190,90,0)"/>' +
      '</radialGradient></defs>' +
      '<rect width="960" height="600" fill="url(#hlWall)"/>' +
      '<g stroke="#3a2c17" stroke-width="2"><line x1="0" y1="120" x2="960" y2="120"/><line x1="0" y1="240" x2="960" y2="240"/><line x1="0" y1="360" x2="960" y2="360"/>' +
      '<line x1="160" y1="0" x2="160" y2="480"/><line x1="420" y1="0" x2="420" y2="480"/><line x1="680" y1="0" x2="680" y2="480"/></g>' +
      '<g><rect x="682" y="140" width="96" height="126" rx="4" fill="#4a3419" stroke="#c9a13a" stroke-width="3"/>' +
      '<rect x="691" y="149" width="78" height="108" fill="#12264a"/><path d="M691 221 L769 221 L769 257 L691 257 Z" fill="#0a1730"/>' +
      '<path d="M703 221 L718 197 L733 221 Z" fill="#e8e4d8"/><rect x="716" y="184" width="4" height="26" fill="#8a7a45"/><circle cx="740" cy="180" r="10" fill="#f4ead0"/></g>' +
      '<g><line x1="732" y1="280" x2="732" y2="306" stroke="#3a2c17" stroke-width="4"/>' +
      '<path d="M716 306 L748 306 L742 330 L722 330 Z" fill="#2c2113" stroke="#6b5a2e" stroke-width="2"/>' +
      (lit ? '<g class="flame-flicker"><ellipse cx="732" cy="326" rx="10" ry="7" fill="#ffd27a"/></g>' : '<ellipse cx="732" cy="326" rx="10" ry="7" fill="#3a3f5e"/>') + '</g>' +
      '<g><line x1="48" y1="0" x2="48" y2="480" stroke="#4a3419" stroke-width="9"/>' +
      '<line x1="48" y1="0" x2="48" y2="480" stroke="#6b5a2e" stroke-width="3"/>' +
      '<g fill="#6b5a2e"><rect x="38" y="120" width="20" height="10" rx="3"/><rect x="38" y="300" width="20" height="10" rx="3"/></g></g>' +
      '<g><rect x="86" y="428" width="86" height="12" rx="4" fill="#4a3419"/><rect x="96" y="440" width="10" height="40" fill="#3a2c17"/><rect x="152" y="440" width="10" height="40" fill="#3a2c17"/>' +
      '<rect x="98" y="404" width="26" height="24" rx="2" fill="#7a5220" stroke="#3a2a10" stroke-width="2"/><rect x="126" y="410" width="26" height="18" rx="2" fill="#5e3d16" stroke="#3a2a10" stroke-width="2"/>' +
      '<rect x="140" y="386" width="8" height="18" rx="2" fill="#e8e0c8"/><ellipse cx="144" cy="384" rx="5" ry="7" fill="#ffd27a"/></g>' +
      '<g><circle cx="106" cy="174" r="34" fill="#171208" stroke="#c9a13a" stroke-width="3"/><circle cx="106" cy="174" r="27" fill="#e8e0c8"/><g stroke="#2c2113" stroke-width="3" stroke-linecap="round"><line x1="106" y1="174" x2="108" y2="161"/><line x1="106" y1="174" x2="116" y2="157"/></g><circle cx="106" cy="174" r="3.5" fill="#2c2113"/><path d="M92 150 L103 167 L97 179 L111 197" fill="none" stroke="#5a4a30" stroke-width="1.6"/></g>' +
      '<rect x="0" y="480" width="960" height="120" fill="#2c2113"/>' +
      '<g stroke="#4a3419" stroke-width="2"><line x1="0" y1="520" x2="960" y2="520"/><line x1="0" y1="560" x2="960" y2="560"/></g>' +
      '<g><line x1="72" y1="482" x2="98" y2="566" stroke="#8a7a45" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M88 560 L112 560 L106 588 L94 588 Z" fill="#c9a13a"/>' +
      '<g stroke="#8a7a45" stroke-width="2"><line x1="92" y1="566" x2="90" y2="586"/><line x1="98" y1="566" x2="98" y2="588"/><line x1="104" y1="566" x2="106" y2="586"/></g></g>' +
      '<g><ellipse cx="140" cy="556" rx="18" ry="6" fill="#3a2c17"/><rect x="122" y="556" width="36" height="26" rx="4" fill="#5e3d16" stroke="#3a2a10" stroke-width="2"/></g>' +
      '<g><rect x="400" y="150" width="160" height="110" rx="6" fill="#6b5a2e" stroke="#c9a13a" stroke-width="4"/>' +
      '<rect x="415" y="165" width="130" height="80" rx="4" fill="#8a7a45" stroke="#ffd27a" stroke-width="1.5"/>' +
      '<circle cx="480" cy="205" r="26" fill="#f4ead0" opacity=".85"/><path d="M480 179 L480 231 M454 205 L506 205" stroke="#c9b98a" stroke-width="2"/></g>' +
      '<g><rect x="200" y="380" width="220" height="18" rx="4" fill="#4a3419"/><rect x="215" y="398" width="12" height="90" fill="#3a2c17"/><rect x="393" y="398" width="12" height="90" fill="#3a2c17"/>' +
      '<rect x="250" y="350" width="60" height="34" rx="3" fill="#e8e0c8" transform="rotate(-4 280 367)"/><line x1="258" y1="360" x2="302" y2="358" stroke="#8a7a45" stroke-width="2"/><line x1="258" y1="370" x2="296" y2="368" stroke="#8a7a45" stroke-width="2"/></g>' +
      '<g><rect x="540" y="330" width="130" height="150" rx="6" fill="#4a3419" stroke="#2c1f0e" stroke-width="3"/>' +
      '<rect x="552" y="344" width="106" height="52" rx="4" fill="#5e4423"/><rect x="552" y="408" width="106" height="58" rx="4" fill="#5e4423"/>' +
      '<circle cx="605" cy="370" r="6" fill="#ffb84d"/><circle cx="605" cy="437" r="6" fill="#ffb84d"/></g>' +
      '<g><rect x="790" y="120" width="120" height="360" rx="8" fill="#1c150c" stroke="#3a2c17" stroke-width="4"/>' +
      '<rect x="794" y="150" width="3" height="322" fill="rgba(255,210,122,.4)"/><rect x="800" y="474" width="100" height="5" fill="rgba(255,210,122,.5)"/>' +
      '<rect x="828" y="138" width="44" height="20" rx="3" fill="#6b5a2e" stroke="#c9a13a" stroke-width="2"/><text x="850" y="153" text-anchor="middle" fill="#ffd27a" font-size="13">上楼</text>' +
      '<g class="stairs-arrow"><path d="M850 322 L868 348 L832 348 Z" fill="#ffd27a"/><rect x="846" y="348" width="8" height="36" fill="#ffd27a"/></g>' +
      '<g stroke="#3a2c17" stroke-width="3"><line x1="790" y1="200" x2="910" y2="200"/><line x1="790" y1="280" x2="910" y2="280"/><line x1="790" y1="360" x2="910" y2="360"/></g>' +
      '<g stroke="#0f0b06" stroke-width="2" opacity=".75"><line x1="818" y1="368" x2="818" y2="466"/><line x1="850" y1="368" x2="850" y2="466"/><line x1="882" y1="368" x2="882" y2="466"/></g>' +
      '<g stroke="#5e4423" stroke-width="1.5" opacity=".8"><line x1="824" y1="368" x2="824" y2="466"/><line x1="856" y1="368" x2="856" y2="466"/><line x1="888" y1="368" x2="888" y2="466"/></g></g>' +
      '<g><line x1="480" y1="0" x2="480" y2="86" stroke="#3a2c17" stroke-width="4"/>' +
      '<path d="M462 86 L498 86 L492 118 L468 118 Z" fill="#2c2113" stroke="#6b5a2e" stroke-width="2"/>' +
      '<ellipse cx="480" cy="112" rx="14" ry="10" fill="' + (lit ? '#ffd27a' : '#3a3f5e') + '"/></g>' +
      lampGlow +
      '<rect width="960" height="600" fill="#000" opacity="' + veil + '"/>' +
      '</svg>';
  }

  function paintMachine(state) {
    var gear = state.gearInstalled
      ? '<g' + (state.powerOn ? ' class="gear-spin"' : '') + '><circle cx="500" cy="330" r="52" fill="#c9a13a" stroke="#6b5a2e" stroke-width="4"/><circle cx="500" cy="330" r="18" fill="#2c2113"/><g stroke="#c9a13a" stroke-width="10" stroke-linecap="round"><line x1="500" y1="268" x2="500" y2="288"/><line x1="500" y1="372" x2="500" y2="392"/><line x1="438" y1="330" x2="458" y2="330"/><line x1="542" y1="330" x2="562" y2="330"/><line x1="456" y1="286" x2="470" y2="300"/><line x1="530" y1="360" x2="544" y2="374"/><line x1="544" y1="286" x2="530" y2="300"/><line x1="470" y1="360" x2="456" y2="374"/></g><circle cx="524" cy="296" r="5" fill="#fff3c9"/></g>'
      : '<circle cx="500" cy="330" r="52" fill="none" stroke="#8a7a45" stroke-width="4" stroke-dasharray="8 8"/><circle cx="500" cy="330" r="18" fill="none" stroke="#8a7a45" stroke-width="3"/><text x="500" y="336" text-anchor="middle" fill="#ffb84d" font-size="15">缺齿轮</text>';
    var lever = state.powerOn
      ? '<line x1="640" y1="300" x2="680" y2="250" stroke="#c9a13a" stroke-width="8" stroke-linecap="round"/><circle cx="682" cy="246" r="10" fill="#ffb84d"/>'
      : '<line x1="640" y1="300" x2="676" y2="336" stroke="#8a7a45" stroke-width="8" stroke-linecap="round"/><circle cx="678" cy="340" r="10" fill="#8a7a45"/>';
    var lamps = state.powerOn
      ? '<circle cx="480" cy="90" r="120" fill="url(#mcGlow)"/><ellipse cx="480" cy="90" rx="16" ry="11" fill="#ffd27a"/>'
      : '<ellipse cx="480" cy="90" rx="16" ry="11" fill="#3a3f5e"/>';
    return '<svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice">' +
      '<defs><linearGradient id="mcWall" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#1a1c26"/><stop offset="1" stop-color="#101019"/></linearGradient>' +
      '<radialGradient id="mcGlow" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="rgba(255,200,100,.4)"/><stop offset="1" stop-color="rgba(255,190,90,0)"/>' +
      '</radialGradient></defs>' +
      '<rect width="960" height="600" fill="url(#mcWall)"/>' +
      '<g stroke="#3a3f4e" stroke-width="10" fill="none"><path d="M0 90 L960 90"/><path d="M0 130 L960 130"/><path d="M120 0 L120 480"/><path d="M840 0 L840 480"/></g>' +
      '<g fill="#2c3040"><circle cx="60" cy="90" r="16"/><circle cx="240" cy="90" r="16"/><circle cx="420" cy="90" r="16"/><circle cx="600" cy="90" r="16"/><circle cx="780" cy="90" r="16"/><circle cx="900" cy="90" r="16"/></g>' +
      '<g>' +
      '<rect x="852" y="16" width="88" height="48" rx="6" fill="#1a1c26" stroke="#4a5068" stroke-width="3"/>' +
      '<g stroke="#4a5068" stroke-width="3"><line x1="860" y1="28" x2="892" y2="28"/><line x1="860" y1="40" x2="892" y2="40"/><line x1="860" y1="52" x2="892" y2="52"/></g>' +
      '<circle cx="908" cy="30" r="5" fill="' + (state.powerOn ? '#7dd87d' : '#3a3f5e') + '"/><circle cx="926" cy="30" r="5" fill="' + (state.powerOn ? '#ffb84d' : '#3a3f5e') + '"/>' +
      '<g><circle cx="917" cy="50" r="8" fill="#0d1020" stroke="#8a7a45" stroke-width="2"/><line x1="917" y1="50" x2="922" y2="45" stroke="#ffb84d" stroke-width="2" stroke-linecap="round"/></g>' +
      '<g fill="none" stroke="#4a5068" stroke-width="4"><circle cx="64" cy="52" r="26"/><circle cx="64" cy="52" r="17"/><circle cx="64" cy="52" r="8"/></g><circle cx="64" cy="52" r="4" fill="#c9a13a"/>' +
      '<g stroke="#6b7a9e" stroke-width="4" fill="none"><line x1="250" y1="0" x2="250" y2="74"/><line x1="700" y1="0" x2="700" y2="74"/></g>' +
      '<g fill="none" stroke="#8a7a45" stroke-width="3"><circle cx="250" cy="82" r="7"/><circle cx="700" cy="82" r="7"/></g>' +
      '<path d="M250 89 q0 10 -8 10 M700 89 q0 10 8 10" stroke="#8a7a45" stroke-width="3" fill="none"/>' +
      '<g><rect x="298" y="136" width="76" height="64" fill="#cfc39f" stroke="#6b5a2e" stroke-width="2"/><rect x="306" y="144" width="60" height="10" fill="#8a3b2e"/><rect x="306" y="162" width="60" height="4" fill="#7a7260"/><rect x="306" y="172" width="48" height="4" fill="#7a7260"/><rect x="306" y="182" width="54" height="4" fill="#7a7260"/><circle cx="336" cy="140" r="3" fill="#c9a13a"/><path d="M352 200 L374 178 L374 200 Z" fill="#efe8d0" stroke="#6b5a2e" stroke-width="1.5"/></g>' +
      '<g><line x1="330" y1="0" x2="330" y2="44" stroke="#3a3f4e" stroke-width="4"/><rect x="318" y="44" width="24" height="30" rx="4" fill="#2c3040" stroke="#6b7a9e" stroke-width="2"/><ellipse cx="330" cy="66" rx="7" ry="9" fill="#3a3f5e"/></g>' +
      '<g><circle cx="360" cy="112" r="20" fill="#1a1c26" stroke="#8a7a45" stroke-width="3"/><circle cx="360" cy="112" r="14" fill="#d8d2b8"/><line x1="360" y1="112" x2="371" y2="101" stroke="#8a2f23" stroke-width="2.5" stroke-linecap="round"/><circle cx="360" cy="112" r="3" fill="#2c2113"/></g>' +
      '<g><line x1="560" y1="90" x2="560" y2="96" stroke="#6b7a9e" stroke-width="4"/><circle cx="560" cy="112" r="16" fill="none" stroke="#c9a13a" stroke-width="4"/><g stroke="#c9a13a" stroke-width="3"><line x1="544" y1="112" x2="576" y2="112"/><line x1="560" y1="96" x2="560" y2="128"/><line x1="549" y1="101" x2="571" y2="123"/><line x1="571" y1="101" x2="549" y2="123"/></g><circle cx="560" cy="112" r="4" fill="#c9a13a"/></g>' +
      '<path d="M150 90 q10 52 30 52 q20 0 30 -52" fill="none" stroke="#6b7a9e" stroke-width="4"/>' +
      '<path d="M810 90 q8 45 25 45 q17 0 25 -45" fill="none" stroke="#6b7a9e" stroke-width="4"/>' +
      '<g stroke="#3a3f4e" stroke-width="2"><line x1="0" y1="150" x2="960" y2="150"/></g>' +
      '</g>' +
      '<rect x="0" y="480" width="960" height="120" fill="#171a24"/>' +
      '<g><g stroke="#3a3f4e" stroke-width="7" fill="none"><path d="M0 512 L960 512"/><path d="M0 556 L960 556"/></g>' +
      '<g fill="#2c3040"><circle cx="120" cy="512" r="9"/><circle cx="480" cy="512" r="9"/><circle cx="840" cy="512" r="9"/><circle cx="300" cy="556" r="9"/><circle cx="660" cy="556" r="9"/></g>' +
      '<ellipse cx="300" cy="572" rx="96" ry="12" fill="rgba(10,12,20,.85)"/><ellipse cx="300" cy="569" rx="70" ry="6" fill="rgba(190,205,255,.10)"/>' +
      '<g transform="rotate(28 150 545)"><rect x="128" y="538" width="44" height="12" rx="4" fill="#8a7a45"/><circle cx="128" cy="544" r="9" fill="none" stroke="#8a7a45" stroke-width="5"/></g>' +
      '<g transform="rotate(-18 720 548)"><rect x="700" y="542" width="10" height="34" rx="3" fill="#6b4a1e"/><rect x="688" y="534" width="34" height="12" rx="3" fill="#4a5068"/></g>' +
      '<g fill="#4a5068"><circle cx="560" cy="584" r="4"/><circle cx="590" cy="576" r="4"/><circle cx="620" cy="586" r="4"/><circle cx="880" cy="580" r="4"/></g></g>' +
      '<g><rect x="380" y="220" width="240" height="240" rx="14" fill="#2c3040" stroke="#4a5068" stroke-width="4"/>' +
      '<rect x="400" y="240" width="200" height="30" rx="6" fill="#1a1c26"/>' +
      gear +
      '<rect x="420" y="410" width="160" height="18" rx="6" fill="#1a1c26"/></g>' +
      '<g><rect x="620" y="280" width="90" height="60" rx="8" fill="#2c3040" stroke="#4a5068" stroke-width="3"/>' + lever + '</g>' +
      '<g><rect x="110" y="300" width="130" height="170" rx="8" fill="#3a2c17" stroke="#2c1f0e" stroke-width="3"/>' +
      '<rect x="122" y="316" width="106" height="60" rx="4" fill="#4a3419"/><rect x="122" y="388" width="106" height="60" rx="4" fill="#4a3419"/>' +
      '<circle cx="175" cy="346" r="5" fill="#ffb84d"/><circle cx="175" cy="418" r="5" fill="#ffb84d"/></g>' +
      '<g><rect x="750" y="150" width="130" height="110" rx="10" fill="#1a1c26" stroke="#4a5068" stroke-width="3"/>' +
      '<circle cx="815" cy="205" r="38" fill="#0d1020" stroke="#8a7a45" stroke-width="3"/>' +
      '<line x1="815" y1="205" x2="838" y2="178" stroke="#ffb84d" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="815" cy="205" r="5" fill="#ffb84d"/></g>' +
      '<g><rect x="800" y="330" width="120" height="150" rx="8" fill="#1c150c" stroke="#3a2c17" stroke-width="4"/>' +
      '<circle cx="860" cy="405" r="7" fill="' + (state.powerOn ? '#7dd87d' : '#8a7a45') + '"/></g>' +
      '<g><line x1="480" y1="0" x2="480" y2="70" stroke="#3a3f4e" stroke-width="4"/>' + lamps + '</g>' +
      '</svg>';
  }

  function paintLampRoom(state) {
    var lens = state.lensInstalled
      ? '<ellipse cx="480" cy="250" rx="66" ry="86" fill="rgba(180,220,255,.34)" stroke="#c9d6e8" stroke-width="4"/><ellipse cx="462" cy="222" rx="20" ry="30" fill="rgba(255,255,255,.5)"/><g class="lens-glint"><path d="M512 196 L516 208 L528 212 L516 216 L512 228 L508 216 L496 212 L508 208 Z" fill="#ffffff"/></g>'
      : '<ellipse cx="480" cy="250" rx="66" ry="86" fill="none" stroke="#8a7a45" stroke-width="4" stroke-dasharray="10 8"/><text x="480" y="256" text-anchor="middle" fill="#ffb84d" font-size="15">透镜座空着</text>';
    var flame = state.lampLit
      ? '<circle class="lamp-breathe" cx="480" cy="330" r="90" fill="rgba(255,200,100,.30)"/><g class="flame-flicker"><ellipse cx="480" cy="330" rx="16" ry="26" fill="#ffd27a"/><ellipse cx="480" cy="330" rx="8" ry="14" fill="#fff3c9"/></g>'
      : '<ellipse cx="480" cy="330" rx="10" ry="16" fill="#3a3f5e"/>';
    var beams = state.lampLit
      ? '<g class="beam-sweep lamp-breathe"><polygon points="480,250 960,120 960,380" fill="rgba(255,225,150,.20)"/><polygon points="480,250 0,140 0,360" fill="rgba(255,225,150,.12)"/></g>'
      : '';
    return '<svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice">' +
      '<defs><linearGradient id="lrSky" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#0a1030"/><stop offset="1" stop-color="#1d2f5e"/></linearGradient></defs>' +
      '<rect width="960" height="600" fill="url(#lrSky)"/>' +
      '<g fill="#fff"><circle cx="120" cy="80" r="1.6"/><circle cx="240" cy="50" r="1.2"/><circle cx="700" cy="70" r="1.5"/><circle cx="840" cy="120" r="1.2"/><circle cx="60" cy="200" r="1.2"/></g>' +
      '<circle cx="880" cy="90" r="26" fill="#f4ead0"/>' +
      '<rect y="470" width="960" height="130" fill="#0a1730"/>' +
      '<g stroke="#2c4a7a" stroke-width="3" fill="none" opacity=".8"><path d="M0 510 Q80 500 160 510 T320 510 T480 510 T640 510 T800 510 T960 510"/></g>' +
      '<g><path d="M880 470 L895 440 L910 470 Z" fill="#e8e4d8"/><rect x="892" y="415" width="4" height="26" fill="#8a7a45"/><circle cx="894" cy="408" r="5" fill="#ffb84d"/></g>' +
      '<g><rect x="360" y="120" width="240" height="300" rx="16" fill="#1a2342" stroke="#4a5068" stroke-width="4"/>' +
      '<rect x="380" y="140" width="200" height="240" rx="10" fill="#0d1330"/>' +
      '<g stroke="#4a5068" stroke-width="4"><line x1="480" y1="140" x2="480" y2="380"/><line x1="380" y1="260" x2="580" y2="260"/></g>' +
      lens + flame +
      '<path d="M360 120 L600 120 L588 92 L372 92 Z" fill="#232c50"/>' +
      '<rect x="468" y="66" width="24" height="26" fill="#232c50"/></g>' +
      beams +
      '<g><rect x="700" y="380" width="120" height="100" rx="8" fill="#241c12" stroke="#3a2c17" stroke-width="3"/>' +
      '<circle cx="760" cy="430" r="22" fill="#8a7a45"/></g>' +
      '</svg>';
  }

  var PAINTERS = { dock: paintDock, hall: paintHall, machine: paintMachine, lampRoom: paintLampRoom };

  /* ---- 渲染整局 ---- */
  function sceneDef() {
    var st = S.state;
    return D.SCENES[st.sceneIndex];
  }

  var lastSceneId = null;
  var pendingLineFade = false;
  function renderScene() {
    var st = S.state;
    var def = sceneDef();
    var painter = PAINTERS[def.art];
    $('sceneArt').innerHTML = painter(st);
    if (def.id !== lastSceneId) {
      /* 第 6 轮：场景切换淡入，开场白跟着淡入 */
      lastSceneId = def.id;
      var art = $('sceneArt');
      art.classList.remove('scene-fade');
      void art.offsetWidth;
      art.classList.add('scene-fade');
      pendingLineFade = true;
    }
    $('sceneName').textContent = def.name;
    $('goalTask').textContent = st.won ? '灯塔亮了，船安全了' : def.task;
    var keeperBtn = $('keeperBtn');
    keeperBtn.style.left = def.keeper.x + '%';
    keeperBtn.style.top = def.keeper.y + '%';
    $('keeperArt').innerHTML = keeperSVG();
    renderHotspots();
    renderDots();
    renderClock();
  }

  function hotspotVisible(h) {
    var st = S.state;
    if (h.id === 'darkHall') return !st.hallLit;
    if (h.needsLit && !st.hallLit) return false;
    return true;
  }

  function hotspotUsed(h) {
    var st = S.state;
    if (h.id === 'crate') return st.crateOpened;
    if (h.id === 'oilBarrel') return st.barrelTaken;
    if (h.id === 'cabinet') return st.cabinetOpened;
    if (h.id === 'diary') return st.diaryRead;
    if (h.id === 'drawer') return st.drawerOpen;
    if (h.id === 'generator') return st.powerOn;
    if (h.id === 'lensMount') return st.lensInstalled;
    if (h.id === 'wick') return st.lampLit;
    if (h.id === 'door') return st.doorUnlocked;
    return false;
  }

  function renderHotspots() {
    var st = S.state;
    var def = sceneDef();
    var box = $('hotspots');
    box.innerHTML = '';
    def.hotspots.forEach(function (h) {
      if (!hotspotVisible(h)) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'hotspot' + (h.id === 'ship' ? ' hs-big' : '') + (hotspotUsed(h) ? ' used' : '');
      b.style.left = h.x + '%';
      b.style.top = h.y + '%';
      b.dataset.hotspot = h.id;
      b.setAttribute('aria-label', h.label);
      b.innerHTML = '<span class="hs-icon" aria-hidden="true">' + h.icon + '</span>' +
        '<span class="hs-tag">' + h.label + '</span>' +
        (hotspotUsed(h) ? '<span class="hs-check" aria-hidden="true">✓</span>' : '');
      box.appendChild(b);
    });
    /* 导航按钮 */
    $('backBtn').hidden = st.sceneIndex === 0;
    var next = $('nextBtn');
    var canGo = st.sceneIndex < st.unlockedScene;
    next.hidden = !canGo;
    next.textContent = canGo ? '进入 ' + D.SCENES[st.sceneIndex + 1].name.split(' ')[0] + ' →' : '进入 →';
  }

  function renderDots() {
    var st = S.state;
    var dots = $('sceneDots');
    dots.innerHTML = '';
    D.SCENES.forEach(function (s, i) {
      var d = document.createElement('i');
      if (i < st.sceneIndex) d.className = 'done';
      else if (i === st.sceneIndex) d.className = 'now';
      d.title = s.name;
      dots.appendChild(d);
    });
  }

  function renderClock() {
    $('clockTime').textContent = S.clockText();
    $('clockLeft').textContent = S.timeLeftText();
  }

  function renderInventory() {
    var st = S.state;
    var slots = $('invSlots');
    slots.innerHTML = '';
    /* 第 9 轮：有选中物品时容器加标记，未选中格降暗、选中格高亮 */
    slots.classList.toggle('has-selection', !!st.selectedItem);
    var total = 6;
    for (var i = 0; i < total; i++) {
      var id = st.inventory[i];
      if (id) {
        var item = D.ITEMS[id];
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'inv-slot filled' + (st.selectedItem === id ? ' selected' : '') + (id === 'lampFull' ? ' lamp-full' : '');
        b.dataset.item = id;
        b.setAttribute('aria-label', item.name + '：' + item.desc);
        b.innerHTML = '<span class="inv-icon" aria-hidden="true">' + item.icon + '</span>' +
          '<span class="inv-name">' + item.name + '</span>';
        slots.appendChild(b);
      } else {
        var e = document.createElement('span');
        e.className = 'inv-slot';
        e.setAttribute('aria-hidden', 'true');
        slots.appendChild(e);
      }
    }
    $('invHint').textContent = st.selectedItem
      ? '已选中「' + D.ITEMS[st.selectedItem].name + '」：点场景里的东西使用它，或点另一件物品试着组合。'
      : '点一件物品选中它，再点场景里的东西使用；点两件物品可以试着组合。';
  }

  var typeTimer = null;
  var lineHist = [];
  function say(speaker, line) {
    $('speaker').textContent = speaker;
    /* 第 10 轮：台词栏保留最近 3 句可回看 */
    lineHist.push(String(line));
    if (lineHist.length > 3) lineHist.shift();
    $('lineHistory').innerHTML = lineHist.map(function (t, i) {
      return '<div class="lh-line' + (i === lineHist.length - 1 ? ' lh-latest' : '') + '">' + t + '</div>';
    }).join('');
    var dl = $('dialogueLine');
    if (pendingLineFade) {
      pendingLineFade = false;
      dl.classList.remove('line-fade');
      void dl.offsetWidth;
      dl.classList.add('line-fade');
    }
    /* 第 7 轮：台词打字机逐字出现，新台词打断旧的 */
    if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
    var full = String(line);
    var i = 0;
    dl.textContent = '';
    /* 第 8 轮（新清单）：放慢到每字约 40ms */
    typeTimer = setInterval(function () {
      i += 1;
      dl.textContent = full.slice(0, i);
      if (i >= full.length) { clearInterval(typeTimer); typeTimer = null; }
    }, 40);
  }

  /* ---- 密码锁 ---- */
  var keypadEntry = '';
  function openKeypad() {
    keypadEntry = '';
    updateKeypad();
    $('keypadMsg').textContent = '';
    $('keypadTip').hidden = true;
    $('keypad').hidden = false;
    var first = document.querySelector('#keypadKeys button');
    if (first) first.focus();
  }
  function closeKeypad() { $('keypad').hidden = true; }
  function updateKeypad() {
    var shown = '';
    for (var i = 0; i < 4; i++) shown += (keypadEntry[i] || '_') + (i < 3 ? ' ' : '');
    $('keypadDisplay').textContent = shown;
  }
  function keypadPress(digit) {
    if (keypadEntry.length < 4) { keypadEntry += digit; updateKeypad(); }
  }
  function keypadSubmit() {
    if (keypadEntry.length < 4) { $('keypadMsg').textContent = '还差 ' + (4 - keypadEntry.length) + ' 位数字。'; return false; }
    if (keypadEntry === D.DRAWER_CODE) return true;
    var disp = $('keypadDisplay');
    disp.classList.remove('shake'); void disp.offsetWidth; disp.classList.add('shake');
    disp.classList.remove('err'); void disp.offsetWidth; disp.classList.add('err');
    setTimeout(function () { disp.classList.remove('err'); }, 450);
    $('keypadMsg').textContent = '咔哒……不对。日记里写着灯塔建成的年份，再翻翻。';
    $('keypadTip').hidden = false;
    keypadEntry = '';
    updateKeypad();
    return false;
  }

  /* ---- 通关画面 ---- */
  var winTimers = [];
  function showWin() {
    var st = S.state;
    $('winStats').textContent = '通关时间 ' + S.clockText() + '（天亮前） · 点击 ' + st.clicks + ' 次 · 四个场景全部走完';
    /* 第 9 轮：按实际点击数给一句评语 */
    $('winVerdict').textContent = st.clicks <= 15 ? '一气呵成，守夜人的教科书一夜' : (st.clicks <= 20 ? '稳稳当当' : '磕磕绊绊也算守住了');
    var ov = $('winOverlay');
    ov.hidden = false;
    /* 第 8 轮（新清单）：先演 3 拍约 6 秒（光束扫 2 次、船靠岸、天色变淡），再出卡 */
    ov.classList.add('performing');
    /* 第 9 轮（新清单）：结尾时钟口径定死 04:40——时钟不再跳 05:00，和战绩、天亮前口径一致 */
    winTimers.push(setTimeout(function () {
      ov.classList.remove('performing');
      var btn = $('playAgainBtn');
      if (btn) btn.focus();
    }, 6000));
  }
  function hideWin() {
    winTimers.forEach(function (t) { clearTimeout(t); });
    winTimers = [];
    var ov = $('winOverlay');
    ov.hidden = true;
    ov.classList.remove('performing');
  }

  function renderAll() {
    renderScene();
    renderInventory();
    renderClues();
  }

  /* 第 10 轮：线索常驻条——关键线索拿到后挂在目标栏下，随时可看 */
  function renderClues() {
    var st = S.state;
    var chips = [];
    if (st.diaryRead) chips.push('1897 · 灯塔落成年份');
    if (S.hasItem('gear')) chips.push('齿轮 · 装进发电机');
    if (S.hasItem('lens')) chips.push('透镜 · 装上灯座');
    var bar = $('clueBar');
    bar.hidden = chips.length === 0;
    $('clueChips').innerHTML = chips.map(function (c) {
      return '<span class="clue-chip">' + c + '</span>';
    }).join('');
  }

  global.LighthouseRender = {
    renderAll: renderAll,
    renderScene: renderScene,
    renderHotspots: renderHotspots,
    renderInventory: renderInventory,
    renderClock: renderClock,
    say: say,
    openKeypad: openKeypad,
    closeKeypad: closeKeypad,
    keypadPress: keypadPress,
    keypadSubmit: keypadSubmit,
    keypadClear: function () { keypadEntry = ''; updateKeypad(); $('keypadMsg').textContent = ''; },
    showWin: showWin,
    hideWin: hideWin,
    sceneDef: sceneDef
  };
})(window);
