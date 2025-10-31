<template>
    <div>
        <div class="category-column mb-20">
            <div>
                <b-modal hide-footer ref="modal-center" id="modal-center" class="modal-center regular font-14" centered title="Profile photo">
                    <div id="app" style="padding-bottom: 30px">                                        
                        <div style="width: 100%; height:300px;  display: inline-block;">
                            <vue-cropper
                                ref='cropper'
                                :guides="true"
                                :view-mode="2"
                                drag-mode="crop"
                                :auto-crop-area="0.5"
                                :min-container-width="200"
                                :min-container-height="200"
                                :max-container-width="200"
                                :max-container-height="200"
                                :background="true"
                                :rotatable="true"
                                :src="imgSrc"
                                :aspect-ratio="1/1"
                                alt="Source Image"
                                :img-style="{ 'width': '100%', 'height': '300px' }">
                            </vue-cropper>
                        </div>                    
                        <b-container>
                            <b-row>
                                <b-col class="last-col medium pt-15">
                                    <b-button               
                                        class="btn-submit btn-red uppercase" 
                                        @click="rotate" v-if="imgSrc != ''">
                                        Rotate
                                    </b-button>
                                </b-col>
                                <b-col class="last-col medium pt-15">
                                    <b-button               
                                        class="btn-submit btn-red uppercase" 
                                        @click="cropImage" v-if="imgSrc != ''">
                                        Crop
                                    </b-button>
                                </b-col>
                            </b-row>
                        </b-container>
                    </div>
                </b-modal>
            </div>                
            <div class="column-header">
                <span class="font-14 white medium">Rental Info</span>                    
            </div>   
            <div class="font-14 black pb-1 animated fadeIn delay-0.3s">            
                <b-form @submit="onSubmit">
                <b-container class="p-10 bv-example-row w-100 my-20">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-10 car-image">
                            <div>                            
                                <div @mouseover="photoTransparent=true" @mouseout="photoTransparent=false" >
                                    <image-uploader
                                        :preview="false"
                                        :className="['fileinput', { 'fileinput--loaded': hasImage }]"
                                        capture="environment"
                                        :debug="1"
                                        doNotResize="gif"
                                        :autoRotate="true"
                                        outputFormat="verbose"
                                        @input="setImage"
                                    >
                                        <label for="fileInput" class="upload-label animated delay-0.1s" slot="upload-label">
                                            <img class="car-img upload-transparent cursor-pointer" src="/images/icon_photo.png" 
                                            :style="photoTransparent ? 'display:block' : 'display:none'" 
                                            :class="photoTransparent ? 'fadeIn' : 'fadeOut'"/>                          
                                            <img class="car-img" :src="cropImg?cropImg:/^IMEI_/i.test(car.photo)?'http://upload.quiktrak.co/Attachment/images/'+car.photo:'/images/icon_photo.png'" alt="">                           
                                            <span class="upload-caption">{{
                                                hasImage ? "" : ""
                                            }}</span>
                                        </label>
                                    </image-uploader>
                                </div>                            
                            </div>
                            <div class="car-pay medium white font-14">
                                $ {{car.price}}/day
                            </div>
                        </b-col>
                        <b-col class="p-10 align-right">
                            <b-container class="bv-example-row p-0 pb-15 mb-10 w-100 bottom-line">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-0">                                                
                                        <h6 class="car-name mb-0">
                                            {{car.title}}
                                        </h6>
                                        <span class="font-14 grey medium"></span>                                             
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="bv-example-row p-0 w-100">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-0">   
                                        <p class="font-14 black medium">{{car.desc}}</p>
                                    </b-col>
                                </b-row>
                            </b-container>
                        </b-col>
                    </b-row>
                </b-container>
                <b-container class="p-0 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="py-10 px-20 bg-grey">
                            <span class="font-14 black medium">Vehicle Details</span>
                        </b-col>
                    </b-row>
                </b-container>
                <b-container class="p-10 py-3 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Car Name</label>                        
                                <div class="input-field">
                                    <b-form-input 
                                        class="font-14 black medium"
                                        type="text"
                                        v-model="setTitle"
                                        :state="validationTitle"
                                        placeholder="">
                                    </b-form-input>
                                    <b-form-invalid-feedback :state="validationTitle">                                        
                                        Max length is 200 characters and min is 1.
                                    </b-form-invalid-feedback>
                                </div>                        
                            </div>
                        </b-col>
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Registration No</label>                        
                                <div class="input-field">
                                    <b-form-input 
                                        class="font-14 black medium"
                                        type="text"
                                        v-model="setTag"
                                        :state="validationTag"
                                        placeholder="">
                                    </b-form-input>
                                    <b-form-invalid-feedback :state="validationTag">
                                        Max length is 200 characters and min is 1.
                                    </b-form-invalid-feedback>
                                </div>                        
                            </div>
                        </b-col>
                    </b-row>
                </b-container>
                <b-container class="p-10 pb-3 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Body Type</label>
                                <v-select 
                                class="medium w-100"
                                placeholder="" 
                                :options="$store.state.bodyTypeList"
                                v-model="setBodyType"
                                >
                                </v-select>
                            </div>
                        </b-col>
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Fuel Type</label>
                                <v-select 
                                class="medium w-100"
                                placeholder="" 
                                :options="$store.state.fuelTypeList"
                                v-model="setFuelType"
                                >
                                </v-select>
                            </div>
                        </b-col>
                    </b-row>
                </b-container>
                <b-container class="p-10 pb-3 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Engine No</label>                        
                                <div class="input-field">
                                    <b-form-input 
                                        class="font-14 black medium"
                                        type="text"
                                        v-model="setEngineNo"
                                        :state="validationEngineNo"
                                        placeholder="">
                                    </b-form-input>
                                    <b-form-invalid-feedback :state="validationEngineNo">                                        
                                        Max length is 200 characters and min is 1.
                                    </b-form-invalid-feedback>
                                </div>                        
                            </div>
                        </b-col>
                        <!--<b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Key No</label>                        
                                <div class="input-field">
                                    <b-form-input 
                                        class="font-14 black medium"
                                        type="text"
                                        v-model="setKeyNo"
                                        :state="validationKeyNo"
                                        placeholder="">
                                    </b-form-input>
                                    <b-form-invalid-feedback :state="validationKeyNo">
                                        Max length is 200 characters and min is 1.
                                    </b-form-invalid-feedback>
                                </div>                        
                            </div>
                        </b-col>-->
                    </b-row>
                </b-container>
                <b-container class="p-10 pb-3 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Color</label>                        
                                <div class="input-field">
                                    <b-form-input 
                                        class="font-14 black medium"
                                        type="text"
                                        :state="validationColor"
                                        v-model="setColor"
                                        placeholder="">
                                    </b-form-input>
                                    <b-form-invalid-feedback :state="validationColor">
                                        Max length is 200 characters and min is 1.
                                    </b-form-invalid-feedback>
                                </div>                        
                            </div>
                        </b-col>
                        <b-col class="p-10">                 
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Year</label>                        
                                <div class="input-field">
                                    <b-form-input 
                                        class="font-14 black medium"
                                        type="text"
                                        v-model="setYear"
                                        :state="validationYear"
                                        placeholder="">
                                    </b-form-input>
                                    <b-form-invalid-feedback :state="validationYear">
                                        Max length is 200 characters and min is 1.
                                    </b-form-invalid-feedback>
                                </div>                        
                            </div>             
                        </b-col>
                    </b-row>
                </b-container>                
                <b-container class="p-10 pb-3 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Mileage</label>                        
                                <div class="input-field">
                                    <b-form-input 
                                        class="font-14 black medium"
                                        type="text"
                                        v-model="setMileage" 
                                        :state="validationMileage"
                                        placeholder="">
                                    </b-form-input>
                                    <b-form-invalid-feedback :state="validationMileage">
                                        Numbers are required.
                                    </b-form-invalid-feedback>
                                </div>                        
                            </div>
                        </b-col>                   
                        <b-col class="p-10">         
                                 
                        </b-col>
                    </b-row>
                </b-container>
                <b-container class="p-0 pt-3 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="py-10 px-20 bg-grey">
                            <span class="font-14 black medium">Additional Details</span>
                        </b-col>
                    </b-row>
                </b-container>
                
                <b-container class="p-10 py-3 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="places" class="font-12 grey regular">Places</label>
                                <v-select 
                                class="medium w-100"
                                placeholder="" 
                                :options="$store.state.placesCountList"
                                v-model="setPlaces"
                                >
                                </v-select>
                            </div>
                        </b-col>
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Engine</label>                        
                                <div class="input-field">
                                    <b-form-input 
                                        class="font-14 black medium"
                                        type="text"
                                        v-model="setEngine"
                                        :state="validationEngine"
                                        placeholder="">
                                    </b-form-input>
                                    <b-form-invalid-feedback :state="validationEngine">
                                        Max length is 200 characters and min is 1.
                                    </b-form-invalid-feedback>
                                </div>                        
                            </div>    
                        </b-col>
                    </b-row>
                </b-container>
                <b-container class="p-10 pb-3 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Drive Unit</label>
                                <v-select 
                                class="medium w-100"
                                placeholder="" 
                                :options="$store.state.driveUnitList"
                                v-model="setDriveUnit"
                                >
                                </v-select>
                            </div>
                        </b-col>
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Air Conditioning</label>
                                <v-select 
                                class="medium w-100"
                                placeholder="" 
                                :options="$store.state.airConditioningList"
                                v-model="setAirConditioning"
                                >
                                </v-select>
                            </div>
                        </b-col>
                    </b-row>
                </b-container>                   
                <b-container class="p-10 pb-3 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Fuel Consumption</label>                        
                                <div class="input-field">
                                    <b-form-input 
                                        class="font-14 black medium"
                                        type="text"
                                        v-model="setFuelConsumption"
                                        :state="validationFuelConsumption"
                                        placeholder="">
                                    </b-form-input>
                                    <b-form-invalid-feedback :state="validationFuelConsumption">
                                        Max length is 200 characters and min is 1.
                                    </b-form-invalid-feedback>
                                </div>                        
                            </div> 
                        </b-col>
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Transmission</label>
                                <v-select 
                                class="medium w-100"
                                placeholder="" 
                                :options="$store.state.transmissionList"
                                v-model="setTransmission"
                                >
                                </v-select>
                            </div>
                        </b-col>
                    </b-row>
                </b-container>               
                
                <b-container class="p-0 pt-3 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="py-10 px-20 bg-grey">
                            <span class="font-14 black medium">Rental Information</span>
                        </b-col>
                    </b-row>
                </b-container>

                <b-container class="p-10 py-3 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="places" class="font-12 grey regular">Category Type</label>
                                <v-select 
                                class="medium w-100"
                                placeholder="" 
                                :options="$store.state.categoryTypeList"
                                v-model="setCategoryType"
                                >
                                </v-select>
                            </div>
                        </b-col>
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="places" class="font-12 grey regular">Pickup Location</label>
                                <v-select 
                                class="medium w-100"
                                placeholder="" 
                                :options="$store.state.locationList"
                                v-model="setPickupLocation"
                                >
                                </v-select>
                            </div><!--<div class="select-field w-100">
                                <div class="select-field w-100">
                                    <label for="pickup-location" class="font-12 grey regular">Pickup Location</label>
                                    <v-select 
                                    class="medium w-100"
                                    placeholder="" 
                                    :options="$store.state.locationList"
                                    v-model="setPickupLocation"
                                    >
                                    </v-select>
                                </div>                       
                            </div>    --> 
                        </b-col>
                    </b-row>
                </b-container>
                <b-container class="p-10 bv-example-row w-100">
                    <b-row class="align-left justify-content-md-center w-100">
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="places" class="font-12 grey regular">Minimum Age</label>
                                <v-select 
                                class="medium w-100"
                                placeholder="" 
                                :options="$store.state.minimumAgeList"
                                v-model="setMinimumAge"
                                >
                                </v-select>
                            </div>                   
                        </b-col>
                        <b-col class="p-10">
                            <div class="select-field w-100">
                                <label for="pickup-location" class="font-12 grey regular">Price per day ($)</label>                        
                                <div class="input-field">
                                    <b-form-input 
                                        class="font-14 black medium"
                                        type="text"
                                        :state="validationPrice"
                                        v-model="setPrice"
                                        placeholder="">
                                    </b-form-input>
                                    <b-form-invalid-feedback :state="validationPrice">
                                        Numbers are required.
                                    </b-form-invalid-feedback>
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
                            <b-container class="p-0 bv-example-row double-buttons">
                                    <b-row class="align-left justify-content-md-center ">
                                        <b-col class="pr-0 mb-10 align-right btn-left ">
                                           <b-button 
                                                class="btn-submit btn-black uppercase medium font-14 remove-button" 
                                                type="button"
                                                @click="removeAsset()"
                                                >
                                                Remove
                                            </b-button> 
                                        </b-col>
                                        <b-col class="pr-0 mb-10 align-right">
                                            <b-button 
                                                :disabled="!validated"
                                                class="btn-submit btn-red uppercase medium font-14" 
                                                type="submit"
                                                >
                                                Save
                                            </b-button>  
                                        </b-col>
                                    </b-row>
                                </b-container>
                                       
                        </b-col>
                    </b-row>
                </b-container>
                </b-form>
            </div> 
        </div>
    </div>
