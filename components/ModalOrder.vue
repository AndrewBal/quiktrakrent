<template>
    <div>
        <b-modal :order="getOrder" size="lg" hide-footer ref="modal-order" id="modal-order" class="modal-center regular font-14" centered title="Login">
            <div class="tabs-column">
                <b-card no-body class="h-100">
                <b-tabs card v-model="tabIndex">
                    <b-tab title="Rental Info">                    
                        <div class="column-content animated fadeIn delay-0.3s" style="padding:20px 5px;" >
                            <b-container class="p-10 bv-example-row w-100">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col xs="12" sm="12" md="6" class="p-10">
                                    <div class="select-field w-100">
                                        <label for="pickup-location" class="font-12 grey regular">Selected car</label>
                                        <v-select 
                                        name="s1"
                                        class="medium w-100"
                                        placeholder="Please choose car"                                 
                                        v-model="setCar" 
                                        :disabled="form.state>0"
                                        :options="$store.getters.getCarList"     
                                                       
                                        >
                                        </v-select>
                                    </div>
                                    </b-col>
                                    <b-col xs="12" sm="12" md="6" class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Category type</label>
                                            <v-select 
                                            name="s1"
                                            class="medium w-100"                             
                                            :value="form.categoryType" 
                                            disabled 
                                            >
                                            </v-select>
                                        </div>              
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col xs="12" sm="12" md="6" class="p-10">
                                    <div class="select-field w-100">
                                        <label for="pickup-location" class="font-12 grey regular">Pickup Location</label>
                                        <v-select 
                                        name="s1"
                                        class="medium w-100"
                                        placeholder="Please choose location"                                 
                                        v-model="setPickupLocation" 
                                        :options="$store.getters.getLocationList"  
                                        disabled
                                        >
                                        </v-select>
                                    </div>
                                    </b-col>
                                    <b-col xs="12" sm="12" md="6" class="p-10">
                                        <div class="select-field w-100">
                                        <label for="pickup-location" class="font-12 grey regular">Dropoff Location</label>
                                        <v-select 
                                        name="s3"
                                        class="medium w-100"
                                        placeholder="Please choose location"                         
                                        v-model="setDropoffLocation" 
                                        :options="$store.getters.getLocationList"  
                                        disabled
                                        >
                                        </v-select>
                                    </div>          
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col xs="12" sm="12" md="6" class="p-10">
                                    <div class="datetime-field flex">                  
                                        <div class="w-100">
                                            <label for="pickup-datetime" class="font-12 grey regular">Pickup Date and Time</label>
                                            <datetime name="s2" id="pickup-datetime" type="datetime" class="font-14  medium"
                                                v-model="setPickupDatetime"          
                                                :max-datetime="setDropoffDatetime"      
                                                :disabled="form.state>0"
                                                placeholder="Please choose date and time">
                                            </datetime>
                                        </div>
                                        <div class="datetime-icon">
                                            <img src="images/calendar.svg" width="15px" class="mt-26" alt="">
                                        </div>
                                        </div>
                                    </b-col>
                                    <b-col xs="12" sm="12" md="6" class="p-10">
                                        <div class="datetime-field flex">                  
                                        <div class="w-100">
                                            <label for="pickup-datetime" class="font-12 grey regular">Dropoff Date and Time</label>
                                            <datetime name="s4" id="pickup-datetime" type="datetime" class="font-14  medium"
                                                v-model="setDropoffDatetime"        
                                                :min-datetime="setPickupDatetime"                                                
                                                :disabled="form.state>0"       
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
                                    <b-col xs="12" sm="12" md="6" class="p-10">
                                    <div class="select-field w-100">
                                        <label for="pickup-location" class="font-12 grey regular">Minimum age</label>
                                        <v-select 
                                        name="s1"
                                        class="medium w-100"                           
                                        :value="setAge"
                                        disabled>
                                        >
                                        </v-select>
                                    </div>
                                    </b-col>
                                    <b-col xs="12" sm="12" md="6" class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Total price</label>
                                            <b-form-input 
                                                class="font-14 black medium"
                                                type="text"
                                                :value="setTotal"
                                                disabled>
                                            </b-form-input>
                                        </div>              
                                    </b-col>
                                </b-row>
                            </b-container>                            
                            <b-container class="p-10 bv-example-row w-100 mt-20">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        
                                    </b-col>
                                    <b-col class="p-10 align-right">
                                        <b-container v-if="setState==0" class="p-0 bv-example-row w-100">
                                            <b-row class="align-left justify-content-md-center w-100">
                                                <b-col class="pr-0 mb-0 align-right btn-left">
                                                    <b-button 
                                                        @click="changeState(0)"
                                                        class="btn-submit btn-red font-14 medium uppercase w-100" 
                                                        type="submit">
                                                        Rejected
                                                    </b-button>
                                                </b-col>
                                                <b-col class="pr-0 mb-0 align-right">
                                                    <b-button 
                                                        @click="changeState(1)"
                                                        class="btn-submit btn-yellow font-14 medium uppercase w-100" 
                                                        type="submit">
                                                        Approved
                                                    </b-button>
                                                </b-col>
                                            </b-row>
                                        </b-container>                                          
                                        <b-container v-if="setState==1" class="p-0 bv-example-row w-100">
                                            <b-row class="align-left justify-content-md-center w-100">
                                                <b-col class="pr-0 mb-0 align-right btn-left">
                                                    <b-button 
                                                        @click="changeState(0)"
                                                        class="btn-submit btn-red font-14 medium uppercase w-100" 
                                                        type="submit">
                                                        Rejected
                                                    </b-button>
                                                </b-col>
                                                <b-col class="pr-0 mb-0 align-right">
                                                    <b-button 
                                                        @click="changeState(2)"
                                                        class="btn-submit btn-black font-14 medium uppercase w-100" 
                                                        type="submit">
                                                        Rented
                                                    </b-button>
                                                </b-col>
                                            </b-row>
                                        </b-container>                                   
                                        <b-container v-if="setState==2" class="p-0 bv-example-row w-100">
                                            <b-row class="align-left justify-content-md-center w-100">
                                                <b-col class="pr-0 mb-0 align-right btn-left">

                                                </b-col>
                                                <b-col class="pr-0 mb-0 align-right">
                                                    <b-button 
                                                        @click="changeState(3)"
                                                        class="btn-submit btn-red font-14 medium uppercase w-100" 
                                                        type="submit">
                                                        Closed
                                                    </b-button>
                                                </b-col>
                                            </b-row>
                                        </b-container>              
                                    </b-col>
                                </b-row>
                            </b-container>
                        </div>
                    </b-tab>
                    <b-tab title="Client Info">                    
                        <div class="animated fadeIn delay-0.3s" style="padding:20px 5px;" >
                            <b-container class="p-10 bv-example-row w-100">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">First Name</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="firstName"
                                                    disabled
                                                    >
                                                </b-form-input>
                                            </div>                        
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">                 
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Last Name</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="lastName"
                                                    disabled
                                                    >
                                                </b-form-input>
                                            </div>                        
                                        </div>             
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Email</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="email"
                                                    :value="email"
                                                    disabled
                                                    >
                                                </b-form-input>
                                            </div>                        
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">                 
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Phone</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="phone"
                                                    disabled
                                                    >
                                                </b-form-input>
                                            </div>                        
                                        </div>             
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">     
                                        <label for="pickup-datetime" class="font-12 grey regular">DOB</label>            
                                            <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="DOB"
                                                    disabled
                                                    >
                                                </b-form-input>
                                        </div> 
                                    </b-col>
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">License No</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="licenseNo"
                                                    disabled
                                                    >
                                                </b-form-input>
                                            </div>                        
                                        </div>           
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">               
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Licence issue Country</label>
                                            <v-select 
                                            class="medium w-100"
                                            :value="licenseCountry"
                                            disabled
                                            >
                                            </v-select>
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Licence Expiry</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="licenseExpiry"
                                                    disabled
                                                    >
                                                </b-form-input>
                                            </div>   
                                        </div>                     
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Address</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="address"
                                                    disabled
                                                    >
                                                </b-form-input>
                                            </div>                        
                                        </div>  
                                    </b-col>
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">City</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="city"
                                                    disabled
                                                    >
                                                </b-form-input>
                                            </div>                        
                                        </div>            
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">State</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="state"
                                                    disabled
                                                    >
                                                </b-form-input>
                                            </div>                        
                                        </div>  
                                    </b-col>
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Postcode/ZIP</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="ZIP"
                                                    disabled
                                                    >
                                                </b-form-input>
                                            </div>                        
                                        </div>             
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Country</label>
                                            <v-select 
                                            class="medium w-100"
                                            :value="country"
                                            disabled
                                            >
                                            </v-select>
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Found us Where?</label>
                                            <v-select 
                                            class="medium w-100"
                                            disabled
                                            >
                                            </v-select>
                                        </div>         
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Arrival information</label>
                                            <v-select 
                                            class="medium w-100"
                                            disabled
                                            >
                                            </v-select>
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Flight Number</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="flightNumber"
                                                    disabled
                                                    >
                                                </b-form-input>
                                            </div>                        
                                        </div>          
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Comments</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    :value="comments"
                                                    disabled>
                                                </b-form-input>
                                            </div>                        
                                        </div>
                                    </b-col>
                                </b-row>
                            </b-container>
                        </div>
                    </b-tab>
                </b-tabs>
            </b-card>
            </div>
        </b-modal>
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

