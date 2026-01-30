/* eslint-env node */
/* global module */

module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'olx-blue': '#002f34'
      },
      spacing: {
        '100': '25rem'
      }
      ,
      zIndex: {
        '100': '100'
      }
    }
  },
  plugins: []
}
