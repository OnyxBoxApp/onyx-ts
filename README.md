# Onyx TS

Turns TypeScript into JavaScript. One file, 121 KB, nothing to install.

```bash
node onyx-ts.mjs src --outDir out
```

It runs anywhere Node does. There's also a faster Mac version on the [releases page](https://github.com/OnyxBoxApp/onyx-ts/releases). It isn't signed with Apple, so your Mac may warn you first.

## It converts. It doesn't check.

It takes the types out and leaves the rest of your code alone, so line numbers stay put. It won't tell you about type mistakes. Keep using `tsc --noEmit` for that.

## How it did

On four real projects it converted 9,771 of 9,772 files. The one it couldn't do, it named, with the line and the reason. A real app's own tests gave the same results with our JavaScript as with esbuild's: 2,230 passed, and the same 157 couldn't start either way, because that copy was missing packages.

3,785 files on an M1 Mac, the middle of five runs, taking turns:

| | Size | Time |
|---|---|---|
| esbuild 0.25.11 | 9.9 MB | 3.07 s |
| Onyx TS for Mac | 1.1 MB (both chips) | 0.69 s |
| Onyx TS, one file, any computer | 121 KB | 2.15 s |

Times moved around between runs because the Mac was busy. esbuild also bundles, shrinks code, and targets older browsers. We don't.

## What it can't do yet

- Decorators, and namespaces with code in them. It names the file and moves on.
- `.cts` files, source maps, and `tsconfig.json`. It doesn't read any of them.
- `.tsx` always becomes React's automatic JSX.
- It hasn't had an outside security review.

It never writes into the folder your source is in, and never puts two sources in one output. If the output folder already has a file with the same name, it's replaced.

It ends with 0 if every file was converted, and 3 if some weren't.

The [tests](tests) run on Windows, Linux and Mac, on Node 20 and 24.

## Use it from code

```js
import { convert } from "./onyx-ts.mjs";
convert("let a: number = 1").toString(); // let a = 1
```

## Terms

Free for anyone, at work too. Pass it along if you like, unchanged. The source isn't included. It comes as is, with no warranty.

Claude wrote the code. Made by [Onyx Box](https://github.com/OnyxBoxApp).
