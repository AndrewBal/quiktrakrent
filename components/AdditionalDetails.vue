<template>
    <div ref="additional-details-page" class="category-column mb-20">
        <div class="column-header">
            <span class="font-14 white regular">Additional Details (All fields required)</span>                    
        </div>   
        <div class="font-14 black pt-3 pb-1">
            <b-form @submit="onSubmit">
            <b-container class="p-10 bv-example-row w-100">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10">
                        <div class="select-field w-100">
                            <label for="pickup-location" class="font-12 grey regular">First Name</label>                        
                            <div class="input-field">
                                <b-form-input 
                                    class="font-14 black medium"
                                    type="text"
                                    placeholder="Enter your first name"
                                    v-model="setFirstName"
                                    @input="startFormingFirstName"
                                    :state="validationFirstName"
                                    >
                                </b-form-input>
                                <b-form-invalid-feedback :state="validationFirstName">
                                    Max length is 200 characters and min is 1.
                                </b-form-invalid-feedback>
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
                                    placeholder="Enter your last name"
                                    v-model="setLastName"
                                    @input="startFormingLastName"
                                    :state="validationLastName"
                                    >
                                </b-form-input>
                                <b-form-invalid-feedback :state="validationLastName">
                                    Max length is 200 characters and min is 1.
                                </b-form-invalid-feedback>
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
                                    placeholder="Enter your email"
                                    v-model="setEmail"
                                    @input="startFormingEmail"
                                    :state="validationEmail"
                                    >
                                </b-form-input>
                                <b-form-invalid-feedback :state="validationEmail">
                                    Max length is 200 characters and min is 1.
                                </b-form-invalid-feedback>
                            </div>                        
                        </div>
                    </b-col>
                    <b-col class="p-10">                 
                        <div class="select-field w-100">
                            <label for="pickup-location" class="font-12 grey regular">Phone</label>                        
                            <div class="input-field">
                                <b-form-input 
                                    class="font-14 black medium"
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    v-model="setPhone"
                                    @input="startFormingPhone"
                                    :state="validationPhone"
                                    >
                                </b-form-input>
                                <b-form-invalid-feedback :state="validationPhone">
                                    Max length is 200 characters and min is 1.
                                </b-form-invalid-feedback>
                            </div>                        
                        </div>             
                    </b-col>
                </b-row>
            </b-container>
            <b-container class="p-10 bv-example-row w-100 mt-3">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10"><!--pattern="[0-9]{2}/[0-9]{2}/[0-9]{4}"-->
                        <div class="datetime-field flex">       
                            <div class="w-100">
                                <label for="pickup-datetime" class="font-12 grey regular">DOB</label>
                                <datetime id="pickup-datetime" type="date" class="font-14  medium"  
                                placeholder="Please enter your DOB"
                                v-model="setDOB"
                                ></datetime>
                            </div>
                            <div class="datetime-icon">
                                <img src="images/calendar.svg" width="15px" class="mt-26" alt="">
                            </div>
                        </div>
                    </b-col>
                    <b-col class="p-10">
                        <div class="select-field w-100">
                            <label for="pickup-location" class="font-12 grey regular">License No</label>                        
                            <div class="input-field">
                                <b-form-input 
                                    class="font-14 black medium"
                                    type="text"
                                    placeholder="Enter your license number"
                                    v-model="setLicenseNo"
                                    @input="startFormingLicenseNo"
                                    :state="validationLicenseNo"
                                    >
                                </b-form-input>
                                <b-form-invalid-feedback :state="validationLicenseNo">
                                    Max length is 200 characters and min is 1.
                                </b-form-invalid-feedback>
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
                            placeholder="Please choose country" 
                            :options="$store.state.countryList"
                            v-model="setLicenseCountry"
                            >
                            </v-select>
                        </div>
                    </b-col>
                    <b-col class="p-10">
                        <div class="datetime-field flex">                  
                            <div class="w-100">
                                <label for="pickup-datetime" class="font-12 grey regular">Licence Expiry</label>
                                <datetime id="pickup-datetime" type="date" class="font-14  medium"  
                                placeholder="Please enter your licence expiry date"
                                v-model="setLicenseExpiry"
                                ></datetime>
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
                            <label for="pickup-location" class="font-12 grey regular">Address</label>                        
                            <div class="input-field">
                                <b-form-input 
                                    class="font-14 black medium"
                                    type="text"
                                    placeholder="Enter your address"
                                    v-model="setAddress"
                                    @input="startFormingAddress"
                                    :state="validationAddress"
                                    >
                                </b-form-input>
                                <b-form-invalid-feedback :state="validationAddress">
                                    Max length is 200 characters and min is 1.
                                </b-form-invalid-feedback>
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
                                    placeholder="Enter your city"
                                    v-model="setCity"
                                    @input="startFormingCity"
                                    :state="validationCity"
                                    >
                                </b-form-input>
                                <b-form-invalid-feedback :state="validationCity">
                                    Max length is 200 characters and min is 1.
                                </b-form-invalid-feedback>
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
                                    placeholder="Enter your state"
                                    v-model="setState"
                                    @input="startFormingState"
                                    :state="validationState"
                                    >
                                </b-form-input>
                                <b-form-invalid-feedback :state="validationState">
                                    Max length is 200 characters and min is 1.
                                </b-form-invalid-feedback>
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
                                    placeholder="Enter your post code"
                                    v-model="setZIP"
                                    @input="startFormingZIP"
                                    :state="validationZIP"
                                    >
                                </b-form-input>
                                <b-form-invalid-feedback :state="validationZIP">
                                    Max length is 200 characters and min is 1.
                                </b-form-invalid-feedback>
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
                            placeholder="Please choose country" 
                            :options="$store.state.countryList"
                            v-model="setCountryCode"
                            >
                            </v-select>
                        </div>
                    </b-col>
                    <b-col class="p-10">
                        <div class="select-field w-100">
                            <label for="pickup-location" class="font-12 grey regular">Found us Where?</label>
                            <v-select 
                            class="medium w-100"
                            placeholder="Please write where did you find us" 
                            v-model="setFoundUs"
                            :options="$store.state.foundUsList"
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
                            placeholder="Please write arrival information" 
                            v-model="setArrivalInformation"
                            :options="$store.state.arrivalInformationList"
                            >
                            </v-select>
                        </div>
                    </b-col>
                    <!--<b-col class="p-10">
                        <div class="select-field w-100">
                            <label for="pickup-location" class="font-12 grey regular">Flight Number</label>                        
                            <div class="input-field">
                                <b-form-input 
                                    class="font-14 black medium"
                                    type="text"
                                    placeholder="Enter your flight number"
                                    v-model="setFlightNumber"
                                    @input="startFormingFlightNumber"
                                    :state="validationFlightNumber"
                                    >
                                </b-form-input>
                                <b-form-invalid-feedback :state="validationFlightNumber">
                                    Max length is 200 characters and min is 1.
                                </b-form-invalid-feedback>
                            </div>                        
                        </div>          
                    </b-col>-->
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
                                    placeholder="Enter your comment"
                                    v-model="setComments">
                                </b-form-input>
                            </div>                        
                        </div>
                    </b-col>
                </b-row>
            </b-container>
            <b-container class="p-10 bv-example-row w-100 my-20">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10">
                        <!--<b-form-checkbox id="checkbox12"
                            class="font-14 black medium"
                            :isLogined="loginedAs"
                            >
                            I understand accept the Terms & Conditions
                        </b-form-checkbox>-->
                    </b-col>
                    <b-col class="p-10 align-right">
                        <b-button 
                        :disabled="!validated&&!submited"
                        class="btn-submit btn-red uppercase medium font-14" 
                        type="submit">
                        BOOK NOW
                        </b-button>            
                    </b-col>
                </b-row>
            </b-container>
            </b-form>
        </div> 
    </div>
