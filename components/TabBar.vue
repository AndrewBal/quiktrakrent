<template>
    <div class="tabs-column medium mb-20">
        <b-card no-body>
            <b-tabs card v-model="tabIndex">
                <b-tab title="1. Select" @click="selectTab(0)" class="" :disabled="disabledSelect">
                    <b-container class="p-10 pt-10 bv-example-row w-100">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col xs="12" sm="12" md="6" class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Pickup Location</label>
                                <v-select 
                                name="s1"
                                class="medium w-100"
                                placeholder="Please choose location"                                 
                                v-model="selectedPickupLocation" 
                                :options="$store.getters.getLocationList"  
                                >
                                </v-select>
                            </div>
                            </b-col>
                            <b-col xs="12" sm="12" md="6" class="p-10">
                                <div class="datetime-field flex">                  
                                <div class="w-100">
                                    <label for="pickup-datetime" class="font-12 grey regular">Pickup Date and Time</label>
                                    <datetime name="s2" id="pickup-datetime" type="datetime" class="font-14  medium"
                                        v-model="selectedPickupDatetime"                                        
                                        :max-datetime="selectedDropoffDatetime"
                                        placeholder="Please choose date and time">
                                    </datetime>
                                </div>
                                <div class="datetime-icon">
                                    <img src="images/calendar.svg" width="15px" class="mt-26" alt="">
                                </div>
                                </div>              
                            </b-col>
                        </b-row>
                    </b-container>
                    <b-container class="p-10 right-row w-100 mt-3">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col xs="12" sm="12" md="6" class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Dropoff Location</label>
                                <v-select 
                                name="s3"
                                class="medium w-100"
                                placeholder="Please choose location"                         
                                v-model="selectedDropoffLocation" 
                                :options="$store.getters.getLocationList"  
                                >
                                </v-select>
                            </div>
                            </b-col>
                            <b-col xs="12" sm="12" md="6" class="p-10">
                                <div class="datetime-field flex">                  
                                <div class="w-100">
                                    <label for="pickup-datetime" class="font-12 grey regular">Dropoff Date and Time</label>
                                    <datetime name="s4" id="pickup-datetime" type="datetime" class="font-14  medium"
                                        v-model="selectedDropoffDatetime"                                         
                                        :min-datetime="selectedPickupDatetime"
                                        placeholder="Please choose date and time">
                                    </datetime>
                                </div>
                                <div class="datetime-icon">
                                    <img src="images/calendar.svg" width="15px" class="mt-26" alt="">
                                </div>
                                </div>              
                            </b-col>
                        </b-row>
                    </b-container>
                    <b-container class="p-10 bv-example-row w-100 mt-3">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Category Type</label>
                                <multiselect 
                                    v-model="$store.state.selectedCategoryType" 
                                    :options="$store.getters.categoryTypeList" 
                                    :multiple="true" 
                                    :close-on-select="false" 
                                    :clear-on-select="false" 
                                    :preserve-search="true" 
                                    placeholder="Please choose types" 
                                    label="name" 
                                    track-by="name" 
                                    :preselect-first="false">
                                    <template slot="selection" slot-scope="{ values, search, isOpen }"><span class="multiselect__single medium black font-14" v-if="values.length &amp;&amp; !isOpen">{{ values.length }} options selected</span></template>
                                </multiselect>
                            </div>
                            </b-col>
                            <b-col class="p-10">
                                <div class="select-field w-100">
                                    <label for="pickup-location" class="font-12 grey regular">Maximum age</label>
                                    <v-select 
                                    name="s6"
                                    class="medium w-100"
                                    placeholder="Please choose age"      
                                    v-model="$store.state.selectedMaximumAge"           
                                    :options="$store.getters.maximumAgeList"     
                                    >                                    
                                    </v-select>
                                </div>           
                            </b-col>
                        </b-row>
                    </b-container>
                    <b-container class="p-10 bv-example-row w-100 my-20">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col class="p-10">
                            
                            </b-col>
                            <b-col class="p-10 align-right">
                                <b-button 
                                class="btn-submit btn-red uppercase" 
                                type="submit"
                                @click="getVehicles">
                                Search
                                </b-button>            
                            </b-col>
                        </b-row>
                    </b-container>
                </b-tab>
                <b-tab title="2. Extras" class="" @click="selectTab(1)" :disabled="disabledExtras">
                    <b-container class="p-0 bv-example-row w-100">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col class="py-10 px-20 bg-grey">
                                <span class="font-14 black medium">Rental Information</span>
                            </b-col>
                        </b-row>
                    </b-container>
                    <b-container class="p-10 pt-10 bv-example-row w-100">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Pickup Location</label>
                                <v-select 
                                name="s7"
                                class="medium w-100"    
                                v-model="$store.state.selectedPickupLocation" 
                                disabled                        
                                >
                                </v-select>
                            </div>
                            </b-col>
                            <b-col class="p-10">
                                <div class="datetime-field flex">                  
                                <div>
                                    <label for="pickup-datetime" class="font-12 grey regular">Pickup Date and Time</label>
                                    <datetime
                                name="s8" id="pickup-datetime" type="datetime" class="font-14  medium" 
                                v-model="$store.state.selectedPickupDatetime" disabled></datetime>
                                </div>
                                </div>              
                            </b-col>
                        </b-row>
                    </b-container>
                    <b-container class="p-10  mb-20  bv-example-row w-100 mt-3">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Dropoff Location</label>
                                <v-select 
                                name="s9"
                                class="medium w-100"               
                                v-model="$store.state.selectedDropoffLocation" 
                                disabled 
                                >
                                </v-select>
                            </div>
                            </b-col>
                            <b-col class="p-10">
                                <div class="datetime-field flex">                  
                                <div>
                                    <label for="pickup-datetime" class="font-12 grey regular">Dropoff Date and Time</label>
                                    <datetime
                                name="s10" id="pickup-datetime" type="datetime" class="font-14 medium" 
                                v-model="$store.state.selectedDropoffDatetime" 
                                disabled></datetime>
                                </div>
                                </div>              
                            </b-col>
                        </b-row>
                    </b-container>
                    <!--<b-container class="p-10 mb-20 bv-example-row w-100 mt-3">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Category Type</label>
                                <multiselect 
                                v-model="$store.getters.selectedCategoryType" 
                                :options="$store.getters.categoryTypeList" 
                                :multiple="true" 
                                :close-on-select="false" 
                                :clear-on-select="false" 
                                :preserve-search="true" 
                                placeholder="Please choose types" 
                                label="name" 
                                track-by="name" 
                                :preselect-first="false" 
                                disabled>
                                    <template slot="selection" slot-scope="{ values, search, isOpen }"><span class="multiselect__single medium black font-14" v-if="values.length &amp;&amp; !isOpen">{{ values.length }} options selected</span></template>
                                </multiselect>                                
                            </div>
                            </b-col>
                            <b-col class="p-10">
                                <div class="select-field w-100">
                                    <label for="pickup-location" class="font-12 grey regular">Maximum age</label>
                                    <v-select
                                    name="s12" 
                                    class="medium w-100"               
                                    disabled 
                                    v-model="$store.state.selectedMaximumAge"           
                                    :options="$store.getters.maximumAgeList"  
                                    >
                                    </v-select>
                                </div>           
                            </b-col>
                        </b-row>
                    </b-container>-->
                    <b-container class="p-0 bv-example-row w-100">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col class="py-10 px-20 bg-grey">
                                <span class="font-14 black medium">Total Price Includes:</span>
                            </b-col>
                        </b-row>
                    </b-container>
                    <b-container class="p-0 bv-example-row w-100">
                        <div class="align-left justify-content-md-center w-100 pl-15 pr-1">
                            <b-row class="w-100">
                                <b-col class="py-10 ml-20 px-0 pr-20 bottom-line">
                                    <span class="font-14 black medium">Car rent</span>
                                </b-col>
                                <b-col class="py-10 mr-0 px-0 pl-20 align-right bottom-line">
                                    <span class="font-14 black medium">$ {{setCarTotal}}</span>
                                </b-col>
                            </b-row>
                            <b-row class="w-100" 
                                v-for="option in extras" 
                                :key="option.value">    
                                <div class="w-100"></div>
                                <b-col class="py-10 ml-20 px-0 pr-20 bottom-line">
                                    <span class="font-14 black medium">{{option.label}}</span>
                                </b-col>
                                <b-col class="py-10 mr-0 px-0 pl-20 align-right bottom-line">
                                    <span class="font-14 black medium">$ {{(+option.total).toFixed(2)}}</span>
                                </b-col>
                            </b-row>
                            <b-row class="w-100" 
                                v-if="isInsurance" >    
                                <div class="w-100"></div>
                                <b-col class="py-10 ml-20 px-0 pr-20 bottom-line">
                                    <span class="font-14 black medium">{{insurance.label}}</span>
                                </b-col>
                                <b-col class="py-10 mr-0 px-0 pl-20 align-right bottom-line">
                                    <span class="font-14 black medium">$ {{(+insurance.total).toFixed(2)}}</span>
                                </b-col>
                            </b-row>
                            <b-row class="w-100">
                                <!--<div class="w-100"></div>{{insurance.total}}
                                <b-col class="py-10 ml-20 px-0 pr-20 bottom-line">
                                    <span class="font-14 black medium">Risk-Taker ($ 3000 excess/$ 3000 bond)</span>
                                </b-col>
                                <b-col class="py-10 mr-20 px-0 pl-20 align-right bottom-line">
                                    <span class="font-14 black medium">$ 10.00</span>
                                </b-col>-->

                                <div class="w-100"></div>                     
                                <b-col class="py-10 ml-20 px-0 pr-20 ">
                                    
                                </b-col>
                                <b-col class="py-10 mx-20 mr-0 px-0 pl-20 align-right bottom-line">
                                    <b-container class="p-0 bv-example-row w-100">
                                        <b-row class="align-left justify-content-md-center w-100">
                                            <b-col class="p-0">
                                                <span class="font-14 black medium">TOTAL Price</span>
                                            </b-col>
                                            <b-col class="p-0 align-right">
                                                <span class="font-14 black medium">$ {{(+setTotal).toFixed(2)}}</span>
                                            </b-col>
                                        </b-row>
                                    </b-container>                                
                                </b-col>
                                <!---->
                            </b-row>
                        </div>
                        
                    </b-container>
                    <b-container class="p-10 bv-example-row w-100 mt-20 mb-10">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col class="p-10">
                            
                            </b-col>
                            <b-col class="p-10 align-right">
                                <b-container class="p-0 bv-example-row w-100">
                                    <b-row class="align-left justify-content-md-center w-100">
                                        <b-col class="pr-0 mb-10 align-right btn-left">
                                            <!--<b-button 
                                                @click="addDetails('quote')"
                                                class="btn-submit btn-red uppercase w-100" 
                                                type="submit">
                                                Email quote
                                            </b-button>-->
                                        </b-col>
                                        <b-col class="pr-0 mb-10 align-right">
                                            <b-button 
                                                @click="addDetails('booking')"
                                                class="btn-submit btn-red uppercase w-100" 
                                                type="submit">
                                                Make a booking
                                            </b-button>
                                        </b-col>
                                    </b-row>
                                </b-container>            
                            </b-col>
                        </b-row>
                    </b-container>
                </b-tab>
                <b-tab title="3. Summary" class="px-3 my-3"  @click="selectTab(2)" :disabled="disabledSummary">
                    <div class="align-center py-20">
                        <h5 class="medium black">Quote Request Confirmed</h5>
                        <span class="font-14 medium black">Quote Reference Number: {{number}}</span>
                        <div class="py-30">
                            <img src="images/confirmed.svg" width="100px" alt="">
                        </div>
                        <span class="font-14 medium black">Thanks, rental information have been sent to your email</span>
                    </div>
                </b-tab>
            </b-tabs>
        </b-card>
    </div>
