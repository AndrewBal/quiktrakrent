<template>
    <div class="insurance-options category-column pb-1">        
        <ModalInsuranceOptionsEdit/>

        <div class="column-header">
            <b-container class="w-100 p-0 bv-example-row">
                <b-row class="w-100 align-left">
                    <b-col class="p-0 ">                            
                        <span class="font-14 white medium">Insurance Options</span> 
                    </b-col>
                    <b-col class="p-0 settings-icon">        
                        <img src="images/edit-white.svg" v-b-modal.modal-insurance-options-edit width="14px" alt="" class="rotate-45"
                            :class="$store.getters.getUserData.DealerData.accessToken?'':'display-none'">
                    </b-col>
                </b-row>
            </b-container>                   
        </div>
            
        <div  :init="setOptions" v-for="option in $store.getters.insuranceOptionList" 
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
                                {{option.label}} $ {{(+option.day).toFixed(2)}} Per Day 
                            </b-form-checkbox>
                        </div>                        
                    </b-col>
                </b-row>
            </b-container>
            <!--<b-container class="p-10 bv-example-row w-100">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10 left-col">
                        <div class="pb-10">
                            <b-form-checkbox id="checkbox3"
                                value="accepted"
                                class="font-14 medium black"
                                unchecked-value="not_accepted">
                                Chance-It Cover ($ 1500 excess / $ 1500 bond) @ $ 20.00 Per Day
                            </b-form-checkbox>
                        </div>                        
                    </b-col>
                </b-row>
            </b-container>-->         
        </div>
    </div>
</template>

<script>
import ModalInsuranceOptionsEdit from '~/components/ModalInsuranceOptionsEdit.vue'

export default {
    components: {
        ModalInsuranceOptionsEdit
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

            this.$store.getters.insuranceOptionList.forEach(function(value, index) {                
                if(value.value == data){                               
                    if(self.carOptions.indexOf(data) != -1){     
                        let optionIndex = self.carOptions.indexOf(data);          

                        self.carOptions.splice(optionIndex, 1);
                    }else{
                        self.carOptions.push(data);
                    }
                }
            });

            this.$emit('insurance', self.carOptions);
        },
        checkChecked(data) {       
            return this.$props.car.insuranceOptions.indexOf(data)!=-1?true:false            
        },
    },
    computed: {
        setOptions(){           
            this.carOptions = this.$props.car.insuranceOptions;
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