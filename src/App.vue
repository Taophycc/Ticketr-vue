<template>
  <router-view />
</template>

<script>
import { initTheme } from './utils/theme';

export default {
  name: 'App',
  created() {
    initTheme();
  }
};
</script>
