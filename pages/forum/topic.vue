<script setup lang="ts">
useHead({ title: 'Тема форума — Medical School' })
</script>

<template>
  <DesignStage>
    <AppSidebar />
    <ForumTopicDesktop mode="quick" />
  </DesignStage>
  <MobileShell>
    <MobileThread mode="quick" />
  </MobileShell>
</template>
