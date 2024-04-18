# Mehdiplugin 🚀

**Mehdiplugin** is a **Gulp plugin** that transpiles modern **ES6+ JavaScript** to **ES5** using **Traceur**, with support for **source maps** and **module formats**.  

---

## Features ✨

- Transpile **ES6+ syntax** (`import/export`, arrow functions, `let/const`) to ES5  
- Generate **inline or external source maps**  
- Support **CommonJS, AMD, and other module formats**  
- Handle **syntax errors** gracefully  
- Lightweight and easy to integrate with **Gulp workflows**  

---

## Installation 💻

```bash
npm install --save-dev mehdiplugin
```

---

## Usage 📦

```js
import gulp from 'gulp';
import mehdiPlugin from 'mehdiplugin';
import sourcemaps from 'gulp-sourcemaps';

gulp.task('build', () =>
  gulp.src('src/**/*.js')
    .pipe(sourcemaps.init())
    .pipe(mehdiPlugin({ modules: 'commonjs', blockBinding: true }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest('dist'))
);
```

- `src/**/*.js` → your source JS files  
- `dist/` → output folder for transpiled files  

---

## Options ⚙️

`mehdiPlugin([options])`  

| Option           | Type      | Default      | Description |
|-----------------|-----------|-------------|-------------|
| `modules`       | string    | `"commonjs"` | Module format (`commonjs`, `amd`, `register`, etc.) |
| `blockBinding`  | boolean   | `false`      | Enable `let` and `const` transpilation |
| `inputSourceMap`| object    | `undefined`  | Pass existing source maps for merging |

---

## Source Maps 🗺️

Supports **gulp-sourcemaps**:

```js
import gulp from 'gulp';
import mehdiPlugin from 'mehdiplugin';
import sourcemaps from 'gulp-sourcemaps';
import concat from 'gulp-concat';

gulp.task('build', () =>
  gulp.src('src/**/*.js')
    .pipe(sourcemaps.init())
    .pipe(mehdiPlugin())
    .pipe(concat('all.js'))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest('dist'))
);
```

---

## Tests ✅

Your plugin comes with **unit tests**:

```bash
npx mocha test.js
```

- Tests ES6 → ES5 transpilation  
- Checks **source maps generation**  
- Handles **syntax errors**  
- Confirms **Traceur runtime path**  

---

## Runtime Path 🛠️

You can access the Traceur runtime path:

```js
import { RUNTIME_PATH } from 'mehdiplugin';
console.log(RUNTIME_PATH);
```

---

## License 📝

MIT © **Mehdi Djahraoui**  
