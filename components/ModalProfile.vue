<template>
    <div>
        <b-modal size="md" hide-footer ref="modal-profile-dealer" id="modal-profile-dealer" class="modal-center regular font-14" centered title="Profile">
            <div>      
                <b-form @submit="saveProfileDealer">                               
                    <div class="column-content animated fadeIn delay-0.3s" style="padding:20px 5px;" >
                        <b-container class="p-10 bv-example-row w-100">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Login Name</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter your login name"
                                                    v-model="setDealerLoginName"
                                                    :state="validationDealerLoginName"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationDealerLoginName">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">                 
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Company</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter your company name"
                                                    v-model="setDealerCompany"
                                                    :state="validationDealerCompany"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationDealerCompany">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>             
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 my-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Mobile</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter your mobile"
                                                    v-model="setDealerMobile"
                                                    :state="validationDealerMobile"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationDealerMobile">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">                 
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Email</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="email"
                                                    placeholder="Enter your email"
                                                    v-model="setDealerEmail"
                                                    :state="validationDealerEmail"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationDealerEmail">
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
                                        
                                    </b-col>
                                    <b-col class="p-10">      
                                                                        
                                        <b-container class="p-0 bv-example-row w-100">
                                            <b-row class="align-left justify-content-md-center w-100">
                                                <b-col class="pr-0 mb-0 align-right btn-left">

                                                </b-col>
                                                <b-col class="pr-0 mb-0 align-right">
                                                    <b-button 
                                                        @click="saveProfileDealer"
                                                        :disabled="!validatedDealer"
                                                        class="btn-submit btn-red font-14 medium uppercase w-100" 
                                                        type="submit">
                                                        Save
                                                    </b-button>
                                                </b-col>
                                            </b-row>
                                        </b-container>               
                                    </b-col>
                                </b-row>
                            </b-container>
                        </div>
                </b-form>
            </div>                   
        </b-modal>
        <b-modal size="md" hide-footer ref="modal-profile-client" id="modal-profile-client" class="modal-center regular font-14" centered title="Profile">
            <div>      
                <b-form @submit="saveProfileClient">                               
                    <div class="column-content animated fadeIn delay-0.3s" style="padding:20px 5px;" >
                        <b-container class="p-10 bv-example-row w-100 mb-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">First Name</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter your first name"
                                                    v-model="setClientFirstName"
                                                    :state="validationClientFirstName"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationClientFirstName">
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
                                                    v-model="setClientLastName"
                                                    :state="validationClientLastName"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationClientLastName">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>             
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 my-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Mobile</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter your mobile"
                                                    v-model="setClientMobile"
                                                    :state="validationClientMobile"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationClientMobile">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">                 
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Email</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="email"
                                                    placeholder="Enter your email"
                                                    v-model="setClientEmail"
                                                    :state="validationClientEmail"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationClientEmail">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>             
                                    </b-col>
                                </b-row>
                            </b-container>
                            
                            <b-container class="p-10 bv-example-row w-100 my-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Country</label>
                                            <v-select 
                                            class="medium w-100"
                                            placeholder="Please choose country" 
                                            :options="$store.state.countryList"
                                            v-model="setClientCountry"
                                            >
                                            </v-select>
                                        </div>    
                                    </b-col>
                                    <b-col class="p-10">                 
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Address</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="email"
                                                    placeholder="Enter your address"
                                                    v-model="setClientAddress"
                                                    :state="validationClientAddress"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationClientAddress">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>             
                                    </b-col>
                                </b-row>
                            </b-container>
                            
                            <b-container class="p-10 bv-example-row w-100 my-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">City</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter your city"
                                                    v-model="setClientCity"
                                                    :state="validationClientCity"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationClientCity">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">                 
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">State</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="email"
                                                    placeholder="Enter your state"
                                                    v-model="setClientState"
                                                    :state="validationClientState"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationClientState">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>             
                                    </b-col>
                                </b-row>
                            </b-container>
                            
                            <b-container class="p-10 bv-example-row w-100 my-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">ZIP</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter your zip code"
                                                    v-model="setClientZIP"
                                                    :state="validationClientZIP"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationClientZIP">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">                 
                                                
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        
                                    </b-col>
                                    <b-col class="p-10">      
                                                                        
                                        <b-container class="p-0 bv-example-row w-100">
                                            <b-row class="align-left justify-content-md-center w-100">
                                                <b-col class="pr-0 mb-0 align-right btn-left">

                                                </b-col>
                                                <b-col class="pr-0 mb-0 align-right">
                                                    <b-button 
                                                        @click="saveProfileClient"
                                                        :disabled="!validatedClient"
                                                        class="btn-submit btn-red font-14 medium uppercase w-100" 
                                                        type="submit">
                                                        Save
                                                    </b-button>
                                                </b-col>
                                            </b-row>
                                        </b-container>               
                                    </b-col>
                                </b-row>
                            </b-container>
                        </div>
                </b-form>
            </div>                   
        </b-modal>
    </div>
</template>

<script>


