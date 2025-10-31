<template>
    <div>
    <Header :login="queryLogin" :current = "currentPage" @bookoff="queryLogin=0"/>
        <div class="main-page ">
            <b-container class="bv-example-row">
                <b-row class="w-100 align-left">
                    <b-col class="column-left">
                        <div v-if="page=='select'">      
                            <CategoryType/>
                            <OptionalSelect
                                :options = "optionsObj"/>
                        </div>
                        <div v-else-if="(page=='extras'||page=='summary')">
                            <SelectedCar
                                class="mt-20"
                                :car="selectedCar"/>
                            <OptionalExtras v-if="page=='extras'"
                                @extras="setExtras"
                                :car="selectedCar"/>
                            <InsuranceOptions v-if="page=='extras'" 
                                :options = "radioObj"
                                :car="selectedCar"
                                @insurance="setInsurance"/>
                        </div>
                    </b-col>
                    <!--<b-col class="column-right" :class="page=='select'?'column-center':''">-->  
                    <b-col class="column-right">                  
                        <TabBar
                            @tab="selectTab"
                            @details="addDetails"
                            @search="searchVehicles"
                            :tabIndex="tabIndexNum"
                            :disabledExtras="disabledExtrasBool"
                            :disabledSummary="disabledSummaryBool"
                            :disabledSelect="disabledSelectBool"
                            :number="orderNumber"
                            :car="selectedCar"
                            :extras="selectedExtras"
                            :insurance="selectedInsurance"/> 
                        <SortBy
                            v-if="page=='select'" /> 

                        <!--<b-list-group flush>
                        <b-list-group-item
                            v-for="(value, index) in this['pageKitServices']"
                            :key="value.name"
                            :to="value.path"
                            @click.prevent="onServiceChange(index)"
                        >
                            {{ value && value.name }}
                        </b-list-group-item>
                        </b-list-group>  -->

                        <CarList
                            v-if="page=='select'"      
                            :cars="carList"  
                            :pickup="pickupDatetime"       
                            :dropoff="dropoffDatetime"                           
                            @reserve="reserveCar"/>     
                        <AdditionalDetails
                            v-if="(page=='extras'&&container=='booking')" 
                            key="details"
                            @login="bookLogin"
                            @book="bookNow"
                            :user="userDetails"
                            :car="selectedCar"/>       
                        <CustomerDetails
                            v-if="(page=='extras'&&container=='quote')" 
                            key="details"
                            @book="bookNow"/>                     
                    </b-col>
                </b-row>
            </b-container>            
        </div>
        <Footer/>
    </div>
</template>

<script>
import Vue from 'vue'
import Header from '~/components/Header.vue'
import CategoryType from '~/components/CategoryType.vue'
import OptionalSelect from '~/components/OptionalSelect.vue'
import TabBar from '~/components/TabBar.vue'
import SortBy from '~/components/SortBy.vue'
import CarList from '~/components/CarList.vue'
import SelectedCar from '~/components/SelectedCar.vue'
import AdditionalDetails from '~/components/AdditionalDetails.vue'
import CustomerDetails from '~/components/CustomerDetails.vue'
import OptionalExtras from '~/components/OptionalExtras.vue'
import InsuranceOptions from '~/components/InsuranceOptions.vue'
import Footer from '~/components/Footer.vue'

