<script setup lang="ts">
import { LOREM_PRIMARY, LOREM_SECONDARY } from '~/data/content'

useHead({ title: 'О сайте Medical School' })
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
          src="/images/medical-illustration.svg"
          width="499"
          height="470"
          alt="Медицинские работники в масках: врач с чашкой Петри, исследователь с пробиркой и лаборант за микроскопом"
        >
      </div>
    </main>
  </DesignStage>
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
</style>
