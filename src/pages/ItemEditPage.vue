<template>
  <q-page padding>
    <div class="row items-center justify-between q-mb-md">
      <div>
        <div class="text-h5 text-weight-medium">Edit item</div>
        <div class="text-subtitle2 text-grey-7">
          Update the fields and save your changes.
        </div>
      </div>
    </div>

    <div v-if="!item && !isLoading" class="text-negative">
      Item not found. It may have been removed.
      <q-btn
        flat
        color="primary"
        label="Back to list"
        class="q-ml-sm"
        :to="{ name: 'items.list' }"
      />
    </div>

    <item-form
      v-else
      :model-value="item"
      :submitting="isSubmitting"
      mode="edit"
      @submit="handleSubmit"
      @cancel="handleCancel"
    />
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useQuasar } from 'quasar';
import { useItemsStore, type Item } from '../stores/items';
import ItemForm from '../components/ItemForm.vue';

const route = useRoute();
const router = useRouter();
const $q = useQuasar();
const itemsStore = useItemsStore();

const isSubmitting = ref(false);

const id = computed(() => String(route.params.id));

const item = computed<Item | undefined>(() => itemsStore.getById(id.value));

const isLoading = computed(() => itemsStore.isLoading);

onMounted(async () => {
  // Ensure we have the freshest data
  await itemsStore.fetchItems();

  if (!item.value) {
    $q.notify({
      type: 'warning',
      message: 'Item not found. It may have been removed.',
    });
  }
});

async function handleSubmit(payload: { title: string; description: string }) {
  if (!id.value) return;
  try {
    isSubmitting.value = true;
    const updated = await itemsStore.updateItem(id.value, payload);
    if (!updated) {
      $q.notify({
        type: 'negative',
        message: 'Item not found. It may have been removed.',
      });
      return;
    }
    $q.notify({
      type: 'positive',
      message: 'Item updated successfully',
    });
    router.push({ name: 'items.list' });
  } catch (e) {
    console.error(e);
    $q.notify({
      type: 'negative',
      message: 'Failed to update item',
    });
  } finally {
    isSubmitting.value = false;
  }
}

function handleCancel() {
  router.push({ name: 'items.list' });
}
</script>