export default {
  head: { 
    title: "QuikRent - Vehicles",
    link: [
        { rel: 'stylesheet', href: 'css/fonts.css' }
    ],    
  },
  components: {
    Header,
    CategoryType,
    OptionalSelect,
    TabBar,
    SortBy,
    CarList,
    SelectedCar,
    OptionalExtras,
    InsuranceOptions,
    AdditionalDetails,
    CustomerDetails,
    Footer
  },
  data() {
    return{
        page: 'select',
        currentPage: 'vehicles',
        selectedExtras: [],
        selectedInsurance: {},
        queryLogin: 0,
        userDetails: this.$store.state.userData,
        carList: [],
        orderNumber: '',
        pickupDatetime: '',//this.$store.getters.pickupDatetime,
        dropoffDatetime: '',//this.$store.getters.dropoffDatetime,
        container: '',
        tabIndexNum: 0,
        disabledExtrasBool: true,
        disabledSummaryBool: true,
        disabledSelectBool: false,        
        selectedCar: {},
        radioObj: {
            selected: 'first',
            options: this.$store.getters.insuranceOptionList
            /*[
                { text: 'Risk-Taker ($ 3000 excess / $ 3000 bond) $ 30.00 Per Day', value: 'first' },
                { text: 'Chance-It Cover ($ 1500 excess / $ 1500 bond) @ $ 20.00 Per Day', value: 'second' },
                { text: 'Stress Free Insurance (No excess/no bond) $ 25.00 Per Day', value: 'third' }
            ]*/
        },        
        optionsObj: {
            selectedTransmission1: [], // Must be an array reference!
            selectedBodyType: [], 
            selectedFuelType: [],
            selectedPassengersQuantity: [],
            optionsTransmission: [
                {text: 'Automatic', value: 'automatic'},
                {text: 'Manual', value: 'manual'}
            ],
            optionsBodyType: [
                {text: 'Hatchback', value: 'hatchback'},
                {text: 'Sedan', value: 'sedan'},
                {text: 'Station Wagon', value: 'station-wagon'},
                {text: 'Convertible', value: 'convertible'}
            ],
            optionsFuelType: [
                {text: 'Petrol', value: 'petrol'},
                {text: 'Diesel', value: 'diesel'},
                {text: 'Electrical', value: 'ecectrcal'},
                {text: 'Hybrid', value: 'hybrid'}
            ],
            optionsPassengersQuantity: [
                {text: '1/2 Person', value: '1per2person'},
                {text: 'Comfortable for up to Person', value: 'person'},
                {text: 'Comfortable from 6 Person', value: '6person'}
            ]
        },        
    }      
  },
    methods: {
        setExtras(data) {
            this.selectedExtras = data;
        },
        setInsurance(data) {
            this.selectedInsurance = data;
        },
        bookLogin() {
            this.queryLogin = 1;
        },
        searchVehicles() {
            this.$store.commit('setSearch', true);
            //this.getVehicles();
        },
        /*login(){
            if (!this.$store.getters.getUserData.MajorToken) {        
                this.$store.dispatch('login');
            }
        },
        getVehicles() { console.log(this.$store.state.isSearch);
            if(this.$store.state.isSearch){                    
                if (this.$store.state.userData.MajorToken) {
                    this.setVehicles();
                } else {
                    this.$store.dispatch("login").then(response => {
                        this.setVehicles();
                    }, error => {
                        console.log('something wrong...');
                    });
                }                                 
            }
        },*/ 
        getLocalData() {                  
            if (this.$store.state.userData.MajorToken) {
                this.$store.dispatch("getPositionList");
                this.$store.dispatch("getVehicleList");
                this.setLocalData();
            } else {
                this.$store.dispatch("login").then(response => {
                    this.$store.dispatch("getPositionList");
                    this.$store.dispatch("getVehicleList");
                    this.setLocalData();
                }, error => {
                    console.log('something wrong...');
                });
            }     
        },     
        setLocalData(){
            this.pickupDatetime = this.$store.state.selectedPickupDatetime; 
            this.dropoffDatetime = this.$store.state.selectedDropoffDatetime;
            this.carList = this.$store.getters.getCarList;
        },
        reserveCar(data){  
            this.selectedCar = data;
            this.selectTab(1);       
        },
        selectTab(data){   
            switch(data){
                case 0:
                    this.page = 'select';
                break;
                case 1:
                    this.page = 'extras';
                    this.disabledExtrasBool = false;
                break;
                case 2:                
                    this.page = 'summary';
                    this.disabledSummaryBool = false;
                    this.disabledExtrasBool = true;
                    this.disabledSelectBool = true;
                break;
            }
     
            setTimeout(() => {
                this.tabIndexNum = data; 
            }, 1);
        },
        addDetails(data){
            this.container = data;
        },
        bookNow(data){
            this.orderNumber = data;
            this.selectTab(2);
        }
    },
    created() {   
        //this.login(); 
        this.getLocalData();
        //this.getPositions();
    },                    
}
</script>

<style>

/*custom*/

.optional-select .card{
    border: none;
}

.optional-select .card-header{
    background: none;
    border-bottom: none;
    padding: 0px;
}

.optional-select .card-body{
    padding: 0px 0px 0px 50px;    
}

.optional-select .card a{
    background: none;
    border: none;
    padding: 12px 0px;
    text-align: left;
}

.optional-select .btn-info:not(:disabled):not(.disabled):active, .optional-select .card a:focus, .optional-select .card a:visited{
    box-shadow: none !important;   
    color: rgb(48,48,48);
    background: none !important;
    border: none !important;
}

.optional-select .card a:hover{
    color: rgb(48,48,48);
}

.optional-select .btn-info:before{
    position: absolute;
    right: 0px;
    top: 20px;
    margin-top: -6px;
    content: "\f107";
    display: inline-block;
    font-family: FontAwesome;
    font-style: normal;
    font-weight: 400;
    line-height: 1;
    color: rgb(180, 180, 180);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: none !important;
    transform: rotate(180deg);
}

.optional-select .btn-info.collapsed:before{
    position: absolute;
    right: 0px;
    top: 20px;
    margin-top: -6px;
    content: "\f107";
    display: inline-block;
    font-family: FontAwesome;
    font-style: normal;
    font-weight: 400;
    line-height: 1;
    color: rgb(180, 180, 180);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: none !important;
    transform: rotate(0deg);
}

/*tab-bar*/

.tabs .nav-tabs li{
    width: 33.3333333333%;
    text-align: center;
}

.tabs-column .card-header {
    background-color: rgb(48,48,48) !important;
    border-bottom: 1px solid rgb(48,48,48) !important;
    padding: 0;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
}

.tabs-column .card{
    border: 0px;
    border-radius: 5px;
}

.tabs-column ul{
    outline: unset;
}

.tabs-column ul .disabled{
    color: rgb(101,101,101) !important;
}

.tabs-column .nav-tabs .nav-link{
    padding: 13px 20px 12px 20px !important;
    border-bottom: 2px solid rgb(48,48,48) !important;
}

.tabs-column .nav-tabs .nav-link.active{
    border-bottom: 2px solid rgb(249,104,104) !important;
}

.tabs-column .nav-tabs .nav-link{
    border: 0px;
    background-color: transparent;
    padding: 2px;
    font-size: 14px;
    color: #ffffff;
}

.tabs-column .nav-tabs .nav-link.active, .nav-tabs .nav-item.show .nav-link {
    color: rgb(249,104,104);
}

/* optional extras */

.optional-select .form-group{
    margin-bottom:10px;
}

.custom-control-label{
    cursor: pointer;
}

.optional-select .custom-control-label{
    line-height: 2.2em !important;
}

.optional-select .custom-controls-stacked{
    padding-top:15px;
    border-top: 1px solid rgb(230, 230, 230);
}

.optional-select .custom-control{
    border-bottom: 1px solid rgb(230, 230, 230);
    padding-top: 5px;
    padding-bottom: 5px;
}

.custom-control:last-child{
    border-bottom: none;
}

.v-select .dropdown-toggle{
    /*padding-bottom: 5px;*/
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