export default {
    data() {
        return {
            formDealer: {                
                loginName: this.$store.state.userData.DealerData.LoginName,
                company:  this.$store.state.userData.DealerData.Company,
                mobile:  this.$store.state.userData.DealerData.Mobile,
                email:  this.$store.state.userData.DealerData.EMail,
                code:  this.$store.state.userData.DealerData.MinorToken,
            },
            formClient: {          
                firstName:  this.$store.state.userData.ClientData.FirstName,
                lastName:  this.$store.state.userData.ClientData.LastName,
                mobile:  this.$store.state.userData.ClientData.Phone,
                email:  this.$store.state.userData.ClientData.Email,
                country:   {value:"UKR", label:"Ukraine"},
                address:  this.$store.state.userData.ClientData.Address,
                city:  this.$store.state.userData.ClientData.City,
                state:  this.$store.state.userData.ClientData.State,
                ZIP:  this.$store.state.userData.ClientData.Pastcode,
            }
        }
    },
    methods: {        
        saveProfileDealer(evt) {
            evt.preventDefault();
            var data = {
                loginName: this.formDealer.loginName,
                company: this.formDealer.company,
                mobile: this.formDealer.mobile,
                email: this.formDealer.email,
                code: this.formDealer.code,
            }

             this.$store.dispatch('updateProfileDealer', data).then(response => {  
                console.log(response);
                if(response.data.MajorCode == '000'){      

                }else{
                    this.$toast.error('Incorrect send data');
                }                
                }, error => {
                    console.log('Something wrong...');
                }); 
        },
        saveProfileClient(evt) {
            evt.preventDefault();/*
            var data = {
                loginName: this.formClient.loginName,
                company: this.formClient.company,
                mobile: this.formClient.mobile,
                email: this.formClient.email,
            }*/
            this.$toast.error('Incorrect send data');
/*
             this.$store.dispatch('updateProfileClient', data).then(response => {  
                console.log(response);
                if(response.data.MajorCode == '000'){      

                }else{
                    this.$toast.error('Incorrect send data');
                }                
                }, error => {
                    console.log('Something wrong...');
                }); */
        }
    },
    mounted() {
        let countryCodeValue = this.$store.state.userData.ClientData.CountryCode;
        let countryCodeIndex = this.$store.state.countryList.findIndex(item => item.value === countryCodeValue);
        if(countryCodeIndex != -1){
            this.formClient.country = {
                value: countryCodeValue,
                label: this.$store.state.countryList[countryCodeIndex].label
            }
        }
    },
    computed: {
        validatedDealer() {
            return  this.validationDealerLoginName && this.validationDealerCompany && this.validationDealerMobile && this.validationDealerEmail
        },
        validationDealerLoginName(){
            return this.formDealer.loginName.length > 0 && this.formDealer.loginName.length < 200
        },
        validationDealerCompany(){
            return this.formDealer.company.length > 0 && this.formDealer.company.length < 200
        },     
        validationDealerMobile(){
            return this.formDealer.mobile.length > 0 && this.formDealer.mobile.length < 200
        },     
        validationDealerEmail(){
            return this.formDealer.email.length > 0 && this.formDealer.email.length < 200
        },        
        validatedClient() {
            return  this.validationClientMobile && this.validationClientEmail && this.validationClientFirstName && this.validationClientLastName && this.validationClientCity && this.validationClientAddress && this.validationClientZIP && this.validationClientState
        },  
        validationClientFirstName(){
            return this.formClient.firstName.length > 0 && this.formClient.firstName.length < 200
        }, 
        validationClientLastName(){
            return this.formClient.lastName.length > 0 && this.formClient.lastName.length < 200
        }, 
        validationClientMobile(){
            return this.formClient.mobile.length > 0 && this.formClient.mobile.length < 200
        },   
        validationClientEmail(){
            return this.formClient.email.length > 0 && this.formClient.email.length < 200
        },  
        validationClientAddress(){
            return this.formClient.address.length > 0 && this.formClient.address.length < 200
        },
        validationClientCity(){
            return this.formClient.city.length > 0 && this.formClient.city.length < 200
        },   
        validationClientState(){
            return this.formClient.state.length > 0 && this.formClient.state.length < 200
        },
        validationClientZIP(){
            return this.formClient.ZIP.length > 0 && this.formClient.ZIP.length < 200
        },  
        setDealerLoginName: {
            get: function () {
                return this.formDealer.loginName
            },
            set: function (newValue) {
                this.formDealer.loginName = newValue;
            }
        },    
        setDealerCompany: {
            get: function () {
                return this.formDealer.company
            },
            set: function (newValue) {
                this.formDealer.company = newValue;
            }
        },    
        setDealerMobile: {
            get: function () {
                return this.formDealer.mobile
            },
            set: function (newValue) {
                this.formDealer.mobile = newValue;
            }
        },    
        setDealerEmail: {
            get: function () {
                return this.formDealer.email
            },
            set: function (newValue) {
                this.formDealer.email = newValue;
            }
        },          
        setClientMobile: {
            get: function () {
                return this.formClient.mobile
            },
            set: function (newValue) {
                this.formClient.mobile = newValue;
            }
        },    
        setClientEmail: {
            get: function () {
                return this.formClient.email
            },
            set: function (newValue) {
                this.formClient.email = newValue;
            }
        },
        setClientAddress: {
            get: function () {
                return this.formClient.address
            },
            set: function (newValue) {
                this.formClient.address = newValue;
            }
        },
        setClientCity: {
            get: function () {
                return this.formClient.city
            },
            set: function (newValue) {
                this.formClient.city = newValue;
            }
        },
        setClientState: {
            get: function () {
                return this.formClient.state
            },
            set: function (newValue) {
                this.formClient.state = newValue;
            }
        },
        setClientZIP: {
            get: function () {
                return this.formClient.ZIP
            },
            set: function (newValue) {
                this.formClient.ZIP = newValue;
            }
        },        
        setClientFirstName: {
            get: function () {
                return this.formClient.firstName
            },
            set: function (newValue) {
                this.formClient.firstName = newValue;
            }
        },
        setClientLastName: {
            get: function () {
                return this.formClient.lastName
            },
            set: function (newValue) {
                this.formClient.lastName = newValue;
            }
        },
        setClientCountry: {
            get: function () {
                return this.formClient.country
            },
            set: function (newValue) {
                this.formClient.country = newValue;
            }
        },
    },
}
</script>

<style>

</style>
