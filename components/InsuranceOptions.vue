<template>
    <div class="insurance-options category-column">
        <div class="column-header">
            <span class="font-14 white medium">Insurance Options</span>                    
        </div>
            
        <div class="medium my-10 mb-20 pb-10">
            <b-container class="p-10 bv-example-row w-100">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10 left-col">
                        <div class="">
                            <b-form-group>
                                <b-form-radio-group 
                                    v-model="selectOption"
                                    class="font-14 medium black"
                                    :options="setOptions"
                                    stacked
                                    name="radiosStacked">
                                </b-form-radio-group>
                            </b-form-group>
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
            selectedOption: {}
        }
    },
    props: ['car', 'options'],
    methods: {
        dayPrice(data){
            let drop = new Date(this.$store.state.selectedDropoffDatetime).getTime();
            let pick = new Date(this.$store.state.selectedPickupDatetime).getTime();
            if(drop - pick < 7*86400000){
                return +this.$store.getters.insuranceOptionList.find(item => item.value === data).day
            }else if((drop - pick >= 7*86400000) && (drop - pick < 30*86400000)){
                return +this.$store.getters.insuranceOptionList.find(item => item.value === data).week / 7  
            }else if(drop - pick >= 30*86400000){
                return +this.$store.getters.insuranceOptionList.find(item => item.value === data).month / 30
            }else{
                return +this.$store.getters.insuranceOptionList.find(item => item.value === data).day
            }
        },
        checkIs(data) {       
            return this.$props.car.insuranceOptions.indexOf(data)!=-1?true:false            
        },
    },
    computed: {
        setOptions() {
            let arr = [];
            let options = this.$store.getters.insuranceOptionList;

            options.forEach(element => {                
                if(this.checkIs(element.value)){
                    let obj = {};
                    obj.value = element.value; 
                    obj.text = element.label + ' $ ' + (+this.dayPrice(element.value)).toFixed(2) + ' Per Day';
                    arr.push(obj);
                }                
            });
            return arr
        },
        selectOption: {
            get: function () {
                return this.selectedOption
            },
            set: function (newValue) {
                this.selectedOption = newValue;              
                //console.log(newValue);
                let options = this.$store.getters.insuranceOptionList;
                let option = options[this.selectedOption-1];
                option.total = (+this.dayPrice(option.value)).toFixed(2);

                this.$emit('insurance', option);
            }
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