export default {
    props: ['order', 'car'],
    data() {
        return {
            tabIndex: 0,
            comments: '',
            flightNumber: '',
            ZIP: '',
            state: '',
            city: '',
            address: '',
            licenseNo: '',
            licenseExpiry: '',
            DOB: '',
            country: {value:"", label:""},
            licenseCountry:  {value:"", label:""},
            phone: '',
            email: '',
            lastName: '',
            firstName: '',
            form: {                
                car: '',
                pickupLocation: '',
                dropoffLocation: '',
                pickupDatetime: '',
                dropoffDatetime: '',
                categotyType: {value:"", label:""},
                state: 0,
                minimumAge: {value:"", label:""},
                price: 0.00,
                total: 0.00
            }            
        }
    },
    methods: {
        changeState(data){            
            if(data===0){

                let orderId = this.$props.order;
                let dataObj = {
                    code: orderId,
                }

                this.$store.dispatch("deleteOrder", dataObj).then(response => {     
                    console.log(response);
                    this.$toast.show('Order has deleted');  
                    this.$refs['modal-order'].hide();
                    this.$emit('update');            
                }, error => {
                    console.log('Something wrong...');
                    this.$toast.show('Something wrong...');  
                });
                
            }else if(data){

                let isFree = true;
                let orders = [];
                
                if(this.$store.state.orderList.findIndex(item => item.value === this.form.car.value)!=-1){
                    let orderIndex = this.$store.state.orderList.findIndex(item => item.value === this.form.car.value);
                    if(!isEmptyObject(this.$store.state.orderList[orderIndex])){
                        orders = this.$store.state.orderList[orderIndex].orders;   
                    }              
                }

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
                    if((new Date(this.form.pickupDatetime).getTime() > (maxCarDate + 86400000) ) && (new Date(this.form.dropoffDatetime).getTime() > (maxCarDate + 86400000) ) || 
                    (new Date(this.form.pickupDatetime).getTime() < (minCarDate - 86400000) ) && (new Date(this.form.dropoffDatetime).getTime() < (minCarDate - 86400000) ) ) {
                       
                    }else{
                        isFree = false;
                    }
                }

                /**/
                
                let carId = this.$props.car;

                if(isFree || carId == this.form.car.value) {
                    let orderId = this.$props.order;
                    let dataObj = {
                        code: orderId,
                        imei: this.form.car.value,
                        pickupLocation: this.form.pickupLocation.value,
                        dropoffLocation: this.form.dropoffLocation.value,
                        pickupDatetime: this.form.pickupDatetime,
                        dropoffDatetime: this.form.dropoffDatetime,
                        categoryType: this.form.categoryType.value,
                        miminumAge: this.form.minimumAge.value,
                        totalPrice: this.form.total,
                        comments: this.comments,
                        licenseexpiry: this.licenseExpiry,
                        firstname: this.firstName,
                        lastname: this.lastName,
                        phone: this.phone,
                        licenseno: this.licenseNo,
                        licensecountry: this.licenseCountry.value,
                        address: this.address,
                        city: this.city,
                        state: this.state,
                        pastcode: this.ZIP,
                        countrycode: this.country.value,
                        email: this.email,
                        dob: this.DOB
                    }
                    console.log(dataObj); 

                    /*let client = {
                        address: this.form.address,
                        city: this.form.city,
                        comments: this.form.comments,
                        countryCode: this.form.countryCode.value,
                        dob: newDateDOB,
                        email: this.form.email,
                        firstname: this.form.firstName,
                        lastname: this.form.lastName,
                        licenseCountry: this.form.licenseCountry.value,
                        licenseExpiry: newDateLicenseExpiry,
                        licenseNo: this.form.licenseNo,
                        pastcode: this.form.postcode,
                        phone: this.form.phone,
                        state: this.form.state,
                    };*/

                    let _id = orderId;
                    let info = {
                        category: this.form.categoryType.value,
                        comment: this.comments,
                        //customer: { $type: mongoose.Schema.Types.ObjectId, ref: "People" },
                        dropoffDateTime: this.form.dropoffDatetime,
                        dropoffLocation: this.form.dropoffLocation.value,
                        imei: this.form.car.value,
                        minimumAge: this.form.minimumAge.value,
                        pickupDateTime: this.form.pickupDatetime,
                        pickupLocation: this.form.pickupLocation.value,
                        status: data,
                        totalPrice: this.form.total,
                    };

                    var data = {
                        _id,
                        //client,
                        info
                    };
                    console.log(data);
                    this.$store.dispatch('updateBooking', data).then(response => {  
                        this.$toast.show('Status has changed');  
                        this.$refs['modal-order'].hide();
                        this.$emit('update');           
                    }, error => {
                        console.log('Something wrong...');
                    }); 

                    /*this.$store.dispatch("updateOrder", dataObj).then(response => { 
                        console.log(response);           
                        if(response.data.MajorCode == '000' || response.data.MajorCode == '100'){   
                             
                            let orderId = this.$props.order;
                            let dataObj = {
                                code: orderId,
                                state: data,
                            }                                    
                            
                            this.$store.dispatch("setState", dataObj).then(response => {     
                                console.log(response);           
                                if(response.data.MajorCode == '000' || response.data.MajorCode == '100'){                  
                                    this.$toast.show('State has changed');  
                                    this.$refs['modal-order'].hide();
                                    this.$emit('update');
                                }else{
                                    this.$toast.error('Something wrong...');
                                }                
                            }, error => {
                                console.log('Something wrong...');
                            });
                        
                        }else{
                            this.$toast.error('Something wrong...');
                        }               
                    }, error => {
                        console.log('Something wrong...');
                    });*/
                }else{
                    this.$toast.error('Sorry, this car is booked on this period');
                }             
            }
        }
    },
    computed: {
        getOrder(){
            this.tabIndex = 0;
            let carId = this.$props.car;
            let orderId = this.$props.order;
            let self = this;
            if(carId && orderId){
                if(self.$store.state.orderList.findIndex(item => item.value === carId)!=-1){
                    let carIndex = self.$store.state.orderList.findIndex(item => item.value === carId);
                    
                    if(self.$store.state.orderList[carIndex].orders.findIndex(item => item.code === orderId)!=-1){
                        let orderIndex = self.$store.state.orderList[carIndex].orders.findIndex(item => item.code === orderId);
                        
                        let orderForm = self.$store.state.orderList[carIndex].orders[orderIndex];
                        

                        if(orderForm.client.Id !== -1){
                            self.comments = orderForm.client.comments;
                            //self.flightNumber = orderForm.client.FlightNumber;
                            self.ZIP = orderForm.client.pastcode;
                            self.state = orderForm.client.state;
                            self.city = orderForm.client.city;
                            self.address = orderForm.client.address;
                            self.licenseNo = orderForm.client.licenseNo;                            
                            self.licenseExpiry = orderForm.client.licenseExpiry.slice(0, - 9);                  
                            self.DOB = orderForm.client.dob;
                            let countryCodeValue = orderForm.client.countryCode;
                            let countryCodeIndex = self.$store.state.countryList.findIndex(item => item.value === countryCodeValue);
                            if(countryCodeIndex != -1){
                                self.country = {
                                    value: countryCodeValue,
                                    label: self.$store.state.countryList[countryCodeIndex].label
                                }
                            }
                            let licenseCountryValue = orderForm.client.licenseCountry;
                            let licenseCountryIndex = self.$store.state.countryList.findIndex(item => item.value === licenseCountryValue);
                            if(countryCodeIndex != -1){
                                self.licenseCountry = {
                                    value: licenseCountryValue,
                                    label: self.$store.state.countryList[licenseCountryIndex].label
                                }
                            }
                            self.phone = orderForm.client.phone;
                            self.email = orderForm.client.email;
                            self.lastName = orderForm.client.lastname;
                            self.firstName = orderForm.client.firstname;

                            self.form.state = orderForm.status;
                            self.form.total = orderForm.totalPrice;
                            self.form.pickupDatetime = orderForm.pickupDateTime;
                            self.form.dropoffDatetime = orderForm.dropoffDateTime;
                            
                            let carIndex = self.$store.state.carList.findIndex(item => item.value === carId);

                            if(carIndex != -1){
                                self.form.car = {
                                    value: carId,
                                    label: self.$store.state.carList[carIndex].label
                                }
                            }

                            /*let pickupLocationIndex = self.$store.state.locationList.findIndex(item => item.value === orderForm.PickupLocation);
                            
                            if(pickupLocationIndex != -1){
                                self.form.pickupLocation = {
                                    value: orderForm.PickupLocation,
                                    label: self.$store.state.locationList[pickupLocationIndex].label
                                }
                            }*/

                            let pickupLocationIndex = self.$store.state.locationList.findIndex(item => item.value === orderForm.pickupLocation);
                            
                            if(pickupLocationIndex != -1){
                                self.form.pickupLocation = {
                                    value: orderForm.pickupLocation,
                                    label: self.$store.state.locationList[pickupLocationIndex].label
                                }
                            }

                            let dropoffLocationIndex = self.$store.state.locationList.findIndex(item => item.value === orderForm.dropoffLocation);
                            
                            if(dropoffLocationIndex != -1){
                                self.form.dropoffLocation = {
                                    value: orderForm.dropoffLocation,
                                    label: self.$store.state.locationList[dropoffLocationIndex].label
                                }
                            }
                        }else{
                            self.comments = 'empty'+orderId;                            
                        }
                    }
                }
            }            

            return this.$props.order;
        },
        setCar: {
            get: function () {
                return this.form.car
            },
            set: function (newValue) {
                this.form.car = newValue;
                let newCar = this.$store.state.carList.find(item => item.value === newValue.value);
                  console.log(newCar);
                if(!isEmptyObject(newCar)){
                    let categoryTypeIndex = this.$store.state.categoryTypeList.findIndex(item => item.value === newCar.tags);
                    if(categoryTypeIndex != -1){
                        this.form.categoryType = {
                            value: newCar.tags,
                            label: this.$store.state.categoryTypeList[categoryTypeIndex].label
                        }
                    }

                    let minimumAgeIndex = this.$store.state.minimumAgeList.findIndex(item => item.value === newCar.age);
                    if(minimumAgeIndex != -1){
                        this.form.minimumAge = {
                            value: newCar.age,
                            label: this.$store.state.minimumAgeList[minimumAgeIndex].label
                        }
                    }

                    let pickupLocationIndex = this.$store.state.locationList.findIndex(item => item.value === newCar.location);
                    if(pickupLocationIndex != -1){
                        this.form.pickupLocation = {
                            value: newCar.location,
                            label: this.$store.state.locationList[pickupLocationIndex].label
                        }

                        this.form.dropoffLocation = {
                            value: newCar.location,
                            label: this.$store.state.locationList[pickupLocationIndex].label
                        }
                    }

                    this.form.price = newCar.price;                    
                }
            }
        },
        setPickupLocation: {
            get: function () {
                return this.form.pickupLocation
            },
            set: function (newValue) {
                this.form.pickupLocation = newValue;
            }
        },
        setDropoffLocation: {
            get: function () {
                return this.form.dropoffLocation
            },
            set: function (newValue) {
                this.form.dropoffLocation = newValue;
            }
        },
        setPickupDatetime: {
            get: function () {
                return this.form.pickupDatetime
            },
            set: function (newValue) {
                this.form.pickupDatetime = newValue;
            }
        },
        setDropoffDatetime: {
            get: function () {
                return this.form.dropoffDatetime
            },
            set: function (newValue) {
                this.form.dropoffDatetime = newValue;
            }
        },
        setState: {
            get: function () {console.log('this',this.form.state);
                return this.form.state
            },
            set: function (newValue) {
                this.form.state = newValue;
            }
        },
        setTotal: {
            get: function () {
                return +this.form.price*(+this.setInterval)
            }
        },
        setAge: {
            get: function () {
                return this.form.minimumAge
            },
            set: function (newValue) {
                this.form.minimumAge = newValue;
            }
        },             
        setInterval(){
            var difference = new Date(this.form.dropoffDatetime).getTime() - new Date(this.form.pickupDatetime).getTime();
            var daysDifference = Math.floor(difference/1000/60/60/24);           
            var interval = daysDifference + 1;
            return interval;
        },   
    },
}
</script>

<style>

/*tab-bar*/

.assets-panel .tabs .nav-tabs li{
    width: 50% !important;
    text-align: center;
}

.assets-panel .tabs-column {
    height: 84% !important;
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
    border-radius: 10px;
    height: 100%;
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

</style>
