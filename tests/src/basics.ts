#!/usr/bin/env node
type Pair<T> = { left: T; right: T };
interface Named { name: string }
enum Color { Red, Green = 5, Blue }
class Box<T> implements Named {
  private items: T[] = [];
  constructor(public name: string, readonly size?: number) {}
  add(x: T): this { this.items.push(x); return this; }
  get first(): T | undefined { return this.items[0]!; }
}
const swap = <T,>({ left, right }: Pair<T>): Pair<T> => ({ left: right, right: left });
const b = new Box<number>("snake").add(1 as number).add(2);
console.log(b.name, b.first, Color.Blue, Color[5], swap({ left: "é", right: "🖤" }).left satisfies string);
