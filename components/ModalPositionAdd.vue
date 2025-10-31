<template>
    <div>
        <b-modal size="md" hide-footer ref="modal-registration-client" id="modal-registration-client" class="modal-center regular font-14" centered title="Registration">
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
    </div>
</template>

<script>
export default {
    data() {
        return {
            regClientFormingLogin: false,
            regClientFormingEmail: false,
            regClientFormingPassword: false,
            regClientFormingConfirmPassword: false,     
            formRegClient: {                
                login: '',                
                email: '',                
                password: '',                
                confirmPassword: '',
            },
        }
    },
    //props: ['dealer', 'show'],
    methods: {
        backToLoginClient() {
            this.showPassword = false;
            this.$refs['modal-registration-client'].hide();
            this.$refs['modal-login-client'].show();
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
        clearForms(){            
            for (var member in this.formRegClient) delete myObject[member];
        }
    }, 
    computed: {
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
