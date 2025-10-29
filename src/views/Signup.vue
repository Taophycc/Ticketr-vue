<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
    <Toast v-if="toast" :message="toast.message" :type="toast.type" @close="toast = null" />
    <div class="flex-grow flex items-center justify-center px-4 py-12">
      <div class="max-w-md w-full">
        <div class="text-center mb-8">
          <router-link to="/" class="text-3xl font-bold text-primary dark:text-indigo-400 hover:text-primary-light dark:hover:text-indigo-300 transition">Ticketr</router-link>
          <h2 class="mt-6 text-3xl font-bold text-gray-900 dark:text-white">Create Your Account</h2>
          <p class="mt-2 text-gray-600 dark:text-gray-300">Join Ticketr and start managing tickets efficiently</p>
        </div>
        <div class="bg-white dark:bg-gray-800 py-8 px-6 shadow-xl rounded-2xl">
          <form @submit.prevent="handleSubmit" class="space-y-6" novalidate>
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Full Name</label>
              <input id="name" v-model="formData.name" type="text" autocomplete="name" :class="['w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-indigo-400 focus:border-transparent transition bg-white dark:bg-gray-700 text-gray-900 dark:text-white dark:placeholder-gray-400', errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']" placeholder="John Doe" :aria-invalid="!!errors.name"/>
              <p v-if="errors.name" class="mt-2 text-sm text-red-600 dark:text-red-500">{{ errors.name }}</p>
            </div>
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Email Address</label>
              <input id="email" v-model="formData.email" type="email" autocomplete="email" :class="['w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-indigo-400 focus:border-transparent transition bg-white dark:bg-gray-700 text-gray-900 dark:text-white dark:placeholder-gray-400', errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']" placeholder="you@example.com" :aria-invalid="!!errors.email"/>
              <p v-if="errors.email" class="mt-2 text-sm text-red-600 dark:text-red-500">{{ errors.email }}</p>
            </div>
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Password</label>
              <input id="password" v-model="formData.password" type="password" autocomplete="new-password" :class="['w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-indigo-400 focus:border-transparent transition bg-white dark:bg-gray-700 text-gray-900 dark:text-white dark:placeholder-gray-400', errors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']" placeholder="••••••••" :aria-invalid="!!errors.password"/>
              <p v-if="errors.password" class="mt-2 text-sm text-red-600 dark:text-red-500">{{ errors.password }}</p>
            </div>
            <div>
              <label for="confirmPassword" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Confirm Password</label>
              <input id="confirmPassword" v-model="formData.confirmPassword" type="password" autocomplete="new-password" :class="['w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-indigo-400 focus:border-transparent transition bg-white dark:bg-gray-700 text-gray-900 dark:text-white dark:placeholder-gray-400', errors.confirmPassword ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']" placeholder="••••••••" :aria-invalid="!!errors.confirmPassword"/>
              <p v-if="errors.confirmPassword" class="mt-2 text-sm text-red-600 dark:text-red-500">{{ errors.confirmPassword }}</p>
            </div>
            <button type="submit" class="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-light transition focus:outline-none focus:ring-4 focus:ring-primary focus:ring-opacity-50 dark:focus:ring-indigo-400">Create Account</button>
          </form>
          <div class="mt-6 text-center">
            <p class="text-gray-600 dark:text-gray-300">Already have an account? <router-link to="/auth/login" class="text-primary dark:text-indigo-400 hover:text-primary-light dark:hover:text-indigo-300 font-semibold focus:outline-none focus:underline">Sign in</router-link></p>
          </div>
          <div class="mt-4 text-center">
            <router-link to="/" class="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none focus:underline">← Back to Home</router-link>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>
<script>
import { authService } from '../utils/auth';
import Toast from '../components/Toast.vue';
import Footer from '../components/Footer.vue';
export default {
  name: 'Signup',
  components: { Toast, Footer },
  data() { return { formData: { name: '', email: '', password: '', confirmPassword: '' }, errors: {}, toast: null }; },
  methods: {
    validateForm() { const newErrors = {}; if (!this.formData.name.trim()) { newErrors.name = 'Name is required'; } if (!this.formData.email.trim()) { newErrors.email = 'Email is required'; } else if (!this.formData.email.includes('@')) { newErrors.email = 'Invalid email format'; } if (!this.formData.password) { newErrors.password = 'Password is required'; } else if (this.formData.password.length < 6) { newErrors.password = 'Password must be at least 6 characters'; } if (!this.formData.confirmPassword) { newErrors.confirmPassword = 'Please confirm your password'; } else if (this.formData.password !== this.formData.confirmPassword) { newErrors.confirmPassword = 'Passwords do not match'; } this.errors = newErrors; return Object.keys(newErrors).length === 0; },
    async handleSubmit() { if (!this.validateForm()) { return; } try { authService.signup(this.formData.name, this.formData.email, this.formData.password, this.formData.confirmPassword); this.toast = { message: 'Account created successfully!', type: 'success' }; setTimeout(() => { this.$router.push('/dashboard'); }, 1000); } catch (error) { this.toast = { message: error.message, type: 'error' }; } }
  },
  watch: { 'formData.name'() { if (this.errors.name) delete this.errors.name; }, 'formData.email'() { if (this.errors.email) delete this.errors.email; }, 'formData.password'() { if (this.errors.password) delete this.errors.password; }, 'formData.confirmPassword'() { if (this.errors.confirmPassword) delete this.errors.confirmPassword; } }
};
</script>
