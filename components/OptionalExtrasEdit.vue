<template>
    <div class="insurance-options category-column pb-1">        
        <ModalOptionalExtrasEdit/>

        <div class="column-header">
            <b-container class="w-100 p-0 bv-example-row">
                <b-row class="w-100 align-left">
                    <b-col class="p-0 ">                            
                        <span class="font-14 white medium">Optional Extras</span> 
                    </b-col>
                    <b-col class="p-0 settings-icon">        
                        <img src="images/edit-white.svg" v-b-modal.modal-optional-extras-edit width="14px" alt="" class="rotate-45"
                            :class="$store.getters.getUserData.DealerData.accessToken?'':'display-none'">
                    </b-col>
                </b-row>
            </b-container>                   
        </div>
        <!--<b-form-group label="Users:">
        <b-form-checkbox-group id="checkbox-group" v-model="selected" name="selectedUsers">
            <b-form-checkbox  v-for="option in $store.getters.optionalExtrasList"  :key="option.value"></b-form-checkbox>
        </b-form-checkbox-group>
        </b-form-group>    
        --><div :init="setOptions" v-for="option in $store.getters.optionalExtrasList" 
                :key="option.value" 
            class="medium insurance-option my-10 animated fadeIn delay-0.3s">
            <b-container class="p-10 bv-example-row w-100">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10 left-col">
                        <div class="pb-0 bottom-line">
                            <b-form-checkbox 
                                class="font-14 medium black"
                                :checked="checkChecked(option.value)"
                                @change="checkSelected(option.value)">
                                {{option.label}}<br>$ {{(+option.day).toFixed(2)}} Per Day 
                            </b-form-checkbox>
                        </div>                        
                    </b-col>
                </b-row>
            </b-container>     
        </div>
    </div>
</template>

<script>
import ModalOptionalExtrasEdit from '~/components/ModalOptionalExtrasEdit.vue'

export default {
    components: {
        ModalOptionalExtrasEdit,
    },
    data() {
      return {
          carOptions: []
      }
    },
    props: ['car'],
    methods: {
        checkSelected(data){
            let self = this;

            this.$store.getters.optionalExtrasList.forEach(function(value, index) {                
                if(value.value == data){                               
                    if(self.carOptions.indexOf(data) != -1){     
                        let optionIndex = self.carOptions.indexOf(data);          

                        self.carOptions.splice(optionIndex, 1);
                    }else{
                        self.carOptions.push(data);
                    }
                }
            });

            this.$emit('extras', self.carOptions);
        },
        checkChecked(data) {       
            return this.$props.car.optionalExtras.indexOf(data)!=-1?true:false            
        },
    },
    computed: {
        setOptions(){           
            this.carOptions = this.$props.car.optionalExtras; //console.log('init',this.carOptions); 
        },
    }
}
</script>

<style>
.insurance-options .custom-control{
    height: 60px;
    padding-top: 10px;    
    border-bottom:1px solid rgb(230, 230, 230);
}

.insurance-options .custom-control:last-child{
    border-bottom: none;
}

.insurance-options .form-group{
    margin-bottom: 0px;
}
</style>