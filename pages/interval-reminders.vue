<template>
    <div>
        <HeaderDealer :current = "currentPage"/>  
        <div class="main-page">
            <div v-if="page=='table'" key="table" >
                <b-container class="bv-example-row">
                    <b-row class="w-100 align-left p-0">                
                        <b-col class="w-100">
                            <div class="table-container">
                                <b-table striped hover :items="items" :fields="fields" class="medium font-14">
                                    <template slot="number" slot-scope="data">
                                        <div class="justify justify-left h-100">
                                            <nobr>{{data.value}}</nobr>
                                        </div>                                    
                                    </template>
                                    <template slot="vehicle" slot-scope="data">
                                        <div class="inline h-100">
                                            <div class="justify">
                                                <img :src="data.value.img" alt="img" class="" />
                                            </div>
                                            <div class="p-1 px-15 justify align-left">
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
                                        <div class="justify justify-left h-100">
                                            <nobr>$ {{data.value}}</nobr>
                                        </div>
                                    </template>
                                    <template slot="pickup_date" slot-scope="data">
                                        <div class="justify justify-left h-100">
                                            {{data.value}}
                                        </div>
                                    </template>
                                    <template slot="pickoff_date" slot-scope="data">
                                        <div class="justify justify-left h-100">
                                            {{data.value}}
                                        </div>
                                    </template>
                                    <template slot="more_info" slot-scope="data">
                                        <div class="justify justify-left h-100">
                                            <b-button 
                                                @click="viewDetails(data.value)"
                                                class="w-120 btn-submit btn-black uppercase" 
                                                type="submit"
                                                to="/rental-history">
                                                View details
                                            </b-button>
                                        </div>
                                    </template>
                                </b-table>
                            </div>
                        </b-col>
                    </b-row>
                </b-container>
            </div>
            <div v-else-if="page=='playback'" key="playback">
                <b-container class="bv-example-row">
                    <b-row class="w-100 align-left p-0">  
                        <b-col class="column-left">
                            <SelectedCar
                                :car="selectedCar"/>                        
                        </b-col>
                        <b-col class="column-right">                       
                            <RentalInfo/>                     
                            <Playback/>              
                        </b-col>  
                    </b-row>
                </b-container>
            </div>
        </div>
    </div>
</template>

<script>
import Vue from 'vue'
import HeaderDealer from '~/components/HeaderDealer.vue'
import SelectedCar from '~/components/SelectedCar.vue'
import RentalInfo from '~/components/RentalInfo.vue'
import Playback from '~/components/Playback.vue'

export default {
    //layout: 'main',
    head: { 
        title: "QuikRent - Interval Reminders",
        link: [
            { rel: 'stylesheet', href: 'css/fonts.css' }
        ]
    },
    components: {
        HeaderDealer,
        SelectedCar,
        RentalInfo,
        Playback
    },
    data() {
        return{
            page: 'table',            
            selectedCar: {},
            currentPage: 'intervalRremindersDealer',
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
                pickoff_date: {
                    label: 'Pickoff Date'
                },
                more_info: {
                    label: 'More info'
                }
            },
            items: [
                {   
                    number: 'QRC - 1987', 
                    vehicle: {name: 'Volkswagen Jetta', img: 'images/category_type/suv.png'}, 
                    //status: {name: true, img: 'images/disc.svg'}, 
                    price: '60.00', 
                    pickup_date: '20/11/2018 14:00:00', 
                    pickoff_date: '22/11/2018 14:00:00', 
                    more_info: '0'
                },
                {   
                    number: 'QRC - 1811', 
                    vehicle: {name: 'Skoda Octavia A7 2018', img: 'images/category_type/middle.png'}, 
                    //status: {name: false, img: 'images/disc_red.svg'}, 
                    price: '80.00', 
                    pickup_date: '18/10/2018 14:00:00', 
                    pickoff_date: '24/10/2018 15:00:00', 
                    more_info: '1'
                },
                {   
                    number: 'QRC - 1987', 
                    vehicle: {name: 'Volkswagen Passat B8', img: 'images/category_type/business.png'}, 
                    //status: {name: true, img: 'images/disc.svg'}, 
                    price: '90.00', 
                    pickup_date: '16/10/2018 17:00:00', 
                    pickoff_date: '18/10/2018 19:00:00', 
                    more_info: '2'
                },
            ]
        }
    },
    methods: {    
        viewDetails(data){
            this.selectedCar = this.$store.state.carList.find(item => item.value === data);
            console.log(this.selectedCar);
            this.page = 'playback';
        }
    }
}
</script>

<style>
.table-container{
    margin-top: 20px;
    width: 100%;
    background-color: #ffffff;
    border-radius: 5px;
    box-shadow: 0 0px 2px rgba(0, 0, 0, 0.2) !important;
    
}

table{
    border-radius: 5px;
}

thead tr th{
    padding: 15px 20px 18px 20px !important;
    background-color: rgb(48,48,48);
    color: #ffffff;
    font-weight: 200;
    border: none !important;
}

thead tr th:first-child{    
    border-top-left-radius: 5px;
}

thead tr th:last-child{    
    border-top-right-radius: 5px;
}

.table th, .table td{
    border: none;
}

.table td{
    height: 60px;
    padding: 5px 20px !important;
    background-color: #ffffff;
    color: rgb(48,48,48);
}

.table tr:last-child td:first-child{    
    border-bottom-left-radius: 5px;
}

.table tr:last-child td:last-child{    
    border-bottom-right-radius: 5px;
}

.table tr{
    border-bottom: 1px solid rgb(230, 230, 230);
}

.table tr:last-child{
    border-bottom: none;
}

.table tr:hover td{
    color: rgb(249,104,104);
}

</style>