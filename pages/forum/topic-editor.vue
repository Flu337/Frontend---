<script setup lang="ts">
useHead({ title: 'Ответ в теме — Medical School' })
</script>

<template>
  <DesignStage>
    <AppSidebar />
    <ForumTopicDesktop mode="editor" />
  </DesignStage>
  <MobileShell>
    <MobileThread mode="editor" />
  </MobileShell>
</template>
