// Configuración de Karma para correr las pruebas en el dispositivo/emulador:
//   ns test android
// Incluye karma-junit-reporter: al terminar genera reports/junit/TESTS-noticias.xml
module.exports = (config) => {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    files: ['src/tests/**/*.spec.ts'],
    exclude: [],
    preprocessors: {},
    reporters: ['progress', 'junit'],
    junitReporter: {
      outputDir: 'reports/junit',
      outputFile: 'TESTS-noticias.xml',
      useBrowserName: false,
      suite: 'noticias',
    },
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,
    customLaunchers: {
      android: { base: 'NS', platform: 'android' },
      ios: { base: 'NS', platform: 'ios' },
    },
    singleRun: false,
  })
}
