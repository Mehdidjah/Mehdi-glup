
import assert from 'assert';
import path from 'path';
import { once } from 'events';
import Vinyl from 'vinyl';
import sourceMaps from 'gulp-sourcemaps';
import mehdiPlugin, { RUNTIME_PATH } from './index.js';


const fixtures = {
  'fixture.js': 'import {Foo} from \'./foo\';',
  'errored.js': 'cons x = 1;',
  'calc.js': 'import {a, b} from "util/constants";\nimport {add} from "calc/add";\nconsole.log(add(a, b));',
  'util/constants.js': 'export var a = 5;\nexport var b = 3;',
  'calc/add.js': 'export function add (...args) {\n\treturn args.reduce((sum, val) => sum + val, 0);\n};'
};


function getFixtureFile(name) {
  return new Vinyl({
    cwd: process.cwd(),
    base: path.join(process.cwd(), 'fixture' + name.substring(0, name.lastIndexOf('/'))),
    path: path.join(process.cwd(), 'fixture', name),
    contents: Buffer.from(fixtures[name])
  });
}


it('transpiles ES6 -> ES5 with Traceur', async () => {
  const stream = mehdiPlugin({ blockBinding: true });
  const filePromise = once(stream, 'data');
  stream.write(getFixtureFile('fixture.js'));
  const [file] = await filePromise;
  const contents = file.contents.toString();
  assert(/Foo/.test(contents));
});


it('generates inline source maps', async () => {
  const init = sourceMaps.init();
  const write = sourceMaps.write();
  init.pipe(mehdiPlugin()).pipe(write);

  const vinylFile = new Vinyl({
    cwd: process.cwd(),
    base: path.join(process.cwd(), 'fixture'),
    path: path.join(process.cwd(), 'fixture/fixture.js'),
    contents: Buffer.from('[].map(v => v + 1)'),
    sourceMap: ''
  });

  const filePromise = once(write, 'data');
  init.write(vinylFile);
  init.end();

  const [file] = await filePromise;
  assert.strictEqual(file.sourceMap.sources[0], 'fixture.js');
  const contents = file.contents.toString();
  assert(/function/.test(contents));
  assert.strictEqual((contents.match(/sourceMappingURL/g) || []).length, 1);
});


it('passes syntax errors through', async () => {
  const stream = mehdiPlugin();
  const errPromise = new Promise(resolve => stream.on('error', resolve));
  stream.write(getFixtureFile('errored.js'));
  const err = await errPromise;
  assert(/Semi-colon expected|Unexpected identifier|Unexpected token/.test(err.message));
});


it('exposes Traceur runtime path', () => {
  assert.strictEqual(typeof RUNTIME_PATH, 'string');
  assert(RUNTIME_PATH.length > 0);
});