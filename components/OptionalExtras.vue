<template>
    <div class="optional-extras category-column">
        <div class="column-header">
            <span class="font-14 white medium">Optional Extras</span>                    
        </div>
            
        <div v-for="option in $store.getters.optionalExtrasList" 
                :key="option.value" 
            class="medium insurance-option my-10 animated fadeIn delay-0.3s">
            <b-container 
                v-if="checkIs(option.value)" 
                class="p-10 bv-example-row w-100">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10 left-col">
                        <div class="option-extras-line bottom-line">
                            <b-form-checkbox
                                class="font-14 medium black"
                                 @change="checkSelected(option.value, dayPrice(option.value), option.label)">
                                {{option.label}}<br>$ {{(dayPrice(option.value)).toFixed(2)}} Per Day 
                            </b-form-checkbox>
                        </div>                        
                    </b-col>
                    <b-col class="p-10 pt-20 pb-10 right-col align-right">
                        <div class="select-field">
                            <v-select 
                                class="medium "
                                placeholder="1"      
                                :options="setNumArray(option.max)" 
                                v-model="choose[option.value]"
                                @input="changeCount(option.value)"
                                >
                            </v-select>
                        </div>   
                    </b-col>
                </b-row>
            </b-container>     
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
          carOptions: [],
          choose: [{value: '', label: ''}]
        }
    },
    props: ['car'],
    methods: {
        dayPrice(data){
            let drop = new Date(this.$store.state.selectedDropoffDatetime).getTime();
            let pick = new Date(this.$store.state.selectedPickupDatetime).getTime();
            if(drop - pick < 7*86400000){
                return +this.$store.getters.optionalExtrasList.find(item => item.value === data).day
            }else if((drop - pick >= 7*86400000) && (drop - pick < 30*86400000)){
                return +this.$store.getters.optionalExtrasList.find(item => item.value === data).week / 7  
            }else if(drop - pick >= 30*86400000){
                return +this.$store.getters.optionalExtrasList.find(item => item.value === data).month / 30
            }else{
                return +this.$store.getters.optionalExtrasList.find(item => item.value === data).day
            }
        },
        changeCount(data){
            let self = this;
            let total = 0;

            if(self.carOptions.findIndex(item => item.value === data) != -1){     
                let optionIndex = self.carOptions.findIndex(item => item.value === data);          

                self.carOptions[optionIndex].count = self.choose[data].label;  
                self.carOptions[optionIndex].total = self.carOptions[optionIndex].day*self.carOptions[optionIndex].count;
            }
            this.$emit('extras', self.carOptions);
        },
        checkSelected(data, day, label){
            let self = this;

            this.$store.getters.optionalExtrasList.forEach(function(value, index) {                
                if(value.value == data){                               
                    if(self.carOptions.findIndex(item => item.value === data) != -1){     
                        let optionIndex = self.carOptions.findIndex(item => item.value === data);          

                        self.carOptions.splice(optionIndex, 1);
                        
                    }else{
                        let countOption = self.choose[data] != undefined?self.choose[data].label:1;
                        let obj = {
                            value: data,
                            label: label,
                            count: countOption,
                            day: day,
                            total: day*countOption
                        };

                        self.carOptions.push(obj);
                    }
                }
            });

            this.$emit('extras', self.carOptions);            
        },
        setNumArray(count) {
            let arr = [];

            for( let i = 1; i <= +count; i ++ ){
                let obj = {};
                obj.value = i; 
                obj.label = i;
                arr.push(obj);
            }
            return arr
        },
        checkIs(data) {       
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

<style scoped>
.optional-extras .left-col{
    width: 180px;
    margin-top: -1px;
}

.optional-extras .right-col{
    max-width: 80px;
}
</style>