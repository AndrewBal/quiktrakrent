<template>
    <div>
        <b-modal size="sm" hide-footer ref="modal-login-client" id="modal-login-client" class="modal-center regular font-14" centered title="Login">
            <div style="padding: 30px 35px 10px 35px;" class="bottom-line">      
                <b-form @submit="onSubmitLogClient">
                <div class="select-field w-100 mt-10">
                    <label for="pickup-location" class="font-12 grey regular">Login</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            type="text"
                            placeholder="Login"                            
                            :state="validationLogClientLogin"
                            @input="startLogClientFormingLogin"
                            v-model="formLogClient.login">
                        </b-form-input>
                        <b-form-invalid-feedback :state="validationLogClientLogin">
                            Login is required.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">Password</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            :type="showPassword?'text':'password'"
                            placeholder="Your Password"                          
                            :state="validationLogClientPassword"
                            @input="startLogClientFormingPassword"
                            v-model="formLogClient.password">
                        </b-form-input>
                        <div class="showpassword" @click="showPassword=!showPassword">
                            <img src="/images/password.svg" alt="Oops"/>
                        </div>
                        <b-form-invalid-feedback :state="validationLogClientPassword">
                            Password is required.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <b-container class="p-0 bv-example-row w-100 my-20">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-0">
                            <!--<b-form-checkbox id="checkbox12"
                                class="font-14 black medium"
                                >
                                Remember me
                            </b-form-checkbox>-->
                        </b-col>
                        <b-col class="p-0 align-right">
                            <b-button 
                            class="btn-submit btn-red btn-sm uppercase medium font-14" 
                            type="submit"
                            :disabled="!validatedLogClient"
                            @click="onSubmitLogClient">
                            Login
                            </b-button>            
                        </b-col>
                    </b-row>
                </b-container>
                </b-form>
            </div>
            <div style="padding: 0px 35px 3px 35px;">
                <b-container class="p-0 bv-example-row w-100 my-10">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-0">
                            <a href="#" class="link-grey regular font-12">Forgot Password?</a>
                        </b-col>
                        <b-col class="p-0 align-right">
                            <a href="#" @click="regFormClient()" class="link-grey regular font-12">Registration</a>            
                        </b-col>
                    </b-row>
                </b-container>                
            </div>
        </b-modal>
        <!-- Login Dealer Form -->
        <b-modal size="sm" hide-footer ref="modal-login-dealer" id="modal-login-dealer" class="modal-center regular font-14" centered title="Login">
            <div style="padding: 30px 35px 10px 35px;" class="bottom-line">  
                <b-form @submit="onSubmitLogDealer">              
                <div class="select-field w-100 mt-10">
                    <label for="pickup-location" class="font-12 grey regular">Login</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            type="text"
                            placeholder="Login"                       
                            :state="validationLogDealerLogin"
                            @input="startLogDealerFormingLogin"
                            v-model="formLogDealer.login">
                        </b-form-input>
                        <b-form-invalid-feedback :state="validationLogDealerLogin">
                            Login is required.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">Password</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            :type="showPassword?'text':'password'"
                            placeholder="Your Password"
                            :state="validationLogDealerPassword"
                            @input="startLogDealerFormingPassword"
                            v-model="formLogDealer.password">
                        </b-form-input>                        
                        <div class="showpassword" @click="showPassword=!showPassword">
                            <img src="/images/password.svg" alt="Oops"/>
                        </div>
                        <b-form-invalid-feedback :state="validationLogDealerPassword">
                            Password is required.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <b-container class="p-0 bv-example-row w-100 my-20">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-0">
                            <!--<b-form-checkbox id="checkbox12"
                                class="font-14 black medium"
                                >
                                Remember me
                            </b-form-checkbox>-->
                        </b-col>
                        <b-col class="p-0 align-right">
                            <b-button 
                            class="btn-submit btn-red btn-sm uppercase medium font-14" 
                            type="submit"                            
                            :disabled="!validatedLogDealer"
                            @click="onSubmitLogDealer">
                            Login
                            </b-button>            
                        </b-col>
                    </b-row>
                </b-container>
                </b-form>
            </div>
            <div style="padding: 0px 35px 3px 35px;">
                <b-container class="p-0 bv-example-row w-100 my-10">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-0">
                            <a href="#" class="link-grey regular font-12">Forgot Password?</a>
                        </b-col>
                        <b-col class="p-0 align-right">
                            <a href="#" @click="regFormDealer()" class="link-grey regular font-12">Registration</a>            
                        </b-col>
                    </b-row>
                </b-container>                
            </div>
        </b-modal>
        <!-- Registration Client Form -->
        <b-modal size="sm" hide-footer ref="modal-registration-client" id="modal-registration-client" class="modal-center regular font-14" centered title="Registration">
            <div style="padding: 30px 35px 10px 35px;">                
                <b-form @submit="onSubmitRegClient">
                <div class="select-field w-100 mt-10">
                    <label for="pickup-location" class="font-12 grey regular">Login</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            type="text"
                            placeholder="Login"
                            :state="validationRegClientLogin"
                            @input="startRegClientFormingLogin"
                            v-model="formRegClient.login">
                        </b-form-input>
                        <b-form-invalid-feedback :state="validationRegClientLogin">
                            Login is required.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">E-mail</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            type="email"
                            placeholder="E-mail"
                            :state="validationRegClientEmail"
                            @input="startRegClientFormingEmail"
                            v-model="formRegClient.email">
                        </b-form-input>
                        <b-form-invalid-feedback :state="validationRegClientEmail">
                            Email is required.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">Password</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            :type="showPassword?'text':'password'"
                            placeholder="Your password"
                            :state="validationRegClientPassword"
                            @input="startRegClientFormingPassword"
                            v-model="formRegClient.password">
                        </b-form-input>                        
                        <div class="showpassword" @click="showPassword=!showPassword">
                            <img src="/images/password.svg" alt="Oops"/>
                        </div>
                        <b-form-invalid-feedback :state="validationRegClientPassword">
                            Password is not correct.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">Confirm Password</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            :type="showPassword?'text':'password'"
                            placeholder="Your password"
                            :state="validationRegClientConfirmPassword"
                            @input="startRegClientFormingConfirmPassword"
                            v-model="formRegClient.confirmPassword">
                        </b-form-input>
                        <div class="showpassword" @click="showPassword=!showPassword">
                            <img src="/images/password.svg" alt="Oops"/>
                        </div>
                        <b-form-invalid-feedback :state="validationRegClientConfirmPassword">
                            Password is not matched.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <b-container class="p-0 bv-example-row w-100 my-20">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-0 align-left">
                            <b-button 
                            class="btn-submit btn-black btn-sm uppercase medium font-14" 
                            type="button"
                            @click="backToLoginClient()">
                            Back
                            </b-button>            
                        </b-col>
                        <b-col class="p-0 align-right">
                            <b-button 
                            class="btn-submit btn-red btn-sm uppercase medium font-14" 
                            type="submit"
                            :disabled="!validatedRegClient"
                            @click="onSubmitRegClient">
                            Next
                            </b-button>            
                        </b-col>
                    </b-row>
                </b-container>
                </b-form>
            </div>
        </b-modal>
        <!-- Verification Client Form -->
        <b-modal size="sm" hide-footer ref="modal-verification-client" id="modal-verification-client" class="modal-center regular font-14" centered title="Registration">
            <div style="padding: 30px 35px 10px 35px;">                
                <p class="font-14 black medium">
                    Enter verification code thet was sent to you email
                </p>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">Verification Code</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            type="text"
                            placeholder="Verification code"
                            v-model="formVerClient.code">
                        </b-form-input>
                    </div>
                </div>
                <b-container class="p-0 bv-example-row w-100 my-20">
                    <b-row class="align-left justify-content-md-center w-100">                        
                        <b-col class="p-0 align-left">
                            <b-button 
                            class="btn-submit btn-black btn-sm uppercase medium font-14" 
                            type="submit"
                            @click="backToRegistrationClient()">
                            Back
                            </b-button>            
                        </b-col>
                        <b-col class="p-0 align-right">
                            <b-button 
                            class="btn-submit btn-red btn-sm uppercase medium font-14" 
                            type="submit"
                            @click="checkVerify">
                            Next
                            </b-button>            
                        </b-col>
                    </b-row>
                </b-container>
            </div>
        </b-modal>
        <!-- Registration Dealer Form -->
        <b-modal size="sm" hide-footer ref="modal-registration-dealer" id="modal-registration-dealer" class="modal-center regular font-14" centered title="Registration">
            <div style="padding: 30px 35px 10px 35px;">                
                <b-form @submit="onSubmitRegDealer">
                <div class="select-field w-100 mt-10">
                    <label for="pickup-location" class="font-12 grey regular">Login</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            type="text"
                            placeholder="Login"
                            :state="validationRegDealerLogin"
                            @input="startRegDealerFormingLogin"
                            v-model="formRegDealer.login">
                        </b-form-input>
                        <b-form-invalid-feedback :state="validationRegDealerLogin">
                            Login is required.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">Company</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            type="text"
                            placeholder="Company"
                            :state="validationRegDealerCompany"
                            @input="startRegDealerFormingCompany"
                            v-model="formRegDealer.company">
                        </b-form-input>
                        <b-form-invalid-feedback :state="validationRegDealerCompany">
                            Company is required.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">Mobile</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            type="tel"
                            required
                            placeholder="Mobile"
                            :state="validationRegDealerMobile"
                            @input="startRegDealerFormingMobile"
                            v-model="formRegDealer.mobile">
                        </b-form-input>
                        <b-form-invalid-feedback :state="validationRegDealerMobile">
                            Mobile is required and should consist of numbers.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">E-mail</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            type="email"
                            placeholder="E-mail"
                            :state="validationRegDealerEmail"
                            @input="startRegDealerFormingEmail"
                            v-model="formRegDealer.email">
                        </b-form-input>
                        <b-form-invalid-feedback :state="validationRegDealerEmail">
                            Email is required.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">Password</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            :type="showPassword?'text':'password'"
                            placeholder="Your password"
                            :state="validationRegDealerPassword"
                            @input="startRegDealerFormingPassword"
                            v-model="formRegDealer.password">
                        </b-form-input>
                        <div class="showpassword" @click="showPassword=!showPassword">
                            <img src="/images/password.svg" alt="Oops"/>
                        </div>
                        <b-form-invalid-feedback :state="validationRegDealerPassword">
                            Password is not correct.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">Confirm Password</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            :type="showPassword?'text':'password'"
                            placeholder="Your password"
                            :state="validationRegDealerConfirmPassword"
                            @input="startRegDealerFormingConfirmPassword"
                            v-model="formRegDealer.confirmPassword">
                        </b-form-input>
                        <div class="showpassword" @click="showPassword=!showPassword">
                            <img src="/images/password.svg" alt="Oops"/>
                        </div>
                        <b-form-invalid-feedback :state="validationRegDealerConfirmPassword">
                            Password is not matched.
                        </b-form-invalid-feedback>
                    </div>
                </div>
                <b-container class="p-0 bv-example-row w-100 my-20">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-0 align-left">
                            <b-button 
                            class="btn-submit btn-black btn-sm uppercase medium font-14" 
                            type="button"
                            @click="backToLoginDealer()">
                            Back
                            </b-button>            
                        </b-col>
                        <b-col class="p-0 align-right">
                            <b-button 
                            class="btn-submit btn-red btn-sm uppercase medium font-14" 
                            type="submit"
                            :disabled="!validatedRegDealer"
                            @click="onSubmitRegDealer">
                            Next
                            </b-button>            
                        </b-col>
                    </b-row>
                </b-container>
                </b-form>
            </div>
        </b-modal>
        <!-- Done Client Form -->
        <b-modal size="sm" hide-footer ref="modal-done-client" id="modal-done-client" class="modal-center regular font-14" centered title="Login">
            <div class="align-center" style="padding: 30px 35px 10px 35px;" >                
                <p class="font-14 black medium">
                    Registration confirmed! <br>Thank you for choosing us!
                </p>
                <div class="pb-2">
                    <img src="images/confirmed.svg" width="100px" alt="">
                </div>
                <b-container class="p-0 bv-example-row w-100 my-20">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="align-center">
                            <b-button 
                            class="btn-submit btn-black btn-sm uppercase medium font-14" 
                            type="submit"
                            @click="closeModalDoneClient()">
                            Done
                            </b-button>            
                        </b-col>
                    </b-row>
                </b-container>
            </div>
        </b-modal>
        <!-- Done Dealer Form -->
        <b-modal size="sm" hide-footer ref="modal-done-dealer" id="modal-done-dealer" class="modal-center regular font-14" centered title="Login">
            <div style="padding: 30px 35px 10px 35px;">                
                <p class="font-14 black medium">
                    Registration confirmed! Thank you for choosing us!
                </p>
                <b-container class="p-0 bv-example-row w-100 my-20">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="align-center">
                            <b-button 
                            class="btn-submit btn-red btn-sm uppercase medium font-14" 
                            type="submit"
                            @click="closeModalDoneDealer()">
                            Done
                            </b-button>            
                        </b-col>
                    </b-row>
                </b-container>
            </div>
        </b-modal>
    </div>
