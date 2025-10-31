<template>
    <div class="playback category-column mt-0 mb-20 animated fadeIn delay-0.3s">
        <div class="column-header">
            <span class="font-14 white medium">Playback</span>                    
        </div>   
        <div class="font-14 black pb-1 w-100">
            <div id="map-wrap" style="height: 220px; ">
                <no-ssr>
                    <l-map :zoom=13 :center="[47.413220, -1.219482]">
                        <l-tile-layer url="http://{s}.tile.osm.org/{z}/{x}/{y}.png"></l-tile-layer>
                        <v-polyline-decorator :paths="[latlngsarray, otherlatlngsarray]" :options="options"></v-polyline-decorator>
                        <v-polyline :opacity="0" :latLngs="latlngsarray"></v-polyline>
                        <!--<l-marker :lat-lng="[47.413220, -1.219482]"></l-marker>-->
                    </l-map>
                </no-ssr>
            </div>
            <div class="slider-container w-100 pb-10 pt-15">
                <b-container class="bv-example-row">
                    <b-row class="w-100 align-left">
                        <b-col class="left-col justify">
                            <vue-slider v-ref:slider :value.sync="value" class="slider w-100"></vue-slider>
                        </b-col>
                        <b-col class="p-10 pt-20 right-col align-right">
                            <div class="select-field">
                                <v-select 
                                    class="medium "
                                    placeholder="1" 
                                    >
                                </v-select>
                            </div>   
                        </b-col>
                    </b-row>
                </b-container>
            </div>                       
        </div> 
    </div>
</template>

<script>
import Vue from 'vue'
import Datetime from 'vue-datetime'
import 'vue-datetime/dist/vue-datetime.css'
import vSelect from 'vue-select'
import vueSlider from 'vue-slider-component'

Vue.use(Datetime);
Vue.component('v-select', vSelect)

export default {
    data () {
        return {
            value: 30,  
        }
    },
    methods: {          
    },
    components: {  
        vueSlider      
    },
    computed:{
    }
}
</script>

<style scoped>

.slider-container{
    height: 76px;
}

.playback .left-col{
    width: 180px;
    margin-top: -1px;
}

.playback .right-col{
    max-width: 80px;
}

.playback .slider{
    z-index: 1000;
}
</style>
