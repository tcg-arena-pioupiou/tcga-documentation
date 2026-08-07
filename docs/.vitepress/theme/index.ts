import DefaultTheme from 'vitepress/theme'
import './custom.css'
import FieldGroup from './FieldGroup.vue'
import FieldReference from './FieldReference.vue'
import type { Theme } from 'vitepress'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // Available in every .md file, no import needed:
    //   <FieldGroup id="general" />
    //   <FieldReference />  (renders every group in fields.json)
    app.component('FieldGroup', FieldGroup)
    app.component('FieldReference', FieldReference)
  }
} satisfies Theme
