<template>
    <div class="category-column mt-0">      
        <div class="column-header">
            <span class="font-14 white medium">Selected Car</span>                    
        </div>            
        <div class="medium mt-20 mb-20 pb-10 animated fadeIn delay-0.3s">
            <b-container class="p-10 bv-example-row w-100 pb-15">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10 car-image">
                        <img class="car-img" :src="/^IMEI_/i.test(car.photo)?'http://upload.quiktrak.co/Attachment/images/'+car.photo:'/images/icon_photo.png'" alt="">
                        <div class="car-pay medium white font-14">
                            $ {{car.price}}/day
                        </div>
                    </b-col>
                    <b-col class="p-10 ">
                        <h5 class="car-name mb-1">
                            {{car.title}}
                        </h5>
                        <span class="font-14 grey medium">{{categoryTypeName(car.tags)}}</span>
                    </b-col>
                </b-row>                
            </b-container>  
        </div>
    </div>
</template>

<script>
export default {
    data () {
        return {
        }
    },                    
    props: [ 'car'],
    methods: {
        categoryTypeName(data){
            if(data>0){
                return this.$store.state.categoryTypeList.find(item => item.value === data).label;
            }

            return '';
        }
    },
}
</script>

<style scoped>
.status-bar .row, .status-bar .col,  .status-bar .btn-red{
    width: 100%;
}
</style>