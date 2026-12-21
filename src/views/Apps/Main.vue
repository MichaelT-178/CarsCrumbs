<template>
  <div class="apps-page">
    <header>
      <h1>Mac apps</h1>
      <p class="intro">Useful and fun apps for your Mac.</p>
    </header>

    <ul class="app-list">
      <li v-for="app in apps" :key="app.id">
        <div class="app-card">
          <div class="app-art">
            <img :src="`/apps/${app.image}`" alt="" class="app-icon" width="400" height="400" />
          </div>

          <div class="app-info">
            <h2>{{ app.name }}</h2>
            <p>{{ app.description }}</p>
            <div class="app-actions">
              <RouterLink class="app-link open-app" :to="`/${app.slug}`" :aria-label="`View ${app.name}`">
                View app
              </RouterLink>
              <a
                class="app-link store-link"
                :href="app.link"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`${app.name} on the App Store`"
              >
                App Store
              </a>
            </div>
          </div>
        </div>
      </li>
    </ul>

    <dialog
      ref="dialog"
      class="app-modal"
      aria-labelledby="modal-title"
      @click.self="dialog.close()"
      @close="leaveApp"
    >
      <div v-if="selectedApp" class="modal-content">
        <button type="button" class="modal-close" aria-label="Close" @click="dialog.close()">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
          </svg>
        </button>
        <img :src="`/apps/${selectedApp.image}`" alt="" class="modal-icon" width="400" height="400" />
        <h2 id="modal-title">{{ selectedApp.name }}</h2>
        <p>{{ selectedApp.description }}</p>
        <a class="app-link" :href="selectedApp.link" target="_blank" rel="noopener noreferrer">
          View on the App Store
        </a>
      </div>
    </dialog>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const apps = [
  {
    id: 1,
    name: "DaisyDisk",
    slug: "daisy-disk",
    description: "Easily see what's taking up storage on your Mac and free up space by removing unwanted files.",
    link: "https://apps.apple.com/us/app/daisydisk/id411643860?mt=12",
    image: "DaisyDisk.webp"
  },
  {
    id: 2,
    name: "Weatherling",
    slug: "weatherling",
    description: "Bring your Mac desktop to life with realistic rain, snow, falling leaves, and other animated weather effects.",
    link: "https://apps.apple.com/us/app/weatherling-live-weather-fx/id6813641198?mt=12",
    image: "Weatherling.webp"
  },
]

// The URL decides which app is open, so links and the back button work
const dialog = ref(null);
const selectedApp = computed(() => apps.find((app) => app.slug === route.params.slug));

const syncDialog = () => {
  if (selectedApp.value) {
    if (!dialog.value.open) dialog.value.showModal();
  } else {
    dialog.value.close();
    // Unknown app
    if (route.params.slug) router.replace('/');
  }
};

const leaveApp = () => {
  if (!selectedApp.value) return;
  // Go back if we came from the list, so closing doesn't pile up history
  if (window.history.state?.back === '/') router.back();
  else router.replace('/');
};

onMounted(syncDialog);
watch(() => route.params.slug, syncDialog, { flush: 'post' });

</script>

<style scoped>
.apps-page {
  max-width: 1128px;
  margin: 0 auto;
  padding: 80px 24px 96px;
  font-family: "Helvetica", Arial, sans-serif;
  color: #ffffff;
}

header {
  margin-bottom: 48px;
}

h1 {
  font-size: clamp(44px, 7vw, 76px);
  line-height: 1;
  letter-spacing: -0.035em;
}

.intro {
  margin-top: 16px;
  font-size: clamp(18px, 2vw, 22px);
  line-height: 1.4;
  color: #b9c8dc;
}

.app-list {
  display: grid;
  gap: 24px;
  list-style: none;
}

.app-card {
  position: relative;
  display: grid;
  grid-template-columns: 340px 1fr;
  min-height: 320px;
  border-radius: 28px;
  background-color: #1c3a5a;
  color: #ffffff;
}

.app-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.app-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 48px 56px 48px 0;
}

h2 {
  font-size: clamp(32px, 4vw, 46px);
  line-height: 1.1;
  letter-spacing: -0.025em;
}

.app-info p {
  max-width: 520px;
  margin: 16px 0 32px;
  font-size: 18px;
  line-height: 1.5;
  color: #c8d6e6;
}

.app-link {
  padding: 14px 24px;
  border-radius: 999px;
  background-color: #ffffff;
  color: #14263b;
  font-size: 16px;
  font-weight: bold;
  text-decoration: none;
}

/* Clicking anywhere on the card, except the App Store button, opens the app */
.open-app::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 28px;
}

.store-link {
  position: relative;
  z-index: 1;
  background-color: transparent;
  box-shadow: inset 0 0 0 2px #8fa9c4;
  color: #ffffff;
}

.app-link:focus-visible {
  outline: 3px solid #ffffff;
  outline-offset: 3px;
}

.app-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.app-art {
  display: grid;
  place-items: center;
}

.app-icon {
  width: 240px;
  height: 240px;
}

.app-modal {
  width: min(680px, calc(100% - 32px));
  max-height: calc(100dvh - 32px);
  margin: auto;
  border: none;
  border-radius: 32px;
  background-color: #1c3a5a;
  color: #ffffff;
}

.app-modal[open] {
  animation: zoom-in 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.app-modal::backdrop {
  background-color: rgb(4 9 18 / 0.75);
  backdrop-filter: blur(10px);
}

.modal-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48px 56px 56px;
  text-align: center;
}

.modal-icon {
  width: min(320px, 70%, 36dvh);
  height: auto;
}

.modal-content h2 {
  margin-top: 8px;
  font-size: clamp(38px, 7vw, 60px);
}

.modal-content p {
  max-width: 480px;
  margin: 16px 0 32px;
  font-size: 20px;
  line-height: 1.5;
  color: #c8d6e6;
}

.modal-close {
  position: absolute;
  top: 20px;
  right: 20px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background-color: #2b4d70;
  color: #ffffff;
  cursor: pointer;
}

.modal-close:hover {
  background-color: #3a6089;
}

.modal-close:focus-visible {
  outline: 3px solid #ffffff;
  outline-offset: 3px;
}

@keyframes zoom-in {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-modal[open] {
    animation: none;
  }
}

@media (max-width: 760px) {
  .apps-page {
    padding: 48px 16px 64px;
  }

  header {
    margin-bottom: 32px;
  }

  .app-list {
    gap: 16px;
  }

  .app-card {
    grid-template-columns: 1fr;
  }

  .app-art {
    padding-top: 32px;
  }

  .app-icon {
    width: 184px;
    height: 184px;
  }

  .app-info {
    padding: 28px 24px 32px;
  }

  .app-info p {
    margin: 12px 0 24px;
    font-size: 17px;
  }

  .modal-content {
    padding: 40px 24px;
  }

  .modal-content p {
    font-size: 18px;
  }
}

</style>

<style>
/* Keep the page behind the modal from scrolling */
html:has(.app-modal[open]) {
  overflow: hidden;
}
</style>
