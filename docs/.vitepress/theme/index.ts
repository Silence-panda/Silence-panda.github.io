import DefaultTheme from 'vitepress/theme'
import './style.css'
import Home from './components/Home.vue'
import { data as autoStats } from './stats.data.ts'

// enhanceApp 里


export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Home', Home)
    app.provide('stats', autoStats)
  }
}
