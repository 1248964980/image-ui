import Vue from 'vue'
import App from './App.vue'
import MyImage from 'image-ui'
Vue.config.productionTip = false

Vue.component('MyImage', MyImage)

new Vue({
  render: h => h(App),
}).$mount('#app')
