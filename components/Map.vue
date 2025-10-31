<template>
    <div>
        <no-ssr>
            <l-map :zoom="zoomMap" :min-zoom=2 :max-zoom=18 :center="centerMap">
                <l-tile-layer v-if="satelitte" url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"></l-tile-layer>  
                <l-tile-layer v-if="!satellite" url="http://{s}.tile.osm.org/{z}/{x}/{y}.png"></l-tile-layer>  
                <!--<v-polyline-decorator :paths="[latlngsarray, otherlatlngsarray]" :options="options"></v-polyline-decorator>
                <v-polyline :opacity="0" :latLngs="latlngsarray"></v-polyline>
                <l-marker :lat-lng="[47.413220, -1.219482]"></l-marker>-->
                <!--<MapLoader
                  v-if="!$store.getters.showMarkerList.length"/>--> 
                <v-marker-cluster :options="clusterOptions" @clusterclick="click()">
                  <v-marker  v-for="l in $store.getters.showMarkerList" :key="l.id" :lat-lng="l.latlng" :icon="icon">
                    <v-popup :content="l.text"></v-popup>
                  </v-marker>
                </v-marker-cluster>               
                <!--<l-circle 
                  v-for="location in $store.getters.getLocationList" 
                  :key="location.value" 
                  :color="'rgb(249,104,104)'"
                  :fill-color="'rgb(249,104,104)'"
                  :lat-lng="[location.lat, location.lng]" 
                  :radius="location.radius" 
                  v-if="true">
                </l-circle>--> 
            </l-map>
        </no-ssr>
    </div>      
</template>

<script>
import L from 'leaflet';
  import * as Vue2Leaflet from 'vue2-leaflet'
  import { latLng, Icon, icon } from 'leaflet'
  import Vue2LeafletMarkerCluster from 'vue2-leaflet-markercluster'
  //import iconUrl from 'leaflet/dist/images/marker-icon.png'
  import shadowUrl from 'leaflet/dist/images/marker-shadow.png'
import MapLoader from '~/components/MapLoader.vue'

export default {
    head: { 
      script: [
        { 
          src: 'https://maps.google.com/maps/api/js?v=weekly&key=AIzaSyC6eQHreVzeV0sGqzKLcNKzp6HfVcNTutI' 
        }
      ],
    },
    props: ['center', 'satelitte'],
    data () {        
      let customicon = icon(Object.assign({},
        Icon.Default.prototype.options,
        {
          iconUrl:'images/pin.svg',
          iconRetinaUrl:'images/pin.svg',
          shadowUrl:''
        }
      ))

      return {
        icon: customicon,
        centerMap: [50.394468, 30.619216],
        zoomMap: 8,
        minZoomMap: 2,
        clusterOptions: {
	        showCoverageOnHover: false,
        },
      }
    },
    components: {       
      'v-marker-cluster': Vue2LeafletMarkerCluster,
      'v-map': Vue2Leaflet.LMap,
      'v-tilelayer': Vue2Leaflet.LTileLayer,
      'v-icondefault': Vue2Leaflet.LIconDefault,
      'v-marker': Vue2Leaflet.LMarker,
      'v-popup': Vue2Leaflet.LPopup,
      MapLoader
    },
    mounted() {  
          
      setTimeout(() => {
        this.$nextTick(() => {
        });
      }, 5000);
      this.$store.dispatch('getMarkerList');
      /*setInterval(() => {
        this.$nextTick(() => {
          this.$store.dispatch('getMarkerList');
        });
      }, 5000);*/
    },
    methods: {
      click: function (e) {
      }
    },
    watch: {
      center: function (val) {
        this.centerMap = val;
        this.zoomMap = 9;
      }
    },
    computed: {
      // a computed getter
      popupContent: function () {
          // There is probably a better way to do this
          return `
              <div class="media">
                <div class="media-left">
                  <img src="" alt="" height="72" width="72">
                </div>
                <div class="media-body">
                  <a href=""><h6 class="media-heading">666666</h6></a>
                  Rating: <b>44</b>
                </div>
              </div>
          `;
      }
  },
}
</script>

<style scoped>
.vue2leaflet-map{
  position: absolute;
}

</style>
