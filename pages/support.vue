<template>
  <div>
    <Header :current = "currentPage"/>
      <div class="main-page animated fadeIn delay-0.3s">
        <b-container class="bv-example-row w-100">
          <b-row class="w-100 align-left p-0 w-100">
            <b-col xs="12" md="8" offset-md="2" class="w-100">
                <center>
                    <div class="my-40 support w-100 align-left">
                        <h6 class="car-name font-20 mt-20 mb-15 bold">QuikRent Support</h6>
                        <p class="font-14 regular line-height-20">
                        QuikRent support team is here to provide you with answers to your questions and issues around-the-clock. Regardless of the type of question you have, be it setup, an operational query or even a consulting question we can provide help via phone or email to users no matter where you are.
                        </p>
                        <p class="font-14 regular line-height-20 pb-10">
                        All our team are experienced industry professionals who you can speak with directly ensuring the highest standards of customer service. 
                        </p>
                        
                        <div class="category-column optional-extras mb-20 mt-20">
                        <div class="column-header">
                            <span class="font-14 white medium">All fields required</span>                    
                        </div>
                        <div class="font-14 black pt-3 pb-1">
                            <b-container class="p-10 bv-example-row w-100">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Company Name</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter company name">
                                                </b-form-input>
                                            </div>                        
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">                 
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">First Name</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter your first name">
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
                                            <label for="pickup-location" class="font-12 grey regular">Last Name</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter your last name">
                                                </b-form-input>
                                            </div>                        
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">                 
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Email</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter your email">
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
                                            <label for="pickup-location" class="font-12 grey regular">Phone Number</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter your phone number">
                                                </b-form-input>
                                            </div>                        
                                        </div>
                                    </b-col>
                                    <b-col class="p-10">                 
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Request details</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter request details">
                                                </b-form-input>
                                            </div>                        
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
                                        @click="bookNow"
                                        class="btn-submit btn-red uppercase medium font-14" 
                                        type="submit">
                                        Send
                                        </b-button>            
                                    </b-col>
                                </b-row>
                            </b-container>
                        </div>
                        </div>
                    </div>  
              </center>            
            </b-col>
          </b-row>
        </b-container>
    </div>
    <Footer/>
  </div>
</template>

<script>
import Vue from 'vue'
import Header from '~/components/Header.vue'
import Footer from '~/components/Footer.vue'

export default {
  //layout: 'main',
  head: { 
    title: "QuikRent - Support",
    link: [
        { rel: 'stylesheet', href: 'css/fonts.css' }
    ]
  },
  components: {
    Header,
    Footer
  },
  data() {
    return{
        currentPage: 'support'
    }
  }
}
</script>

<style>
.support{
  max-width:640px;
}
</style>