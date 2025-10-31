<template>
    <div>
        <b-modal size="sm" hide-footer ref="modal-login" id="modal-login" class="modal-center regular font-14" centered title="Login">
            <div style="padding: 30px 35px 10px 35px;" class="bottom-line">                
                <div class="select-field w-100 mt-10">
                    <label for="pickup-location" class="font-12 grey regular">Login</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            type="text"
                            placeholder="Login">
                        </b-form-input>
                    </div>
                </div>
                <div class="select-field w-100 pt-10">
                    <label for="pickup-location" class="font-12 grey regular">1</label>                        
                    <div class="input-field">
                        <b-form-input 
                            class="font-14 black medium"
                            type="password"
                            placeholder="Your Password">
                        </b-form-input>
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
                            to="/vehicles">
                            Login
                            </b-button>            
                        </b-col>
                    </b-row>
                </b-container>
            </div>
            <div style="padding: 0px 35px 3px 35px;">
                <b-container class="p-0 bv-example-row w-100 my-10">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-0">
                            <a href="#" class="link-grey regular font-12">Forgot Password?</a>
                        </b-col>
                        <b-col class="p-0 align-right">
                            <a href="#" class="link-grey regular font-12">Registration</a>            
                        </b-col>
                    </b-row>
                </b-container>                
            </div>
        </b-modal>
    </div>
</template>
