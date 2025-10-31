<template>
    <div class="menu header fixed">
        <ModalLogin/>
        <ModalProfile/>
        <b-navbar class="container-header space-between" :class="current=='positionDealer'?'':'container'" fixed="top" toggleable="md" type="dark" variant="info">
        <b-navbar-toggle target="nav_collapse"></b-navbar-toggle>
        <b-navbar-brand to="/">
          <img src="images/logo.svg" class="logo" width="120">
        </b-navbar-brand>
        <b-collapse is-nav id="nav_collapse">          
          <!-- Right aligned nav items -->
          <b-navbar-nav class="ml-auto font-14 medium">
            <b-navbar-nav>
              <b-nav-item to="/vehicles-dealer" :class="current=='vehiclesDealer'?'current':''">Vehicles</b-nav-item>
              <!--<b-nav-item to="/vehicles-dealer" :class="current=='positionDealer'?'current':''">Position</b-nav-item>-->
              <b-nav-item to="/position" :class="current=='positionDealer'?'current':''">Position</b-nav-item>
              <!--<b-nav-item to="/interval-reminders" :class="current=='intervalRremindersDealer'?'current':''">Interval Reminders</b-nav-item>
              <b-nav-item to="/reports" :class="current=='reportsDealer'?'current':''">Reports</b-nav-item>
              --><b-nav-item to="/rental-history-dealer" :class="current=='rentalHistoryDealer'?'current':''">Rental History</b-nav-item>
            </b-navbar-nav>
           <b-nav-item-dropdown right>
              <!-- Using button-content slot -->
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
    </div>
</template>

<script>
import ModalLogin from '~/components/ModalLogin.vue'
//import ModalProfile from '~/components/ModalProfile.vue'

export default {
  props: ['current'],
  data() {
    return {
      isLogined: false
    }
  },
  components: {
    ModalLogin,
    //ModalProfile
  },
  methods: {
    logout(){      
      this.$store.commit('logout');
    }
  },
  computed: {    
    loginName() {
      if (this.$store.getters.getUserData.DealerData.accessToken) {
        this.isLogined = true;
        //return this.$store.getters.getUserData.DealerData.accessToken
        return 'allbikes'
      }else{
        return 'Login'
      }
    }
  },
}
</script>

<style scoped>

</style>