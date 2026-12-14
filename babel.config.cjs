/**
 * Configuración de Babel exclusiva para Jest.
 *
 * Permite transformar JSX y módulos ESM a CommonJS durante la ejecución
 * de las pruebas unitarias, además de traducir `import.meta.env` hacia
 * `process.env` para mantener compatibilidad con Vite.
 */
function transformImportMetaEnv({ types: t }) {
  return {
    name: 'reemplazar-import-meta-para-jest',
    visitor: {
      MetaProperty(path) {
        if (
          t.isIdentifier(path.node.meta, { name: 'import' }) &&
          t.isIdentifier(path.node.property, { name: 'meta' })
        ) {
          path.replaceWith(
            t.objectExpression([
              t.objectProperty(
                t.identifier('env'),
                t.memberExpression(t.identifier('process'), t.identifier('env'))
              ),
              t.objectProperty(t.identifier('hot'), t.identifier('undefined')),
            ])
          );
        }
      },
    },
  };
}

module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
  plugins: [transformImportMetaEnv],
};
