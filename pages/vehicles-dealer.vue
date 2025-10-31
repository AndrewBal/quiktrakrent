<template>
    <div>
    <HeaderDealer :current = "currentPage"/>
        <div class="main-page">
            <b-container class="bv-example-row">
                <b-row class="w-100 align-left">
                    <b-col class="column-left">
                        <div v-if="page=='search'">      
                            <CategoryType/>
                        </div>
                        <div v-if="page!='search'">                   
                            <ol class="breadcrumb medium font-14">
                                <li v-if="links" v-for="item in links" :key="item.value" :class="['breadcrumb-item', item.active ? 'active' : null]">
                                    <span v-if="item.active" v-html="item.text"></span>
                                    <b-link v-else :to="item.to||item.href||item.link" v-html="item.text" @click="toVehicles(item)"></b-link>
                                </li>
                                <slot></slot>
                            </ol>
                            <OptionalExtrasEdit
                                :car="selectedCar"
                                @extras="optionalExtras"/>
                            <InsuranceOptionsEdit 
                                :car="selectedCar"
                                @insurance="insuranceOptions"/>   
                        </div>
                    </b-col>
                    <b-col class="column-right"> 
                        <div v-if="page=='search'">
                            <!--<SearchAdd/>-->
                            <CarEditList
                                :cars="carList"
                                @edit="editCar"
                                @add="addCar"/>
                            <Spinner
                                :bg="true"
                                :count="5"
                                v-if="!carList.length"/>
                        </div>  
                        <div v-else-if="page=='edit'">
                            <CarEdit
                                class="mt-58"
                                :car="selectedCar"
                                :extras="optionalExtrasSelected"
                                :insurance="insuranceOptionsSelected"
                                @page="changePage"
                                @update="updateVehicles"/>                            
                        </div> 
                        <div v-else-if="page=='add'">
                            <CarAdd 
                                class="mt-58"
                                @page="changePage"
                                @update="updateVehicles"/>                            
                        </div>
                    </b-col>
                </b-row>
            </b-container> 
        </div>        
        <Footer/>
    </div>
</template>

<script>
import Vue from 'vue'
import vSelect from 'vue-select'
import HeaderDealer from '~/components/HeaderDealer.vue'
import CategoryType from '~/components/CategoryType.vue'
import OptionalExtrasEdit from '~/components/OptionalExtrasEdit.vue'
import InsuranceOptionsEdit from '~/components/InsuranceOptionsEdit.vue'
import CarEditList from '~/components/CarEditList.vue'
import CarEdit from '~/components/CarEdit.vue'
import CarAdd from '~/components/CarAdd.vue'
import Spinner from '~/components/Spinner.vue'
import Footer from '~/components/Footer.vue'

Vue.component('v-select', vSelect)

export default {
    head: { 
        title: "QuikRent - Vehicles",
        link: [
            { rel: 'stylesheet', href: 'css/fonts.css' }
        ]       
    },
    components: {
        HeaderDealer,
        CategoryType,
        OptionalExtrasEdit,
        InsuranceOptionsEdit,
        CarEditList,
        CarEdit,
        CarAdd,
        Spinner,
        Footer
    },
    data() {
        return {
            page: 'search',
            currentPage: 'vehiclesDealer',
            carList: [],
            optionalExtrasSelected: [],
            insuranceOptionsSelected: [],
            /*selectedCar: {},
            radioObj: {
                selected: 'first',
                options: [
                    { text: 'Risk-Taker ($ 3000 excess / $ 3000 bond) $ 30.00 Per Day', value: '0' },
                    { text: 'Chance-It Cover ($ 1500 excess / $ 1500 bond) @ $ 20.00 Per Day', value: '1' },
                    { text: 'Stress Free Insurance (No excess/no bond) $ 25.00 Per Day', value: '2' }
                ]
            },  */
            links: [
                {
                    text: 'Vehicles',
                    to: {pager: 'search'}
                },
                {
                    text: 'Add New',
                    active: true
                }
            ] 
        }      
    },
    methods: { 
        optionalExtras(data){
            this.optionalExtrasSelected = data;
        },
        insuranceOptions(data){
            this.insuranceOptionsSelected = data;
        },
        toVehicles(){
            //this.$emit('page', 'search')
            this.page = 'search'; 
        },
        updateVehicles(){
            this.getLocalData();
        },
        editCar(data) {  
            this.selectedCar = data;  
            this.links[1].text = data.title;
            this.page = 'edit'; 
        },
        addCar() {  
            this.links[1].text = "Add New";
            this.page = 'add'; 
        },
        changePage(data) {
            this.page = data;            
        },
        getLocalData() {                  
            if (this.$store.state.userData.MajorToken) {
                this.$store.dispatch("getVehicleList");                
                this.$store.dispatch("getPositionList");
                this.setLocalData();
            } else {
                this.$store.dispatch("login").then(response => {
                    this.$store.dispatch("getVehicleList");                    
                    this.$store.dispatch("getPositionList");
                    this.setLocalData();
                }, error => {
                    console.log('something wrong...');
                });
            }     
        },        
        setLocalData(){
            this.carList = this.$store.getters.getCarList;  
            this.page = 'search';          
        },
    },    
    created() {   
        this.$store.commit('cleanCategoryTypeList');
        this.getLocalData();
    },  
}
</script>

<style>

.breadcrumb-item{
    font-weight: 500;
}

.breadcrumb-item a{
    color:  rgb(48,48,48);
    text-decoration: none;
}

.breadcrumb-item span{
    color: rgb(249,104,104);
}

.custom-control-input:checked ~ .custom-control-label::before {
    border: none !important;
    box-shadow: none !important;
    transition: none !important;
    color: #fff;
    border-color: rgb(249,104,104);
    background-color: rgb(249,104,104);
}

.custom-control-label:focus {
    border: none !important;
    box-shadow: none !important;
    transition: none !important;
}

.custom-control-label:hover{
    color: rgb(249,104,104) !important;
}
</style>