<template>
  <div id="login-page" :style="{ backgroundImage: 'url(images/bg_1400.jpg)' }">        
      <ModalProfile/>
      <ModalLogin
        :show="showModal"
        :dealer="isDealer"/>
      <b-navbar class="container container-header space-between" fixed="top" toggleable="md" type="dark" variant="info">
        <b-navbar-toggle target="nav_collapse"></b-navbar-toggle>
        <b-navbar-brand to="/">
          <img src="images/logo.svg" width="192">
        </b-navbar-brand>
        <b-collapse is-nav id="nav_collapse">   
          <b-navbar-nav class="ml-auto font-14 medium">
            <b-navbar-nav>
              <b-nav-item to="/vehicles">Vehicles</b-nav-item>
              <!--<b-nav-item to="/rental-history"><nobr>Rental History</nobr></b-nav-item>-->
              <b-nav-item to="/support">Support</b-nav-item>
              <b-nav-item to="/contact-us"><nobr>Contact Us</nobr></b-nav-item>
            </b-navbar-nav>
           <b-nav-item-dropdown right class="medium font-14">
              <template slot="button-content">
                <b-button 
                  class="btn-dropdown btn-red medium font-14 flex justify" 
                  type="submit">
                    <img src="images/login.svg" width="14" class="profile-icon">
                    <div style="width: 80px" class="nowrap">
                      {{loginName}}
                    </div>
                </b-button>
              </template>
              <b-dropdown-item v-if="!isLogined" v-b-modal.modal-login-client>Client</b-dropdown-item>
              <b-dropdown-item v-if="!isLogined" v-b-modal.modal-login-dealer>Dealer</b-dropdown-item>
              <b-dropdown-item v-if="isLogined" v-b-modal.modal-profile-dealer>Profile</b-dropdown-item>
              <b-dropdown-item v-if="isLogined" @click="logout">Logout</b-dropdown-item>
            </b-nav-item-dropdown>
          </b-navbar-nav>
        </b-collapse>
      </b-navbar>    

    <section class="container container-content">
      <div>        
        <h2 class="subtitle white bold">
          Car Rental For All Your Needs
        </h2>
        <div class="filter-box bg-white">  
          <b-container class="bv-example-row">
            <b-row class="align-left justify-content-md-center">
              <b-col class="first-col">
                <div class="select-field">
                  <label for="pickup-location" class="font-12 grey regular"><nobr>Pickup Location</nobr></label>
                  <v-select 
                    class="medium"
                    :options="$store.getters.getLocationList"
                    v-model="selectedPickupLocation"
                    placeholder="Please choose location" 
                    title="Please choose pickup location">
                  </v-select>
                </div>
              </b-col>
              <b-col>
                <div class="datetime-field flex">                  
                  <div class="w-100">
                    <label for="pickup-datetime" class="font-12 grey regular"><nobr>Pickup Date and Time</nobr></label>
                    <datetime 
                      id="pickup-datetime" 
                      type="datetime" 
                      class="font-14 medium" 
                      v-model="selectedPickupDatetime"
                      :max-datetime="selectedDropoffDatetime"
                      placeholder="Please choose date and time"
                      title="Please choose pickup date and time">
                    </datetime>
                  </div>
                  <div class="datetime-icon">
                    <img src="images/calendar.svg" width="15px" class="mt-26" alt="">
                  </div>
                </div>              
              </b-col>
              <b-col class="first-col">
                <div class="select-field ">
                  <label for="pickup-location" class="font-12 grey regular"><nobr>Dropoff Location</nobr></label>
                  <v-select 
                    class="medium"
                    :options="$store.getters.getLocationList"
                    v-model="selectedDropoffLocation"
                    placeholder="Please choose location" 
                    title="Please choose dropoff location">
                  </v-select>
                </div>
              </b-col>
              <b-col>
                <div class="datetime-field flex">                  
                  <div class="w-100">
                    <label for="dropoff-datetime" class="font-12 grey regular"><nobr>Dropoff Date and Time</nobr></label>
                    <datetime 
                      id="dropoff-datetime" 
                      type="datetime" 
                      class="font-14  medium" 
                      v-model="selectedDropoffDatetime"
                      :min-datetime="selectedPickupDatetime"
                      placeholder="Please choose date and time"
                      title="Please choose dropoff date and time">
                    </datetime>          
                  </div>
                  <div class="datetime-icon">
                    <img src="images/calendar.svg" width="15px" class="mt-26" alt="">
                  </div>
                </div>
              </b-col>
              <b-col class="last-col medium pt-15">
                <b-button               
                  class="btn-submit btn-red uppercase" 
                  type="submit"
                  @click="searchVehicles()">
                  Continue
                </b-button>
              </b-col>
            </b-row>
          </b-container>
        </div>
      </div>
    </section>

    <div class="container-footer fixed grey font-12 medium">
      Ⓒ2018 QuikTrak. All rights reserved. Terms & conditions.
    </div>
  </div>  
</template>

<script>
import Logo from '~/components/Logo.vue'
import Vue from 'vue'
import BootstrapVue from 'bootstrap-vue'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue/dist/bootstrap-vue.css'
import Datetime from 'vue-datetime'
import ModalLogin from '~/components/ModalLogin.vue'

import 'vue-datetime/dist/vue-datetime.css'
import vSelect from 'vue-select'
import { mapState, mapGetters, mapMutations, mapActions } from "vuex";

import ModalProfile from '~/components/ModalProfile.vue'

Vue.use(Datetime);
Vue.use(BootstrapVue);

Vue.component('v-select', vSelect)

export default {  
  data () {
    return {
      isLogined: false,
      isDealer: false,
      showModal: false
    }
  }, 
  components: {
    ModalLogin,
    ModalProfile
  },
  head: {
    title: "QuikRent",
    link: [
      { rel: 'stylesheet', href: 'css/fonts.css' }
    ]
	},   
  methods: {
    login(data) {
      this.dealer = data;
    },    
    logout(){      
      this.$store.commit('logout');
      this.isLogined = false;
    },
    searchVehicles(){
      if( !isEmptyObject(this.$store.state.selectedPickupLocation) ){
        this.getVehicles();
      }else{                
        this.$toast.show('please choose pickup location');
      }      
    },
    getVehicles(){
      this.$store.commit('setSearch', true);
      this.$router.replace('/vehicles');
      /*if (this.$store.getters.getUserData.MinorToken) {
        this.$router.replace('/vehicles');
      } else {
        this.$store.dispatch('login').then(response => {
          this.$router.replace('/vehicles');
        });
      }*/
    },
    getLocalData(){
      if (this.$store.state.userData.MajorToken) {
          this.$store.dispatch("getPositionList");
          //this.setLocalData();
      } else {
          this.$store.dispatch("login").then(response => {
              this.$store.dispatch("getPositionList");
              //this.setLocalData();
          }, error => {
              console.log('something wrong...');
          });
      }   
    },
  },
  computed: {
    loginName() {
      if (this.$store.getters.getUserData.DealerData.accessToken) {
        this.isLogined = true;
        //return this.$store.getters.getUserData.DealerData.Company
        return 'allbikes';
      }else if (this.$store.getters.getUserData.ClientData.accessToken) {
        this.isLogined = true;
        //return this.$store.getters.getUserData.ClientData.LoginName
        return 'test user'
      }else{
        return 'Login'
      }
    },
    heightHeader(){
      return {
        height: '70px'
      }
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
  },
  created(){
    this.getLocalData();
  }
}
</script>

<style>
</style>
