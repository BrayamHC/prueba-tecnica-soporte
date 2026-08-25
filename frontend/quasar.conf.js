/* eslint-env node */
const path = require('path');
const env = require('dotenv').config().parsed || {};

module.exports = function (ctx) {
  return {
    boot: [],

    css: ['app.scss'],

    extras: ['material-icons'],

    build: {
      vueRouterMode: 'hash',
      env: {
        VUE_APP_API_BASE_URL: env.VUE_APP_API_BASE_URL,
        VUE_APP_AUTH_TOKEN: env.VUE_APP_AUTH_TOKEN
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
