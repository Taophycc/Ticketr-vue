import { reactive, watchEffect } from 'vue';

const themeState = reactive({
  theme: 'light',
});

// This function should only be called once in the app's lifecycle (from App.vue).
export const initTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  let currentTheme = 'light'; // Default theme

  if (savedTheme) {
    currentTheme = savedTheme;
  } else {
    currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // Apply the theme directly to the DOM at initialization to prevent flashing
  if (currentTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  
  // Set the reactive state, which will be used by components
  themeState.theme = currentTheme;
};

// This composable provides access to the shared state and a function to change it.
export const useTheme = () => {
  const toggleTheme = () => {
    const newTheme = themeState.theme === 'light' ? 'dark' : 'light';
    themeState.theme = newTheme;
    
    // Also update localStorage when toggling
    localStorage.setItem('theme', newTheme);
  };

  return { themeState, toggleTheme };
};

// This effect ensures that any change to the reactive themeState (e.g., from toggleTheme)
// is reflected in the DOM.
watchEffect(() => {
  if (themeState.theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
});