</template>

<script>
import Vue from 'vue'
import Datetime from 'vue-datetime'
import 'vue-datetime/dist/vue-datetime.css'
import vSelect from 'vue-select'
import Multiselect from 'vue-multiselect'

Vue.use(Datetime);
Vue.component('v-select', vSelect)
Vue.component('multiselect', Multiselect)

/*function isEmptyObject(obj) {
  for (var i in obj) {
      if (obj.hasOwnProperty(i)) {
          return false;
      }
  }
  return true;
}*/

export default {
    name: 'TabBar',
    props: [ 'tabIndex', 'disabledExtras', 'disabledSummary', 'disabledSelect', 'number', 'car', 'extras', 'insurance'],
    data() {
        return {
            //pi: this.$store.getters.pickupDatetime
        }
    },
    methods: {
        selectTab(data){            
            this.$emit('tab', data);
        },
        addDetails(data){
            this.$emit('details', data);
        },
        getVehicles(data){
            if( !isEmptyObject(this.$store.state.selectedPickupLocation) ){
                this.$emit('search', data);
            }else{                
              this.$toast.show('please choose pickup location');
            }            
        }
    },
    computed: {
        isInsurance(){
            return this.$props.insurance.value != undefined?true:false
        },
        setTotal(){      
            let total = this.setCarTotal + this.setOptionTotal;   
            this.$store.commit('setTotal', total);
            
            return total
        },
        setOptionTotal(){
            let total = 0;

            this.$props.extras.forEach(function(value, index) {
                total+=+value.total;
            });

            total += this.$props.insurance.total != undefined?+this.$props.insurance.total:0;

            return total
        },
        setCarTotal(){
            var difference = new Date(this.$store.state.selectedDropoffDatetime).getTime() - new Date(this.$store.state.selectedPickupDatetime).getTime();
            var daysDifference = Math.floor(difference/1000/60/60/24);           
            var interval = daysDifference + 1;
            var total = +this.$props.car.price*interval;

            return total;
        },
        selectedPickupLocation: {
            get: function () {
                return this.$store.state.selectedPickupLocation
            },
            set: function (newValue) {
                this.$store.commit('setPickupLocation', newValue);
            }
        },
        selectedDropoffLocation: {
            get: function () {
                return this.$store.state.selectedDropoffLocation
            },
            set: function (newValue) {
                this.$store.commit('setDropoffLocation', newValue);
            }
        },
        selectedPickupDatetime: {
            get: function () {
                return this.$store.state.selectedPickupDatetime
            },
            set: function (newValue) {
                this.$store.commit('setPickupDatetime', newValue);
            }
        },
        selectedDropoffDatetime: {
            get: function () {
                return this.$store.state.selectedDropoffDatetime
            },
            set: function (newValue) {
                this.$store.commit('setDropoffDatetime', newValue);
            }
        }
    }
}
</script>