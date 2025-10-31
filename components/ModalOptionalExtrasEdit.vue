<template>
    <div>
        <b-modal size="lg" hide-footer ref="modal-optional-extras-edit" id="modal-optional-extras-edit" class="modal-center regular font-14" centered>
            <div class="tabs-column">
                <b-card no-body class="h-100">
                <b-tabs card >
                    <b-tab title="Create New">                    
                        <div class="column-content animated fadeIn delay-0.3s" style="padding:20px 5px;" >
                            <b-container class="p-10 bv-example-row w-100">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col xs="12" sm="12" md="12" class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Name</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter category name"
                                                    v-model="setAddName"                                                    
                                                    @input="startFormingAddName"
                                                    :state="validationAddName"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationAddName">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>
                                        </div>
                                    </b-col>                        
                                    <b-col xs="12" sm="12" md="6" class="p-10 pt-15">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Price per day</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter price per day"
                                                    v-model="setAddDay"                                                    
                                                    @input="startFormingAddDay"
                                                    :state="validationAddDay"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationAddDay">
                                                    This field is required and should consist of numbers.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>                                        
                                    </b-col>
                                    <b-col xs="12" sm="12" md="6" class="p-10 pt-15">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Price per week</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter price per week"
                                                    v-model="setAddWeek"                                                    
                                                    @input="startFormingAddWeek"
                                                    :state="validationAddWeek"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationAddWeek">
                                                    This field is required and should consist of numbers.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>                                        
                                    </b-col>                         
                                    <b-col xs="12" sm="12" md="6" class="p-10 pt-15 pb-20">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Maximum value</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Set maximum value for this option"
                                                    v-model="setAddMax"                                                    
                                                    @input="startFormingAddMax"
                                                    :state="validationAddMax"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationAddMax">
                                                    This field is required and should consist of numbers. 
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>                           
                                    </b-col>
                                    <b-col xs="12" sm="12" md="6" class="p-10 pt-15 pb-20">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Price per month</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter price per month"
                                                    v-model="setAddMonth"                                                    
                                                    @input="startFormingAddMonth"
                                                    :state="validationAddMonth"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationAddMonth">
                                                    This field is required and should consist of numbers. 
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>                                        
                                    </b-col>
                                    <b-col class="p-10">
                                        
                                    </b-col>
                                    <b-col class="p-10 align-right">
                                        <b-button 
                                            @click="addOption()"
                                            class="btn-submit btn-red font-14 medium uppercase" 
                                            type="submit"
                                            :disabled="!validatedAdd">
                                            Save
                                        </b-button>
                                    </b-col>
                                </b-row>
                            </b-container>  
                        </div>
                    </b-tab>
                    <b-tab title="Edit">                    
                        <!--<div class="animated fadeIn delay-0.3s" style="padding:20px 5px;" >-->
                        <div class="column-content animated fadeIn delay-0.3s" style="padding:20px 5px;" >
                            <b-container class="p-10 bv-example-row w-100">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col xs="12" sm="12" md="12" class="p-10 pt-15">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Extras Option</label>
                                            <v-select 
                                            name="s1"
                                            class="medium w-100"
                                            placeholder="Please choose extras option"       
                                            :options="$store.getters.optionalExtrasList" 
                                            v-model="setExtrasOption"
                                            >
                                            </v-select>
                                        </div>
                                    </b-col>  
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3" :class="selectedExtrasOption.value?'':'display-none'">
                                <b-row class="align-left justify-content-md-center w-100">                           
                                    <b-col xs="12" sm="12" md="12" class="p-10 pt-15">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Name</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter insurance option name"
                                                    v-model="setEditLabel"                                                    
                                                    @input="startFormingEditName"
                                                    :state="validationEditName"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationEditName">
                                                    Max length is 200 characters and min is 1.
                                                </b-form-invalid-feedback>
                                            </div>                        
                                        </div>                                        
                                    </b-col>
                                    <b-col xs="12" sm="12" md="6" class="p-10 pt-15">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Price per day</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter price"
                                                    v-model="setEditDay"                                                    
                                                    @input="startFormingEditDay"
                                                    :state="validationEditDay"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationEditDay">                                                    
                                                    This field is required and should consist of numbers.
                                                </b-form-invalid-feedback>
                                            </div>   
                                        </div>              
                                    </b-col>
                                    <b-col xs="12" sm="12" md="6" class="p-10 pt-15">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Price per week</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter price"
                                                    v-model="setEditWeek"                                                    
                                                    @input="startFormingEditWeek"
                                                    :state="validationEditWeek"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationEditWeek">                                                    
                                                    This field is required and should consist of numbers.
                                                </b-form-invalid-feedback>
                                            </div>   
                                        </div>              
                                    </b-col>
                                    <b-col xs="12" sm="12" md="6" class="p-10 pt-15">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Maximum value</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Set maximum value for this option"
                                                    v-model="setEditMax"                                                    
                                                    @input="startFormingEditMax"
                                                    :state="validationEditMax"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationEditMax">                                                    
                                                    This field is required and should consist of numbers.
                                                </b-form-invalid-feedback>
                                            </div>   
                                        </div>
                                    </b-col>
                                    <b-col xs="12" sm="12" md="6" class="p-10 pt-15">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Price per month</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter price"
                                                    v-model="setEditMonth"                                                    
                                                    @input="startFormingEditMonth"
                                                    :state="validationEditMonth"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationEditMonth">                                                    
                                                    This field is required and should consist of numbers.
                                                </b-form-invalid-feedback>
                                            </div>   
                                        </div>              
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container v-if="selectedExtrasOption.value.length" class="p-10 bv-example-row w-100 mt-20">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10 hidden-sm">
                                        
                                    </b-col>
                                    <b-col class="p-10 ">
                                        <b-container  class="p-0 bv-example-row w-100">
                                            <b-row class="align-left justify-content-md-center w-100 row-buttons">
                                                <b-col class="pr-0 mb-0 top-button">
                                                    <b-button 
                                                        @click="removeOption()"
                                                        class="btn-submit btn-black font-14 medium uppercase w-100" 
                                                        type="submit">
                                                        Remove
                                                    </b-button>
                                                </b-col>
                                                <b-col class="pr-0 mb-0 bottom-button">
                                                    <b-button 
                                                        @click="editOption()"
                                                        class="btn-submit btn-red font-14 medium uppercase w-100" 
                                                        type="submit"
                                                        :disabled="!validatedEdit">
                                                        Save
                                                    </b-button>
                                                </b-col>
                                            </b-row>
                                        </b-container>  
                                    </b-col>
                                </b-row>
                            </b-container>
                            <!--<b-container class="p-10 bv-example-row w-100 mt-20">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">
                                        
                                    </b-col>
                                    <b-col class="p-10 align-right">
                                        <b-button 
                                            @click="editOption()"
                                            class="btn-submit btn-red font-14 medium uppercase" 
                                            type="submit"
                                            :disabled="!validatedEdit">
                                            Save
                                        </b-button>
                                    </b-col>
                                </b-row>
                            </b-container>-->  
                            <!--</div>-->
                        </div>
                    </b-tab>
                </b-tabs>
            </b-card>
            </div>
        </b-modal>
    </div>
