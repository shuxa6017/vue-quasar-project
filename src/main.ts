import { createApp } from 'vue';
import { Quasar, Dialog, Notify } from 'quasar';
import { createPinia } from 'pinia';
import router from './router';
import App from './App.vue';

// Quasar CSS & icon set imports.
// In a real Quasar CLI project these are usually managed via quasar.config,
// but importing here keeps this snippet self-contained.
import 'quasar/dist/quasar.css';
import '@quasar/extras/material-icons/material-icons.css';

const app = createApp(App);

const pinia = createPinia();

app.use(Quasar, {
  plugins: {
    Dialog,
    Notify,
  },
});

app.use(pinia);
app.use(router);

app.mount('#app');


