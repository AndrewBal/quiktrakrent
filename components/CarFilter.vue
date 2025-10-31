<template>
    <div class="category-column">
        <div class="column-header">
            <span class="font-14 white medium">Vehicles</span>                    
        </div>            
        <div class="medium mb-20 pb-10 animated fadeIn delay-0.3s">
            <div class="column-content">
                <b-container v-if="cars.length" class="p-0 bv-example-row w-100 mt-2 mb-2">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="pt-1 search-column-left bottom-line">
                            <img src="images/search-icon.png" alt="">
                        </b-col>
                        <b-col class="p-0 pt-1 bottom-line">
                            <div class="select-field border-0 w-100">
                                <b-form-input 
                                    class="font-14 black medium bg-transparent"
                                    type="text"
                                    v-model="searchVehicle"
                                    placeholder="Search">
                                </b-form-input>
                            </div>
                        </b-col>
                    </b-row>
                </b-container>                
                <Spinner
                    :bg="false"
                    :count="1"
                    v-if="!cars.length"/> 
                <div v-for="(car, key) in cars" 
                    :key="`${car.value}`" 
                    v-if="car.title.toLowerCase().indexOf(searchVehicle.toLowerCase())+1"
                    @click="selectCar(car)"
                    class="category-type-item animated fadeIn delay-0.3s" 
                    :class="(cars.length-1>key?'bottom-line':'')">
                    <b-container class="p-0 bv-example-row">
                        <b-row class="w-100 align-left">
                            <b-col class="p-0 category-type-img">                            
                                <img :title="car.value" class="car-img-mini" :src="/^IMEI_/i.test(car.photo)?'http://upload.quiktrak.co/Attachment/images/'+car.photo:'/images/icon_photo.png'" alt="img" />
                                <img src="images/selected.svg" alt="img" width="40px" class="category-type-select" 
                                :style="{display:$store.getters.getSelectedCarList.find(item => item.value === car.value) ? 'block' : 'none'}"/>                        
                            </b-col>
                            <b-col class="container-left nowrap">
                                <span class="category-type-name font-14 black medium">{{car.title}}</span> 
                            </b-col>
                        </b-row>
                    </b-container>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import Spinner from '~/components/Spinner.vue'

export default {
    data() {
        return {
            searchVehicle: ''
        }
    },
    methods: {     
        selectCar(data){     
            this.$store.commit('selectCarFilter', data);
        }
    },
    props: ['cars'],
    components: {
        Spinner
    },
    mounted() {
        //let BreakException = {};
        //let cars = this.$props.cars;
        //let self = this;
        //this.selectCar(cars);
        //while(this.$store.state.selectedCarFilter.length < 1){
            //this.selectCar(this.$store.state.carList);
        //}
        //for(let i = 0; i < cars.length; i ++) {
           // self.selectCar(cars[i]);console.log(cars[i]);
            //if ( i == 1 ) break;
        //}
/*
        try {
            cars.forEach(function(value, index) {               
                self.selectCar(value);
                if (index == 1) throw BreakException;
            });
        } catch (e) {
            if (e !== BreakException) throw e;
        }*/
    }
}
</script>

<style scoped>
.search-column-left {
    max-width: 32px;
    padding-left: 7px;
    padding-right: 5px;
}
</style>