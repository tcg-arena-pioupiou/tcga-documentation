<script setup>
import fields from '../../fields/fields.json'
import FieldGroup from './FieldGroup.vue'
</script>

<template>
  <div class="field-reference">
    <section v-for="group in fields" :key="group.id" class="field-reference-section">
      <h2 :id="group.id">{{ group.title }}</h2>
      <FieldGroup :id="group.id" />
    </section>
  </div>
</template>

<style scoped>
.field-reference-section{ margin-bottom: 8px; }
</style>
