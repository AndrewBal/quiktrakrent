<template>
    <div>
        <div class="transparent-column medium mb-20 animated fadeIn delay-0.3s">
            <b-container class="p-0 bv-example-row w-100 mt-2">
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
                    <b-col class="p-0 search-column-right align-right">
                        <b-button 
                            @click="addCar()"
                            class="btn-submit btn-red uppercase" 
                            type="button">
                            Add New
                        </b-button>   
                    </b-col>              
                </b-row>
            </b-container>                      
        </div>  

        <Info
            :bg="true"
            :text="info"
            v-if="!isCar"/>

        <div v-for="car in cars" :style="showCar(car)" :key="`${car.value}`" 
            v-if="car.title.toLowerCase().indexOf(searchVehicle.toLowerCase())+1"
            class="list-column medium mb-20 animated fadeIn delay-0.3s">
            <b-container class="p-10 bv-example-row w-100 my-20">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10 car-image">
                        <img class="car-img" :src="/^IMEI_/i.test(car.photo)?'http://upload.quiktrak.co/Attachment/images/'+car.photo:'/images/icon_photo.png'" alt="">
                        <div class="car-pay medium white font-14">
                            $ {{car.price}}/day
                        </div>
                    </b-col>
                    <b-col class="p-10 align-right">

                        <b-container class="bv-example-row p-0 pb-15 mb-10 w-100 bottom-line">
                            <b-row class="align-left justify-content-md-center w-100">
                                <b-col class="p-0">                                                
                                    <h6 class="car-name mb-0">
                                        <img src="images/disc.svg" alt="">
                                        {{car.title}}
                                    </h6>
                                    <span class="font-14 grey medium">{{categoryTypeName(car.tags)}}</span>                                             
                                </b-col>
                                <b-col class="p-0 align-right">
                                    <b-button 
                                        @click="editCar(car)"
                                        class="w-120 btn-submit btn-black font-14 uppercase" 
                                        type="submit">
                                        Edit
                                    </b-button>   
                                </b-col>
                            </b-row>
                        </b-container>

                        <b-container class="bv-example-row p-0 w-100">
                            <b-row class="align-left justify-content-md-center w-100">
                                <b-col class="p-0">   
                                    <p class="font-14 black medium">{{car.desc}}</p>
                                </b-col>
                            </b-row>
                        </b-container>                            
                        
                    </b-col>
                </b-row>
            </b-container>                       
        </div> 
    </div>
</template>

<script>

import Info from '~/components/Info.vue'

export default {
    data() {
        return {
            searchVehicle: '',            
            isCar: false,
            info: 'Please, choose category'
        }
    },
    components: {
        Info,
    },
    props: ['cars'],
    methods: {
        showCar(data) {            
            let showCar = true;

            if(this.$store.state.selectedCategoryType.findIndex(item => item.value === data.tags) == -1){               
                showCar = false;
            }else{                
                this.isCar = true;
            }
            
            return showCar?'display:block':'display:none'
        },
        editCar(data){
            this.$emit('edit', data);
        },
        addCar(){
            this.$emit('add');
        },
        categoryTypeName(data){            
            if(data>0){
                return this.$store.state.categoryTypeList.find(item => item.value === data).label;
            }

            return '';
        }
    }
}
</script>

<style>
.search-column-left{
    max-width: 32px;
    padding-left: 7px;
    padding-right: 5px;
}

.search-column-right{
    max-width: 280px;
}
</style>
