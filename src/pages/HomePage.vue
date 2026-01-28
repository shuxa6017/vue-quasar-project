<template>
  <q-page padding class="column q-gutter-md">
    <div class="row items-center justify-between q-mb-md">
      <div>
        <div class="text-h5 text-weight-medium">Dashboard</div>
        <div class="text-subtitle2 text-grey-7">
          Overview of your items and quick actions.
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

    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-4">
        <q-card class="full-height">
          <q-card-section>
            <div class="text-subtitle2 text-grey-7">Total items</div>
            <div class="text-h4 text-weight-bold q-mt-xs">
              {{ totalCount }}
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-8">
        <q-card class="full-height">
          <q-card-section>
            <div class="row items-center justify-between q-mb-sm">
              <div class="text-subtitle1">Latest items</div>
              <q-btn
                flat
                color="primary"
                label="View all"
                :to="{ name: 'items.list' }"
              />
            </div>

            <div v-if="latestItems.length === 0" class="text-grey-6">
              No items yet. Start by creating your first item.
            </div>

            <q-list v-else separator>
              <q-item
                v-for="item in latestItems"
                :key="item.id"
                clickable
                :to="{ name: 'items.edit', params: { id: item.id } }"
              >
                <q-item-section>
                  <q-item-label class="text-weight-medium">
                    {{ item.title }}
                  </q-item-label>
                  <q-item-label caption>
                    {{ formatDate(item.createdAt) }}
                  </q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-icon name="chevron_right" />
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useItemsStore } from '../stores/items';

const itemsStore = useItemsStore();

onMounted(() => {
  // Re-sync from storage on initial load.
  itemsStore.fetchItems();
});

const totalCount = computed(() => itemsStore.totalCount);
const latestItems = computed(() => itemsStore.sortedItems.slice(0, 5));

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString();
}
</script>

<style scoped>
.full-height {
  height: 100%;
}
</style>


