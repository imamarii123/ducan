Obični tamplate za stranicu

<template>

  <q-page padding>

    <h1>Popis knjiga</h1>

  </q-page>

</template>


Rute 

children: [

  { path: '', component: () => import('pages/IndexPage.vue') },

  { path: 'popis', component: () => import('pages/PopisKnjigaPage.vue') },

]


Mainrouta kada se doaje link 

<template>

  <q-layout view="hHh lpR fFf">

    <!-- Sidebar -->

    <q-drawer v-model="leftDrawerOpen" side="left" bordered>

      <q-list>

        <q-item clickable to="/">

          <q-item-section avatar>

            <q-icon name="home" />

          </q-item-section>

          <q-item-section>Početna</q-item-section>

        </q-item>

        

        <q-item clickable to="/planputovanja">

          <q-item-section avatar>

            <q-icon name="beach_access" />

          </q-item-section>

          <q-item-section>Plan putovanja</q-item-section>

        </q-item>

      </q-list>

    </q-drawer>


    <!-- Sadržaj stranice -->

    <q-page-container>

      <router-view />

    </q-page-container>

  </q-layout>

</template>


<script setup>

import { ref } from 'vue'

const leftDrawerOpen = ref(true)

</script>


Routa

const routes = [

  {

    path: '/',

    component: () => import('layouts/MainLayout.vue'),


    children: [

      { path: '', component: () => import('pages/IndexPage.vue') },

      { path: 'planputovanja', component: () => import('pages/PlanPutovanjePage.vue') },



      // PAŽNJA: Ovdje nema zareza, jer je ovo zadnji element u children nizu.

    ]

  },


  // Uvijek ostaviti 404 rutu na kraju

  {

    path: '/:catchAll(.*)*',

    component: () => import('pages/ErrorNotFound.vue'),

  },

]


export default routes


napravljena stranica:

<template>

  <q-page class="q-pa-md">

    <div class="q-gutter-md">

      

      <q-card-section>

        <div class="text-h4"> Plan putovanja</div>

        <div class="text-subtitle1">Ovo je stranica za odabir ljetne destinacije.</div>

      </q-card-section>


      <q-card>

        <q-card-section>

          <div class="text-h6 q-mb-md">Plaža</div>

          

          <img

            src="~assets/slika.jpg" 

            alt="Slika plaže"

            style="max-width: 500px; height: auto;"

            class="rounded-borders"

          >

          

        </q-card-section>

      </q-card>

      

    </div>

  </q-page>

</template>


<script setup>

// Nema potrebe za posebnim kodom

</script>


