# play_ground

TypeScript playground for experimenting with language features — interfaces, generics, types, and classes.

## Contents

| File | Description |
| --- | --- |
| `play_ground.ts` | Interfaces, classes, and basic type annotations |
| `genericos.ts` | Generic types and type aliases |

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- TypeScript compiler (`tsc`)

```bash
npm install -g typescript
```

## Usage

Compile and inspect the emitted JavaScript:

```bash
tsc            # compiles all .ts files (uses tsconfig.json)
npx tsc --noEmit   # type-check only, no output files
```

Or compile a single file:

```bash
tsc play_ground.ts
```

## License

[MIT](LICENSE)
