<script setup lang="ts">
import { LOREM_PRIMARY, LOREM_SECONDARY } from '~/data/content'
import { useAssetUrl } from '~/utils/assets'

useHead({ title: 'О сайте Medical School' })
const assetUrl = useAssetUrl()
</script>

<template>
  <DesignStage>
    <AppSidebar />

    <main class="about">
      <SectionHeading title="О сайте Medical School" :width="1220" />

      <div class="about__body">
        <div class="about__text">
          <p>{{ LOREM_PRIMARY }}</p>
          <p>{{ LOREM_SECONDARY }}</p>
        </div>
        <img
          class="about__illustration"
          :src="assetUrl('images/medical-illustration.svg')"
          width="499"
          height="470"
          alt="Медицинские работники в масках: врач с чашкой Петри, исследователь с пробиркой и лаборант за микроскопом"
        >
      </div>
    </main>
  </DesignStage>

  <MobileShell>
    <article class="m-about">
      <header class="m-heading">
        <h1 class="m-heading__title">О сайте Medical School</h1>
        <span class="m-heading__accent" aria-hidden="true" />
      </header>
      <div class="m-about__text">
        <p>{{ LOREM_PRIMARY }}</p>
        <p>{{ LOREM_SECONDARY }}</p>
      </div>
      <img
        class="m-about__illustration"
        :src="assetUrl('images/medical-illustration.svg')"
        width="499"
        height="470"
        alt="Медицинские работники в масках: врач с чашкой Петри, исследователь с пробиркой и лаборант за микроскопом"
      >
    </article>
  </MobileShell>
</template>

<style scoped lang="scss">
.about {
  position: absolute;
  top: 44px;
  left: 380px;
  width: 1220px;
}

.about__body {
  position: relative;
  width: 1220px;
  height: 723px;
  margin-top: 8px;
}

.about__text {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  row-gap: 20px;
  width: 1220px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  transform: translateY(1px);
}

.about__text p {
  width: 1220px;
}

.about__illustration {
  position: absolute;
  top: 273.29px;
  left: 360.46px;
  display: block;
  width: 499.07px;
  height: 469.714px;
  max-width: none;
  pointer-events: none;
  user-select: none;
}

.m-about {
  color: var(--ink);
}

.m-heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  row-gap: 8px;
}

.m-heading__title {
  color: var(--ink);
  font-size: 24px;
  font-weight: 600;
  line-height: 30px;
}

.m-heading__accent {
  display: block;
  width: 57px;
  height: 4px;
  border-radius: 5px;
  background: var(--green);
}

.m-about__text {
  display: flex;
  flex-direction: column;
  row-gap: 16px;
  margin-top: 20px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  overflow-wrap: anywhere;
}

.m-about__illustration {
  display: block;
  width: 100%;
  max-width: 499px;
  height: auto;
  margin: 24px auto 0;
}
</style>
