<template>
    <div class="category-column mt-0 mb-20 ">
        <div class="column-header">
            <span class="font-14 white medium">Rental Info</span>                    
        </div>   
        <div class="font-14 black pb-1  animated fadeIn delay-0.3s">
            <b-container class="p-10 pt-10 bv-example-row w-100">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10">
                    <div class="select-field w-100">
                        <label for="pickup-location" class="font-12 grey regular">Pickup Location</label>
                        <v-select 
                        class="medium w-100" 
                        :value="setPickupLocation"
                        disabled
                        >
                        </v-select>
                    </div>
                    </b-col>
                    <b-col class="p-10">
                        <div class="datetime-field flex">                  
                        <div>
                            <label for="pickup-datetime" class="font-12 grey regular">Pickup Date and Time</label>
                            <datetime id="pickup-datetime" type="datetime" class="font-14  medium" disabled 
                            :value="order.info.pickupDateTime"></datetime>
                        </div>
                        </div>              
                    </b-col>
                </b-row>
            </b-container>
            <b-container class="p-10  bv-example-row w-100 mt-3">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10">
                    <div class="select-field w-100">
                        <label for="pickup-location" class="font-12 grey regular">Dropoff Location</label>
                        <v-select 
                        class="medium w-100"
                        :value="setDropoffLocation"
                        disabled>
                        </v-select>
                    </div>
                    </b-col>
                    <b-col class="p-10">
                        <div class="datetime-field flex">                  
                        <div>
                            <label for="pickup-datetime" class="font-12 grey regular">Dropoff Date and Time</label>
                            <datetime id="pickup-datetime" type="datetime" class="font-14  medium" disabled 
                            :value="order.info.dropoffDateTime"></datetime>
                        </div>
                        </div>              
                    </b-col>
                </b-row>
            </b-container>
            <b-container class="p-10 mb-20 bv-example-row w-100 mt-3">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10">
                    <div class="select-field w-100">
                        <label for="pickup-location" class="font-12 grey regular">Category Type</label>
                        <v-select 
                        class="medium w-100" 
                        :value="setCategoryType"
                        disabled>
                        </v-select>
                    </div>
                    </b-col>
                    <b-col class="p-10">
                        <div class="select-field w-100">
                            <label for="pickup-location" class="font-12 grey regular">Minimum age</label>
                            <v-select 
                            class="medium w-100" 
                            disabled
                            :value="setMinimumAge"
                            >
                            </v-select>
                        </div>           
                    </b-col>
                </b-row>
            </b-container>
            <b-container class="p-0 bv-example-row w-100">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="py-10 px-20 bg-grey">
                        <span class="font-14 black medium">Total Price Includes:</span>
                    </b-col>
                </b-row>
            </b-container>
            <b-container class="p-0 bv-example-row w-100">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="py-10 ml-20 px-0 pr-20 bottom-line">
                        <span class="font-14 black medium">Car rent</span>
                    </b-col>
                    <b-col class="py-10 mr-20 px-0 pl-20 align-right bottom-line">
                        <span class="font-14 black medium">$ {{order.info.totalPrice}}</span>
                    </b-col>
                    <!--<div class="w-100"></div>
                    <b-col class="py-10 ml-20 px-0 pr-20 bottom-line">
                        <span class="font-14 black medium">Booster Seat</span>
                    </b-col>
                    <b-col class="py-10 mr-20 px-0 pl-20 align-right bottom-line">
                        <span class="font-14 black medium">$ 10.00</span>
                    </b-col>
                    <div class="w-100"></div>
                    <b-col class="py-10 ml-20 px-0 pr-20 bottom-line">
                        <span class="font-14 black medium">Risk-Taker ($ 3000 excess/$ 3000 bond)</span>
                    </b-col>
                    <b-col class="py-10 mr-20 px-0 pl-20 align-right bottom-line">
                        <span class="font-14 black medium">$ 10.00</span>
                    </b-col>-->
                    <div class="w-100"></div>                     
                    <b-col class="py-10 ml-20 px-0 pr-20 ">
                        
                    </b-col>
                    <b-col class="py-10 mx-20 px-0 pl-20 align-right">
                        <b-container class="p-0 bv-example-row w-100">
                            <b-row class="align-left justify-content-md-center w-100">
                                <b-col class="p-0">
                                    <span class="font-14 black medium">TOTAL Price</span>
                                </b-col>
                                <b-col class="p-0 align-right">
                                    <span class="font-14 black medium">$ {{order.info.totalPrice}}</span>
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
export default {
    methods: {
    },
    props: ['order'],
    computed: {
        setPickupLocation(){            
            let location = this.$store.state.locationList.find(item => item.value === this.$props.order.info.pickupLocation);
            return location.label
        },        
        setDropoffLocation(){            
            let location = this.$store.state.locationList.find(item => item.value === this.$props.order.info.dropoffLocation);
            return location.label
        },
        setCategoryType(){     
            if(+this.$props.order.info.category > 0){      
                let type = this.$store.state.categoryTypeList.find(item => item.value === this.$props.order.info.category);
                return type.label
            }else{
                return ''
            }
        }, 
        setMinimumAge(){        
            if(+this.$props.order.info.minimumAge > 0){
                let age = this.$store.state.minimumAgeList.find(item => item.value === this.$props.order.info.minimumAge);
                return age.label
            }else{
                return ''
            }
        }, 
    }
}
</script>