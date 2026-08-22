import Vue from 'vue';
import VueRouter from 'vue-router';
import routes from './routes';

Vue.use(VueRouter);

export default function () {
  const Router = new VueRouter({
    mode: 'hash',
    routes
  });

  return Router;
}
