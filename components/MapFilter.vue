<template>
    <div class="tabs-column medium mb-20 h-100">        
        <ModalPlaceAdd/>     
        <ModalPlaceEdit
            :place="selectedPlace"/>  
        <b-card v-if="toggle" no-body class="h-100">
            <b-tabs card>
                <b-tab title="Vehicles">                    
                    <div class="column-content animated fadeIn delay-0.3s" style="" v-if="cars.length">
                        <b-container class="p-0 bv-example-row w-100 mt-2 mb-2">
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
                        <div v-for="(car, key) in cars" 
                            :key="`${car.value}`" 
                            v-if="car.title.toLowerCase().indexOf(searchVehicle.toLowerCase())+1"
                            @click="selectMarker(car)"
                            class="category-type-item" 
                            :class="(cars.length-1>key?'bottom-line':'')">
                            <b-container class="p-0 bv-example-row">
                                <b-row class="w-100 align-left">
                                    <b-col class="p-0 category-type-img">                            
                                        <img :title="car.value" class="car-img-mini" :src="/^IMEI_/i.test(car.photo)?'http://upload.quiktrak.co/Attachment/images/'+car.photo:'/images/icon_photo.png'" alt="img" />
                                    </b-col>
                                    <b-col class="container-left nowrap">
                                        <span class="category-type-name font-14 black medium">{{car.title}}</span> 
                                    </b-col>
                                    <b-col class="p-0 pt-1 edit-small-right">                                        
                                        <b-dropdown class="dropdown-transparent">
                                            <template slot="button-content">
                                                <img src="images/edit.svg" width="14px" alt="" class="rotate-45">
                                            </template>
                                            <b-dropdown-item href="#" class="medium font-14">Position</b-dropdown-item>
                                            <!--<b-dropdown-item class="medium font-14">Edit</b-dropdown-item>-->
                                        </b-dropdown>
                                    </b-col>
                                </b-row>
                            </b-container>
                        </div>
                    </div>  
                </b-tab>
                <b-tab title="Locations" class="" >
                    <div class="column-content animated fadeIn delay-0.3s">
                        <!---->
                        <div v-for="(location, key) in locations" 
                            @click="selectPosition(location.value)"
                            :key="`${location.value}`" 
                            class="category-type-item" 
                            :class="(locations.length-1>key?'bottom-line':'')">
                            <b-container class="p-0 bv-example-row">
                                <b-row class="w-100 align-left">
                                    <b-col class="p-0 category-type-img">    
                                        <div class="black-round">
                                            <img width="14px" src="/images/position.svg" alt="img" />
                                        </div>                        
                                    </b-col>
                                    <b-col class="container-left nowrap">
                                        <span class="category-type-name font-14 black medium">{{location.label}}</span> 
                                    </b-col>
                                    <b-col class="p-0 pt-1 edit-small-right">                                        
                                        <b-dropdown class="dropdown-transparent">
                                            <template slot="button-content">
                                                <img src="images/edit.svg" width="14px" alt="" class="rotate-45">
                                            </template>
                                            <!--<b-dropdown-item href="#" class="medium font-14">Position</b-dropdown-item>-->
                                            <b-dropdown-item class="medium font-14" v-b-modal.modal-place-edit>Edit</b-dropdown-item>
                                        </b-dropdown>
                                    </b-col>
                                </b-row>
                            </b-container>
                        </div>
                    </div>                    
                    <b-button-toolbar key-nav aria-label="Toolbar with button groups">
                        <b-button                                 
                            class="btn-submit btn-red uppercase" 
                            type="button"
                            v-b-modal.modal-place-add>
                            Add new place
                        </b-button>  
                    </b-button-toolbar>
                </b-tab>
            </b-tabs>
        </b-card>
    </div>
</template>

<script>
import Spinner from '~/components/Spinner.vue'
import ModalPlaceAdd from '~/components/ModalPlaceAdd.vue'
import ModalPlaceEdit from '~/components/ModalPlaceEdit.vue'

export default {
    head: { 
        link: [
            { rel: 'stylesheet', href: 'css/fonts.css' }
        ],
    },
    name: 'MapFilter',
    props: ['cars', 'locations', 'toggle'],
    components: {
        Spinner,
        ModalPlaceAdd,
        ModalPlaceEdit
    },
    data() {
        return {
            toggle: false,
            searchVehicle: '',
            selectedCar: {},
            selectedPlace: {}
        }
    },
    methods: {    
        selectCategoryType(data){           
            this.$store.commit('selectCategoryType', data);
        },
        selectMarker(data){
            this.selectedCar = data;
            this.$emit('marker', data.value)
        },
        selectPosition(data){
            this.selectedPlace = data;
            //this.$emit('position', data)
        }
    },
}
</script>

<style scoped>
.btn-toolbar{
    width: 100%;
    padding: 20px;
    bottom: 0;
    position: absolute;
    place-content: center;
    border-top: 1px solid #e3e3e3;
    border-width: thin;
}

.btn-toolbar .btn{
    width: 10px;
}

.category-type-item .category-type-name{
    color: rgb(48, 48, 48);
}

.category-type-item .category-type-price{
    color: rgb(180, 180, 180);
}

.category-type-item:hover .category-type-name, .category-type-item:hover .category-type-price{
    color: rgb(249,104,104) !important;
}

.category-type-select{
    position: absolute;
    margin-top: -40px;
}
</style>