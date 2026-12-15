import { createPinia } from 'pinia'
import CollectionView from './views/CollectionView.vue'
import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import GuideView from './views/GuideView.vue'
import CatalogView from './views/CatalogView.vue'
import DetailView from './views/DetailView.vue'
import './style.css'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomeView, meta: { title: 'Domov' } },
    { path: '/katalog', component: CatalogView, meta: { title: 'Katalóg' } },
    { path: '/katalog/:id', component: DetailView, meta: { title: 'Detail hodiniek' } },
    { path: '/zbierka', component: CollectionView, meta: { title: 'Moja zbierka' } },
    { path: '/sprievodca', component: GuideView, meta: { title: 'Sprievodca' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.path !== from.path) return { top: 0 }
  },
})

router.afterEach(to => {
  document.title = to.meta.title + ' | WatchCollection'
})

createApp(App).use(createPinia()).use(router).mount('#app')
