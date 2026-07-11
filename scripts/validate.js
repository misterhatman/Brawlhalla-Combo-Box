"use strict";

const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
  (match) => match[1]
);

if (scripts.length !== 2) {
  throw new Error(`Expected 2 inline scripts, found ${scripts.length}.`);
}

scripts.forEach((script, index) => {
  try {
    new Function(script);
  } catch (error) {
    throw new Error(`Inline script ${index + 1} is invalid: ${error.message}`);
  }
});

class StubNode {
  constructor() {
    this.children = [];
    this._text = "";
  }

  append(...nodes) {
    nodes.forEach((node) => {
      this.children.push(
        typeof node === "string" ? new StubTextNode(node) : node
      );
    });
  }

  replaceChildren(...nodes) {
    this.children = [];
    this.append(...nodes);
  }

  set textContent(value) {
    this._text = String(value);
    this.children = [];
  }

  get textContent() {
    return this._text + this.children.map((child) => child.textContent).join("");
  }
}

class StubTextNode extends StubNode {
  constructor(value) {
    super();
    this._text = String(value);
  }
}

class StubElement extends StubNode {
  constructor(tagName) {
    super();
    this.tagName = tagName;
    this.className = "";
    this.attributes = {};
    this.listeners = {};
    this.value = "";
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }

  addEventListener(name, listener) {
    this.listeners[name] = listener;
  }
}

const comboList = new StubElement("ol");
const keyMode = new StubElement("select");
const searchForm = new StubElement("form");
const searchInput = new StubElement("input");
keyMode.value = "common";

const context = {
  document: {
    querySelector(selector) {
      return {
        "#comboList": comboList,
        "#keyMode": keyMode,
        "#searchForm": searchForm,
        "#searchInput": searchInput
      }[selector];
    },
    createElement(tagName) {
      return new StubElement(tagName);
    },
    createTextNode(value) {
      return new StubTextNode(value);
    }
  }
};
context.window = context;
vm.createContext(context);
vm.runInContext(scripts[0], context);

const data = context.BRAWLHALLA_COMBO_DATA;
const comboCount = data.brawlers.reduce(
  (total, brawler) => total + brawler.combos.length,
  0
);
const stepCount = data.brawlers.reduce(
  (total, brawler) =>
    total +
    brawler.combos.reduce(
      (comboTotal, combo) => comboTotal + combo.sequence.length,
      0
    ),
  0
);

if (comboCount !== 30 || stepCount !== 120) {
  throw new Error(`Unexpected data totals: ${comboCount} combos, ${stepCount} steps.`);
}

vm.runInContext(scripts[1], context);

const renderedRows = comboList.children.length;
const onlineData = context.BRAWLHALLA_ONLINE_COMBOS;
const invalidWeaponLists = Object.entries(onlineData.weaponCombos).filter(
  ([, combos]) => combos.length < 15
);
const invalidLegends = Object.keys(onlineData.legendWeapons).filter((legend) => {
  const count = comboList.children.filter((row) =>
    row.textContent.startsWith(`${legend} —`)
  ).length;
  return count < 30;
});

if (renderedRows !== 300 || invalidWeaponLists.length || invalidLegends.length) {
  throw new Error(
    `Online dataset invalid: ${renderedRows} rows, ` +
      `${invalidWeaponLists.length} short weapon lists, ` +
      `${invalidLegends.length} short legend lists.`
  );
}

if (!html.includes("orientation: portrait") || !html.includes("orientation: landscape")) {
  throw new Error("Responsive orientation rules are missing.");
}

console.log(`Validated ${renderedRows} online combos across 10 legends.`);
