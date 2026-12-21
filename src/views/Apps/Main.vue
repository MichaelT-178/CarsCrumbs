<template>
  <div class="apps-page">
    <header>
      <h1>Mac apps</h1>
      <p class="intro">Useful and fun apps for your Mac.</p>
    </header>

    <ul class="app-list">
      <li v-for="app in apps" :key="app.id">
        <a
          class="app-card"
          :href="app.link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="app-art">
            <img :src="`/apps/${app.image}`" alt="" class="app-icon" width="400" height="400" />
          </div>

          <div class="app-info">
            <h2>{{ app.name }}</h2>
            <p>{{ app.description }}</p>
            <span class="app-link">View on the App Store</span>
          </div>
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup>

const apps = [
  {
    id: 1,
    name: "DaisyDisk",
    description: "Easily see what's taking up storage on your Mac and free up space by removing unwanted files.",
    link: "https://apps.apple.com/us/app/daisydisk/id411643860?mt=12",
    image: "DaisyDisk.webp"
  },
  {
    id: 2,
    name: "Weatherling",
    description: "Bring your Mac desktop to life with realistic rain, snow, falling leaves, and other animated weather effects.",
    link: "https://apps.apple.com/us/app/weatherling-live-weather-fx/id6813641198?mt=12",
    image: "Weatherling.webp"
  },
]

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
  display: grid;
  grid-template-columns: 340px 1fr;
  min-height: 320px;
  border-radius: 28px;
  background-color: #1c3a5a;
  color: #ffffff;
  text-decoration: none;
}

.app-card:focus-visible {
  outline: 3px solid #ffffff;
  outline-offset: 4px;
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
}

.app-card:hover .app-link {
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
}

</style>
