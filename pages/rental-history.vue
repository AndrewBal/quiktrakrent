<template>
    <div>
    <Header :current="currentPage"/>    
        <div class="main-page table-page">
            <div v-if="page=='table'" key="table" >
                <b-container class="bv-example-row">
                    <b-row class="w-100 align-left p-0">                
                        <b-col class="w-100">
                            <div class="table-container">
                                <b-table responsive striped hover :busy="isBusy" :items="getItems" :fields="fields" class="medium font-14">
                                    
                                    <template slot="number" slot-scope="data">
                                        <div class="justify justify-left h-100 animated fadeIn delay-0.3s">
                                            <nobr>{{data.value}}</nobr>
                                        </div>                                    
                                    </template>
                                    <template slot="vehicle" slot-scope="data">
                                        <div class="inline h-100">
                                            <div class="justify category-type-img">
                                                <img :src="data.value.img" alt="img" class="car-img-mini" />
                                            </div>
                                            <div class="p-1 px-15 justify align-left animated fadeIn delay-0.3s">
                                                <span class="font-14 medium">{{data.value.name}}</span>
                                            </div>
                                        </div>                                                         
                                    </template>
                                    <!--<template slot="status" slot-scope="data">
                                        <div class="justify justify-left h-100">
                                            <img :src="data.value.img" width="16" alt="">
                                            <span class="px-10 font-14 medium" :class="data.value.name?'green':'red'">
                                                <nobr>{{data.value.name?'Available':'Not available'}}</nobr>
                                            </span>
                                        </div>
                                    </template>-->
                                    <template slot="price" slot-scope="data">
                                        <div class="justify justify-left h-100 animated fadeIn delay-0.3s">
                                            <nobr>$ {{data.value}}</nobr>
                                        </div>
                                    </template>
                                    <template slot="pickup_date" slot-scope="data">
                                        <div class="justify justify-left h-100 animated fadeIn delay-0.3s">
                                            {{data.value}}
                                        </div>
                                    </template>
                                    <template slot="dropoff_date" slot-scope="data">
                                        <div class="justify justify-left h-100 animated fadeIn delay-0.3s">
                                            {{data.value}}
                                        </div>
                                    </template>
                                    <template slot="more_info" slot-scope="data">
                                        <div class="justify justify-left h-100 animated fadeIn delay-0.3s">
                                            <b-button 
                                                @click="viewDetails(data.value)"
                                                class="w-120 btn-submit btn-black uppercase" 
                                                type="submit"
                                                to="/rental-history">
                                                View details
                                            </b-button>
                                        </div>
                                    </template>
                                    <template v-slot:table-busy>
                                        <div v-if="!getItems.length" class="text-center text-danger my-2 justify pb-20">
                                            <spinner color="#e3e3e3"></spinner>
                                        </div>
                                    </template>
                                </b-table>
                                <!--<template v-slot:table-busy v-if="!getItems.length">
                                    <div class="text-center text-danger my-2 justify pb-20">  
                                        <spinner color="#e3e3e3" ></spinner>
                                    </div>
                                </template>-->
                            </div>
                        </b-col>
                    </b-row>
                </b-container>
            </div>
            <div v-else-if="page=='playback'" key="playback">    
                <b-container class="bv-example-row">              
                    <b-row class="w-100 align-left p-0">  
                        <b-col class="column-left">
                            <ol class="breadcrumb medium font-14">
                                <li v-if="links" v-for="item in links" :key="item.value" :class="['breadcrumb-item', item.active ? 'active' : null]">
                                    <span v-if="item.active" v-html="item.text"></span>
                                    <b-link v-else :to="item.to||item.href||item.link" v-html="item.text" @click="toRentalHistory(item)"></b-link>
                                </li>
                                <slot></slot>
                            </ol>            
                        </b-col>  
                    </b-row>
                </b-container>
                <b-container class="bv-example-row">
                    <b-row class="w-100 align-left p-0">  
                        <b-col class="column-left">
                            <SelectedCar
                                :car="selectedCar"/>                
                        </b-col>
                        <b-col class="column-right">                       
                            <RentalInfo
                                :order="selectedOrder"/>                     
                            <Playback/>              
                        </b-col>  
                    </b-row>
                </b-container>
            </div>
        </div>
        <Footer/>
    </div>
</template>

<script>
import Vue from 'vue'
import Header from '~/components/Header.vue'
import SelectedCar from '~/components/SelectedCar.vue'
import RentalInfo from '~/components/RentalInfo.vue'
import Playback from '~/components/Playback.vue'
import Spinner from 'vue-spinner-component/src/Spinner.vue';
import Footer from '~/components/Footer.vue'

function isEmptyObject(obj) {
  for (var i in obj) {
      if (obj.hasOwnProperty(i)) {
          return false;
      }
  }
  return true;
}

