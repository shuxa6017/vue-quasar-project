<template>
  <q-card flat bordered>
    <q-card-section>
      <div class="text-h6">
        {{ title }}
      </div>
      <div class="text-subtitle2 text-grey-7">
        {{ subtitle }}
      </div>
    </q-card-section>

    <q-separator />

    <q-card-section>
      <q-form ref="formRef" @submit.prevent="onSubmitInternal">
        <div class="row q-col-gutter-md">
          <div class="col-12">
            <q-input
              v-model="localTitle"
              label="Title"
              filled
              :rules="titleRules"
              :disable="submitting"
              autocomplete="off"
              data-testid="item-title-input"
            />
          </div>

          <div class="col-12">
            <q-input
              v-model="localDescription"
              type="textarea"
              label="Description"
              filled
              autogrow
              :rules="descriptionRules"
              :disable="submitting"
              data-testid="item-description-input"
            />
          </div>
        </div>

        <div class="row justify-end q-gutter-sm q-mt-md">
          <q-btn
            flat
            color="primary"
            label="Cancel"
            :disable="submitting"
            @click="emit('cancel')"
          />
          <q-btn
            unelevated
            color="primary"
            :label="submitLabel"
            type="submit"
            :loading="submitting"
            data-testid="item-submit-button"
          />
        </div>
      </q-form>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';

const props = withDefaults(
  defineProps<{
    modelValue?: {
      title?: string;
      description?: string;
    };
    submitting?: boolean;
    mode?: 'create' | 'edit';
  }>(),
  {
    modelValue: () => ({}),
    submitting: false,
    mode: 'create',
  },
);

const emit = defineEmits<{
  (e: 'submit', payload: { title: string; description: string }): void;
  (e: 'cancel'): void;
}>();

const formRef = ref();
const localTitle = ref(props.modelValue?.title ?? '');
const localDescription = ref(props.modelValue?.description ?? '');

watch(
  () => props.modelValue,
  (val) => {
    localTitle.value = val?.title ?? '';
    localDescription.value = val?.description ?? '';
  },
  { deep: true },
);

const title = computed(() =>
  props.mode === 'edit' ? 'Edit item' : 'Create new item',
);

const subtitle = computed(() =>
  props.mode === 'edit'
    ? 'Update the fields and save your changes.'
    : 'Fill in the form to create a new item.',
);

const submitLabel = computed(() =>
  props.mode === 'edit' ? 'Save changes' : 'Create item',
);

// Basic but production-acceptable validation rules.
const titleRules = [
  (val: string) => !!val && val.trim().length > 0 || 'Title is required',
  (val: string) => !val || val.trim().length <= 120 || 'Max 120 characters',
];

const descriptionRules = [
  (val: string) =>
    !!val && val.trim().length > 0 || 'Description is required',
];

async function onSubmitInternal() {
  const form = formRef.value as { validate: () => Promise<boolean> };
  if (!form) {
    return;
  }
  const valid = await form.validate();
  if (!valid) return;

  emit('submit', {
    title: localTitle.value,
    description: localDescription.value,
  });
}
</script>

<style scoped>
.q-card {
  max-width: 640px;
  margin: 0 auto;
}
</style>


