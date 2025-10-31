<template>
    <div class="fadeIn delay-0.3s">
        <Spinner
            :bg="true"
            :count="1"
            v-if="!$store.state.isReady[0]&&$store.state.isSearch"/>
        <Info
            :bg="true"
            :text="info"
            v-else-if="!isCar"/>
        <div v-for="car in cars" :key="`${car.value}`" :style="showCar(car)" class="list-column medium mb-20 animated fadeIn delay-0.3s">
            <b-container class="p-10 bv-example-row w-100 my-20">
                <b-row class="align-left justify-content-md-center w-100 ">
                    <b-col class="p-10 car-image">
                        <img :title="selectedPickupLocation.value" class="car-img" :src="/^IMEI_/i.test(car.photo)?'http://upload.quiktrak.co/Attachment/images/'+car.photo:'/images/icon_photo.png'" alt=""><!--car.photo car.price car.price categoryTypeName(car.tags)-->
                        <div class="car-pay medium white font-14">
                            $ {{car.price}}/day
                        </div>
                        <div class="car-total medium black font-14" >
                            Total: $ {{!isNaN(setInterval)?+car.price*setInterval:0}}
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
                                        @click="reserveCar(car)"
                                        class="btn-submit btn-red uppercase" 
                                        type="submit">
                                        Reserve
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
                                    
                        <b-container class="status-bar bv-example-row p-0 pb-10 w-100">
                            <b-row class="align-left justify-content-md-center w-100">
                                <b-col xs="12" sm="6" md="4" class="p-0 inline">   
                                    <div class="justify">
                                        <img src="images/places.svg" alt="">
                                    </div>
                                    <div class="grid car-status">
                                        <span class="font-12 grey regular">Places</span>
                                        <span class="font-14 black medium">{{placesCountLabel(car.places)}}</span>
                                    </div>
                                </b-col>
                                <b-col xs="12" sm="6" md="4" class="p-0 inline">   
                                    <div class="justify">
                                        <img src="images/engine.svg" alt="">
                                    </div>
                                    <div class="grid car-status">
                                        <span class="font-12 grey regular">{{engineLabel(car.fuelType)}}</span>
                                        <span class="font-14 black medium">{{car.engine}}</span>
                                    </div>
                                </b-col>
                                <b-col xs="12" sm="6" md="4" class="p-0 inline">   
                                    <div class="justify">
                                        <img src="images/drive-unit.svg" alt="">
                                    </div>
                                    <div class="grid car-status">
                                        <span class="font-12 grey regular">Drive-unit</span>
                                        <span class="font-14 black medium">{{driveUnitLabel(car.drive)}}</span>
                                    </div>
                                </b-col><!--
                            </b-row>
                        </b-container>
                        <b-container class="status-bar bv-example-row p-0 w-100">
                            <b-row class="align-left justify-content-md-center w-100">-->
                                <b-col xs="12" sm="6" md="4" class="p-0 inline">   
                                    <div class="justify">
                                        <img src="images/air-conditioning.svg" alt="">
                                    </div>
                                    <div class="grid car-status">
                                        <span class="font-12 grey regular">Air Conditioning</span>
                                        <span class="font-14 black medium">{{airConditionLabel(car.air)}}</span>
                                    </div>
                                </b-col>
                                <b-col xs="12" sm="6" md="4" class="p-0 inline">   
                                    <div class="justify">
                                        <img src="images/fuel-consumption.svg" alt="">
                                    </div>
                                    <div class="grid car-status">
                                        <span class="font-12 grey regular">Fuel Consumption</span>
                                        <span class="font-14 black medium">{{car.fuel?car.fuel:''}}</span>
                                    </div>
                                </b-col>
                                <b-col xs="12" sm="6" md="4" class="p-0 inline">   
                                    <div class="justify">
                                        <img src="images/transmission.svg" alt="">
                                    </div>
                                    <div class="grid car-status">
                                        <span class="font-12 grey regular">Transmission</span>
                                        <span class="font-14 black medium">{{transmissionLabel(car.transmission)}}</span>
                                    </div>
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
//import { mapState, mapGetters, mapMutations, mapActions } from "vuex";

import Spinner from '~/components/Spinner.vue'
import Info from '~/components/Info.vue'