export default {
    //layout: 'main',
    head: { 
        title: "QuikRent - Rental History",
        link: [
            { rel: 'stylesheet', href: 'css/fonts.css' }
        ]
    },
    components: {
        Header,
        SelectedCar,
        RentalInfo,
        Playback,
        Spinner,
        Footer
    },
    data() {
        return{
            isBusy: true,
            page: 'table',     
            carList: [],
            historyList: [],       
            selectedCar: {},   
            selectedOrder: {},
            currentPage: 'rental-history',
            links: [
                {
                    text: 'Rental History',
                    to: {pager: 'table'}
                },
                {
                    text: '',
                    active: true
                }
            ],
            fields: {
                number: {
                    label: 'Number'
                },
                vehicle: {
                    label: 'Vehicle',
                },
                /*status: {
                    label: 'Status'
                },*/
                price: {
                    label: 'Price'
                },
                pickup_date: {
                    label: 'Pickup Date'
                },
                dropoff_date: {
                    label: 'Dropoff Date'
                },
                more_info: {
                    label: 'More info'
                }
            },
            //items: [
                /*{   
                    number: '1', 
                    vehicle: {name: '1CE727', img: 'images/category_type/middle.png'}, 
                    //status: {name: true, img: 'images/disc.svg'}, 
                    price: '60.00', 
                    pickup_date: '20/11/2020 14:00:00', 
                    pickoff_date: '22/11/2020 14:00:00', 
                    more_info: '5ebd08615ee6c22ef4085e38'
                },
                {   
                    number: '2', 
                    vehicle: {name: '1CE727', img: 'images/category_type/middle.png'}, 
                    //status: {name: false, img: 'images/disc_red.svg'}, 
                    price: '80.00', 
                    pickup_date: '18/10/2020 14:00:00', 
                    pickoff_date: '24/10/2020 15:00:00', 
                    more_info: '5ebd08615ee6c22ef4085e38'
                },
                {   
                    number: '3', 
                    vehicle: {name: '1CE727', img: 'images/category_type/middle.png'}, 
                    //status: {name: true, img: 'images/disc.svg'}, 
                    price: '90.00', 
                    pickup_date: '16/10/2020 17:00:00', 
                    pickoff_date: '18/10/2020 19:00:00', 
                    more_info: '5ebd08615ee6c22ef4085e38'
                },*/
            //]
        }
    },
    methods: {    
        getLocalData() {                  
            if (this.$store.state.userData.MajorToken) {
                this.$store.dispatch("getOrderList");
                this.$store.dispatch("getVehicleList");
                this.setLocalData();
            } else {
                this.$store.dispatch("login").then(response => {
                    this.$store.dispatch("getOrderList");
                    this.$store.dispatch("getVehicleList");
                    this.setLocalData();
                }, error => {
                    console.log('something wrong...');
                });
            }     
        },     
        setLocalData(){
            this.historyList = this.$store.getters.historyList;
            this.carList = this.$store.getters.getCarList;
        },
        toRentalHistory(){
            this.page = 'table';
        },
        viewDetails(data){
            this.selectedOrder = this.historyList.find(item => item._id === data[0]);
            this.selectedCar = this.carList.find(item => item.value === data[1]);            
            this.links[1].text = this.selectedOrder.code;
            this.page = 'playback';
        },
    },
    computed: {
        getItems(){
            let self = this;
            let arr = [];

            this.historyList.forEach(function(value, index) {
                let carName = '';
                if(self.$store.state.carList.findIndex(item => item.value === value.info.imei) >= 0){
                    let carObj = self.$store.state.carList.find(item => item.value === value.info.imei);
                    carName = carObj.label;
                }

                let obj = {   
                    number: value.code, 
                    vehicle: {
                        name: carName, 
                        img: '/images/icon_photo.png'
                    }, 
                    price: value.info.totalPrice, 
                    pickup_date: value.info.pickupDateTime, 
                    dropoff_date: value.info.dropoffDateTime, 
                    more_info: [value._id, value.info.imei]
                }
                arr.push(obj);
                self.isBusy = false;
            });
                
            return arr
        }
    },
    mounted(){        
        this.getLocalData();
    },
    created(){
        //this.getVehicles();
    }
}
</script>

<style>
.table-page .table-container{
    margin-top: 20px;
    width: 100%;
    background-color: #ffffff;
    border-radius: 5px;
    box-shadow: 0 0px 2px rgba(0, 0, 0, 0.2) !important;
    
}

.table-page table{
    border-radius: 5px;
}

.table-page thead tr th{
    padding: 15px 20px 18px 20px !important;
    background-color: rgb(48,48,48);
    color: #ffffff;
    font-weight: 200;
    border: none !important;
}

.table-page thead tr th:first-child{    
    border-top-left-radius: 5px;
}

.table-page thead tr th:last-child{    
    border-top-right-radius: 5px;
}

.table-page .table th, .table td{
    border: none;
}

.table-page .table td{
    height: 60px;
    padding: 5px 20px !important;
    background-color: #ffffff;
    color: rgb(48,48,48);
}

.table-page .table tr:last-child td:first-child{    
    border-bottom-left-radius: 5px;
}

.table-page .table tr:last-child td:last-child{    
    border-bottom-right-radius: 5px;
}

.table-page .table tr{
    border-bottom: 1px solid rgb(230, 230, 230);
}

.table-page .table tr:last-child{
    border-bottom: none;
}

.table-page .table tr:hover td{
    color: rgb(249,104,104);
}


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
</style>