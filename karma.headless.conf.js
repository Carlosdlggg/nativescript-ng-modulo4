// Corre las mismas pruebas de Jasmine en Chrome headless (sin emulador):
//   npm run test:unit
// Los specs se empaquetan con esbuild en tests-dist/ y Karma genera el reporte JUnit
// en reports/junit/TESTS-noticias.xml (karma-junit-reporter).
module.exports = (config) => {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    files: ['tests-dist/**/*.js'],
    reporters: ['progress', 'junit'],
    junitReporter: {
      outputDir: 'reports/junit',
      outputFile: 'TESTS-noticias.xml',
      useBrowserName: false,
      suite: 'noticias',
    },
    browsers: ['ChromeHeadlessNoSandbox'],
    customLaunchers: {
      ChromeHeadlessNoSandbox: { base: 'ChromeHeadless', flags: ['--no-sandbox'] },
    },
    singleRun: true,
  })
}
