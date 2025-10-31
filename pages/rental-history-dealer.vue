<template>
    <div>
        <HeaderDealer v-if="!isFullSize" :current = "currentPage"/>
        <div class="main-page" :class="isFullSize?'full-size':''">
            <b-container class="bv-example-row" :class="isFullSize?'full-size':''">
                <b-row class="w-100 align-left" :class="isFullSize?'full-size':''">
                    <b-col  v-if="!isFullSize" class="column-left">      
                        <Calendar
                            @interval="setInterval"/>
                        <CarFilter 
                            :cars="carList"/>       
                    </b-col>
                    <b-col class="column-right" :class="isFullSize?'full-size':''">                           
                        <Scheduler
                            :start="[startDate, endDate]"
                            :cars="selectedCarList"
                            @max="fullSize"
                            @min="normalSize"/>                                                              
                    </b-col>
                </b-row>
            </b-container>   
        </div>
        <Footer v-if="!isFullSize"/>
    </div>
</template>

<script>
import Vue from 'vue'
import HeaderDealer from '~/components/HeaderDealer.vue'
import Calendar from '~/components/Calendar.vue'
import Scheduler from '~/components/Scheduler.vue'
import CarFilter from '~/components/CarFilter.vue'
import Footer from '~/components/Footer.vue'

export default {
  head: { 
    title: "QuikRent - Calendar",
    link: [
        { rel: 'stylesheet', href: 'css/fonts.css' }
    ]
  },
  components: {
    HeaderDealer,
    Calendar,
    Scheduler,
    CarFilter,
    Footer
  },
  data() {
    return {
        currentPage: 'rentalHistoryDealer',
        startDate: "2019/05/19",
        endDate: "2019/06/05",
        carList: [],
        selectedCarList: [],
        isFullSize: false
    }      
  },    
  methods: {     
        fullSize() {            
            this.isFullSize = true;
        },
        normalSize() {            
            this.isFullSize = false;
        },
        setInterval(data) {
            this.startDate = data[0];
            this.endDate = data[1];
        },
        getLocalData() {                  
            if (this.$store.state.userData.MajorToken) {
                this.$store.dispatch("getVehicleList");                
                this.$store.dispatch("getPositionList");
                this.setLocalData();
            } else {
                this.$store.dispatch("login").then(response => {
                    this.$store.dispatch("getVehicleList");                    
                    this.$store.dispatch("getPositionList");
                    this.setLocalData();
                }, error => {
                    console.log('something wrong...');
                });
            }     
        },        
        setLocalData(){
            this.carList = this.$store.getters.getCarList;   
            this.selectedCarList = this.$store.getters.getSelectedCarList;         
        },
    },    
    /*mounted() {
        if (this.$store.state.userData.MajorToken) {
            this.carList = this.$store.getters.getCarList;
            this.selectedCarList = this.$store.getters.getSelectedCarList; 
        } else {
            this.$store.dispatch("login").then(response => {
                this.carList = this.$store.getters.getCarList;
                this.selectedCarList = this.$store.getters.getSelectedCarList; 
            }, error => {
                console.log('something wrong...');
            });
        }        
    }*/
    created() {   
        this.getLocalData();
    },  
}
</script>

<style>

/*custom

.optional-select .card{
    border: none;
}

.optional-select .card-header{
    background: none;
    border-bottom: none;
    padding: 0px;
}

.optional-select .card-body{
    padding: 0px 0px 0px 50px;    
}

.optional-select .card a{
    background: none;
    border: none;
    padding: 12px 0px;
    text-align: left;
}

.optional-select .btn-info:not(:disabled):not(.disabled):active, .optional-select .card a:focus, .optional-select .card a:visited{
    box-shadow: none !important;   
    color: rgb(48,48,48);
    background: none !important;
    border: none !important;
}

.optional-select .card a:hover{
    color: rgb(48,48,48);
}

.optional-select .btn-info:before{
    position: absolute;
    right: 0px;
    top: 20px;
    margin-top: -6px;
    content: "\f107";
    display: inline-block;
    font-family: FontAwesome;
    font-style: normal;
    font-weight: 400;
    line-height: 1;
    color: rgb(180, 180, 180);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: none !important;
    transform: rotate(180deg);
}

.optional-select .btn-info.collapsed:before{
    position: absolute;
    right: 0px;
    top: 20px;
    margin-top: -6px;
    content: "\f107";
    display: inline-block;
    font-family: FontAwesome;
    font-style: normal;
    font-weight: 400;
    line-height: 1;
    color: rgb(180, 180, 180);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: none !important;
    transform: rotate(0deg);
}
*/
/*tab-bar

.tabs .nav-tabs li{
    width: 50%;
    text-align: center;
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
    border-radius: 5px;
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
*/
/* optional extras 

.optional-select .form-group{
    margin-bottom:10px;
}

.custom-control-label{
    cursor: pointer;
}

.optional-select .custom-control-label{
    line-height: 2.2em !important;
}

.optional-select .custom-controls-stacked{
    padding-top:15px;
    border-top: 1px solid rgb(230, 230, 230);
}

.optional-select .custom-control{
    border-bottom: 1px solid rgb(230, 230, 230);
    padding-top: 5px;
    padding-bottom: 5px;
}

.custom-control:last-child{
    border-bottom: none;
}

.v-select .dropdown-toggle{
    padding-bottom: 5px;
}

.custom-control-input:checked ~ .custom-control-label::before {
    border: none !important;
    box-shadow: none !important;
    transition: none !important;
    color: #fff;
    border-color: rgb(249,104,104);
    background-color: rgb(249,104,104);
}

.custom-control-label:focus {
    border: none !important;
    box-shadow: none !important;
    transition: none !important;
}

.custom-control-label:hover{
    color: rgb(249,104,104) !important;
}
*/
</style>