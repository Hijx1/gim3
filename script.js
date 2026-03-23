const loadingLines = [
"[+] Connecting...",
"[+] Loading modules...",
"[+] Access granted ✔"
];

let i = 0;
function load() {
  if (i < loadingLines.length) {
    document.getElementById("loading-text").innerHTML += loadingLines[i] + "<br>";
    i++;
    setTimeout(load, 500);
  } else {
    setTimeout(() => {
      document.getElementById("loader").style.display = "none";
      startTyping("achievements");
    }, 800);
  }
}
load();

const sections = {
  achievements: [
    "> 700+ Members",
    "> 2000+ Supporters",
    "> 200+ Global Branches",
    "> 100+ Educational Documents",
    "> Awareness Campaigns",
    "> Community Growth"
  ],

  projects: [
    "> Media & Content Creation",
    "> Educational Resources",
    "> Online Campaigns",
    "> Debate & Discussion Platforms",
    "> Skill Development"
  ],

  community: [
    "> Active Global Community",
    "> Training & Learning",
    "> Collaboration & Support",
    "> Online Events",
    "> Dedicated Mission"
  ]
};

let currentLines = [];
let li = 0, lj = 0, text = "";

function type() {
  if (li < currentLines.length) {
    if (lj < currentLines[li].length) {
      text += currentLines[li][lj++];
      document.getElementById("terminal-text").innerText = text;
      setTimeout(type, 15);
    } else {
      text += "\n";
      li++;
      lj = 0;
      setTimeout(type, 150);
    }
  }
}

function switchTab(tab) {
  currentLines = sections[tab];
  li = 0;
  lj = 0;
  text = "";
  document.getElementById("terminal-text").innerText = "";
  type();
}

function startTyping(tab) {
  currentLines = sections[tab];
  type();
}
