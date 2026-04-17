module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      // Указываем на наш новый файл
      tsconfig: 'tsconfig.jest.json',
      diagnostics: false // Полностью отключаем проверку настроек в тестах
    }],
  },
};