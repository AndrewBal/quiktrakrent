<template>
    <div>
        <HeaderDealer :current = "currentPage"/>         
        <Map
            :center="selectedCenter"
            :satelitte="isSatelitte"/> 
        <button type="button" class="btn btn-floating btn-black" @click="toggleFilter?toggleFilter=false:toggleFilter=true">
            <img data-v-1a7b4ae1="" src="images/ic_map_2.svg" width="24" style="margin-top:-3px;">
        </button>
        <button type="button" id="popover-button-sync" class="btn btn-change-map btn-black" @click="showPopup = !showPopup">
            <img data-v-1a7b4ae1="" src="images/ic_map_1.svg" width="24" style="margin-top:-3px;">
        </button>  
        <b-popover :show.sync="showPopup" target="popover-button-sync">
            <img @click="chooseSatelitte(false)" src="images/openStreet.png" style="display:block;width:50px;cursor:pointer;margin-bottom:5px;">
            <img @click="chooseSatelitte(true)" src="images/googleSatellite.png" style="display:block;width:50px;cursor:pointer;">
        </b-popover>
        <div class="assets-panel">           
            <b-container class="w-100 h-100">
                <b-row class="w-100 h-100 px-0 mx-0 align-left">
                    <b-col class="column-left">
                        <div class="h-100">      
                            <MapFilter
                                :cars="carList"
                                :toggle="toggleFilter"
                                :locations="locationList"
                                @marker="selectMarker"
                                @position="selectPosition"/>
                        </div>
                    </b-col>
                </b-row>
            </b-container>                      
        </div>         
        <Footer/>
    </div>
</template>

<script>

import Vue from 'vue'
import HeaderDealer from '~/components/HeaderDealer.vue'
import Map from '~/components/Map.vue'
import MapFilter from '~/components/MapFilter.vue'
import Footer from '~/components/Footer.vue'

export default {
  head: { 
    title: "QuikRent - Position",
    link: [
        { rel: 'stylesheet', href: 'css/fonts.css' }
    ],
	script: [
      { 
        src: 'js/main.js'
      }
    ],
  },
  components: {
    HeaderDealer,
    Map,
    MapFilter,
    Footer
  },
  data() {
    return {
        isSatelitte: true,
        currentPage: 'positionDealer',    
        selectedCenter: '',
        toggleFilter: true,
        showPopup: false,
        carList: [],
        locationList: []
    }      
  },
  methods: {       
        chooseSatelitte(data){
            this.isSatelitte = data;
        },
        selectMarker(data) {
            if(!isEmptyObject(this.$store.state.markerList.find(item => item.id === data))) {                
                var ltd = this.$store.state.markerList.find(item => item.id === data).latlng.lat;
                var lng = this.$store.state.markerList.find(item => item.id === data).latlng.lng;
                this.selectedCenter = [ltd, lng];
            }
        },
        selectPosition(data) {
            if(!isEmptyObject(this.$store.state.locationList.find(item => item.value === data))) {                
                var ltd = this.$store.state.locationList.find(item => item.value === data).lat;
                var lng = this.$store.state.locationList.find(item => item.value === data).lng;
                this.selectedCenter = [ltd, lng];
            }
        }
    },
    mounted() {
        if (!this.$store.dispatch('isEmptyObject', this.$store.getters.getUserData)) {
            console.log('pos');
            this.carList = this.$store.getters.getCarList;
            this.locationList = this.$store.getters.getLocationList;
        } else {
            this.$store.dispatch("login").then(response => {
                this.carList = this.$store.getters.getCarList;
                this.locationList = this.$store.getters.getLocationList;
            }, error => {
                console.log('something wrong...');
            });
        }        
    }
}
</script>

<style>

/*custom*/

.popover{
    border: none;
}

.bs-popover-left .arrow::before, .bs-popover-auto[x-placement^="left"] .arrow::before{
    border-left-color: rgba(0, 0, 0, 0);
}

.popover-body {
    padding: 5px;
}

.assets-panel{
    position: fixed;
    z-index: 1000;
    padding-top: 70px;
    width: 370px;
    height: 100vh;
}
.search-column-left{
    max-width:40px;
}

.leaflet-container a.leaflet-popup-close-button{
    display:none;
}

.leaflet-marker-icon div { 
  background-color: rgba(249,104,104,0.8);
  border: 10px solid rgba(249,104,104,0.4);
  cursor: pointer;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 14px;
  color: white;
  text-align: center;
}

.leaflet-marker-icon {
    width: 32px !important;
    height: 32px !important;
    margin-left: -15px !important;
    margin-top: -32px !important;
    transform:none;
}

.leaflet-control-container{
    display: none !important;
}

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
    border-radius: 5px;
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

/* optional extras */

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
    /*padding-bottom: 5px;*/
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

</style>