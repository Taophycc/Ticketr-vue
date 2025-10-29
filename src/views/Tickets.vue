<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <Toast v-if="toast" :message="toast.message" :type="toast.type" @close="toast = null" />
    <header class="bg-white dark:bg-gray-800 shadow-sm">
      <div class="max-w-container mx-auto px-4 py-3">
        <div class="flex justify-between items-center">
          <router-link to="/" class="text-lg md:text-2xl font-bold text-primary dark:text-indigo-400 hover:text-primary-light transition">Ticketr</router-link>
          <div class="flex items-center gap-4">
            <span class="text-gray-600 dark:text-gray-300">Welcome, <strong>{{ user?.name || 'User' }}</strong></span>
            <div class="border-l border-gray-300 dark:border-gray-600 h-6"></div>
            <theme-toggle />
            <button @click="handleLogout" class="bg-primary hover:bg-primary-light text-white px-4 py-2 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2">Logout</button>
          </div>
        </div>
      </div>
    </header>
    <main class="max-w-container mx-auto px-4 py-12">
      <router-link to="/dashboard" class="text-primary dark:text-indigo-400 hover:text-primary-light dark:hover:text-indigo-300 font-semibold inline-block mb-4 transition">&larr; Back to Dashboard</router-link>
      <div class="flex justify-between items-center mb-8">
        <div>
          <h1 class="md:text-4xl text-xl font-bold text-gray-900 dark:text-white mb-2">Ticket Management</h1>
          <p class="text-sm text-gray-600 dark:text-gray-400">Create, view, edit, and delete tickets</p>
        </div>
        <button @click.prevent="openCreateModal" class="bg-primary text-white px-4 py-2 md:px-6 md:py-3 rounded-lg font-semibold hover:bg-primary-light transition focus:outline-none focus:ring-4 focus:ring-primary focus:ring-opacity-50">+ Create Ticket</button>
      </div>
      <div v-if="tickets.length === 0" class="bg-white dark:bg-gray-800 p-12 rounded-2xl shadow-lg text-center">
        <svg class="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 576 512"><path d="M128 160h320v192H128zm400 96c0 26.51 21.49 48 48 48v96c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48v-96c26.51 0 48-21.49 48-48s-21.49-48-48-48v-96c0-26.51 21.49-48 48-48h480c26.51 0 48 21.49 48 48v96c-26.51 0-48 21.49-48 48m-48-104c0-13.255-10.745-24-24-24H120c-13.255 0-24 10.745-24 24v208c0 13.255 10.745 24 24 24h336c13.255 0 24-10.745 24-24z" /></svg>
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">No tickets yet</h3>
        <p class="text-gray-600 dark:text-gray-400 mb-4">Get started by creating your first ticket</p>
        <button @click.prevent="openCreateModal" class="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-light transition focus:outline-none focus:ring-4 focus:ring-primary focus:ring-opacity-50">Create Your First Ticket</button>
      </div>
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="ticket in tickets" :key="ticket.id" class="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
          <div class="flex justify-between items-start mb-4">
            <span :class="[getStatusColor(ticket.status), 'text-white px-3 py-1 rounded-full text-sm font-semibold']">{{ getStatusLabel(ticket.status) }}</span>
            <span class="text-sm text-gray-500 dark:text-gray-400">#{{ ticket.id }}</span>
          </div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{{ ticket.title }}</h3>
          <p v-if="ticket.description" class="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">{{ ticket.description }}</p>
          <div class="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
            <span class="capitalize">Priority: {{ ticket.priority }}</span>
            <span>{{ formatDate(ticket.createdAt) }}</span>
          </div>
          <div class="flex gap-2">
            <button @click="openEditModal(ticket)" class="flex-1 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-light transition focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">Edit</button>
            <button @click="handleDelete(ticket)" class="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">Delete</button>
          </div>
        </div>
      </div>
    </main>
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white">{{ modalMode === 'create' ? 'Create New Ticket' : 'Edit Ticket' }}</h2>
            <button @click="closeModal" class="text-gray-400 hover:text-gray-600 dark:text-gray-300 dark:hover:text-white focus:outline-none" aria-label="Close modal"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
          </div>
          <form @submit.prevent="handleSubmit" class="space-y-4" novalidate>
            <div>
              <label for="title" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Title <span class="text-red-500">*</span></label>
              <input id="title" v-model="formData.title" type="text" :class="['w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-indigo-400 focus:border-transparent transition bg-white dark:bg-gray-700 text-gray-900 dark:text-white dark:placeholder-gray-400', errors.title ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']" placeholder="Enter ticket title" :aria-invalid="!!errors.title"/>
              <p v-if="errors.title" class="mt-2 text-sm text-red-600 dark:text-red-500">{{ errors.title }}</p>
            </div>
            <div>
              <label for="description" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Description</label>
              <textarea id="description" v-model="formData.description" rows="4" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-indigo-400 transition bg-white dark:bg-gray-700 text-gray-900 dark:text-white dark:placeholder-gray-400" placeholder="Enter ticket description (optional)"></textarea>
            </div>
            <div>
              <label for="status" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Status <span class="text-red-500">*</span></label>
              <select id="status" v-model="formData.status" :class="['w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-indigo-400 focus:border-transparent transition bg-white dark:bg-gray-700 text-gray-900 dark:text-white', errors.status ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']" :aria-invalid="!!errors.status">
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="closed">Closed</option>
              </select>
              <p v-if="errors.status" class="mt-2 text-sm text-red-600 dark:text-red-500">{{ errors.status }}</p>
            </div>
            <div>
              <label for="priority" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Priority</label>
              <select id="priority" v-model="formData.priority" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-indigo-400 transition bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div class="flex gap-3 pt-4">
              <button type="button" @click="closeModal" class="flex-1 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-100 px-4 py-3 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-500 transition focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2">Cancel</button>
              <button type="submit" class="flex-1 bg-primary text-white px-4 py-3 rounded-lg font-semibold hover:bg-primary-light transition focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">{{ modalMode === 'create' ? 'Create' : 'Update' }}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
    <div v-if="deleteConfirm" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6">
        <div class="text-center">
          <div class="w-16 h-16 bg-red-100 dark:bg-red-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Delete Ticket</h3>
          <p class="text-gray-600 dark:text-gray-300 mb-6">Are you sure you want to delete "<strong>{{ deleteConfirm.title }}</strong>"? This action cannot be undone.</p>
          <div class="flex gap-3">
            <button @click="deleteConfirm = null" class="flex-1 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-100 px-4 py-3 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-500 transition focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2">Cancel</button>
            <button @click="confirmDelete" class="flex-1 bg-red-500 text-white px-4 py-3 rounded-lg font-semibold hover:bg-red-600 transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">Delete</button>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>
