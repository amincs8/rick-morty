<template>
  <label class="w-full block">
    <input
      type="text"
      v-model="textValue"
      :class="['text-input', inputClass]"
      :placeholder
      @keydown.enter="onEnterKeyDown"
      autocomplete="off"
      v-on="listeners"
    />
  </label>
</template>

<script lang="ts" setup>
import type { ClassValue } from "vue";

// Emits & Props
const emit = defineEmits<{
  "update:modelValue": [string];
}>();
const props = withDefaults(
  defineProps<{
    placeholder?: string;
    inputClass?: ClassValue;
    modelValue?: string;
    delayUpdate?: number | false;
    listeners?: object;
  }>(),
  {
    delayUpdate: false,
    modelValue: "",
  },
);

const textValue = ref("");

watch(
  () => props.modelValue,
  (newValue) => {
    textValue.value = newValue ?? "";
  },
  { immediate: true },
);

watch(textValue, (newValue, _oldValue, onCleanUp) => {
  if (props.delayUpdate) {
    const timeout = setTimeout(() => {
      emit("update:modelValue", newValue);
    }, props.delayUpdate);

    onCleanUp(() => clearTimeout(timeout));
  } else {
    emit("update:modelValue", newValue);
  }
});

//
function onEnterKeyDown() {
  emit("update:modelValue", textValue.value);
}
</script>
