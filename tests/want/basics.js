#!/usr/bin/env node


var Color; (function (Color) { Color[Color["Red"] = 0] = "Red"; Color[Color["Green"] = 5] = "Green"; Color[Color["Blue"] = 6] = "Blue"; })(Color || (Color = {}));
class Box { name; size;
  items = [];
  constructor(name, size) { this.name = name; this.size = size;}
  add(x) { this.items.push(x); return this; }
  get first() { return this.items[0]; }
}
const swap = ({ left, right }) => ({ left: right, right: left });
const b = new Box("snake").add(1).add(2);
console.log(b.name, b.first, Color.Blue, Color[5], swap({ left: "é", right: "🖤" }).left);
