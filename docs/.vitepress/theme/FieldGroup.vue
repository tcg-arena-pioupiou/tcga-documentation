<script setup>
import { computed } from 'vue'
import fields from '../../fields/fields.json'

const props = defineProps({
  id: { type: String, required: true }
})

const group = computed(() => fields.find(g => g.id === props.id))

// Certains groupes (cards, game, event context...) décrivent des valeurs
// de lecture, pas des paramètres optionnels/obligatoires — "required" n'a
// alors aucun sens et la clé est absente de tous leurs fields. Dans ce
// cas, on masque la colonne entière plutôt que de deviner une valeur.
const hasRequiredColumn = computed(() =>
  group.value?.fields?.some(f => f.required !== undefined) ?? false
)

const typeMeta = {
  string:  { label: 'string',  pip: 'S'  },
  number:  { label: 'number',  pip: 'N'  },
  boolean: { label: 'boolean', pip: 'B'  },
  array:   { label: 'array',   pip: '[]' },
  object:  { label: 'object',  pip: '{}' }
}
</script>

<template>
  <div v-if="!group" class="field-group-error">
    ⚠ No field group found with id "{{ id }}" in fields.json
  </div>
  <div v-else class="field-group">
    <p v-if="group.description" class="field-group-desc">{{ group.description }}</p>
    <div class="table-scroll">
    <table class="fields-table">
      <thead>
        <tr>
          <th>Field</th>
          <th>Type</th>
          <th v-if="hasRequiredColumn">Required</th>
          <th>Description</th>
          <th>Example</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="f in group.fields" :key="f.name">
          <td><code>{{ f.name }}</code></td>
          <td>
            <span class="pip" :class="'pip-' + f.type" :title="typeMeta[f.type]?.label || f.type">
              {{ typeMeta[f.type]?.pip || '?' }}
            </span>
          </td>
          <td v-if="hasRequiredColumn">
            <span v-if="f.required" class="badge badge-required">required</span>
            <span v-else class="badge badge-optional">optional</span>
          </td>
          <td class="field-desc">
            {{ f.description }}
            <div v-if="f.values && f.values.length" class="values-row">
              <span class="values-label">possible values:</span>
              <code v-for="v in f.values" :key="v" class="enum-chip">{{ v }}</code>
            </div>
          </td>
          <td><code v-if="f.example" class="field-example">{{ f.example }}</code></td>
        </tr>
      </tbody>
    </table>
    </div>
  </div>
</template>

<style scoped>
.field-group-error{
  padding: 12px 16px;
  border: 1px solid var(--vp-c-danger-1);
  color: var(--vp-c-danger-1);
  border-radius: 6px;
  font-family: var(--vp-font-family-mono);
  font-size: .85rem;
}
.field-group-desc{ color: var(--vp-c-text-2); margin: 0 0 12px; }

.table-scroll{ overflow-x: auto; margin: 8px 0 28px; }
.fields-table{
  width: 100%;
  border-collapse: collapse;
  font-size: .87rem;
  margin: 0;
}
.fields-table th{
  text-align: left;
  font-family: var(--vp-font-family-mono);
  font-size: .68rem;
  text-transform: uppercase;
  letter-spacing: .08em;
  color: var(--vp-c-text-3);
  padding: 8px 10px;
  border-bottom: 1px solid var(--vp-c-divider);
  white-space: nowrap;
}
.fields-table td{
  padding: 10px;
  border-bottom: 1px solid var(--vp-c-divider);
  vertical-align: top;
  color: var(--vp-c-text-2);
}
.fields-table tr:last-child td{ padding-bottom: 12px; }
.fields-table code{ white-space: nowrap; }
.field-desc{ min-width: 220px; }
.fields-table code.field-example{ color: var(--vp-c-text-3); white-space: pre; display: block; line-height: 1.5; }

.values-row{
  display: flex; flex-wrap: wrap; align-items: center; gap: 5px;
  margin-top: 7px;
}
.values-label{
  font-family: var(--vp-font-family-mono); font-size: .64rem; text-transform: uppercase;
  letter-spacing: .06em; color: var(--vp-c-text-3); margin-right: 2px;
}
.enum-chip{
  background: var(--vp-c-brand-soft); color: var(--tcg-main-light);
  border: 1px solid rgba(233,69,96,0.28); border-radius: 4px;
  padding: 1px 7px; font-size: .74rem; white-space: nowrap;
}

.pip{
  display:inline-flex; align-items:center; justify-content:center;
  min-width: 22px; height: 20px; padding: 0 4px; border-radius: 4px;
  font-family: var(--vp-font-family-mono); font-size: .62rem; font-weight: 700;
  color: #12121a;
}
.pip-string{ background: var(--pip-string); }
.pip-number{ background: var(--pip-number); }
.pip-boolean{ background: var(--pip-boolean); color: #fff; }
.pip-array{ background: var(--pip-array); }
.pip-object{ background: var(--pip-object); color: #fff; }

.badge{
  display:inline-block; padding: 2px 8px; border-radius: 4px;
  font-family: var(--vp-font-family-mono); font-size: .68rem; font-weight: 600;
  white-space: nowrap;
}
.badge-required{ background: rgba(233,69,96,0.16); color: var(--vp-c-brand-1); }
.badge-optional{ background: var(--vp-c-bg-alt); color: var(--vp-c-text-3); border: 1px solid var(--vp-c-divider); }
</style>