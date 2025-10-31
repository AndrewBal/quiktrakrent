<template>
  <div>
      <div v-for="i in count" class="animated fadeIn delay-0.3s" :class="bg?'skeleton-car-list':''">
        <div class="container justify height-100" style="padding: 5rem 0;">
            <spinner color="rgba(230, 230, 230, 0.6)" ></spinner>
        </div>
      </div>
  </div>
</template>

<script>
import Spinner from 'vue-spinner-component/src/Spinner.vue';

export default {
    props: ['bg', 'count'],
    data() {
        return {
        }
    },
    components: {
        Spinner
    }
}
</script>

<style>
.skeleton-car-list{
    margin-bottom: 20px;
    border-radius: 5px;
    width: 100%;
    height: 180px;
    background: rgba(230, 230, 230, 0.6);
}
</style>

<!--<template>
    <div>
        <div v-for="i in count" class="skeleton-car-list animated fadeIn delay-0.3s"/>
    </div>
</template>

<script>
export default {
    data() {
        return {
            count: 10
        }
    }
}
</script>

<style>
.skeleton-car-list{
    margin-bottom: 20px;
    border-radius: 5px;
    width: 100%;
    height: 180px;
    background: rgba(230, 230, 230, 0.6);
    box-shadow: 0 -150px 70px -120px rgba(230, 230, 230, 0.2) inset,
                0 -220px 70px -120px rgba(230, 230, 230, 0.2) inset,
                0 -280px 70px -120px rgba(255, 255, 255, 0.2) inset;
    animation: background 4s infinite alternate;
}

@keyframes background {
  50% {
    background: rgba(230, 230, 230, 0.2);
    box-shadow: 0 -140px 70px -120px rgba(230, 230, 230, 0.8) inset,
                0 -210px 70px -120px rgba(230, 230, 230, 0.8) inset,
                0 -280px 70px -120px rgba(230, 230, 230, 0.8) inset;
  }
}
</style>-->