</template>

<script>
import Vue from 'vue'
import Datetime from 'vue-datetime'
import 'vue-datetime/dist/vue-datetime.css'
import vSelect from 'vue-select'
import Multiselect from 'vue-multiselect'

Vue.use(Datetime);
Vue.component('v-select', vSelect)
Vue.component('multiselect', Multiselect)

export default {
    data() {
        return {
            addName: '',
            addDay: '',
            addWeek: '',
            addMonth: '',
            addMax: '',
            editLabel: '',
            editDay: '',
            editWeek: '',
            editMonth: '',
            editMax: '',
            formingAddName: false,
            formingAddDay: false,
            formingAddWeek: false,
            formingAddMonth: false,
            formingAddMax: false,
            formingEditName: false,
            formingEditDay: false,  
            formingEditWeek: false,  
            formingEditMonth: false,   
            formingEditMax: false,  
            selectedExtrasOption: { value: '', label: 'Nothing selected', day: '', week: '', month: '', max: '' }      
        }
    },
    methods: {  
        cleanFields(){
            this.addName = '',
            this.addDay = '',
            this.addWeek = '',
            this.addMonth = '',
            this.addMax = '',
            this.editLabel = '',
            this.editDay = '',
            this.editWeek = '',
            this.editMonth = '',
            this.editMax = '',
            this.formingAddName = false,
            this.formingAddDay = false,
            this.formingAddWeek = false,
            this.formingAddMonth = false,
            this.formingAddMax = false,
            this.formingEditName = false,
            this.formingEditDay = false,  
            this.formingEditWeek = false, 
            this.formingEditMonth = false,  
            this.formingEditMax = false,  
            this.selectedExtrasOption = { value: '', label: 'Nothing selected', day: '', week: '', month: '', max: '' };
        },      
        startFormingAddName(){
            this.formingAddName = true;
        },       
        startFormingAddDay(){
            this.formingAddDay = true;
        },  
        startFormingAddWeek(){
            this.formingAddWeek = true;
        },  
        startFormingAddMonth(){
            this.formingAddMonth = true;
        },   
        startFormingAddMax(){
            this.formingAddMax = true;
        },  
        startFormingEditName(){
            this.formingEditName = true;
        },       
        startFormingEditDay(){
            this.formingEditDay = true;
        },  
        startFormingEditWeek(){
            this.formingEditWeek = true;
        },  
        startFormingEditMonth(){
            this.formingEditMonth = true;
        },
        startFormingEditMax(){
            this.formingEditMax = true;
        },
        addOption(){                          
            let content = new Map();
            let self = this;

            let max = 0;
            let options = this.$store.getters.optionalExtrasList;
            options.forEach(function(value, index) {
                let option = {
                    label: value.label, 
                    day: value.day, 
                    week: value.week, 
                    month: value.month, 
                    max: value.max, 
                    value: value.value,
                };

                +value.value>max?max=+value.value:null;
                content.set(value.value, option);
            });
            
            let newValue = max+1;
            let option = {
                label: self.addName, 
                day: self.addDay, 
                week: self.addWeek, 
                month: self.addMonth, 
                max: self.addMax, 
                value: newValue.toString(),
            };

            content.set(newValue, option);

            const convertMapsToObjects = (mapInstance) => {
                const obj = {};
                for(let prop of mapInstance){
                    obj[prop[0]] = prop[1];
                }
                return obj;
            }

            content = convertMapsToObjects(content);
                
            let info = {
                description: '',
                name: 'allbikes:extras',
            };                

            let data = {
                content,
                info
            };

            let actionMethod = 'createDictionary';

            if(this.$store.getters.getDictionaryData.ExtrasId.length > 0){
                actionMethod = 'updateDictionary'
            }

            this.$store.dispatch(actionMethod, data).then(response => {  
                this.cleanFields();
                this.$store.dispatch('getDictionaryList');  
                this.$toast.show('New option has created');  
                this.$refs['modal-optional-extras-edit'].hide();                          
            }, error => {                
                if (error.response) {
                    this.$toast.show(error.response.data.message);   
                }else{
                    this.$toast.show('Something wrong'); 
                }               
            });
        },
        editOption(){        
            let content = new Map();
            let self = this;

            let options = this.$store.getters.optionalExtrasList;
            options.forEach(function(value, index) {
                let editValue = self.selectedExtrasOption;
                let currentValue = {};
                
                if(editValue.value == value.value){
                    currentValue.label = self.editLabel;
                    currentValue.day = self.editDay;
                    currentValue.week = self.editWeek;
                    currentValue.month = self.editMonth;
                    currentValue.max = self.editMax;
                    currentValue.value = editValue.value;
                }else{
                    currentValue.label = value.label;
                    currentValue.day = value.day;
                    currentValue.week = value.week;
                    currentValue.month = value.month;
                    currentValue.max = value.max;
                    currentValue.value = value.value;
                }

                let category = {
                    label: currentValue.label, 
                    day: currentValue.day, 
                    week: currentValue.week, 
                    month: currentValue.month, 
                    max: currentValue.max, 
                    value: currentValue.value,
                };
                content.set(value.value, category);
            });
            
            const convertMapsToObjects = (mapInstance) => {
                const obj = {};
                for(let prop of mapInstance){
                    obj[prop[0]] = prop[1];
                }
                return obj;
            }

            content = convertMapsToObjects(content);
                
            let info = {
                description: '',
                name: 'allbikes:extras',
            };                

            let data = {
                content,
                info
            };

            this.$store.dispatch('updateDictionary', data).then(response => {  
                this.cleanFields();
                this.$store.dispatch('getDictionaryList');  
                this.$toast.show('Option has updated');  
                this.$refs['modal-optional-extras-edit'].hide();                          
            }, error => {                
                if (error.response) {
                    this.$toast.show(error.response.data.message);   
                }else{
                    this.$toast.show('Something wrong'); 
                }               
            });
        },        
        removeOption(){        
            let content = new Map();
            let self = this;

            let options = this.$store.getters.optionalExtrasList;
            options.forEach(function(value, index) {
                let editValue = self.selectedExtrasOption;
                let currentValue = {};
                
                if(editValue.value != value.value){
                    let option = {
                        label: value.label, 
                        day: value.day, 
                        week: value.week, 
                        month: value.month, 
                        max: value.max, 
                        value: value.value,
                    };
                    content.set(value.value, option);
                }

                
            });
            
            const convertMapsToObjects = (mapInstance) => {
                const obj = {};
                for(let prop of mapInstance){
                    obj[prop[0]] = prop[1];
                }
                return obj;
            }

            content = convertMapsToObjects(content);
                
            let info = {
                description: '',
                name: 'allbikes:extras',
            };                

            let data = {
                content,
                info
            };

            this.$store.dispatch('updateDictionary', data).then(response => {  
                this.cleanFields();
                this.$store.dispatch('getDictionaryList');  
                this.$toast.show('Option has removed');  
                this.$refs['modal-optional-extras-edit'].hide();                          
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
        validatedAdd() {
            return this.formingAddName && this.formingAddDay && this.formingAddWeek && this.formingAddMonth && this.formingAddMax && this.validationAddName && this.validationAddDay && this.validationAddWeek && this.validationAddMonth && this.validationAddMax
        },
        validationAddName(){
            return !this.formingAddName || this.addName.length > 0 && this.addName.length < 200
        },
        validationAddDay(){
            var reg = new RegExp('^[0-9.]*$');
            return !this.formingAddDay || reg.test(this.addDay) && this.addDay.length < 10
        },
        validationAddWeek(){
            var reg = new RegExp('^[0-9.]*$');
            return !this.formingAddWeek || reg.test(this.addWeek) && this.addWeek.length < 10
        },
        validationAddMonth(){
            var reg = new RegExp('^[0-9.]*$');
            return !this.formingAddMonth || reg.test(this.addMonth) && this.addMonth.length < 10
        },
        validationAddMax(){
            var reg = new RegExp('^[0-9]*$');
            return !this.formingAddMax || reg.test(this.addMax) && this.addMax.length < 3
        },
        validatedEdit() {
            return this.formingEditName && this.formingEditDay && this.formingEditWeek && this.formingEditMonth && this.formingEditMax && this.validationEditName && this.validationEditDay && this.validationEditMonth && this.validationEditWeek && this.validationEditMax 
        },
        validationEditName(){//console.log(!this.formingEditName || this.editName.length > 0 && this.editName.length < 200);
            return !this.formingEditName || this.editLabel.length > 0 && this.editLabel.length < 200
        },
        validationEditDay(){
            var reg = new RegExp('^[0-9.]*$');
            return !this.formingEditDay || reg.test(this.editDay) && this.editDay.length < 10
        },
        validationEditWeek(){
            var reg = new RegExp('^[0-9.]*$');
            return !this.formingEditWeek || reg.test(this.editWeek) && this.editWeek.length < 10
        },
        validationEditMonth(){
            var reg = new RegExp('^[0-9.]*$');
            return !this.formingEditMonth || reg.test(this.editMonth) && this.editMonth.length < 10
        },
        validationEditMax(){
            var reg = new RegExp('^[0-9]*$');
            return !this.formingEditMax || reg.test(this.editMax) && this.editMax.length < 3
        },
        setAddName: {
            get: function () {
                return this.addName
            },
            set: function (newValue) {
                this.addName = newValue;
            }
        },      
        setAddDay: {
            get: function () {
                return this.addDay
            },
            set: function (newValue) {
                this.addDay = newValue;
            }
        },         
        setAddWeek: {
            get: function () {
                return this.addWeek
            },
            set: function (newValue) {
                this.addWeek = newValue;
            }
        },     
        setAddMonth: {
            get: function () {
                return this.addMonth
            },
            set: function (newValue) {
                this.addMonth = newValue;
            }
        },       
        setAddMax: {
            get: function () {
                return this.addMax
            },
            set: function (newValue) {
                this.addMax = newValue;
            }
        },   
        setEditLabel: {
            get: function () {
                return this.editLabel
            },
            set: function (newValue) {
                this.editLabel = newValue;
            }
        },      
        setEditDay: {
            get: function () {
                return this.editDay
            },
            set: function (newValue) {
                this.editDay = newValue;
            }
        },    
        setEditWeek: {
            get: function () {
                return this.editWeek
            },
            set: function (newValue) {
                this.editWeek = newValue;
            }
        },  
        setEditMonth: {
            get: function () {
                return this.editMonth
            },
            set: function (newValue) {
                this.editMonth = newValue;
            }
        },   
        setEditMax: {
            get: function () {
                return this.editMax
            },
            set: function (newValue) {
                this.editMax = newValue;
            }
        },   
        setExtrasOption: {
            get: function () {
                return this.selectedExtrasOption
            },
            set: function (newValue) {
                this.selectedExtrasOption = newValue;
                this.editLabel = newValue.label;
                this.editDay = newValue.day;  
                this.editWeek = newValue.week; 
                this.editMonth = newValue.month; 
                this.editMax = newValue.max;               
            }
        },
    },
}
</script>

<style>

/*tab-bar*/

.assets-panel .tabs .nav-tabs li{
    width: 50% !important;
    text-align: center;
}

.assets-panel .tabs-column {
    height: 84% !important;
}

.tabs-column .card-header {
    background-color: rgb(48,48,48) !important;
    border-bottom: 1px solid rgb(48,48,48) !important;
    padding: 0;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
}

.tabs-column .card{
    border: 0px;
    border-radius: 10px;
    height: 100%;
}

.tabs-column ul{
    outline: unset;
}

.tabs-column ul .disabled{
    color: rgb(101,101,101) !important;
}

.tabs-column .nav-tabs .nav-link{
    padding: 13px 20px 12px 20px !important;
    border-bottom: 2px solid rgb(48,48,48) !important;
}

.tabs-column .nav-tabs .nav-link.active{
    border-bottom: 2px solid rgb(249,104,104) !important;
}

.tabs-column .nav-tabs .nav-link{
    border: 0px;
    background-color: transparent;
    padding: 2px;
    font-size: 14px;
    color: #ffffff;
}

.tabs-column .nav-tabs .nav-link.active, .nav-tabs .nav-item.show .nav-link {
    color: rgb(249,104,104);
}

</style>
