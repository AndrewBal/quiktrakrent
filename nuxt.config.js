const pkg = require('./package')

module.exports = {
  server: {
    port: 4000,
    host: '0.0.0.0',
  },
  mode: 'spa',
  
   router: {
    base: '/quikrent/' 
  },
 
  
  head: {
    title: pkg.name,
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: pkg.description }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
    ],
    script: [
      { 
        src: '/js/main.js'  // 
      }
    ]
  },
  
  loading: { 
    loading: 'components/loading.vue'
  },
  
  css: [
    'assets/animate.min.css',
    'assets/main.css'
  ],
  
  transition: {
    name: 'test',
    mode: 'out-in'
  },
  
  plugins: [],
  
  modules: [
    "bootstrap-vue/nuxt",
    "@nuxtjs/toast",
    '@nuxtjs/font-awesome',
    'nuxt-leaflet',    
    ['nuxt-leaflet', { /* module options */ }],
  ],
  
  toast: {
    position: 'top-right',
    duration: 5000
  },
  
  build: {
    extend(config, ctx) {
      
    }
  }
}