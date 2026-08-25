/* eslint-env node */
const path = require('path');

module.exports = function (ctx) {
  return {
    boot: [],

    css: ['app.scss'],

    extras: ['material-icons'],

    build: {
      vueRouterMode: 'hash',
      env: {
        VUE_APP_API_BASE_URL: process.env.VUE_APP_API_BASE_URL || 'http://localhost:3000/dev'
      }
    },

    devServer: {
      open: true,
      port: 8080
    },

framework: {
  iconSet: 'material-icons',
  config: {},
  components: [
    'QTable', 'QTd', 'QTh', 'QTr',
    'QInput', 'QSelect', 'QBtn', 'QForm',
    'QPage', 'QPageContainer', 'QLayout',
    'QHeader', 'QToolbar', 'QToolbarTitle',
    'QList', 'QItem', 'QItemSection', 'QItemLabel'
  ],
  directives: [],
  plugins: ['Notify']
},

    animations: [],

    build_ctx: ctx,

    resolve: {
      alias: {
        src: path.resolve(__dirname, 'src')
      }
    }
  };
};
