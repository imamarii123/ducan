const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: 'popis', component: () => import('pages/PopisKnjigaPage.vue') },
      { path: 'unos', component: () => import('pages/UnosKnjigePage.vue') },
      { path: 'test1', component: () => import('pages/Test1Page.vue') },
      { path: 'test2', component: () => import('pages/Test2Page.vue') }
    ]
  }
]

export default routes
