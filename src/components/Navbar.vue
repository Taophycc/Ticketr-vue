<template>
  <nav :class="navClasses">
    <div class="max-w-container mx-auto flex justify-between items-center">
      <!-- Logo -->
      <router-link to="/" :class="['text-2xl', 'font-bold', linkColor]">
        Ticketr
      </router-link>

      <!-- Nav Links & Toggle (Desktop) -->
      <div class="hidden md:flex items-center space-x-6">
        <a href="#" :class="[linkColor, hoverBg, 'px-3', 'py-2', 'rounded-lg']">Features</a>
        <a href="#" :class="[linkColor, hoverBg, 'px-3', 'py-2', 'rounded-lg']">Pricing</a>
        
        <div :class="['border-l', 'h-6', isScrolled || isMenuOpen ? 'border-gray-300 dark:border-gray-600' : 'border-gray-100 dark:border-gray-700']"></div>

        <theme-toggle />

        <router-link 
          to="/auth/login"
          :class="[linkColor, hoverBg, 'px-5', 'py-2', 'rounded-lg', 'font-medium']"
        >
          Login
        </router-link>
        <router-link 
          to="/auth/signup"
          :class="['font-semibold', 'transition', 'shadow-sm', getStartedClasses, 'px-5', 'py-2', 'rounded-lg']"
        >
          Get Started
        </router-link>
      </div>

      <!-- Mobile Menu Button -->
      <div class="md:hidden">
        <button @click="isMenuOpen = !isMenuOpen" :class="linkColor" aria-label="Toggle menu">
          <svg v-if="isMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isMenuOpen" class="md:hidden mt-4 pb-4">
      <div class="flex flex-col items-center space-y-2">
        <a href="#" :class="[linkColor, hoverBg, 'px-3', 'py-2', 'rounded-lg', 'w-full', 'text-center']">Features</a>
        <a href="#" :class="[linkColor, hoverBg, 'px-3', 'py-2', 'rounded-lg', 'w-full', 'text-center']">Pricing</a>
        <div :class="['border-t', 'w-full', 'my-2', isScrolled || isMenuOpen ? 'border-gray-200 dark:border-gray-700' : 'border-gray-100 dark:border-gray-700']"></div>
        <router-link 
          to="/auth/login"
          :class="[linkColor, hoverBg, 'px-5', 'py-2', 'rounded-lg', 'font-medium', 'w-full', 'text-center']"
        >
          Login
        </router-link>
        <router-link 
          to="/auth/signup"
          class="font-semibold transition shadow-sm bg-primary text-white hover:bg-primary-light px-5 py-2 rounded-lg w-full text-center"
        >
          Get Started
        </router-link>
        <div :class="['border-t', 'w-full', 'my-2', isScrolled || isMenuOpen ? 'border-gray-200 dark:border-gray-700' : 'border-gray-100 dark:border-gray-700']"></div>
        <div class="py-2">
          <theme-toggle />
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import ThemeToggle from './ThemeToggle.vue';

export default {
  name: 'Navbar',
  components: {
    ThemeToggle,
  },
  data() {
    return {
      isScrolled: false,
      isMenuOpen: false,
    };
  },
  computed: {
    navClasses() {
      return `fixed top-0 left-0 right-0 z-50 p-4 transition-all duration-300 ${this.isScrolled || this.isMenuOpen ? 'bg-white shadow-md dark:bg-gray-900' : 'bg-transparent'}`;
    },
    linkColor() {
      return this.isScrolled || this.isMenuOpen ? 'text-gray-700 dark:text-gray-200' : 'text-white';
    },
    hoverBg() {
      return this.isScrolled || this.isMenuOpen ? 'hover:bg-gray-100 dark:hover:bg-gray-800' : 'hover:bg-white hover:bg-opacity-20';
    },
    getStartedClasses() {
        return this.isScrolled || this.isMenuOpen ? 'bg-primary text-white hover:bg-primary-light' : 'bg-white text-primary hover:bg-gray-200';
    }
  },
  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 10;
    },
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  },
};
</script>