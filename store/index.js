import Vue from 'vue'
import Vuex from 'vuex'
import axios from 'axios'
import * as Vue2Leaflet from 'vue2-leaflet'
import { latLng, Icon, icon } from 'leaflet'
import Vue2LeafletMarkerCluster from 'vue2-leaflet-markercluster'
import createPersistedState from 'vuex-persistedstate'
import * as Cookies from 'js-cookie'

Vue.use(Vuex);

    

const createStore = () => {
  return new Vuex.Store({
    state: () => ({
      totalPrice: 0.00,
      increment: [],
      incrementMax: [],
      isReady: [],
      isSearch: false,
      reserveUserData: {
        MajorToken: "",
        MinorToken: "",
        ClientData: {
          accessToken: "",
          ActivationCode: "",
          ActivationState: "",
          Address: "",
          City: "",
          Code: "",
          Comments: "",
          CountryCode: "",
          Createtime: "",
          CustomerCode: "",
          DOB: "",
          Email: "",
          FirstName: "",
          Id: "",
          LastName: "",
          LicenseCountry: "",
          LicenseExpiry: "",
          LicenseNo: "",
          LoginName: "",
          Password: "",
          Pastcode: "",
          Phone: "",
          State: ""
        },
        DealerData: {
          accessToken: "",
          Company: "",
          EMail: "",
          MajorToken: "",
          MinorToken: "",
          Mobile: ""
        }
      },
      userData: {
        ConsumerToken: "",
        MajorToken: "",
        MinorToken: "",
        ClientData: {
          ActivationCode: "",
          ActivationState: "",
          Address: "",
          City: "",
          Code: "",
          Comments: "",
          CountryCode: "",
          Createtime: "",
          CustomerCode: "",
          DOB: "",
          Email: "",
          FirstName: "",
          Id: "",
          LastName: "",
          LicenseCountry: "",
          LicenseExpiry: "",
          LicenseNo: "",
          LoginName: "",
          Password: "",
          Pastcode: "",
          Phone: "",
          State: ""
        },
        DealerData: {
          Company: "",
          EMail: "",
          MajorToken: "",
          MinorToken: "",
          Mobile: "",
          LoginName: ""
        }
      },
      dictionaryData: {
        CategoryId: "",
        ExtrasId: "",
        InsuranceId: "",
      },
      userDetails: {
        firstName: '',
        email: '',  
        activation: {},      
      },
      carList: [],
      orderList: [],
      historyList: [],
      markerList: [],
      locationList: [],
      tempPhoto: '',
      selectedPickupLocation: {},
      selectedDropoffLocation: {},
      selectedPickupDatetime: '',
      selectedDropoffDatetime: '',
      selectedCarList: [],
      //selectedCarFilter: [],
      //selectedMaximumAge: {},
      selectedCategoryTest: {label: 'Universal', value: 0},
      selectedMinimumAgeTest: {label: '0', value: 0},
      selectedCategoryType: [],
      selectedSortBy: [
          {label: 'On price increase', value: 0}
      ],
      categoryTypeList: [],
      insuranceOptionList: [],
      optionalExtrasList: [],
      placesCountList: [
        {label: 'Nothing selected', value: '0'},
        {label: '1', value: '1'},
        {label: '2', value: '2'},
        /*{label: '6', value: '3'},
        {label: '7', value: '4'},
        {label: '8', value: '5'},
        {label: '9', value: '6'},*/
      ],
      maximumAgeList: [
        {label: 'Nothing selected', value: '0'},
        {label: '2', value: '1'},
        {label: '4', value: '2'},
        {label: '6', value: '3'},
        {label: '8', value: '4'},
        {label: '10', value: '5'},
      ],  
      engineTypeList: [
        {label: 'Nothing selected', value: '0'},
        {label: 'Petrol', value: '1'},
        {label: 'Electricity', value: '2'},
        {label: 'Diesel', value: '3'},
        {label: 'Gas', value: '4'},
      ],
      driveUnitList: [
        {label: 'Nothing selected', value: '0'},
        {label: 'Front-wheel', value: '1'},
        {label: 'Back-wheel', value: '2'},
      ],
      airConditioningList: [
        {label: 'Nothing selected', value: '0'},
        {label: 'No', value: '1'},
        {label: 'Yes', value: '2'},
      ],         
      bodyTypeList: [
        {label: 'Nothing selected', value: '0'},
        {label: 'Hatchback', value: '1'},
        {label: 'Sedan', value: '2'},
        {label: 'Station Wagon', value: '3'},
        {label: 'Convertible', value: '4'},
      ],             
      fuelTypeList: [
        {label: 'Nothing selected', value: '0'},
        {label: 'Petrol', value: '1'},
        {label: 'Diesel', value: '2'},
        {label: 'Electic', value: '3'},
        {label: 'Gas', value: '4'},
      ],
      transmissionList: [
        {label: 'Nothing selected', value: '0'},
        {label: 'Automatic', value: '1'},
        {label: 'Manual', value: '2'},
      ],
      minimumAgeList: [
          {label: 'Nothing selected', value: '0'},
          {label: '5', value: '1'},
          {label: '10', value: '2'},
          {label: '15', value: '3'},
          {label: '20', value: '4'},
      ],
      sortByList: [
          {label: 'On price increase', value: 0},
          {label: 'On price decrease', value: 1},
          {label: 'Booked before', value: 2},
          {label: 'By alphabet', value: 3}
      ],
      foundUsList: [
        {label: 'Internet', value: 0},
        {label: 'Other', value: 1},
      ],
      arrivalInformationList: [
        {label: 'Don\'t know yet', value: 0},
        {label: 'Other', value: 1},
      ],
      countryList: [
        {value:"ABW", label:"Aruba"},
        {value:"AFG", label:"Afghanistan"},
        {value:"AGO", label:"Angola"},
        {value:"AIA", label:"Anguilla"},
        {value:"ALB", label:"Albania"},
        {value:"AND", label:"Andorra"},
        {value:"ANT", label:"Netherlands Antilles"},
        {value:"ARE", label:"United Arab Emirates"},
        {value:"ARG", label:"Argentina"},
        {value:"ARM", label:"Armenia"},
        {value:"ASM", label:"American Samoa"},
        {value:"ATA", label:"Antarctica"},
        {value:"ATF", label:"French Southern territories"},
        {value:"ATG", label:"Antigua and Barbuda"},
        {value:"AUS", label:"Australia"},
        {value:"AUT", label:"Austria"},
        {value:"AZE", label:"Azerbaijan"},
        {value:"BDI", label:"Burundi"},
        {value:"BEL", label:"Belgium"},
        {value:"BEN", label:"Benin"},
        {value:"BFA", label:"Burkina Faso"},
        {value:"BGD", label:"Bangladesh"},
        {value:"BGR", label:"Bulgaria"},
        {value:"BHR", label:"Bahrain"},
        {value:"BHS", label:"Bahamas"},
        {value:"BIH", label:"Bosnia and Herzegovina"},
        {value:"BLR", label:"Belarus"},
        {value:"BLZ", label:"Belize"},
        {value:"BMU", label:"Bermuda"},
        {value:"BOL", label:"Bolivia"},
        {value:"BRA", label:"Brazil"},
        {value:"BRB", label:"Barbados"},
        {value:"BRN", label:"Brunei"},
        {value:"BTN", label:"Bhutan"},
        {value:"BVT", label:"Bouvet Island"},
        {value:"BWA", label:"Botswana"},
        {value:"CAF", label:"Central African Republic"},
        {value:"CAN", label:"Canada"},
        {value:"CCK", label:"Cocos (Keeling) Islands"},
        {value:"CHE", label:"Switzerland"},
        {value:"CHL", label:"Chile"},
        {value:"CHN", label:"China"},
        {value:"CIV", label:"Cote d'Ivoire"},
        {value:"CMR", label:"Cameroon"},
        {value:"COD", label:"Congo(COD)"},
        {value:"COG", label:"Congo(COG)"},
        {value:"COK", label:"Cook Islands"},
        {value:"COL", label:"Colombia"},
        {value:"COM", label:"Comoros"},
        {value:"CPV", label:"Cape Verde"},
        {value:"CRI", label:"Costa Rica"},
        {value:"CUB", label:"Cuba"},
        {value:"CXR", label:"Christmas Island"},
        {value:"CYM", label:"Cayman Islands"},
        {value:"CYP", label:"Cyprus"},
        {value:"CZE", label:"Czech Republic"},
        {value:"DEU", label:"Germany"},
        {value:"DJI", label:"Djibouti"},
        {value:"DMA", label:"Dominica"},
        {value:"DNK", label:"Denmark"},
        {value:"DOM", label:"Dominican Republic"},
        {value:"DZA", label:"Algeria"},
        {value:"ECU", label:"Ecuador"},
        {value:"EGY", label:"Egypt"},
        {value:"ERI", label:"Eritrea"},
        {value:"ESH", label:"Western Sahara"},
        {value:"ESP", label:"Spain"},
        {value:"EST", label:"Estonia"},
        {value:"ETH", label:"Ethiopia"},
        {value:"FIN", label:"Finland"},
        {value:"FJI", label:"Fiji Islands"},
        {value:"FLK", label:"Falkland Islands"},
        {value:"FRA", label:"France"},
        {value:"FRO", label:"Faroe Islands"},
        {value:"FSM", label:"Federated States of Micronesia"},
        {value:"GAB", label:"Gabon"},
        {value:"GBR", label:"United Kingdom"},
        {value:"GEO", label:"Georgia"},
        {value:"GHA", label:"Ghana"},
        {value:"GIB", label:"Gibraltar"},
        {value:"GIN", label:"Guinea"},
        {value:"GLP", label:"Guadeloupe"},
        {value:"GMB", label:"Gambia"},
        {value:"GNB", label:"Guinea-Bissau"},
        {value:"GNQ", label:"Equatorial Guinea"},
        {value:"GRC", label:"Greece"},
        {value:"GRD", label:"Grenada"},
        {value:"GRL", label:"Greenland"},
        {value:"GTM", label:"Guatemala"},
        {value:"GUF", label:"French Guiana"},
        {value:"GUM", label:"Guam"},
        {value:"GUY", label:"Guyana"},
        {value:"HKG", label:"Hong Kong"},
        {value:"HMD", label:"Heard Island and McDonald Islands"},
        {value:"HND", label:"Honduras"},
        {value:"HRV", label:"Croatia"},
        {value:"HTI", label:"Haiti"},
        {value:"HUN", label:"Hungary"},
        {value:"IDN", label:"Indonesia"},
        {value:"IND", label:"India"},
        {value:"IOT", label:"British Indian Ocean Territory"},
        {value:"IRL", label:"Ireland"},
        {value:"IRN", label:"Iran"},
        {value:"IRQ", label:"Iraq"},
        {value:"ISL", label:"Iceland"},
        {value:"ISR", label:"Israel"},
        {value:"ITA", label:"Italy"},
        {value:"JAM", label:"Jamaica"},
        {value:"JOR", label:"Jordan"},
        {value:"JPN", label:"Japan"},
        {value:"KAZ", label:"Kazakstan"},
        {value:"KEN", label:"Kenya"},
        {value:"KGZ", label:"Kyrgyzstan"},
        {value:"KHM", label:"Cambodia"},
        {value:"KIR", label:"Kiribati"},
        {value:"KNA", label:"Saint Kitts and Nevis"},
        {value:"KOR", label:"South Korea"},
        {value:"KWT", label:"Kuwait"},
        {value:"LAO", label:"Laos"},
        {value:"LBN", label:"Lebanon"},
        {value:"LBR", label:"Liberia"},
        {value:"LBY", label:"Libyan Arab Jamahiriya"},
        {value:"LCA", label:"Saint Lucia"},
        {value:"LIE", label:"Liechtenstein"},
        {value:"LKA", label:"Sri Lanka"},
        {value:"LSO", label:"Lesotho"},
        {value:"LTU", label:"Lithuania"},
        {value:"LUX", label:"Luxembourg"},
        {value:"LVA", label:"Latvia"},
        {value:"MAC", label:"Macao"},
        {value:"MAR", label:"Morocco"},
        {value:"MCO", label:"Monaco"},
        {value:"MDA", label:"Moldova"},
        {value:"MDG", label:"Madagascar"},
        {value:"MDV", label:"Maldives"},
        {value:"MEX", label:"Mexico"},
        {value:"MHL", label:"Marshall Islands"},
        {value:"MKD", label:"Macedonia"},
        {value:"MLI", label:"Mali"},
        {value:"MLT", label:"Malta"},
        {value:"MMR", label:"Myanmar"},
        {value:"MNG", label:"Mongolia"},
        {value:"MNP", label:"Northern Mariana Islands"},
        {value:"MOZ", label:"Mozambique"},
        {value:"MRT", label:"Mauritania"},
        {value:"MSR", label:"Montserrat"},
        {value:"MTQ", label:"Martinique"},
        {value:"MUS", label:"Mauritius"},
        {value:"MWI", label:"Malawi"},
        {value:"MYS", label:"Malaysia"},
        {value:"MYT", label:"Mayotte"},
        {value:"NAM", label:"Namibia"},
        {value:"NCL", label:"New Caledonia"},
        {value:"NER", label:"Niger"},
        {value:"NFK", label:"Norfolk Island"},
        {value:"NGA", label:"Nigeria"},
        {value:"NIC", label:"Nicaragua"},
        {value:"NIU", label:"Niue"},
        {value:"NLD", label:"Netherlands"},
        {value:"NOR", label:"Norway"},
        {value:"NPL", label:"Nepal"},
        {value:"NRU", label:"Nauru"},
        {value:"NZL", label:"New Zealand"},
        {value:"OMN", label:"Oman"},
        {value:"PAK", label:"Pakistan"},
        {value:"PAN", label:"Panama"},
        {value:"PCN", label:"Pitcairn"},
        {value:"PER", label:"Peru"},
        {value:"PHL", label:"Philippines"},
        {value:"PLW", label:"Palau"},
        {value:"PNG", label:"Papua New Guinea"},
        {value:"POL", label:"Poland"},
        {value:"PRI", label:"Puerto Rico"},
        {value:"PRK", label:"North Korea"},
        {value:"PRT", label:"Portugal"},
        {value:"PRY", label:"Paraguay"},
        {value:"PSE", label:"Palestine"},
        {value:"PYF", label:"French Polynesia"},
        {value:"QAT", label:"Qatar"},
        {value:"REU", label:"Reunion"},
        {value:"ROM", label:"Romania"},
        {value:"RUS", label:"Russian"},
        {value:"RWA", label:"Rwanda"},
        {value:"SAU", label:"Saudi Arabia"},
        {value:"SDN", label:"Sudan"},
        {value:"SEN", label:"Senegal"},
        {value:"SGP", label:"Singapore"},
        {value:"SGS", label:"South Georgia and the South Sandwich Islands"},
        {value:"SHN", label:"Saint Helena"},
        {value:"SJM", label:"Svalbard and Jan Mayen"},
        {value:"SLB", label:"Solomon Islands"},
        {value:"SLE", label:"Sierra Leone"},
        {value:"SLV", label:"El Salvador"},
        {value:"SMR", label:"San Marino"},
        {value:"SOM", label:"Somalia"},
        {value:"SPM", label:"Saint Pierre and Miquelon"},
        {value:"STP", label:"Sao Tome and Principe"},
        {value:"SUR", label:"Suriname"},
        {value:"SVK", label:"Slovakia"},
        {value:"SVN", label:"Slovenia"},
        {value:"SWE", label:"Sweden"},
        {value:"SWZ", label:"Swaziland"},
        {value:"SYC", label:"Seychelles"},
        {value:"SYR", label:"Syria"},
        {value:"TCA", label:"Turks and Caicos Islands"},
        {value:"TCD", label:"Chad"},
        {value:"TGO", label:"Togo"},
        {value:"THA", label:"Thailand"},
        {value:"TJK", label:"Tajikistan"},
        {value:"TKL", label:"Tokelau"},
        {value:"TKM", label:"Turkmenistan"},
        {value:"TMP", label:"East Timor"},
        {value:"TON", label:"Tonga"},
        {value:"TTO", label:"Trinidad and Tobago"},
        {value:"TUN", label:"Tunisia"},
        {value:"TUR", label:"Turkey"},
        {value:"TUV", label:"Tuvalu"},
        {value:"TWN", label:"Taiwan"},
        {value:"TZA", label:"Tanzania"},
        {value:"UGA", label:"Uganda"},
        {value:"UKR", label:"Ukraine"},
        {value:"UMI", label:"United States Minor Outlying Islands"},
        {value:"UNKNOWN", label:"Unknown"},
        {value:"URY", label:"Uruguay"},
        {value:"USA", label:"United States"},
        {value:"UZB", label:"Uzbekistan"},
        {value:"VAT", label:"Holy See (Vatican City State)"},
        {value:"VCT", label:"Saint Vincent and the Grenadines"},
        {value:"VEN", label:"Venezuela"},
        {value:"VGB", label:"Virgin Islands, British"},
        {value:"VIR", label:"Virgin Islands, U.S."},
        {value:"VNM", label:"Vietnam"},
        {value:"VUT", label:"Vanuatu"},
        {value:"WLF", label:"Wallis and Futuna"},
        {value:"WSM", label:"Samoa"},
        {value:"YEM", label:"Yemen"},
        {value:"YUG", label:"Yugoslavia"},
        {value:"ZAF", label:"South Africa"},
        {value:"ZMB", label:"Zambia"},
        {value:"ZWE", label:"Zimbabwe"}
      ],
    }),
    
    plugins: [
      createPersistedState({
        storage: {
          getItem: key => Cookies.get(key),
          // Please see https://github.com/js-cookie/js-cookie#json, on how to handle JSON.
          setItem: (key, value) =>
            Cookies.set(key, value, { expires: 3, secure: true }),
          removeItem: key => Cookies.remove(key),
        },
      }),
    ],
    getters: {
      showMarkerList (state) {
        return state.markerList;
      },
      getUserData (state) {
        return state.userData;
      },
      getDictionaryData (state) {
        return state.dictionaryData;
      },
      getReserveData (state) {        
        return state.reserveUserData;
      },
      getCarList (state) {
        return state.carList;
      },
      getLocationList (state) {
        return state.locationList;
      },
      getTempPhoto (state) {
        return state.tempPhoto;
      },
      getUserDetails (state) {
        return state.userDetails;
      },
      /*getOptionalExtrasList (state) {
        return state.optionalExtrasList;
      },*/
      getSelectedCarList (state) {
        return state.selectedCarList;
      },
      
      /*selectedCarFilter: (state, getters, rootState, rootGetters) => {
        return state.selectedCarFilter;
      },*/
      placesCountList: (state, getters, rootState, rootGetters) => {
        return state.placesCountList;
      },
      selectedPlacesCount: (state, getters, rootState, rootGetters) => {
        return state.selectedPlacesCount;
      },
      driveUnitList: (state, getters, rootState, rootGetters) => {
        return state.driveUnitList;
      },
      selectedCategoryType: (state, getters, rootState, rootGetters) => {
        return state.selectedCategoryType;
      },
      historyList: (state, getters, rootState, rootGetters) => {
        return state.historyList
      },
      selectedMaximumAge: (state, getters, rootState, rootGetters) => {
        return state.selectedMaximumAge;
      },
      selectedSortBy: (state, getters, rootState, rootGetters) => {
        return state.selectedSortBy;
      },
      pickupLocationList: (state, getters, rootState, rootGetters) => {
        return state.pickupLocationList;
      },
      dropoffLocationList: (state, getters, rootState, rootGetters) => {
        return state.dropoffLocationList;
      },
      categoryTypeList: (state, getters, rootState, rootGetters) => {
        return state.categoryTypeList;
      },
      insuranceOptionList: (state, getters, rootState, rootGetters) => {
        return state.insuranceOptionList;
      },
      optionalExtrasList: (state, getters, rootState, rootGetters) => {
        return state.optionalExtrasList;
      },
      maximumAgeList: (state, getters, rootState, rootGetters) => {
        return state.maximumAgeList;
      },
      sortByList: (state, getters, rootState, rootGetters) => {
        return state.sortByList;
      }
    },
    mutations: {
      logout(state){     
        this.$router.replace('/');
        state.userData.DealerData.accessToken = '';
        state.userData.ClientData.accessToken = '';
        //state.userData = Object.assign({}, state.reserveUserData);
      },
      /*setIncrement(state, payload){
        if(payload){
          state.increment[payload.index]++;
        }else{
          state.increment[payload.index] = 0;
        }
      },*/  
      setTotal(state, payload){
        state.totalPrice = payload;
      },
      setReady(state, payload){
        if(payload.value){
          state.increment[payload.index] = 0;
          state.incrementMax[payload.index] = payload.value;
          state.isReady[payload.index] = false;
        }else{          
          state.isReady[payload.index] = true;
          state.incrementMax[payload.index] = 0;
          state.increment[payload.index] = 0;
        }
      },    
      setSearch(state, payload){
        state.isSearch = payload;
      },      
      clearOrderList(state){
        state.orderList.length = 0;
      }, 
      clearVehicleList(state){
        state.carList.length = 0;
        state.selectedCarList.length = 0;
      },
      setUserData(state, payload) {
        state.userData.ConsumerToken = payload.data.consumerToken;
      },
      setClientData(state, payload) {
        state.userData.MajorToken = payload.data.accessToken;
        state.userData.ClientData.accessToken = payload.data.accessToken;
        //state.userData.ClientData = payload.data;
      },
      setDealerData(state, payload) {     
        state.userData.MajorToken = payload.data.accessToken;
        state.userData.DealerData.accessToken = payload.data.accessToken;
        //state.userData.DealerData = payload.data;
      },
      /*setCarList(state, payload) {
        state.carList = [];
        state.selectedCarList = [];
        payload.data.Data.Devices.forEach(function(value, index) {
          var object = {
            imei: value[1], 
            title: value[2], 
            label: value[2], 
            photo: value[4] + '?' + new Date().getTime(), 
            desc: 'Total price includes: Taxes, Full Insurance, Personal insurance,                    Theft insurance, Second driver for free, Baby seat, Free kilometres,                    Road assistance', 
            tags: ['0'], 
            mileage: value[6],
            accHours: value[7],
            price: 60.00,
            make: value[13],
            model: value[14],
            color: value[15],
            year: value[16],
            tag: value[3],
            transmission: '',
            location: value[26],
            value: value[1]//0
          };  

          state.carList.push(object);
          if(index>5 && index<15){
            var object = { 
              value: value[1],
              title: value[2]
            };          
            
            state.selectedCarList.push(object);
          }
        });
      },*/
      setDictionaryList(state, payload) {
        let dictionaries = payload.data.rows;

        dictionaries.forEach(function(value, index) {
          //console.log('dictionary', value);
          state.categoryTypeList.length = 0;
          //category types
          if(dictionaries.findIndex(item => item.info.name === "allbikes:category")!=-1){  
            let dictionaryIndex = dictionaries.findIndex(item => item.info.name === "allbikes:category");
            if(!isEmptyObject(dictionaries[dictionaryIndex])){

              let mapCategories = dictionaries[dictionaryIndex].content;
              state.categoryTypeList = Object.values(mapCategories);
            
              state.dictionaryData.CategoryId = dictionaries[dictionaryIndex]._id;         
            }               
          }

          //optional extras
          if(dictionaries.findIndex(item => item.info.name === "allbikes:extras")!=-1){  
            let dictionaryIndex = dictionaries.findIndex(item => item.info.name === "allbikes:extras");
            if(!isEmptyObject(dictionaries[dictionaryIndex])){

              let mapExtras = dictionaries[dictionaryIndex].content;
              state.optionalExtrasList = Object.values(mapExtras);
            
              state.dictionaryData.ExtrasId = dictionaries[dictionaryIndex]._id;         
            }               
          }

          //insurance options
          if(dictionaries.findIndex(item => item.info.name === "allbikes:insurance")!=-1){  
            let dictionaryIndex = dictionaries.findIndex(item => item.info.name === "allbikes:insurance");
            if(!isEmptyObject(dictionaries[dictionaryIndex])){

              let mapInsurances = dictionaries[dictionaryIndex].content;
              state.insuranceOptionList = Object.values(mapInsurances);
            
              state.dictionaryData.InsuranceId = dictionaries[dictionaryIndex]._id;         
            }               
          }

        });
      },
      setLocationList(state, payload) {console.log('placeList', payload);
        state.locationList = [];
        payload.data.rows.forEach(function(value, index) {
          var object = {
            label: value.info.name, 
            lat:  value.info.geometry[0].coordinates[0][0],  
            lng:  value.info.geometry[0].coordinates[0][1],  
            radius:  '100', 
            //organization: value.CustomerCode, 
            value: value._id
          };          
          state.locationList.push(object);
        });
      },
      setOldLocationList(state, payload) {
        state.locationList = [];
        payload.data.Data.forEach(function(value, index) {
          var object = {
            label: value.Name, 
            lat:  value.Lat,  
            lng:  value.Lng,  
            radius:  value.Radius, 
            organization: value.CustomerCode, 
            value: value.Code
          };          
          state.locationList.push(object);
        });
      },
      setMarkerList(state, payload) {
        let markerName = '';
        let markerDate = '';
        let markerSpeed = '';
        //payload.data.Data.forEach(function(value, index) {
          var popupContent = '<div style="width:300px; height:80px"><table width="100%">';
          popupContent += '<tr><td style="padding:5px;">';
          popupContent += 'Name';
          popupContent += '</td><td align="right" class="">';
          popupContent += markerName;
          popupContent += '</td></tr>';
          popupContent += '<tr><td style="padding:5px;">';
          popupContent += 'Date/Time';
          popupContent += '</td><td align="right" class="">';
          popupContent += markerDate;
          popupContent += '</td></tr>';
          popupContent += '<tr><td style="padding:5px;">';
          popupContent += 'Speed';
          popupContent += '</td><td align="right">';
          popupContent += markerSpeed;
          popupContent += '</td></tr>';
          popupContent += '</table></div>';

          let vehicleId = payload.data[0]._id;
          let lng = payload.data[0].samples[0].payload.position.longitude;
          let lat = payload.data[0].samples[0].payload.position.latitude;
         
          state.markerList.push({
            id: vehicleId,
            latlng: latLng(lat, lng),
            text: popupContent,
            //content: 'Hi! this is my popup data'
          })       
        //});
      },
      setPickupLocation(state, payload) {
        state.selectedPickupLocation = payload;
      },     
      setDropoffLocation(state, payload) {
        state.selectedDropoffLocation = payload;
      },     
      setPickupDatetime(state, payload) {
        state.selectedPickupDatetime = payload;
      },
      setDropoffDatetime(state, payload) {
        state.selectedDropoffDatetime = payload;
      },
      setVehicleDetiles(state, payload) {              
        var index = state.carList.findIndex(item => item.value === payload.id);
        state.carList[index].title = payload.title;    
        state.carList[index].mileage = payload.mileage;
        state.carList[index].accHours = payload.accHours;
        //state.carList[index].price = payload.price;
        state.carList[index].make = payload.make;
        state.carList[index].model = payload.model;
        state.carList[index].color = payload.color;
        state.carList[index].year = payload.year;
        state.carList[index].tag = payload.tag;          
      },
      setTempPhoto(state, payload) {                
        state.tempPhoto = payload.data.Data + '?' + new Date().getTime();
      },
      setActivation(state, payload) {                
        state.userDetails.activation = payload.data.Data;
      },
      setVehicleList(state, payload) {
        let self =  this;
        console.log('eh',payload);  
        payload.data.rows.forEach(function(value, index){
          if(!isEmptyObject(value._id)){
            //state.carList = [];
            //state.selectedCarList = [];
            //console.log('car',value)
            var object = {
              imei: value._id,//payload.data.Imei, //imei
              title: value.info.name,//payload.data.AssetName, //name
              label: value.info.name, //name
              photo: value.info.pictures[0],  //photo
              desc: value.info.description, //desc
              tags: value.settings.categoryType,//'+value.info.tags[0]',//payload.data.CategoryType, //category type
              mileage: value.settings.initialMileage,//payload.data.Mileage, //mileage
              accHours: value.settings.initialRuntime,//-?
              price: value.settings.pricePerDay,//payload.data.PricePerDay,//price
              optionalExtras: value.settings.optionalExtras,//payload.data.PricePerDay,//price
              insuranceOptions: value.settings.insuranceOptions,//payload.data.PricePerDay,//price
              make: value.info.make,//-
              model: value.info.model,//-
              bodyType: value.info.bodyType,//payload.data.BodyType,//Body type
              fuelType: value.info.fuelType,//payload.data.FuelType,//Fuel type
              color: value.info.color,//color
              year: value.info.year,//year
              tag: value.info.registration,//reg no
              transmission: value.info.transmission,//payload.data.Transmission, //trans
              location: value.settings.pickupLocation, //location
              places: value.info.places, //places
              engine: value.info.engineCapacity, //-
              age: 0, //-
              engineNo: value.info.engineNo, //Engine No
              keyNo: '', //Engine No
              drive: value.info.driveUnit,
              air: value.info.airConditioning, //air
              fuel: value.info.fuelConsumption,
              value: value._id//value
            };  

            state.carList.push(object);
            if(state.increment[0] < 5){
              var object = { 
                value: value._id,
                title: value.info.name
              };          
              
              state.selectedCarList.push(object);
            }
            self.commit('setReady', {index: 0, value: 0});
            //console.log(state.carList);
            /*state.increment[0]++;
            if(state.increment[0] == state.incrementMax[0]){
              this.commit('setReady', {index: 0, value: 0});
            }*/
          }
        });
      },
      setVehicleModel(state, payload) {//to delete
        if(!isEmptyObject(payload.data.Imei)){
        //state.carList = [];
        //state.selectedCarList = [];
        var object = {
          imei: payload.data.Imei, //imei
          title: payload.data.AssetName, //name
          label: payload.data.AssetName, //name
          photo: payload.data.Photo,  //photo
          desc: '', //desc
          tags: payload.data.CategoryType, //category type
          mileage: payload.data.Mileage, //mileage
          accHours: '',//-?
          price: payload.data.PricePerDay,//price
          make: '',//-
          model: '',//-
          bodyType: payload.data.BodyType,//Body type
          fuelType: payload.data.FuelType,//Fuel type
          color: payload.data.Colour,//color
          year: payload.data.Year,//year
          tag: payload.data.ReginstrationNo,//reg no
          transmission: payload.data.Transmission, //trans
          location: payload.data.PickupLocation, //location
          places: payload.data.Places, //places
          engine: payload.data.Engine, //-
          age: payload.data.MinimumAge, //-
          engineNo: payload.data.EngineNo, //Engine No
          keyNo: payload.data.KeyNo, //Engine No
          drive: payload.data.DriveUnit,
          air: payload.data.AirConditioning, //air
          fuel: payload.data.FuelConsumption,
          value: payload.data.Imei//value
        };  

        state.carList.push(object);
        if(state.increment[0] < 5){
          var object = { 
            value: payload.data.Imei,
            title: payload.data.AssetName
          };          
          
          state.selectedCarList.push(object);
        }
        
        state.increment[0]++;
        if(state.increment[0] == state.incrementMax[0]){
          this.commit('setReady', {index: 0, value: 0});
        }
      }
      },
      setRentalHistory(state, payload) {
        state.historyList = payload.data.rows;
      },
      setOrderModel(state, payload) {
        //if(!isEmptyObject(payload.data.Data.OrderForm)){
        let self =  this;
        
        payload.data.rows.forEach(function(value, index){

          let newClientObj = value.client;
          let idx = state.orderList.findIndex(item => item.value === value.info.imei);
          
          if(idx==-1){

            let fullObj = value.info;
            fullObj.code = value._id;
            fullObj.client = newClientObj;

            let orderArr = []; 
            orderArr.push(fullObj);
            
            let obj = {
              orders: orderArr,
              value: value.info.imei
            }

            Vue.set(state.orderList, state.orderList.length, obj);
          }else{
            let indexOrder = state.orderList[idx].orders.findIndex(item => item.code === value._id);
            
            if(indexOrder==-1){
              var newObj = value.info;      
              newObj.code = value._id;         
              newObj.client = newClientObj;

              Vue.set(state.orderList[idx].orders, state.orderList[idx].orders.length, newObj);             
            }
          }
        //}
        });
        this.commit('setReady', {index: 1, value: 0});
        
        /*state.increment[1]++;
        if(state.increment[1] == state.incrementMax[1]){
          this.commit('setReady', {index: 1, value: 0});
        }*/
      },
      cleanCategoryTypeList(state, payload) {        
        state.selectedCategoryType.length = 0;
      },
      selectCategoryType(state, payload) {        
        var index = state.selectedCategoryType.findIndex(item => item.value === payload.value);        
        
        if (index > -1) {
          state.selectedCategoryType.splice(index, 1);
        } else {
          state.selectedCategoryType.push(payload);          
        }
      },
      selectCarFilter(state, payload) {       
        var index = state.selectedCarList.findIndex(item => item.value === payload.value);        
        
        if (index > -1) {
          state.selectedCarList.splice(index, 1);
        } else {
          state.selectedCarList.push(payload);          
        }
      },
    },
    actions: {
      deleteOrder(state, payload, resolve, reject) {
        if(payload.code.length > 0){
          var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/qr/v3/";
          var urlCreateBookings = "bookings/" + payload.code;
                  
          const axiosRequestOptions = {
            url: urlCreateBookings,
            method: 'delete',
            baseURL: API_DOMIAN,
            data: payload,
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
            },
          };

          return new Promise((resolve, reject) => {            
            axios.request(axiosRequestOptions).then(
              (result) => {
                resolve(result);
              }
            ).catch(
              (error) => {
                reject(error);
              }
            );
          });
        }else{          
          this.$toast.show('Error');
        }
        /*
        const axiosRequestOptions = {
          url: 'OrderForm/Delete',
          method: 'post',
          baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
          data: {
            minortoken: state.getters.getUserData.MinorToken,
            majortoken: state.getters.getUserData.MajorToken,
            Code: payload.code,
          },
          transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,
        };

        return new Promise((resolve, reject) => {
          axios.request(axiosRequestOptions).then(
            (result) => {
              resolve(result);
            }
          ).catch(
            (error) => {
              console.log(error);
              this.$toast.show('Error');
            }
          );
        });     */       
      },
      updateBooking(state, payload, resolve, reject) {
        if(payload._id.length > 0){
          var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/qr/v3/";
          var urlCreateBookings = "bookings/" + payload._id;
                  
          const axiosRequestOptions = {
            url: urlCreateBookings,
            method: 'put',
            baseURL: API_DOMIAN,
            data: payload,
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
            },
          };

          return new Promise((resolve, reject) => {            
            axios.request(axiosRequestOptions).then(
              (result) => {
                resolve(result);
              }
            ).catch(
              (error) => {
                reject(error);
              }
            );
          });
        }else{          
          this.$toast.show('Error');
        }   
      },
      setState(state, payload, resolve) {
        
        const axiosRequestOptions = {
          url: 'OrderForm/SetState',
          method: 'post',
          baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
          data: {
            //minortoken: state.getters.getUserData.MinorToken,
            //majortoken: state.getters.getUserData.MajorToken,
            Code: payload.code,
            State: payload.state,
          },
          transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,
        };

        return new Promise((resolve, reject) => {
          axios.request(axiosRequestOptions).then(
            (result) => {
              resolve(result);
            }
          ).catch(
            (error) => {
              console.log(error);
              this.$toast.show('Error');
            }
          );
        });            
      },
      /*isEmptyObject(state, payload) {
        for (var i in payload) {
            if (payload.hasOwnProperty(i)) {
                return false;
            }
        }
        return true;
      },*/
      loginClient(state, payload, resolve) {
        
        var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/em/v3/"; 
        var urlLogin = 'people/authenticate';

        const axiosRequestOptions = {
          url: urlLogin,
          method: 'post',
          baseURL: API_DOMIAN,
          data: {
            login: payload.login,
            password: payload.password,
          },
          /*transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],*/
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + state.getters.getUserData.ConsumerToken,
          },
          /*timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,*/
        };

        return new Promise((resolve, reject) => {
          axios.request(axiosRequestOptions).then(
            (result) => {
              resolve(result);
            }
          ).catch(
            (error) => {
              console.log(error);
              this.$toast.show('Error');
            }
          );
        });            
      },
      loginDealer(state, payload, resolve) {
        var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/em/v3/"; 
        var urlLogin = 'people/authenticate';

        const axiosRequestOptions = {
          url: urlLogin,
          method: 'post',
          baseURL: API_DOMIAN,
          data: {
            login: payload.login,
            password: payload.password,
          },
          /*transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],*/
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + state.getters.getUserData.ConsumerToken,
          },
          /*timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,*/
        };

        return new Promise((resolve, reject) => {
          axios.request(axiosRequestOptions).then(
            (result) => {
              resolve(result);
            }
          ).catch(
            (error) => {
              console.log(error);
              this.$toast.show('Error');
            }
          );
        });            
      },
      loginOldDealer(state, payload, resolve) {
        
        const axiosRequestOptions = {
          url: 'Dealer/Login',
          method: 'post',
          baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
          data: {
            //minortoken: state.getters.getUserData.MinorToken,
            //majortoken: state.getters.getUserData.MajorToken,
            LoginName: payload.login,
            Password: payload.password,
          },
          transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,
        };

        return new Promise((resolve, reject) => {
          axios.request(axiosRequestOptions).then(
            (result) => {
              resolve(result);
            }
          ).catch(
            (error) => {
              console.log(error);
              this.$toast.show('Error');
            }
          );
        });            
      },
      registrationClient(state, payload, resolve) {
        
        const axiosRequestOptions = {
          url: 'Client/Register',
          method: 'post',
          baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
          data: {
            minortoken: state.getters.getUserData.MinorToken,
            majortoken: state.getters.getUserData.MajorToken,
            LoginName: payload.login,
            Email: payload.email,
            Password: payload.password,
          },
          transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,
        };

        return new Promise((resolve, reject) => {
          axios.request(axiosRequestOptions).then(
            (result) => {
              resolve(result);
            }
          ).catch(
            (error) => {
              console.log(error);
              this.$toast.show('Error');
            }
          );
        });            
      },
      activateClient(state, payload, resolve) {
        
        const axiosRequestOptions = {
          url: 'Client/Activation',
          method: 'post',
          baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
          data: {
            Code: payload.code,
            ActivationCode: payload.activationCode,
          },
          transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,
        };

        return new Promise((resolve, reject) => {
          axios.request(axiosRequestOptions).then(
            (result) => {
              resolve(result);
            }
          ).catch(
            (error) => {
              console.log(error);
              this.$toast.show('Error');
            }
          );
        });            
      },
      registrationDealer(state, payload, resolve) {
        
        const axiosRequestOptions = {
          url: 'Dealer/Register',
          method: 'post',
          baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
          data: {
            minortoken: state.getters.getUserData.MinorToken,
            MajorToken: state.getters.getUserData.MajorToken,
            LoginName: payload.login,
            Company: payload.company,
            Mobile: payload.mobile,
            Email: payload.email,
            Password: payload.password,
          },
          transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,
        };

        return new Promise((resolve, reject) => {
          axios.request(axiosRequestOptions).then(
            (result) => {
              resolve(result);
            }
          ).catch(
            (error) => {
              console.log(error);
              this.$toast.show('Error');
            }
          );
        });            
      },
      oldLogin (state, payload, resolve) {     
        //var API_DOMIAN1 = "http://newapi.quiktrak.co/QuikTrak/V1/";  
        //var urlLogin = API_DOMIAN1 + 'User/Auth?username=allblikes01&password=' + encodeURIComponent('888888') + '&appKey=4SSm4aQPNj6uI5NlWmGsGA&mobileToken=123&deviceToken=123&deviceType=android';
        var API_DOMIAN1 = "https://newapi.quiktrak.co/QuikRent/V1/";   
        var urlLogin = API_DOMIAN1 + 'Dealer/Login?loginname=allbikes&password=' + encodeURIComponent('888888') + '&appKey=4SSm4aQPNj6uI5NlWmGsGA&mobileToken=123&deviceToken=123&deviceType=android';
        
        
        const axiosRequestOptions1 = {
          url: urlLogin,
          method: 'post',
          baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
          data: {
            loginname: 'allbikes',
            password: encodeURIComponent('888888'),
          },
         transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,
        };
        
        return new Promise((resolve, reject) => {
        axios.request(axiosRequestOptions1).then(
          (result) => {  
            this.commit('setUserData', result);   
            this.dispatch('getOrderList'); 
            resolve();
          }).catch (e => {
            console.log('er1', e);
          });
        });
      },   
      login (state, payload, resolve) {     
       
        var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/em/v3/"; 
        var urlLogin = 'consumers/authenticate';

        const axiosRequestOptions = {
          url: urlLogin,
          method: 'post',
          baseURL: API_DOMIAN,
          data: {
            //loginname: 'allbikes',
            //password: encodeURIComponent('888888'),
          },
         transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],
          /*headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },*/
          timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,
        };
        
        return new Promise((resolve, reject) => {
        axios.request(axiosRequestOptions).then(
          (result) => {  
            //console.log('prelogin', result);
            this.commit('setUserData', result); 
            this.dispatch('getDictionaryList');  
            this.dispatch('getOrderList'); 
            resolve();
          }).catch (e => {
            console.log('er_prelogin', e);
          });
        });
      },     
      getVehicleList(state, payload){
        var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/qr/v3/";
        var urlGetAssets = "assets";

        let self = this;
        this.commit('clearVehicleList');  
          const axiosRequestOptions1 = {
            url: urlGetAssets,
            method: 'get',
            baseURL: API_DOMIAN,
            data: {
              //minortoken: state.getters.getReserveData.MinorToken,
              //majortoken: state.getters.getReserveData.MajorToken,
            },
            transformRequest: [function (data, headers) {
              var str = [];
              for (var p in data)
                if (data.hasOwnProperty(p) && data[p]) {
                  str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
                }
              return str.join("&");
            }],
            headers: {
              'Authorization': 'Bearer ' + state.getters.getUserData.ConsumerToken,
            },
            timeout: 25000,
            withCredentials: false,
            responseType: 'json', // default
            maxRedirects: 0,
          };
          
          axios.request(axiosRequestOptions1).then(
            (result) => {  
              //console.log('vehicles',result);
              let orderArray = result.data.rows;              
              let payloadData = {
                index: 0,
                value: orderArray.length
              };

              this.commit('setReady', payloadData);
              this.commit('setVehicleList', result); 
              /*orderArray.forEach(function(value, index){
                const axiosRequestOptions = {
                  url: 'Device/GetModel',
                  method: 'post',
                  baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
                  data: {
                    imei: value.Imei,
                    minortoken: state.getters.getReserveData.MinorToken,
                    majortoken: state.getters.getReserveData.MajorToken,
                  },
                  transformRequest: [function (data, headers) {
                    var str = [];
                    for (var p in data)
                      if (data.hasOwnProperty(p) && data[p]) {
                        str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
                      }
                    return str.join("&");
                  }],
                  headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                  },
                  timeout: 25000,
                  withCredentials: false,
                  responseType: 'json', // default
                  maxRedirects: 0,
                };      
                
                axios.request(axiosRequestOptions).then(
                  (result) => {
                    self.commit('setVehicleModel', result);                    
                  }
                ).catch(
                  (error) => {
                    console.log(error);
                  }
                );
              });*/
            }).catch (e => {
              console.log('er1', e);
            });
      },
      getOldVehicleList(state, payload){
        var API_DOMIAN1 = "https://newapi.quiktrak.co/QuikRent/V1/";   
        var urlGetList = API_DOMIAN1 + 'Device/GetList';  
        var urlGetModel = API_DOMIAN1 + 'Device/GetModel';
        let self = this;
        this.commit('clearVehicleList');  

          const axiosRequestOptions1 = {
            url: urlGetList,
            method: 'post',
            baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
            data: {
              minortoken: state.getters.getReserveData.MinorToken,
              majortoken: state.getters.getReserveData.MajorToken,
            },
            transformRequest: [function (data, headers) {
              var str = [];
              for (var p in data)
                if (data.hasOwnProperty(p) && data[p]) {
                  str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
                }
              return str.join("&");
            }],
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            timeout: 25000,
            withCredentials: false,
            responseType: 'json', // default
            maxRedirects: 0,
          };
          
          axios.request(axiosRequestOptions1).then(
            (result) => {  
              let orderArray = result.data;              
              let payloadData = {
                index: 0,
                value: orderArray.length
              };

              this.commit('setReady', payloadData);
              orderArray.forEach(function(value, index){
                const axiosRequestOptions = {
                  url: 'Device/GetModel',
                  method: 'post',
                  baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
                  data: {
                    imei: value.Imei,
                    minortoken: state.getters.getReserveData.MinorToken,
                    majortoken: state.getters.getReserveData.MajorToken,
                  },
                  transformRequest: [function (data, headers) {
                    var str = [];
                    for (var p in data)
                      if (data.hasOwnProperty(p) && data[p]) {
                        str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
                      }
                    return str.join("&");
                  }],
                  headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                  },
                  timeout: 25000,
                  withCredentials: false,
                  responseType: 'json', // default
                  maxRedirects: 0,
                };      
                
                axios.request(axiosRequestOptions).then(
                  (result) => {
                    self.commit('setVehicleModel', result);                    
                  }
                ).catch(
                  (error) => {
                    console.log(error);
                  }
                );
              });
            }).catch (e => {
              console.log('er1', e);
            });
      },
      createPosition(state, payload, resolve, reject){
          var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/em/v3/";   
          var urlCreatePlaces = API_DOMIAN + 'places/';
          
          const axiosRequestOptions = {
            url: urlCreatePlaces,
            method: 'post',
            baseURL: API_DOMIAN,
            data: payload,
            headers: {                
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
            },
          };
            
          return new Promise((resolve, reject) => {
            axios.request(axiosRequestOptions).then(
              (result) => {  
                resolve(result);
              }).catch (e => {
                reject(e);
              });
          });
      },      
      updatePosition(state, payload, resolve, reject){
        if(payload._id.length > 0){
          var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/em/v3/";   
          var urlUpdatePlaces = API_DOMIAN + 'places/' + payload._id;
          
          const axiosRequestOptions = {
            url: urlUpdatePlaces,
            method: 'put',
            baseURL: API_DOMIAN,
            data: payload,
            headers: {                
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
            },
          };
            
          return new Promise((resolve, reject) => {
            axios.request(axiosRequestOptions).then(
              (result) => {  
                resolve(result);
              }).catch (e => {
                reject(e);
              });
          });
        }
      },
      removePosition(state, payload, resolve, reject){
        if(payload._id.length > 0){
          var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/em/v3/";   
          var urlUpdatePlaces = API_DOMIAN + 'places/' + payload._id;
          
          const axiosRequestOptions = {
            url: urlUpdatePlaces,
            method: 'delete',
            baseURL: API_DOMIAN,
            data: payload,
            headers: {                
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
            },
          };
            
          return new Promise((resolve, reject) => {
            axios.request(axiosRequestOptions).then(
              (result) => {  
                resolve(result);
              }).catch (e => {
                reject(e);
              });
          });
        }
      },
      getPositionList(state, resolve){        
        var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/em/v3/";
        var urlGetLocations = "places";
        
        const axiosRequestOptions = {
          url: urlGetLocations,
          method: 'get',
          baseURL: API_DOMIAN,
          /*data: {
            //consumerToken: state.getters.getUserData.ConsumerToken
            //loginname: 'allbikes',
            //password: encodeURIComponent('888888'),
          },
         transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],*/
          headers: {
            //'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Bearer ' + state.getters.getUserData.ConsumerToken,
          },
         /* timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,*/
        };
        
        return new Promise((resolve, reject) => {
        axios.request(axiosRequestOptions).then(
          (result) => {  
            this.commit('setLocationList', result);
            resolve();
          }).catch (e => {
            console.log('er_prelogin', e);
          });
        });
      },  
      getOldPositionList(state, resolve){        
        var API_DOMIAN4 = "https://newapi.quiktrak.co/Quikloc8/V1/";
        var urlGetLocations = API_DOMIAN4 + "GeoGroup/GetList";

        var bodyFormData = new FormData();
        bodyFormData.set('MinorToken', state.getters.getUserData.MinorToken);
        bodyFormData.set('MajorToken', state.getters.getUserData.MajorToken);
        console.log('maj', state.getters.getUserData.MajorToken, 'min', state.getters.getUserData.MinorToken);
        return new Promise((resolve, reject) => {
          axios({
            method: 'post',
            url: urlGetLocations,
            data: bodyFormData,
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8'
            } 
          })
          .then(response => {
            console.log(response);
            this.commit('setLocationList', response);
            resolve();
          }).catch (e => {
            console.log('er1', e);
          });
        });
      },  
      getMarkerList(state, payload){
        
        state.markerList = [];
        var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/dm/v3/";   
        var urlGetPositions = API_DOMIAN + 'assets';
        let self = this;
          
          state.getters.getCarList.forEach(function(value, index){

            
            const axiosRequestOptions = {
              //5e78cf5e65cdfc275ba6fa76
              url: urlGetPositions + '?assets%5B%5D=' + value.value + '&features%5B%5D=position&sort=-1&limit=1',
              method: 'get',
              baseURL: API_DOMIAN,
              headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
                //'Content-Type': 'application/x-www-form-urlencoded',
                //'Authorization': 'Bearer ' + state.getters.getUserData.ConsumerToken,
              },
            };
            
            return new Promise((resolve, reject) => {
            axios.request(axiosRequestOptions).then(
              (result) => {  
                
                console.log('position', result);  
                self.commit('setMarkerList', result);
                resolve();
              }).catch (e => {
                //console.log('er_prelogin', e);
                
                self.$toast.show('Can\'t detect location');
              });
            });


          });
          //var bodyFormData = new FormData();
          //bodyFormData.set('codes', codes);

          
      }, 
      getOldMarkerList(state, payload){
        var API_DOMIAN1 = "http://newapi.quiktrak.co/QuikTrak/V1/";   
        var urlGetAssets = API_DOMIAN1 + 'Device/GetPosInfos2';

          let codes = '';
          state.getters.getCarList.forEach(function(value, index){
            codes += value.value;
            if(index < state.getters.getCarList.length-1){
              codes += ','; 
            }
          });
          var bodyFormData = new FormData();
          bodyFormData.set('codes', codes);

          axios({
            method: 'post',
            url: urlGetAssets + '?MinorToken=' + state.getters.getUserData.MinorToken + '&MajorToken=' + state.getters.getUserData.MajorToken,
            data: bodyFormData,
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8'
            } 
          })
          .then(response => {       
            this.commit('setMarkerList', response);
          }).catch (e => {
            console.log('er1', e);
          });
      }, 
      createDictionary(state, payload, resolve, reject){

        let dictionaryId = '';
        
        switch(payload.info.name){
          case 'allbikes:category':
            dictionaryId = state.getters.getDictionaryData.CategoryId;
          break;
          case 'allbikes:insurance':
            dictionaryId = state.getters.getDictionaryData.InsuranceId;
          break;
          case 'allbikes:extras':
            dictionaryId = state.getters.getDictionaryData.ExtrasId;
          break;
        }

        if(dictionaryId.length == 0){
          var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/em/v3/";   
          var urlUpdateDictionaries = API_DOMIAN + 'dictionaries/';
          
          const axiosRequestOptions = {
            url: urlUpdateDictionaries,
            method: 'post',
            baseURL: API_DOMIAN,
            data: payload,
            headers: {                
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
            },
          };
            
          return new Promise((resolve, reject) => {
            axios.request(axiosRequestOptions).then(
              (result) => {  
                resolve(result);
              }).catch (e => {
                reject(e);
              });
          });
        }else{
          let e = {};                  
          e.response = {};
          e.response.data = {};
          e.response.data.message = 'Error';
          return e;
        }
      },
      updateDictionary(state, payload, resolve, reject){
        let dictionaryId = '';
        
        switch(payload.info.name){
          case 'allbikes:category':
            dictionaryId = state.getters.getDictionaryData.CategoryId;
          break;
          case 'allbikes:insurance':
            dictionaryId = state.getters.getDictionaryData.InsuranceId;
          break;
          case 'allbikes:extras':
            dictionaryId = state.getters.getDictionaryData.ExtrasId;
          break;
        }

        if(dictionaryId.length > 0){
          var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/em/v3/";   
          var urlUpdateDictionaries = API_DOMIAN + 'dictionaries/' + dictionaryId;
          
          const axiosRequestOptions = {
            url: urlUpdateDictionaries,
            method: 'put',
            baseURL: API_DOMIAN,
            data: payload,
            headers: {                
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
            },
          };
            
          return new Promise((resolve, reject) => {
            axios.request(axiosRequestOptions).then(
              (result) => {  
                resolve(result);
              }).catch (e => {
                reject(e);
              });
          });
        }else{
          let e = {};                  
          e.response = {};
          e.response.data = {};
          e.response.data.message = 'Options are not exist';
          return e;
        }
      },
      getDictionaryList(state, payload){
        var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/em/v3/";   
        var urlGetDictionaries = API_DOMIAN + 'dictionaries';

            const axiosRequestOptions = {
              url: urlGetDictionaries,
              method: 'get',
              baseURL: API_DOMIAN,
              data: {
              },
              headers: {
                'Authorization': 'Bearer ' + state.getters.getUserData.ConsumerToken,
              },
            };
              
            axios.request(axiosRequestOptions).then(
              (result) => {  
                //console.log('dictionaries', result);
                this.commit('setDictionaryList', result);
          }).catch (e => {
            console.log('er1', e);
          });
      },
      getOrderList(state, payload){
        var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/qr/v3/";   
        var urlGetOrders = API_DOMIAN + 'bookings';

        let self = this;
        
        this.commit('clearOrderList');           
          
            const axiosRequestOptions = {
              url: urlGetOrders,
              method: 'get',
              baseURL: API_DOMIAN,
              data: {
              },
              headers: {
                'Authorization': 'Bearer ' + state.getters.getUserData.ConsumerToken,
              },
            };
  
            
            axios.request(axiosRequestOptions).then(
              (result) => {  
                //console.log('bookings', result);
                let orderArray = result.data.rows;              
                let payloadData = {
                  index: 1,
                  value: orderArray.length
                };
  
                this.commit('setReady', payloadData);
                this.commit('setOrderModel', result);
                this.commit('setRentalHistory', result);
          }).catch (e => {
            console.log('er1', e);
          });
      },
      updateProfileDealer(state, payload, resolve){         
        var payObj = payload;
        payObj.minortoken = state.getters.getUserData.MinorToken;
        payObj.majortoken = state.getters.getUserData.MajorToken;
        
        var API_DOMIAN1 = "http://newapi.quiktrak.co/QuikRent/V1/";   
        //var urlUpdateVehicle = API_DOMIAN1 + 'Device/Edit?MinorToken=' + state.getters.getUserData.MinorToken +  '&Code=' + payload.id + '&name=' + payload.title + '&attr1=' + payload.make + '&attr2=' + payload.model + '&attr3=' + payload.color + '&attr4=' + payload.year + '&tag=' + payload.tag +'&icon=' + payload.photo + '&initMileage=' + payload.mileage +'&initAccHours=' + payload.accHours +'&speedUnit=KPH';
        
          
          const axiosRequestOptions = {
            url: 'Dealer/Edit',
            method: 'post',
            baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
            data: payObj,
            transformRequest: [function (data, headers) {
              var str = [];
              for (var p in data)
                if (data.hasOwnProperty(p) && data[p]) {
                  str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
                }
              return str.join("&");
            }],
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            timeout: 25000,
            withCredentials: false,
            responseType: 'json', // default
            maxRedirects: 0,
          };

          return new Promise((resolve, reject) => {
            axios.request(axiosRequestOptions).then(
              (result) => {
                resolve(result);
              }
            ).catch(
              (error) => {
                console.log(error);
                this.$toast.show('Error');
              }
            );
          });      
      },
      updateOrder(state, payload, resolve){         
        var payObj = payload;
        payObj.minortoken = state.getters.getUserData.MinorToken;
        payObj.majortoken = state.getters.getUserData.MajorToken;
        
        var API_DOMIAN1 = "http://newapi.quiktrak.co/QuikRent/V1/";   
        //var urlUpdateVehicle = API_DOMIAN1 + 'Device/Edit?MinorToken=' + state.getters.getUserData.MinorToken +  '&Code=' + payload.id + '&name=' + payload.title + '&attr1=' + payload.make + '&attr2=' + payload.model + '&attr3=' + payload.color + '&attr4=' + payload.year + '&tag=' + payload.tag +'&icon=' + payload.photo + '&initMileage=' + payload.mileage +'&initAccHours=' + payload.accHours +'&speedUnit=KPH';
        
          
          const axiosRequestOptions = {
            url: 'OrderForm/Edit',
            method: 'post',
            baseURL: 'https://newapi.quiktrak.co/QuikRent/V1/',
            data: payObj,
            transformRequest: [function (data, headers) {
              var str = [];
              for (var p in data)
                if (data.hasOwnProperty(p) && data[p]) {
                  str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
                }
              return str.join("&");
            }],
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            timeout: 25000,
            withCredentials: false,
            responseType: 'json', // default
            maxRedirects: 0,
          };

          return new Promise((resolve, reject) => {
            axios.request(axiosRequestOptions).then(
              (result) => {
                resolve(result);
              }
            ).catch(
              (error) => {
                console.log(error);
                this.$toast.show('Error');
              }
            );
          });      
      },
      async uploadPhoto(state, payload){          
        var urlUploadPhoto = "http://upload.quiktrak.co/image/Upload";   

        var bodyFormData = new FormData();
        bodyFormData.set('id', payload.id);
        bodyFormData.set('data', payload.photo);

        await axios({
          method: 'post',
          url: urlUploadPhoto,
          data: bodyFormData,
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8'
          } 
        })
        .then(response => { 
          this.commit('setTempPhoto', response);
        }).catch (e => {
          console.log('er1', e);
        });
      },      
      addVehicle(state, payload, resolve){         
        
        var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/qr/v3/";
        var urlCreateAsset = "assets";
                  
          const axiosRequestOptions = {
            url: urlCreateAsset,
            method: 'post',
            baseURL: API_DOMIAN,
            data: payload,
            /*transformRequest: [function (data, headers) {
              var str = [];
              for (var p in data)
                if (data.hasOwnProperty(p) && data[p]) {
                  str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
                }
              return str.join("&");
            }],*/
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
            },
            /*timeout: 25000,
            withCredentials: false,
            responseType: 'json', // default
            maxRedirects: 0,*/
          };

          return new Promise((resolve, reject) => {
            axios.request(axiosRequestOptions).then(
              (result) => {
                resolve(result);
              }
            ).catch(
              (error) => {
                console.log(error);
                this.$toast.show('Error');
              }
            );
          });      
      },
      deleteVehicle(state, payload, resolve){ 
        var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/qr/v3/";
        var urlCreateAsset = "assets/" + payload._id;
        if(payload._id.length > 0){
        const axiosRequestOptions = {
          url: urlCreateAsset,
          method: 'delete',
          baseURL: API_DOMIAN,
          data: payload,
          /*transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],*/
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
          },
          /*timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,*/
        };

        return new Promise((resolve, reject) => {
              axios.request(axiosRequestOptions).then(
                (result) => {
                  resolve(result);
                }
              ).catch(
                (error) => {
                  console.log(error);
                  if (error.response) {
                    this.$toast.show(error.response.data.message);   
                  }else{
                    this.$toast.show('Error');
                  }
                }
              );
            });   
          } else{
            this.$toast.show('Error');
          }  
        },
      updateVehicle(state, payload, resolve){ 
        var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/qr/v3/";
        var urlCreateAsset = "assets/" + payload._id;
                
        const axiosRequestOptions = {
          url: urlCreateAsset,
          method: 'put',
          baseURL: API_DOMIAN,
          data: payload,
          /*transformRequest: [function (data, headers) {
            var str = [];
            for (var p in data)
              if (data.hasOwnProperty(p) && data[p]) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
              }
            return str.join("&");
          }],*/
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
          },
          /*timeout: 25000,
          withCredentials: false,
          responseType: 'json', // default
          maxRedirects: 0,*/
        };

        return new Promise((resolve, reject) => {
              axios.request(axiosRequestOptions).then(
                (result) => {
                  resolve(result);
                }
              ).catch(
                (error) => {
                  console.log(error);
                  if (error.response) {
                    this.$toast.show(error.response.data.message);   
                  }else{
                    this.$toast.show('Error');
                  }
                }
              );
            });      
        },
        async uploadPhoto(state, payload){          
          var urlUploadPhoto = "http://upload.quiktrak.co/image/Upload";   

          var bodyFormData = new FormData();
          bodyFormData.set('id', payload.id);
          bodyFormData.set('data', payload.photo);

          await axios({
            method: 'post',
            url: urlUploadPhoto,
            data: bodyFormData,
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8'
            } 
          })
          .then(response => { 
            this.commit('setTempPhoto', response);
          }).catch (e => {
            console.log('er1', e);
          });
        },
        sendAdditionalDetails(state, payload, resolve) {
                    
          /*var payObj = payload;
          payObj.minortoken = state.getters.getUserData.MinorToken;
          payObj.majortoken = state.getters.getUserData.MajorToken;*/
          var API_DOMIAN = "https://m2mdata03.sinopacific.com.ua/qr/v3/";
          var urlCreateBookings = "bookings";
                  
          const axiosRequestOptions = {
            url: urlCreateBookings,
            method: 'post',
            baseURL: API_DOMIAN,
            data: payload,
            /*transformRequest: [function (data, headers) {
              var str = [];
              for (var p in data)
                if (data.hasOwnProperty(p) && data[p]) {
                  str.push(encodeURIComponent(p) + "=" + encodeURIComponent(data[p]));
                }
              return str.join("&");
            }],*/
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + state.getters.getUserData.MajorToken,
            },
            /*timeout: 25000,
            withCredentials: false,
            responseType: 'json', // default
            maxRedirects: 0,*/
          };

          return new Promise((resolve, reject) => {            
            axios.request(axiosRequestOptions).then(
              (result) => {
                resolve(result);
              }
            ).catch(
              (error) => {
                console.log(error);
              }
            );
          });
          
        },  
    }
  })
}

export default createStore