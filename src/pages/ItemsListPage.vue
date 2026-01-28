<template>
  <q-page padding>
    <div class="row items-center justify-between q-mb-md">
      <div>
        <div class="text-h5 text-weight-medium">Items</div>
        <div class="text-subtitle2 text-grey-7">
          Manage your items with full CRUD support.
        </div>
      </div>
      <q-btn
        color="primary"
        unelevated
        icon="add"
        label="Create item"
        :to="{ name: 'items.create' }"
      />
    </div>

    <q-card>
      <q-card-section>
        <q-table
          :rows="rows"
          :columns="columns"
          row-key="id"
          :loading="isLoading"
          :pagination="pagination"
          @update:pagination="(val) => (pagination = val)"
          flat
          bordered
          :no-data-label="noDataLabel"
          :rows-per-page-options="[5, 10, 20]"
        >
          <template #loading>
            <q-inner-loading showing>
              <q-spinner color="primary" />
            </q-inner-loading>
          </template>

          <template #body-cell-actions="props">
            <q-td :props="props">
              <q-btn
                flat
                dense
                color="primary"
                icon="edit"
                round
                size="sm"
                :to="{ name: 'items.edit', params: { id: props.row.id } }"
              />
              <q-btn
                flat
                dense
                color="negative"
                icon="delete"
                round
                size="sm"
                @click="confirmDelete(props.row.id)"
              />
            </q-td>
          </template>

          <template #body-cell-createdAt="props">
            <q-td :props="props">
              {{ formatDate(props.row.createdAt) }}
            </q-td>
          </template>
        </q-table>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useQuasar, QTableProps } from 'quasar';
import { useItemsStore, type Item } from '../stores/items';

const $q = useQuasar();
const itemsStore = useItemsStore();

const pagination = ref<QTableProps['pagination']>({
  page: 1,
  rowsPerPage: 5,
  sortBy: 'createdAt',
  descending: true,
});

const columns: QTableProps['columns'] = [
  {
    name: 'title',
    field: 'title',
    label: 'Title',
    align: 'left',
    sortable: true,
  },
  {
    name: 'description',
    field: 'description',
    label: 'Description',
    align: 'left',
    sortable: false,
  },
  {
    name: 'createdAt',
    field: 'createdAt',
    label: 'Created at',
    align: 'left',
    sortable: true,
  },
  {
    name: 'actions',
    label: '',
    field: 'id',
    align: 'right',
  },
];

onMounted(() => {
  itemsStore.fetchItems();
});

const isLoading = computed(() => itemsStore.isLoading);
const rows = computed<Item[]>(() => itemsStore.sortedItems);

const noDataLabel = computed(() =>
  isLoading.value ? 'Loading items...' : 'No items yet. Create one to get started.',
);

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString();
}

function confirmDelete(id: string) {
  $q.dialog({
    title: 'Delete item',
    message: 'Are you sure you want to permanently delete this item?',
    cancel: {
      label: 'Cancel',
      flat: true,
      color: 'primary',
    },
    ok: {
      label: 'Delete',
      color: 'negative',
    },
    persistent: true,
  }).onOk(async () => {
    const removed = await itemsStore.deleteItem(id);
    if (removed) {
      $q.notify({
        type: 'positive',
        message: 'Item deleted',
      });
    } else {
      $q.notify({
        type: 'negative',
        message: 'Item not found; it may have been removed already.',
      });
    }
  });
}
</script>