</template>

<script>
export default {
    data() {
        return {
            showPassword: false,
            logClientFormingLogin: false,
            logClientFormingPassword: false,
            logDealerFormingLogin: false,
            logDealerFormingPassword: false,
            regClientFormingLogin: false,
            regClientFormingEmail: false,
            regClientFormingPassword: false,
            regClientFormingConfirmPassword: false,            
            regDealerFormingLogin: false,
            regDealerFormingEmail: false,
            regDealerFormingCompany: false,
            regDealerFormingMobile: false,
            regDealerFormingPassword: false,
            regDealerFormingConfirmPassword: false,

            formLogClient: {                
                login: '',                
                password: '',
            },
            formLogDealer: {                
                login: '',                
                password: '',
            },
            formRegClient: {                
                login: '',                
                email: '',                
                password: '',                
                confirmPassword: '',
            },
            formVerClient: {
                code: ''
            },
            formRegDealer: {                
                login: '',                
                email: '',            
                company: '',           
                mobile: '',               
                password: '',                
                confirmPassword: '',
            },
        }
    },
    props: ['dealer', 'show', 'book'],    
    watch: {
        book: function(val) {
            console.log(val);
            this.$refs['modal-login-client'].show();
            this.$emit('bookoff');
        },
    },
    methods: {
        backToLoginClient() {
            this.showPassword = false;
            this.$refs['modal-registration-client'].hide();
            this.$refs['modal-login-client'].show();
        },
        backToRegistrationClient() {
            this.showPassword = false;
            this.$refs['modal-verification-client'].hide();
            this.$refs['modal-registration-client'].show();
        },
        backToLoginDealer() {
            this.showPassword = false;
            this.$refs['modal-registration-dealer'].hide();
            this.$refs['modal-login-dealer'].show();
        },
        startLogClientFormingLogin() {
            this.logClientFormingLogin = true;
        },
        startLogClientFormingPassword() {
            //this.showPassword = false;
            this.logClientFormingPassword = true;
        },
        startLogDealerFormingLogin() {
            this.logDealerFormingLogin = true;
        },
        startLogDealerFormingPassword() {
            //this.showPassword = false;
            this.logDealerFormingPassword = true;
        },
        startRegClientFormingLogin() {
            this.regClientFormingLogin = true;
        },
        startRegClientFormingEmail() {
            this.regClientFormingEmail = true;
        },
        startRegClientFormingPassword() {
            this.regClientFormingPassword = true;
        },
        startRegClientFormingConfirmPassword() {
            this.regClientFormingConfirmPassword = true;
        },
        startRegDealerFormingLogin() {
            this.regDealerFormingLogin = true;
        },
        startRegDealerFormingCompany() {
            this.regDealerFormingCompany = true;
        },
        startRegDealerFormingMobile() {
            this.regDealerFormingMobile = true;
        },
        startRegDealerFormingEmail() {
            this.regDealerFormingEmail = true;
        },
        startRegDealerFormingPassword() {
            this.regDealerFormingPassword = true;
        },
        startRegDealerFormingConfirmPassword() {
            this.regDealerFormingConfirmPassword = true;
        },
        loginToClient(){
            var data = {
                login: this.formRegClient.login,
                password: this.formRegClient.password
            }
            
            this.$store.dispatch("loginClient", data).then(response => {     
                //console.log(response);           
              if(response.data.MajorCode == '000'){                
                this.$store.commit('setClientData', response);                        
                this.clearForms();      
                this.$router.replace('/vehicles');
                this.$refs['modal-login-client'].hide(); 
              }else{
                this.$toast.error('Please try another login or password');
              }                
            }, error => {
                console.log('Something wrong...');
            });
        },
        onSubmitLogClient(evt) {
            evt.preventDefault();
            var data = {
                login: this.formLogClient.login,
                password: this.formLogClient.password
            }
            
            this.$store.dispatch("loginClient", data).then(response => {     
              console.log("loginClient", response);           
              if(response.status == 200){               
                this.$store.commit('setClientData', response);
                this.$router.replace('/vehicles');
                this.$refs['modal-login-client'].hide(); 
              }else{
                this.$toast.error('Please try another login or password');
              }      
            }, error => {
                console.log('Something wrong...'); 
            });
            
        },
        onSubmitLogDealer(evt) {
            evt.preventDefault();
            var data = {
                login: this.formLogDealer.login,
                password: this.formLogDealer.password
            }
            
            this.$store.dispatch("loginDealer", data).then(response => {     
              console.log("loginDealer", response);            
              if(response.status == 200){                
                this.$store.commit('setDealerData', response);
                //this.$router.replace('/rental-history-dealer');
                this.$router.replace('/vehicles-dealer');
                this.$refs['modal-login-dealer'].hide(); 
              }else{
                this.$toast.error('Please try another login or password');
              }                
            }, error => {
                console.log('Something wrong...'); 
            });
            
        },
        onSubmitRegClient(evt) {
            evt.preventDefault();
            var data = {
                login: this.formRegClient.login,
                email: this.formRegClient.email,
                password: this.formRegClient.password
            }

            this.$store.dispatch("registrationClient", data).then(response => {     
                console.log(response);           
              if(response.data.MajorCode == '000'){                  
                this.$toast.show('Activation code is sending to your e-mail');                
                this.$store.commit('setActivation', response);
                this.verificationClient();
              }else{
                this.$toast.error('Please try another login or e-mail');
              }                
            }, error => {
                console.log('Something wrong...');
            });
            
        },
        onSubmitRegDealer(evt) {
            evt.preventDefault();
            var data = {
                login: this.formRegDealer.login,
                company: this.formRegDealer.company,
                mobile: this.formRegDealer.mobile,
                email: this.formRegDealer.email,
                password: this.formRegDealer.password
            }

            this.$store.dispatch("registrationDealer", data).then(response => {     
              if(response.data.MajorCode == '000'){  
                this.clearForms();           
                this.$refs['modal-registration-dealer'].hide();
                this.$refs['modal-done-dealer'].show();   
              }else{
                this.$toast.error('Major Token is incorrect');
              }                
            }, error => {
                console.log('Something wrong...');
            });
            
        },
        regFormClient() {
            this.showPassword = false;
            this.$refs['modal-login-client'].hide();
            this.$refs['modal-registration-client'].show();
        },
        regFormDealer() {
            this.showPassword = false;
            this.$refs['modal-login-dealer'].hide();
            this.$refs['modal-registration-dealer'].show();
        },
        verificationClient() {    
            this.$refs['modal-registration-client'].hide();
            this.$refs['modal-verification-client'].show();
        },
        checkVerify(){
            let data = {
                code: this.$store.state.userDetails.activation.Code,
                activationCode: this.$store.state.userDetails.activation.ActivationCode
            }

            this.$store.dispatch("activateClient", data).then(response => {     
              if(response.data.MajorCode == '000'){     
                this.$refs['modal-verification-client'].hide();
                this.$refs['modal-done-client'].show();    
              }else{
                this.$toast.error('Code is incorrect');  
              }                
            }, error => {
                console.log('Something wrong...');
            });

            /*if(this.formVerClient.code === this.$store.state.userDetails.activation.ActivationCode){                
                this.$refs['modal-verification-client'].hide();
                this.$refs['modal-done-client'].show();   
                //this.$toast.error('Done!');   
            }else{                
                this.$toast.error('Code is incorrect');   
            }*/
        },
        closeModalDoneClient(){   
            this.loginToClient();
            this.$refs['modal-done-client'].hide();  

        },
        closeModalDoneDealer(){            
            this.$refs['modal-done-dealer'].hide();   
        },
        clearForms(){            
            for (var member in this.formLogClient) delete myObject[member];
            for (var member in this.formRegClient) delete myObject[member];
            for (var member in this.formLogDealer) delete myObject[member];
            for (var member in this.formRegDealer) delete myObject[member];
            for (var member in this.formVerClient) delete myObject[member];   
        }
    }, 
    computed: {
        validatedLogClient() {
            return this.logClientFormingLogin && this.logClientFormingPassword && this.validationLogClientLogin && this.validationLogClientPassword 
        },        
        validationLogClientLogin() {
            return !this.logClientFormingLogin || this.formLogClient.login.length > 0 
        },
        validationLogClientPassword() {
            return !this.logClientFormingPassword || this.formLogClient.password.length > 0  
        },
        validatedLogDealer() {
            return this.logDealerFormingLogin && this.logDealerFormingPassword && this.validationLogDealerLogin && this.validationLogDealerPassword 
        },        
        validationLogDealerLogin() {
            return !this.logDealerFormingLogin || this.formLogDealer.login.length > 0 
        },
        validationLogDealerPassword() {
            return !this.logDealerFormingPassword || this.formLogDealer.password.length > 0  
        },
        validatedRegClient() {
            return this.regClientFormingLogin && this.regClientFormingEmail && this.regClientFormingPassword && this.regClientFormingConfirmPassword && this.validationRegClientLogin && this.validationRegClientEmail && this.validationRegClientPassword  && this.validationRegClientConfirmPassword 
        },
        validationRegClientLogin() {
            return !this.regClientFormingLogin || this.formRegClient.login.length > 0 && this.formRegClient.login.length < 200
        },
        validationRegClientEmail() {
            return !this.regClientFormingEmail || this.formRegClient.email.length > 0 && this.formRegClient.email.length < 200
        },
        validationRegClientPassword() {
            return !this.regClientFormingPassword || this.formRegClient.password.length > 0 && this.formRegClient.password.length < 200 
        },
        validationRegClientConfirmPassword() {            
            return !this.regClientFormingConfirmPassword || this.formRegClient.confirmPassword.length > 0 && this.formRegClient.confirmPassword.length < 200 && this.formRegClient.confirmPassword === this.formRegClient.password
        },
        validatedRegDealer() {
            return this.regDealerFormingLogin && this.regDealerFormingCompany && this.regDealerFormingMobile && this.regDealerFormingEmail && this.regDealerFormingPassword && this.regDealerFormingConfirmPassword && this.validationRegDealerLogin && this.validationRegDealerCompany && this.validationRegDealerMobile && this.validationRegDealerEmail && this.validationRegDealerPassword  && this.validationRegDealerConfirmPassword 
        },
        validationRegDealerCompany() {
            return !this.regDealerFormingCompany || this.formRegDealer.company.length > 0 && this.formRegDealer.company.length < 200
        },
        validationRegDealerMobile() {
            var reg = new RegExp('^[0-9]*$');
            return !this.regDealerFormingMobile || reg.test(this.formRegDealer.mobile)
        },
        validationRegDealerLogin() {
            return !this.regDealerFormingLogin || this.formRegDealer.login.length > 0 && this.formRegDealer.login.length < 200
        },
        validationRegDealerEmail() {
            return !this.regDealerFormingEmail || this.formRegDealer.email.length > 0 && this.formRegDealer.email.length < 200
        },
        validationRegDealerPassword() {
            return !this.regDealerFormingPassword || this.formRegDealer.password.length > 0 && this.formRegDealer.password.length < 200 
        },
        validationRegDealerConfirmPassword() {            
            return !this.regDealerFormingConfirmPassword || this.formRegDealer.confirmPassword.length > 0 && this.formRegDealer.confirmPassword.length < 200 && this.formRegDealer.confirmPassword === this.formRegDealer.password
        },
    },
}    
</script>

<style>
.showpassword{
	cursor: pointer;
	position: absolute;
	display: block;    
    margin-top: -28px;
    right: 35px;
	width: 20px;
	height: 11px;
}

.showpassword img{
	width: 22px;
    height: 16px;
    margin: 0;
}
</style>
