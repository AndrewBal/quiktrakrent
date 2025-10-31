<template>
  <div>
      <div class="animated fadeIn delay-0.3s" :class="bg?'skeleton-car-list':''">
        <div class="container justify height-100 font-14 regular" style="padding: 5rem 0;">
            {{text}}
        </div>
      </div>
  </div>
</template>

<script>

export default {
    props: ['bg', 'text'],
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