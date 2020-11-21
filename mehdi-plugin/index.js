'use strict';
import through from 'through2';
import applySourceMap from 'vinyl-sourcemaps-apply';
import traceur from 'traceur';
import PluginError from 'plugin-error';

const mehdiplugin = (options = {}) => {
  return through.obj(function (file, enc, cb) {
    if (file.isNull()) {
      cb(null, file);
      return;
    }

    if (file.isStream()) {
      cb(new PluginError('mehdiplugin', 'Streaming not supported'));
      return;
    }

    options = Object.assign({
      modules: 'commonjs',
      inputSourceMap: file.sourceMap
    }, options);

    try {
      const compiler = new traceur.NodeCompiler(options);
      const ret = compiler.compile(
        file.contents.toString(),
        file.relative,
        file.relative,
        file.base
      );
      const sourceMap = file.sourceMap && compiler.getSourceMap();

      if (ret) {
        file.contents = Buffer.from(ret);
      }

      if (sourceMap) {
        applySourceMap(file, sourceMap);
      }

      this.push(file);
    } catch (err) {
      const msg = Array.isArray(err) ? err.join('\n') : err;
      this.emit('error', new PluginError('mehdiplugin', msg, {
        fileName: file.path,
        showStack: false
      }));
    }

    cb();
  });
};

// Export as ES module
export default mehdiplugin;
export const RUNTIME_PATH = traceur.RUNTIME_PATH;