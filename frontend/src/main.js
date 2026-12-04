import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import './style.css';
import { useNotificationStore } from './stores/notification';

// Restore saved theme mode (light/dark) before mount to prevent flash
if (localStorage.getItem('theme_mode') === 'dark') {
  document.documentElement.classList.add('dark');
}

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

// Initialize notification store and global modern dialog handlers
const notificationStore = useNotificationStore(pinia);

// Seamlessly replace standard browser alert across entire application
window.alert = (message) => {
  return notificationStore.alert(message);
};

// Global modern dialog & toast shortcuts
window.$alert = (msg, title, type) => notificationStore.alert(msg, title, type);
window.$confirm = (msg, title) => notificationStore.confirm(msg, title);
window.$toast = (msg, type, duration) => notificationStore.toast(msg, type, duration);
window.$notify = notificationStore;

// Global scroll-reveal directive (v-reveal) using IntersectionObserver
app.directive('reveal', {
  mounted(el, binding) {
    let dir = 'up';
    let delay = 0;

    if (typeof binding.value === 'number') {
      delay = binding.value;
    } else if (typeof binding.value === 'string') {
      dir = binding.value;
    } else if (binding.value && typeof binding.value === 'object') {
      dir = binding.value.dir || 'up';
      delay = binding.value.delay || 0;
    }

    if (binding.modifiers.scale) dir = 'scale';
    else if (binding.modifiers.left) dir = 'left';
    else if (binding.modifiers.right) dir = 'right';
    else if (binding.modifiers.up) dir = 'up';

    el.classList.add('reveal-init', `reveal-${dir}`);
    if (delay) {
      el.style.transitionDelay = `${delay}ms`;
    }

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('reveal-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('reveal-visible');
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );

    el._revealObserver = observer;
    observer.observe(el);
  },
  unmounted(el) {
    if (el._revealObserver) {
      el._revealObserver.disconnect();
    }
  },
});

app.mount('#app');
