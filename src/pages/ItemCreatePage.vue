<template>
  <q-page padding>
    <div class="row items-center justify-between q-mb-md">
      <div>
        <div class="text-h5 text-weight-medium">Create item</div>
        <div class="text-subtitle2 text-grey-7">
          Provide a title and description to create a new item.
        </div>
      </div>
    </div>

    <item-form
      :submitting="isSubmitting"
      mode="create"
      @submit="handleSubmit"
      @cancel="handleCancel"
    />
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';
import { useItemsStore } from '../stores/items';
import ItemForm from '../components/ItemForm.vue';

const router = useRouter();
const $q = useQuasar();
const itemsStore = useItemsStore();

const isSubmitting = ref(false);

async function handleSubmit(payload: { title: string; description: string }) {
  try {
    isSubmitting.value = true;
    await itemsStore.createItem(payload);
    $q.notify({
      type: 'positive',
      message: 'Item created successfully',
    });
    router.push({ name: 'items.list' });
  } catch (e) {
    console.error(e);
    $q.notify({
      type: 'negative',
      message: 'Failed to create item',
    });
  } finally {
    isSubmitting.value = false;
  }
}

function handleCancel() {
  router.push({ name: 'items.list' });
}
</script>