</template>

<script>

import Vue from 'vue'
import ImageUploader from 'vue-image-upload-resize'
import VueCropper from 'vue-cropperjs';
Vue.use(ImageUploader);

export default {
    components: {
      VueCropper,
    },
    data() {
        return {
            imgSrc: '',
            cropImg: '',
            msg: "Vue Image Upload and Resize Demo",
            photoTransparent: false,
            hasImage: false,
            image: null,
            cropper: null,
            form: {                
                title: this.$props.car.title?this.$props.car.title:'',
                vehicleId: `${this.$props.car.value}`,
                imei: this.$props.car.imei?this.$props.car.imei:'',
                tag: this.$props.car.tag?this.$props.car.tag:'',
                tags: {value:"0", label:""},
                engineNo: this.$props.car.engineNo?this.$props.car.engineNo:'',
                engine: this.$props.car.engine?this.$props.car.engine:0,
                fuel: this.$props.car.fuel?this.$props.car.fuel:'',
                //keyNo: this.$props.car.keyNo?this.$props.car.keyNo:'',
                mileage: (+this.$props.car.mileage).toFixed(2),
                bodyType: {value:"0", label:""},
                fuelType: {value:"0", label:""},
                places: {value:"0", label:""},
                drive: {value:"0", label:""},
                air: {value:"0", label:""},                
                transmission: {value:"0", label:""},  
                location: {value:"", label:""},  
                age: {value:"0", label:""},
                color: this.$props.car.color?this.$props.car.color:'',
                year: this.$props.car.year?this.$props.car.year:'',
                price: (+this.$props.car.price).toFixed(2),
            },
            /*links: [
                {
                    text: 'Vehicles',
                    to: {pager: 'search'}
                },
                {
                    text: this.$props.car.title,
                    active: true
                }
            ]*/
        }
    },    
    props: ['car', 'currentPage', 'extras', 'insurance'],
    /*watch: {
        extras: function(val) {
            console.log('saveforex',val);
        },
    },*/
    methods: {
        /*toVehicles(){
            this.$emit('page', 'search')
        },*/
        setImage: function(output) {
            this.hasImage = true;
            this.image = output;
            this.imgSrc = output.dataUrl;
            
            this.$refs.cropper.replace(output.dataUrl);
            this.$refs['modal-center'].show();
        },
        onSubmit(evt) {
            evt.preventDefault();

            let _id = this.form.vehicleId;
            let info = {
                airConditioning: this.form.air.value,
                bodyType: this.form.bodyType.value,
                color: this.form.color,
                description: '',
                drive: this.form.drive.value, // привод
                engineCapacity: this.form.engine,
                engineNo: this.form.engineNo,
                fuelConsumption: this.form.fuel,
                fuelType: this.form.fuelType.value,
                make: '',
                model: '',
                name: this.form.title,
                pictures: [this.$store.getters.getTempPhoto],
                places: this.form.places.value,
                registration: this.form.tag,
                stockNumber: '',
                transmission: this.form.transmission.value, // коробка передач
                year: this.form.year,
            };

            let settings = {
                businessExpence: '',
                group: '',
                initialMileage: this.form.mileage,
                initialRuntime: '',
                offroadTaxCreditValue: '',
                overspeedValue: '',
                unitSpeed: this.form.drive.value,
                categoryType: this.form.tags.value,
                pickupLocation: this.form.location.value,
                pricePerDay: this.form.price,
                optionalExtras: this.$props.extras,
                insuranceOptions: this.$props.insurance,
            };

            let tags = [this.form.tags.value];

            let data = {
                _id,
                info,
                settings,
                tags
            }
            console.log('submit-edit-asset', data);

            this.$store.dispatch('updateVehicle', data).then(response => {  
                this.$toast.show('Successfuly updated');
                this.$emit('update');    
                /*if(response.data.MajorCode == '000'){      
                    this.$toast.show('Successfuly updated');
                    this.$emit('update');
                    //this.$store.commit('setVehicleDetiles', payload);
                }else{
                    this.$toast.error('Incorrect send data');
                }*/              
                }, error => {
                    console.log('Something wrong...');
                });    
                          
        },           
        cropImage() {
            this.cropImg = this.$refs.cropper.getCroppedCanvas().toDataURL();
            this.$refs['modal-center'].hide();
            var data = {
                id: 'IMEI_' + this.form.imei,
                photo: this.cropImg,
            }
            this.$store.dispatch('uploadPhoto', data);
        },
        rotate() {
            this.$refs.cropper.rotate(90);
        },      
        removeAsset(){
            let _id = this.form.vehicleId;           
            let data = {
                _id,
            }
            this.$store.dispatch('deleteVehicle', data).then(response => {  
                this.$toast.show('Successfuly removed');
                this.$emit('update');              
            }, error => {
                console.log('Something wrong...');
            });   
            
        }
    },    
    computed: {
        validated() {
            return this.validationEngine && this.validationFuelConsumption  && this.validationEngineNo && this.validationTitle && this.validationTag && this.validationMileage && this.validationColor && this.validationYear && this.validationPrice
        },
        validationTitle(){
            return this.form.title.length > 0 && this.form.title.length < 200
        },
        validationTag(){
            return this.form.tag.length > 0 && this.form.tag.length < 200
        },
        validationMileage(){
            return this.form.mileage.length > 0 && !isNaN(this.form.mileage) && this.form.mileage.length < 200
        },
        validationColor(){
            return this.form.color.length > 0 && this.form.color.length < 200
        },
        validationFuelConsumption(){
            return this.form.fuel.length > 0 && this.form.fuel.length < 200
        },        
        validationEngine(){
            return this.form.engine.toString(10).length > 0 && this.form.engine.toString(10).length < 200
        },
        validationYear(){
            return this.form.year.length > 0 && this.form.year.length < 200
        },
        validationEngineNo(){
            return this.form.engineNo.length > 0 && this.form.engineNo.length < 200
        },
        /*validationKeyNo(){
            return this.form.keyNo.length > 0 && this.form.keyNo.length < 200
        },*/
        validationPrice(){
            return this.form.price.length >0 && !isNaN(this.form.price) && this.form.price.length < 200
        },
        setTitle: {
            get: function () {
                return this.form.title
            },
            set: function (newValue) {
                this.form.title = newValue;
            }
        },        
        setEngine: {
            get: function () {
                return this.form.engine
            },
            set: function (newValue) {
                this.form.engine = newValue;
            }
        },      
        setFuelConsumption: {
            get: function () {
                return this.form.fuel
            },
            set: function (newValue) {
                this.form.fuel = newValue;
            }
        },      
        setTag: {
            get: function () {
                return this.form.tag
            },
            set: function (newValue) {
                this.form.tag = newValue;
            }
        },                 
        setPlaces: {
            get: function () {
                return this.form.places
            },
            set: function (newValue) {
                this.form.places = newValue;
            }
        },                  
        setDriveUnit: {
            get: function () {
                return this.form.drive
            },
            set: function (newValue) {
                this.form.drive = newValue;
            }
        },                
        setAirConditioning: {
            get: function () {
                return this.form.air
            },
            set: function (newValue) {
                this.form.air = newValue;
            }
        },                
        setTransmission: {
            get: function () {
                return this.form.transmission
            },
            set: function (newValue) {
                this.form.transmission = newValue;
            }
        },      
        setEngineNo: {
            get: function () {
                return this.form.engineNo
            },
            set: function (newValue) {
                this.form.engineNo = newValue;
            }
        },         
        /*setKeyNo: {
            get: function () {
                return this.form.keyNo
            },
            set: function (newValue) {
                this.form.keyNo = newValue;
            }
        },  */      
        setMileage: {
            get: function () {
                return this.form.mileage
            },
            set: function (newValue) {
                this.form.mileage = newValue;
            }
        },  
        setBodyType: {
            get: function () {
                return this.form.bodyType
            },
            set: function (newValue) {
                this.form.bodyType = newValue;
            }
        },        
        setFuelType: {
            get: function () {
                return this.form.fuelType
            },
            set: function (newValue) {
                this.form.fuelType = newValue;
            }
        },
        setColor: {
            get: function () {
                return this.form.color
            },
            set: function (newValue) {
                this.form.color = newValue;
            }
        },
        setCategoryType: {
            get: function () {
                return this.form.tags
            },
            set: function (newValue) {
                this.form.tags = newValue;
            }
        },
        setYear: {
            get: function () {
                return this.form.year
            },
            set: function (newValue) {
                this.form.year = newValue;
            }
        },
        setPrice: {
            get: function () {
                return this.form.price
            },
            set: function (newValue) {
                this.form.price = newValue;
            }
        },
        setPickupLocation: {
            get: function () {
                return this.form.location
            },
            set: function (newValue) {
                this.form.location = newValue;
            }
        },
        setMinimumAge: {
            get: function () {
                return this.form.age
            },
            set: function (newValue) {
                this.form.age = newValue;
            }
        },
    },
    created(){
        let bodyTypeValue = this.$props.car.bodyType?this.$props.car.bodyType:'0';
        let bodyTypeIndex = this.$store.state.bodyTypeList.findIndex(item => item.value === bodyTypeValue);
        if(bodyTypeIndex != -1){
            this.form.bodyType = {
                value: bodyTypeValue,
                label: this.$store.state.bodyTypeList[bodyTypeIndex].label
            }
        }
        
        let fuelTypeValue = this.$props.car.fuelType?this.$props.car.fuelType:'0';
        let fuelTypeIndex = this.$store.state.fuelTypeList.findIndex(item => item.value === fuelTypeValue);
        if(fuelTypeIndex != -1){
            this.form.fuelType = {
                value: fuelTypeValue,
                label: this.$store.state.fuelTypeList[fuelTypeIndex].label
            }
        }

        let placesValue = this.$props.car.places?this.$props.car.places:'0';
        let placesLabel = this.$store.state.placesCountList.find(item => item.value === placesValue).label;
        this.form.places = {
            value: placesValue,
            label: placesLabel
        }
        
        let driveValue = this.$props.car.drive?this.$props.car.drive:'0';
        let driveLabel = this.$store.state.driveUnitList.find(item => item.value === driveValue).label;
        this.form.drive = {
            value: driveValue,
            label: driveLabel
        }

        let airValue = this.$props.car.air?this.$props.car.air:'0';
        let airLabel = this.$store.state.airConditioningList.find(item => item.value === airValue).label;
        this.form.air = {
            value: airValue,
            label: airLabel
        }
        
        let transmissionValue = this.$props.car.transmission?this.$props.car.transmission:'0';
        let transmissionLabel = this.$store.state.transmissionList.find(item => item.value === transmissionValue).label;
        this.form.transmission = {
            value: transmissionValue,
            label: transmissionLabel
        }
        
        let ageValue = this.$props.car.age?this.$props.car.age:'0';
        let ageLabel = this.$store.state.minimumAgeList.find(item => item.value === ageValue).label;
        this.form.age = {
            value: ageValue,
            label: ageLabel
        }

        let locationValue = this.$props.car.location;
        let locationIndex = this.$store.state.locationList.findIndex(item => item.value === locationValue);
        if(locationIndex != -1){
            this.form.location = {
                value: locationValue,
                label: this.$store.state.locationList[locationIndex].label
            }
        }

        let tagsValue = this.$props.car.tags;
        if(tagsValue>0){
            let tagsLabel = this.$store.state.categoryTypeList.find(item => item.value === tagsValue).label;
            this.form.tags = {
                value: tagsValue,
                label: tagsLabel
            }
        }
    }
}
</script>

<style>

#fileInput {
    display: none;
}

.upload-label{
    margin-bottom: 0 !important;
}

.upload-caption {
    position: absolute;
}

.upload-transparent {
    position: absolute;
    opacity: 0.8;
}

</style>
