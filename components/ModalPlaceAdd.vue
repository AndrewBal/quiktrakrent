<template>
    <div>
        <b-modal hide-footer ref="modal-place-add" id="modal-place-add" class="modal-center regular font-14" centered title="Add new place">
            <div class="modal-container">      
                <b-form @submit="onSubmitAddPlace">
                    <div class="select-field w-100 mt-10">
                        <label for="pickup-location" class="font-12 grey regular">Name</label>                        
                        <div class="input-field">
                            <b-form-input 
                                class="font-14 black medium"
                                type="text"
                                placeholder="Enter place name"                            
                                :state="validationAddPlaceName"
                                @input="startFormingAddPlaceName"
                                v-model="setAddPlaceName">
                            </b-form-input>
                            <b-form-invalid-feedback :state="validationAddPlaceName">
                                Max length is 200 characters and min is 1.
                            </b-form-invalid-feedback>
                        </div>
                    </div>
                    
                    <b-container class="p-0 bv-example-row w-100 my-20">
                        <b-row class="align-left justify-content-md-center w-100">
                            <b-col class="p-0">

                            </b-col>
                            <b-col class="p-0 align-right">
                                <b-button 
                                class="btn-submit btn-red btn-sm uppercase medium font-14" 
                                type="submit"
                                :disabled="!validatedAddPlace"
                                @click="onSubmitAddPlace">
                                Save
                                </b-button>            
                            </b-col>
                        </b-row>
                    </b-container>
                </b-form>
            </div>
        </b-modal>
    </div>
</template>


<script>
export default {
    components: {
      
    },
    data() {
        return {
            addPlaceName: '',
            formingAddPlaceName: false,
        }
    },
    //props: ['car'],    
    methods: {
        cleanFields(){
            this.addPlaceName = '';
        },
        startFormingAddPlaceName(){
            this.formingAddPlaceName = true;
        },    
        onSubmitAddPlace(evt) {
            evt.preventDefault();

            let coordinates =  [[20.80810546875, -26.82407078047018]];
            let obj = {
                type: 'Circle',
                coordinates: coordinates
            };

            let geometry = [];
            geometry.push(obj);
            
            let info = {
                description: '',
                name: this.addPlaceName,
                geometry: geometry
            };                

            let data = {
                info
            };
            console.log(data);
            this.$store.dispatch('createPosition', data).then(response => {  
                this.cleanFields();
                this.$store.dispatch('getPositionList');  
                this.$toast.show('Place has created');  
                this.$refs['modal-place-add'].hide();                          
            }, error => {                
                if (error.response) {
                    this.$toast.show(error.response.data.message);   
                }else{
                    this.$toast.show('Something wrong'); 
                }               
            });
        } 
    },    
    computed: {
        validatedAddPlace() {
            return this.formingAddPlaceName && this.validationAddPlaceName
        },        
        validationAddPlaceName() {
            return !this.formingAddPlaceName || this.addPlaceName.length > 0  && this.addPlaceName.length < 200
        },
        setAddPlaceName: {
            get: function () {
                return this.addPlaceName
            },
            set: function (newValue) {
                this.addPlaceName = newValue;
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