<script>
import { authService } from '../utils/auth';
import { ticketService } from '../utils/tickets';
import Toast from '../components/Toast.vue';
import Footer from '../components/Footer.vue';
import ThemeToggle from '../components/ThemeToggle.vue';
export default {
  name: 'Tickets',
  components: { Toast, Footer, ThemeToggle },
  data() { return { user: null, tickets: [], toast: null, showModal: false, modalMode: 'create', currentTicket: null, deleteConfirm: null, formData: { title: '', description: '', status: 'open', priority: 'medium' }, errors: {} }; },
  mounted() {
    this.user = authService.getCurrentUser();
    this.loadTickets();
    if (history.state && history.state.openCreateModal) {
      this.openCreateModal();
    }
  },
  methods: { loadTickets() { this.tickets = ticketService.getAll(); }, handleLogout() { authService.logout(); this.$router.push('/'); }, openCreateModal() { this.modalMode = 'create'; this.formData = { title: '', description: '', status: 'open', priority: 'medium' }; this.errors = {}; this.showModal = true; }, openEditModal(ticket) { this.modalMode = 'edit'; this.currentTicket = ticket; this.formData = { title: ticket.title, description: ticket.description || '', status: ticket.status, priority: ticket.priority || 'medium' }; this.errors = {}; this.showModal = true; }, closeModal() { this.showModal = false; this.currentTicket = null; this.errors = {}; }, validateForm() { const newErrors = {}; if (!this.formData.title.trim()) { newErrors.title = 'Title is required'; } if (!this.formData.status) { newErrors.status = 'Status is required'; } if (!['open', 'in_progress', 'closed'].includes(this.formData.status)) { newErrors.status = 'Invalid status value'; } this.errors = newErrors; return Object.keys(newErrors).length === 0; }, async handleSubmit() { if (!this.validateForm()) { return; } try { if (this.modalMode === 'create') { ticketService.create(this.formData); this.toast = { message: 'Ticket created successfully!', type: 'success' }; } else { ticketService.update(this.currentTicket.id, this.formData); this.toast = { message: 'Ticket updated successfully!', type: 'success' }; } this.loadTickets(); this.closeModal(); } catch (error) { this.toast = { message: error.message, type: 'error' }; } }, handleDelete(ticket) { this.deleteConfirm = ticket; }, confirmDelete() { try { ticketService.delete(this.deleteConfirm.id); this.toast = { message: 'Ticket deleted successfully!', type: 'success' }; this.loadTickets(); this.deleteConfirm = null; } catch (error) { this.toast = { message: error.message, type: 'error' }; } }, getStatusColor(status) { switch (status) { case 'open': return 'bg-status-open'; case 'in_progress': return 'bg-status-progress'; case 'closed': return 'bg-status-closed'; default: return 'bg-gray-500'; } }, getStatusLabel(status) { switch (status) { case 'open': return 'Open'; case 'in_progress': return 'In Progress'; case 'closed': return 'Closed'; default: return status; } }, formatDate(dateString) { return new Date(dateString).toLocaleDateString(); } },
  watch: { 'formData.title'() { if (this.errors.title) delete this.errors.title; }, 'formData.status'() { if (this.errors.status) delete this.errors.status; } }
};
</script>