</template>

<script>
export default {
    props: ['user', 'car'],
    data() {
        return {
            //isLogined: false,
            //user: this.$props.user.userData,
            //licenseExpiry: '2019-01-01T14:00:00.000Z',
            //setDOB: '2019-01-01T14:00:00.000Z',
            submited: false,
            formingFirstName: false,
            formingLastName: false,
            formingAddress: false,
            formingCity: false,
            formingEmail: false,
            formingLicenseNo: false,
            formingZIP: false,
            formingPhone: false,
            formingState: false,
            formingFlightNumber: false,
            form: {                
                firstName: '',
                pickupDatetime: this.$store.state.selectedPickupDatetime,//'2019-04-26T14:08:00.000Z',//this.form.pickupDatetime, 
                dropoffDatetime: this.$store.state.selectedDropoffDatetime,//this.form.dropoffDatetime,
                minimumAge: '0',//this.form.minimumAge,
                totalPrice: this.$store.state.totalPrice,//this.$props.car.price,//this.form.totalPrice,
                licenseExpiry: '2020-01-01',//this.form.licenseExpiry,
                DOB: '1970-01-01',//this.form.licenseExpiry,
                assetId: this.$props.car.value,//this.form.assetId,
                pickupLocation: this.$store.state.selectedPickupLocation.value,//this.form.pickupLocation,
                dropoffLocation: this.$store.state.selectedDropoffLocation.value,//this.form.dropoffLocation,
                categoryType: '0',//this.form.categoryType,
                lastName: '',//this.form.lastName,
                phone: '',//this.form.phone,
                email: '',//this.form.email,
                licenseNo: '',//this.form.licenseNo,
                licenseCountry: {value:"UKR", label:"Ukraine"},//this.form.licenseCountry,
                address: '',//this.form.address,
                city: '',//this.form.city,
                state: '',//this.form.state,
                postcode: '',//this.form.postcode,
                countryCode: {value:"UKR", label:"Ukraine"},//this.form.countryCode,  
                arrivalInformation: {value:"0", label:"Don't know yet"},//this.form.countryCode,                  
                foundUs: {value:"0", label:"Internet"},//this.form.countryCode,    
                flightNumber: '',//this.form.postcode,
                comments: '',//this.form.postcode,
            }
        }
    },
    methods: {
        scrollMeTo(refName) {
            var element = this.$refs[refName];
            var top = element.offsetTop;
            window.scrollTo(0, top);
        },
        bookNow(data){            
            this.$emit('book', data);
        },
        startFormingState(){
            this.formingState = true;
        },
        startFormingFlightNumber(){
            this.formingFlightNumber = true;
        },
        startFormingFirstName(){
            this.formingFirstName = true;
        },
        startFormingLastName(){
            this.formingLastName = true;
        },
        startFormingAddress(){
            this.formingAddress = true;
        },
        startFormingCity(){
            this.formingCity = true;
        },
        startFormingEmail(){
            this.formingEmail = true;
        },
        startFormingLicenseNo(){
            this.formingLicenseNo = true;
        },
        startFormingZIP(){
            this.formingZIP = true;
        },
        startFormingPhone(){
            this.formingPhone = true;
        },
        onSubmit(evt) {
            evt.preventDefault();

            if (this.$store.getters.getUserData.ClientData.accessToken) {  
                this.submited = true;
                let yearNum = '';
                let monthNum = '';
                let dayName = '';

                yearNum = new Date(this.form.DOB).getFullYear(); 
                monthNum = new Date(this.form.DOB).getMonth(); 
                dayName = new Date(this.form.DOB).getDate();              
                
                let newDateDOB = yearNum + '-' + (monthNum+1) + '-' + dayName;

                
                yearNum = new Date(this.form.licenseExpiry).getFullYear(); 
                monthNum = new Date(this.form.licenseExpiry).getMonth(); 
                dayName = new Date(this.form.licenseExpiry).getDate();              
                
                let newDateLicenseExpiry = yearNum + '-' + (monthNum+1) + '-' + dayName;

                    //categorytype: this.form.categoryType,
                    //floundus: this.form.foundUs.value,
                    //arrivalinformation: this.form.arrivalInformation.value,
                    //flightNumber: this.form.flightNumber,
                    //comments: this.form.comments,
                
                let client = {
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
                };

                let info = {
                    category: this.form.categoryType,
                    //cloasedAt: Date,
                    //code: String,
                    comment: this.form.comments,
                    //customer: { $type: mongoose.Schema.Types.ObjectId, ref: "People" },
                    dropoffDateTime: this.form.dropoffDatetime,
                    dropoffLocation: this.form.dropoffLocation,
                    imei: this.form.assetId,
                    minimumAge: this.form.minimumAge,
                    pickupDateTime: this.form.pickupDatetime,
                    pickupLocation: this.form.pickupLocation,
                    status: 0,
                    totalPrice: this.form.totalPrice,
                };

                var data = {
                    client,
                    info
                };

                this.$store.dispatch('sendAdditionalDetails', data).then(response => {  
                    console.log('book', response);
                    //this.$store.dispatch('getOrderList');
                    this.bookNow(response.data.code);
                    /*if(response.data.MajorCode == '000'){      
                        this.$store.dispatch('getOrderList');
                        this.bookNow(response.data.Data.OrderFormCode);
                    }else{
                        this.$toast.error('Incorrect send data');
                    }*/               
                    }, error => {
                        console.log('Something wrong...');
                    });    
            }else{
                this.$emit('login');
            }     
        }, 
    },
    computed: {
        loginedAs(){
            let isLogined = this.$store.getters.getUserData.ClientData.LoginName;
            if(isLogined){
                this.formingFirstName = true;
                this.formingLastName = true;
                this.formingAddress = true;
                this.formingCity = true;
                this.formingEmail = true;
                this.formingLicenseNo = true;
                this.formingZIP = true;
                this.formingPhone = true;
                this.form.firstName = this.$props.user.ClientData.FirstName;
                this.form.address = this.$props.user.ClientData.Address;
                this.form.city = this.$props.user.ClientData.City;
                this.form.comments = this.$props.user.ClientData.Comments;                
                let countryCodeValue = this.$props.user.ClientData.CountryCode;
                let countryCodeIndex = this.$store.state.countryList.findIndex(item => item.value === countryCodeValue);
                if(countryCodeIndex != -1){
                    this.form.countryCode = {
                        value: countryCodeValue,
                        label: this.$store.state.countryList[countryCodeIndex].label
                    }
                }
                this.form.DOB = this.$props.user.ClientData.DOB;
                this.form.email = this.$props.user.ClientData.Email;
                this.form.lastName = this.$props.user.ClientData.lastName;
                let licenseCountryValue = this.$props.user.ClientData.LicenseCountry;
                let licenseCountryIndex = this.$store.state.countryList.findIndex(item => item.value === licenseCountryValue);
                if(licenseCountryIndex != -1){
                    this.form.licenseCountry = {
                        value: licenseCountryValue,
                        label: this.$store.state.countryList[licenseCountryIndex].label
                    }
                }
                this.form.licenseExpiry = this.$props.user.ClientData.LicenseExpiry;
                this.form.licenseNo = this.$props.user.ClientData.LicenseNo;
                this.form.postcode = this.$props.user.ClientData.Pastcode;
                this.form.phone = this.$props.user.ClientData.Phone;
                this.form.state = this.$props.user.ClientData.State;
            }
            return isLogined
        },
        validated() {
            return this.formingState && this.formingPhone && this.formingZIP && this.formingLicenseNo && this.formingEmail && this.formingCity && this.formingAddress && this.formingFirstName && this.formingLastName && this.validationFirstName && this.validationLastName && this.validationAddress && this.validationCity && this.validationEmail && this.validationLicenseNo && this.validationZIP && this.validationPhone && this.validationState 
        },
        validationFirstName(){
            return !this.formingFirstName || this.form.firstName.length > 0 && this.form.firstName.length < 200
        },
        validationLastName(){
            return !this.formingLastName || this.form.lastName.length > 0 && this.form.lastName.length < 200
        },
        validationAddress(){
            return !this.formingAddress || this.form.address.length > 0 && this.form.address.length < 200
        },
        validationCity(){
            return !this.formingCity || this.form.city.length > 0 && this.form.city.length < 200
        },
        validationEmail(){
            return !this.formingEmail || this.form.email.length > 0 && this.form.email.length < 200
        },
        validationLicenseNo(){
            return !this.formingLicenseNo || this.form.licenseNo.length > 0 && this.form.licenseNo.length < 200
        },
        validationZIP(){
            return !this.formingZIP || this.form.postcode.length > 0 && this.form.postcode.length < 200
        },
        validationPhone(){
            return !this.formingPhone || this.form.phone.length > 0 && this.form.phone.length < 200
        },
        validationFlightNumber(){
            return !this.formingFlightNumber || this.form.flightNumber.length > 0 && this.form.flightNumber.length < 200
        },
        validationState(){
            return !this.formingState || this.form.state.length > 0 && this.form.state.length < 200
        },
        setDOB: {
            get: function () {
                return this.form.DOB
            },
            set: function (newValue) {
                this.form.DOB = newValue;
            }
        },
        setLicenseExpiry: {
            get: function () {
                return this.form.licenseExpiry
            },
            set: function (newValue) {
                this.form.licenseExpiry = newValue;
            }
        },
        setComments: {
            get: function () {
                return this.form.comments
            },
            set: function (newValue) {
                this.form.comments = newValue;
            }
        },
        setState: {
            get: function () {
                return this.form.state
            },
            set: function (newValue) {
                this.form.state = newValue;
            }
        },
        setFlightNumber: {
            get: function () {
                return this.form.flightNumber
            },
            set: function (newValue) {
                this.form.flightNumber = newValue;
            }
        },
        setArrivalInformation: {
            get: function () {
                return this.form.arrivalInformation
            },
            set: function (newValue) {
                this.form.arrivalInformation = newValue;
            }
        },
        setFoundUs: {
            get: function () {
                return this.form.foundUs
            },
            set: function (newValue) {
                this.form.foundUs = newValue;
            }
        },
        setCountryCode: {
            get: function () {
                return this.form.countryCode
            },
            set: function (newValue) {
                this.form.countryCode = newValue;
            }
        },
        setLicenseCountry: {
            get: function () {
                return this.form.licenseCountry
            },
            set: function (newValue) {
                this.form.licenseCountry = newValue;
            }
        },
        setFirstName: {
            get: function () {
                return this.form.firstName
            },
            set: function (newValue) {
                this.form.firstName = newValue;
            }
        },    
        setLastName: {
            get: function () {
                return this.form.lastName
            },
            set: function (newValue) {
                this.form.lastName = newValue;
            }
        },  
        setAddress: {
            get: function () {
                return this.form.address
            },
            set: function (newValue) {
                this.form.address = newValue;
            }
        }, 
        setCity: {
            get: function () {
                return this.form.city
            },
            set: function (newValue) {
                this.form.city = newValue;
            }
        }, 
        setEmail: {
            get: function () {
                return this.form.email
            },
            set: function (newValue) {
                this.form.email = newValue;
            }
        },
        setLicenseNo: {
            get: function () {
                return this.form.licenseNo
            },
            set: function (newValue) {
                this.form.licenseNo = newValue;
            }
        },
        setZIP: {
            get: function () {
                return this.form.postcode
            },
            set: function (newValue) {
                this.form.postcode = newValue;
            }
        }, 
        setPhone: {
            get: function () {
                return this.form.phone
            },
            set: function (newValue) {
                this.form.phone = newValue;
            }
        },                 
    },
    mounted(){
        if(this.$props.isClient){
            this.formingFirstName = true;
            this.formingLastName = true;
            this.formingAddress = true;
            this.formingCity = true;
            this.formingEmail = true;
            this.formingLicenseNo = true;
            this.formingZIP = true;
            this.formingPhone = true;
            this.form.firstName = this.$props.user.ClientData.FirstName;
            this.form.address = this.$props.user.ClientData.Address;
                this.form.city = this.$props.user.ClientData.City;
                this.form.comments = this.$props.user.ClientData.Comments;                
                let countryCodeValue = this.$props.user.ClientData.CountryCode;
                let countryCodeIndex = this.$store.state.countryList.findIndex(item => item.value === countryCodeValue);
                if(countryCodeIndex != -1){
                    this.form.countryCode = {
                        value: countryCodeValue,
                        label: this.$store.state.countryList[countryCodeIndex].label
                    }
                }
                this.form.DOB = this.$props.user.ClientData.DOB;
                this.form.email = this.$props.user.ClientData.Email;
                this.form.lastName = this.$props.user.ClientData.lastName;
                let licenseCountryValue = this.$props.user.ClientData.LicenseCountry;
                let licenseCountryIndex = this.$store.state.countryList.findIndex(item => item.value === licenseCountryValue);
                if(licenseCountryIndex != -1){
                    this.form.licenseCountry = {
                        value: licenseCountryValue,
                        label: this.$store.state.countryList[licenseCountryIndex].label
                    }
                }
                this.form.licenseExpiry = this.$props.user.ClientData.LicenseExpiry;
                this.form.licenseNo = this.$props.user.ClientData.LicenseNo;
                this.form.postcode = this.$props.user.ClientData.Pastcode;
                this.form.phone = this.$props.user.ClientData.Phone;
                this.form.state = this.$props.user.ClientData.State;
        }
    },
}
</script>