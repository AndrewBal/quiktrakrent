<template>
    <div>
        <b-modal size="md" :place="getPlace" hide-footer ref="modal-place-edit" id="modal-place-edit" class="modal-center regular font-14" centered title="Edit place">
            <div class="modal-container">      
                <b-form @submit="onSubmitEditPlace">
                    <div class="select-field w-100 mt-10">
                        <label for="pickup-location" class="font-12 grey regular">Name</label>                        
                        <div class="input-field">
                            <b-form-input 
                                class="font-14 black medium"
                                type="text"
                                placeholder="Enter place name"                            
                                :state="validationEditPlaceName"
                                @input="startFormingEditPlaceName"
                                v-model="setEditPlaceName">
                            </b-form-input>
                            <b-form-invalid-feedback :state="validationEditPlaceName">
                                Max length is 200 characters and min is 1.
                            </b-form-invalid-feedback>
                        </div>
                    </div>
                    
                    <b-container class="p-10 bv-example-row w-100 mt-20">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col class="p-10 ">
                                <b-container  class="p-0 bv-example-row w-100">
                                    <b-row class="align-left justify-content-md-center w-100 row-buttons">
                                        <b-col class="pr-0 mb-20 top-button">
                                            <b-button 
                                                @click="removePlace()"
                                                class="btn-submit btn-black font-14 medium uppercase w-100" 
                                                type="button">
                                                Remove
                                            </b-button>
                                        </b-col>
                                        <b-col class="pr-0 mb-20 bottom-button">
                                            <b-button 
                                                class="btn-submit btn-red font-14 medium uppercase w-100" 
                                                type="submit"
                                                :disabled="!validatedEditPlace"
                                                @click="onSubmitEditPlace">
                                                Save
                                            </b-button>
                                        </b-col>
                                    </b-row>
                                </b-container>  
                            </b-col>
                        </b-row>
                    </b-container>
                    <!--<b-container class="p-0 bv-example-row w-100 my-20">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col class="p-0">

                            </b-col>
                            <b-col class="p-0 align-right">
                                <b-button 
                                class="btn-submit btn-red btn-sm uppercase medium font-14" 
                                type="submit"
                                :disabled="!validatedEditPlace"
                                @click="onSubmitEditPlace">
                                Save
                                </b-button>            
                            </b-col>
                        </b-row>
                    </b-container>-->
                </b-form>
            </div>
        </b-modal>
    </div>
</template>

<script>
export default {
    data() {
        return {
            editPlaceId: '',
            editPlaceName: '',
            formingEditPlaceName: false,
        }
    },
    props: ['place'],    
    methods: {
        cleanFields(){
            this.editPlaceName = '';
        },
        startFormingEditPlaceName(){
            this.formingEditPlaceName = true;
        },    
        removePlace() {

            if(this.editPlaceId.length > 0){
                if(this.$store.state.carList.findIndex(item => item.location === this.editPlaceId) == -1){
                    
                    let _id = this.editPlaceId;
                    let data = {
                        _id,
                    };
                    this.$store.dispatch('removePosition', data).then(response => {  
                        this.$store.dispatch('getPositionList');  
                        this.$toast.show('Place has removed');  
                        this.$refs['modal-place-edit'].hide();                          
                    }, error => {                
                        if (error.response) {
                            this.$toast.show(error.response.data.message);   
                        }else{
                            this.$toast.show('Something wrong'); 
                        }               
                    });
                }else{                    
                    this.$toast.error('This place can\'t be removed');
                }
            }
        },
        onSubmitEditPlace(evt) {
            evt.preventDefault();

            if(this.editPlaceId.length > 0){
                let _id = this.editPlaceId;
                let coordinates =  [[20.80810546875, -26.82407078047018]];
                let obj = {
                    type: 'Circle',
                    coordinates: coordinates
                };

                let geometry = [];
                geometry.push(obj);
                
                let info = {
                    description: '',
                    name: this.editPlaceName,
                    geometry: geometry
                };                

                let data = {
                    _id,
                    info
                };
                console.log(data);
                this.$store.dispatch('updatePosition', data).then(response => {  
                    this.cleanFields();
                    this.$store.dispatch('getPositionList');  
                    this.$toast.show('Place has updated');  
                    this.$refs['modal-place-edit'].hide();                          
                }, error => {                
                    if (error.response) {
                        this.$toast.show(error.response.data.message);   
                    }else{
                        this.$toast.show('Something wrong'); 
                    }               
                });
            }
        } 
    },    
    computed: {
        getPlace(){
            this.tabIndex = 0;
            let placeId = this.$props.place;

            let self = this;

            if(placeId){
                if(self.$store.state.locationList.findIndex(item => item.value === placeId)!=-1){
                    let placeIndex = self.$store.state.locationList.findIndex(item => item.value === placeId);
                    
                    self.editPlaceId = placeId;
                    self.editPlaceName = self.$store.state.locationList[placeIndex].label;                    
                }
            }
        },
        validatedEditPlace() {
            return this.formingEditPlaceName && this.validationEditPlaceName
        },        
        validationEditPlaceName() {
            return !this.formingEditPlaceName || this.editPlaceName.length > 0  && this.editPlaceName.length < 200
        },
        setEditPlaceName: {
            get: function () {
                return this.editPlaceName
            },
            set: function (newValue) {
                this.editPlaceName = newValue;
            }
        },     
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
