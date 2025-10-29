<template>
  <div class="fixed top-4 right-4 z-50 animate-slide-in">
    <div :class="[bgColor, 'text-white px-6 py-4 rounded-lg shadow-lg max-w-md flex items-center justify-between']">
      <span>{{ message }}</span>
      <button
        @click="$emit('close')"
        class="ml-4 text-white hover:text-gray-200 focus:outline-none"
        aria-label="Close notification"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Toast',
  props: {
    message: {
      type: String,
      required: true
    },
    type: {
      type: String,
      default: 'error',
      validator: (value) => ['success', 'error', 'info'].includes(value)
    }
  },
  emits: ['close'],
  computed: {
    bgColor() {
      switch (this.type) {
        case 'success':
          return 'bg-green-500';
        case 'error':
          return 'bg-red-500';
        case 'info':
          return 'bg-blue-500';
        default:
          return 'bg-gray-500';
      }
    }
  },
  mounted() {
    setTimeout(() => {
      this.$emit('close');
    }, 5000);
  }
};
</script>


