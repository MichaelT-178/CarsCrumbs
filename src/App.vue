<template>
  <div id="app">
    <template v-if="!isAlternate">
      <div v-if="!authStore.isSpecialNavBar">
        <component :is="isMobile ? MobileNavBar : NavBar" key="nav" />
      </div>
      <div v-else>
        <span class="alternative-purple-header">
          <img :src="PurpleLogo" alt="alternative crumbs logo" class="alternative-crumbs-logo"/>
        </span>
      </div>
    </template>
    <main :class="mainClass">
      <router-view />
    </main>
  </div>
</template>


<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { useHead, useSeoMeta } from '@unhead/vue';
import NavBar from "./components/NavBar.vue";
import MobileNavBar from "./components/MobileNavBar.vue";
import { useAuthStore } from './stores/auth';
import { isAlternate } from './router';
import PurpleLogo from './assets/logos/purple-logo.png';

const isMobile = ref(window.innerWidth <= 800);

const authStore = useAuthStore();
const route = useRoute();

// SEO
const title = 'CarsCrumbs';

const description = 'CarsCrumbs is a fictional bakery based in Raleigh, North Carolina, offering delicious baked goods.';

const image = 'https://carscrumbs.com/screenshots/CarsCrumbsPreview.png';

const canonical = computed(() =>
  `https://carscrumbs.com${route.path}`
);

useSeoMeta({
  title,
  description,

  ogTitle: title,
  ogDescription: description,
  ogImage: image,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/png',
  ogUrl: canonical,
  ogType: 'website',
  ogSiteName: 'CarsCrumbs',

  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: image
});

useHead({
  htmlAttrs: {
    class: isAlternate ? 'apps-site' : ''
  },
  link: [
    {
      rel: 'icon',
      type: 'image/png',
      href: '/favicon.png'
    },
    {
      rel: 'icon',
      href: '/favicon.ico',
      sizes: '32x32'
    },
    {
      rel: 'canonical',
      href: canonical
    }
  ]
});

// Existing functionality
const updateWindowSize = () => {
  isMobile.value = window.innerWidth <= 800;
};

onMounted(() => {
  authStore.setSpecialNavBar(false);
  window.addEventListener('resize', updateWindowSize);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateWindowSize);
});

const mainClass = computed(() => {
  // No nav bar on the apps subdomain, so no top padding needed
  if (isAlternate) return '';
  return isMobile.value ? 'mobile-content' : 'desktop-content';
});

</script>


<style>
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

html, body {
  background-color: #F2F2F2;
  /* background-color: #00b3ad; */
}

/* apps.carscrumbs.com / apps.localhost */
html.apps-site {
  min-height: 100%;
  background-color: #081120;
  background-image:
    radial-gradient(ellipse 75% 680px at 100% 0, #17467a, transparent),
    radial-gradient(ellipse 60% 520px at 0 0, #14294f, transparent),
    radial-gradient(ellipse 80% 480px at 50% 100%, #12305a, transparent);
  background-repeat: no-repeat;
}

html.apps-site body {
  background-color: transparent;
}

.alternative-purple-header {
  background-color: #620086;
  width: 100vw;
  position: fixed;
  top: 0;
  z-index: 1000;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.alternative-crumbs-logo {
  height: 70px;
  width: auto;
  /* border: 1px solid white; */
  border-radius: 8px;
  /* box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); */
}

.mobile-content {
  padding-top: 112px;
}

.desktop-content {
  padding-top: 120px;
}

</style>