export default {
    data() {
        return {
            isCar: false,
            info: 'Please, choose the pickup location'
        }
    },
    components: {
        Spinner,
        Info,
    },
    props: ['cars','pickup','dropoff'],
    methods: {
        /*...mapGetters([
            'assets/list',
        ]),*/
        reserveCar(data){
            if(!isEmptyObject(this.$store.state.selectedPickupLocation) && !isEmptyObject(this.$store.state.selectedDropoffLocation) && this.$store.state.selectedPickupDatetime && this.$store.state.selectedDropoffDatetime ){
                if(new Date(this.$store.state.selectedDropoffDatetime).getTime() > new Date(this.$store.state.selectedPickupDatetime).getTime()){                    
                    
                    if(this.checkFreeTime(data)){
                        this.$emit('reserve', data);
                    }else{
                        this.$toast.error('Sorry, this car is not available at this period of time');
                    }
                }else{
                    this.$toast.error('Dropoff Datetime must be more than Pickup Datetime');
                }
            }else{                
              this.$toast.error('Please fill in all the fields');
            }
        },
        categoryTypeName(data){
            if(data>0){
                return this.$store.state.categoryTypeList.find(item => item.value === data).label;
            }

            return '';
        },
        showCar(data) {  
            if(this.$store.state.isSearch){
                let showCar = true;
                let noCategory = false;
                
                if(this.$store.state.selectedCategoryType.findIndex(item => item.value === data.tags) >= 0){                    
                    showCar = this.selectedPickupLocation.value==data.location?true:false;
                }else{
                    showCar = false;
                    noCategory = true;
                }
                
                if(noCategory){
                    this.isCar = false;
                    this.info = 'Please choose category'; 
                    
                    return 'display:none'
                } else if (!this.$store.state.selectedPickupDatetime || !this.$store.state.selectedDropoffDatetime || new Date(this.$store.state.selectedDropoffDatetime).getTime() <= new Date(this.$store.state.selectedPickupDatetime).getTime()){
                    this.isCar = this.isCar?true:showCar;
                    this.info = 'Sorry, there are no cars in this location'; 
                    
                    return showCar?'display:block':'display:none'
                }else if(!noCategory && showCar){                    
                    /*if(this.$store.state.selectedCategoryType.findIndex(item => item.value === data.tags) >= 0){
                        showCar = this.checkFreeTime(data);
                    }else{
                        showCar = false;
                    }*/
                    showCar = this.checkFreeTime(data);
                }

                this.isCar = this.isCar?true:showCar;
                this.info = 'Sorry, there are no cars in this period';
                return showCar?'display:block':'display:none'
            }else{
                this.info = 'Please, choose the pickup location';
                return 'display:none'
            }
        },
        checkFreeTime(data){
            if(this.$store.state.orderList.findIndex(item => item.value === data.value)!=-1){
                
                let orderIndex = this.$store.state.orderList.findIndex(item => item.value === data.value);
                let orders = this.$store.state.orderList[orderIndex].orders; 
                
                let yearNum = '';
                let monthNum = '';
                let dayName = '';
                for(let i = 0; i< orders.length; i++) {   
                    yearNum = new Date(orders[i].pickupDateTime).getFullYear(); 
                    monthNum = new Date(orders[i].pickupDateTime).getMonth(); 
                    dayName = new Date(orders[i].pickupDateTime).getDate();              
                    
                    let minCarDate = new Date((monthNum+1)+'/'+dayName+'/'+yearNum+' 00:00:00').getTime();
                    yearNum = new Date(orders[i].dropoffDateTime).getFullYear(); 
                    monthNum = new Date(orders[i].dropoffDateTime).getMonth(); 
                    dayName = new Date(orders[i].dropoffDateTime).getDate();              
                    
                    let maxCarDate = new Date((monthNum+1)+'/'+dayName+'/'+yearNum+' 23:59:00').getTime();
                    if((new Date(this.$store.state.selectedPickupDatetime).getTime() > (maxCarDate + 86400000) ) && (new Date(this.$store.state.selectedDropoffDatetime).getTime() > (maxCarDate + 86400000) ) || 
                    (new Date(this.$store.state.selectedPickupDatetime).getTime() < (minCarDate - 86400000) ) && (new Date(this.$store.state.selectedDropoffDatetime).getTime() < (minCarDate - 86400000) ) ) {
                       
                    }else{
               //console.log(new Date(this.$store.state.selectedPickupDatetime).getTime(), maxCarDate + 86400000,'&&',new Date(this.$store.state.selectedDropoffDatetime).getTime(),maxCarDate + 86400000);
                 //console.log(new Date(this.$store.state.selectedPickupDatetime).getTime(), minCarDate - 86400000,'&&',new Date(this.$store.state.selectedDropoffDatetime).getTime(),minCarDate - 86400000);
                      return false
                    }                    
                }
                return true
            }else{
                return true
            }
        },        
        placesCountLabel(data){
            if(data>0){
                return this.$store.state.placesCountList.find(item => item.value === data).label;
            }else{
                return '';
            }            
        },
        engineLabel(data){
            if(data>0){
                return this.$store.state.fuelTypeList.find(item => item.value === data).label;
            }else{
                return '';
            }             
        },
        driveUnitLabel(data){
            if(data>0){
                return this.$store.state.driveUnitList.find(item => item.value === data).label; 
            }else{
                return '';
            }            
        },
        airConditionLabel(data){
            if(data>0){
                return this.$store.state.airConditioningList.find(item => item.value === data).label;
            }else{
                return '';
            }            
        },
        transmissionLabel(data){
            if(data>0){          
                return this.$store.state.transmissionList.find(item => item.value === data).label;
            }else{
                return '';
            }  
        },
    },
    computed: {
        setInterval(){
            var difference = new Date(this.$store.state.selectedDropoffDatetime).getTime() - new Date(this.$store.state.selectedPickupDatetime).getTime();
            var daysDifference = Math.floor(difference/1000/60/60/24);           
            var interval = daysDifference + 1;
            return interval;
        },
        selectedPickupLocation: {
            get: function () {
                this.isCar = false;
                this.info = '';
                return this.$store.state.selectedPickupLocation
            },
            set: function (newValue) {
                this.$store.commit('setPickupLocation', newValue);
            }
        }
    },
}
</script>

