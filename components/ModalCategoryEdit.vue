<template>
    <div>
        <b-modal size="lg" hide-footer ref="modal-category-edit" id="modal-category-edit" class="modal-center regular font-14" centered>
            <div class="tabs-column">
                <b-card no-body class="h-100">
                <b-tabs card >
                    <b-tab title="Create New">                    
                        <div class="column-content animated fadeIn delay-0.3s" style="padding:20px 5px;" >
                            <b-container class="p-10 bv-example-row w-100">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col xs="12" sm="12" md="6" class="p-10">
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
                                    <b-col xs="12" sm="12" md="6" class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">From USD</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter price"
                                                    v-model="setAddFrom"                                                    
                                                    @input="startFormingAddFrom"
                                                    :state="validationAddFrom"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationAddFrom">
                                                    This field is required and should consist of numbers.
                                                </b-form-invalid-feedback>
                                            </div>   
                                        </div>              
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-20">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10">                                        
                                    </b-col>
                                    <b-col class="p-10 align-right">
                                        <b-button 
                                            @click="addCategory()"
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
                        <div class="column-content animated fadeIn delay-0.3s" style="padding:20px 5px;" >
                            <b-container class="p-10 bv-example-row w-100">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col xs="12" sm="12" md="12" class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Category Type</label>
                                            <v-select 
                                            name="s1"
                                            class="medium w-100"
                                            placeholder="Please choose category type"       
                                            :options="$store.getters.categoryTypeList" 
                                            v-model="setCategoryType"
                                            >
                                            </v-select>
                                        </div>
                                    </b-col>  
                                </b-row>
                            </b-container>
                            <b-container class="p-10 bv-example-row w-100 mt-3" :class="selectedCategoryType.value?'':'display-none'">
                                <b-row class="align-left justify-content-md-center w-100">                           
                                    <b-col xs="12" sm="12" md="6" class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">Name</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter category name"
                                                    v-model="setEditName"                                                    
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
                                    <b-col xs="12" sm="12" md="6" class="p-10">
                                        <div class="select-field w-100">
                                            <label for="pickup-location" class="font-12 grey regular">From USD</label>                        
                                            <div class="input-field">
                                                <b-form-input 
                                                    class="font-14 black medium"
                                                    type="text"
                                                    placeholder="Enter price"
                                                    v-model="setEditFrom"                                                    
                                                    @input="startFormingEditFrom"
                                                    :state="validationEditFrom"
                                                    >
                                                </b-form-input>
                                                <b-form-invalid-feedback :state="validationEditFrom">                                                    
                                                    This field is required and should consist of numbers.
                                                </b-form-invalid-feedback>
                                            </div>   
                                        </div>              
                                    </b-col>
                                </b-row>
                            </b-container>
                            <b-container v-if="selectedCategoryType.value.length" class="p-10 bv-example-row w-100 mt-20">
                                <b-row class="align-left justify-content-md-center w-100">
                                    <b-col class="p-10 hidden-sm">
                                        
                                    </b-col>
                                    <b-col class="p-10 ">
                                        <b-container  class="p-0 bv-example-row w-100">
                                            <b-row class="align-left justify-content-md-center w-100 row-buttons">
                                                <b-col class="pr-0 mb-0 top-button">
                                                    <b-button 
                                                        @click="removeCategory()"
                                                        class="btn-submit btn-black font-14 medium uppercase w-100" 
                                                        type="submit">
                                                        Remove
                                                    </b-button>
                                                </b-col>
                                                <b-col class="pr-0 mb-0 bottom-button">
                                                    <b-button 
                                                        @click="editCategory()"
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
            addFrom: '',
            editName: '',
            editFrom: '',
            formingAddName: false,
            formingAddFrom: false,
            formingEditName: false,
            formingEditFrom: false,   
            selectedCategoryType: { value: '', label: 'Nothing selected', name: '', price: '', photo: '' }      
        }
    },
    methods: {  
        cleanFields(){
            this.addName = '',
            this.addFrom = '',
            this.editName = '',
            this.editFrom = '',
            this.formingAddName = false,
            this.formingAddFrom = false,
            this.formingEditName = false,
            this.formingEditFrom = false,   
            this.selectedCategoryType = { value: '', label: 'Nothing selected', name: '', price: '', photo: '' };
        },      
        startFormingAddName(){
            this.formingAddName = true;
        },       
        startFormingAddFrom(){
            this.formingAddFrom = true;
        },   
        startFormingEditName(){
            this.formingEditName = true;
        },       
        startFormingEditFrom(){
            this.formingEditFrom = true;
        },
        addCategory(){                          
            let content = new Map();
            let self = this;

            let max = 0;
            let categories = this.$store.getters.categoryTypeList;
            categories.forEach(function(value, index) {
                let category = {
                    name: value.name, 
                    label: value.name, 
                    price: value.price, 
                    photo: value.photo, 
                    value: value.value,
                };

                +value.value>max?max=+value.value:null;
                content.set(value.value, category);
            });
            
            let newValue = max+1;
            let category = {
                name: self.addName, 
                label: self.addName, 
                price: self.addFrom, 
                photo: '', 
                value: newValue.toString(),
            };

            content.set(newValue, category);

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
                name: 'allbikes:category',
            };                

            let data = {
                content,
                info
            };

            let actionMethod = 'createDictionary';

            if(this.$store.getters.getDictionaryData.CategoryId.length > 0){
                actionMethod = 'updateDictionary'
            }

            this.$store.dispatch(actionMethod, data).then(response => {  
                this.cleanFields();
                this.$store.dispatch('getDictionaryList');  
                this.$toast.show('Category has created');  
                this.$refs['modal-category-edit'].hide();                          
            }, error => {                
                if (error.response) {
                    this.$toast.show(error.response.data.message);   
                }else{
                    this.$toast.show('Something wrong'); 
                }               
            });
        },
        editCategory(){        
            let content = new Map();
            let self = this;

            let categories = this.$store.getters.categoryTypeList;
            categories.forEach(function(value, index) {
                let editValue = self.selectedCategoryType;
                let currentValue = {};
                
                if(editValue.value == value.value){
                    currentValue.name = self.editName;
                    currentValue.label = self.editName;
                    currentValue.price = self.editFrom;
                    currentValue.photo = '';
                    currentValue.value = editValue.value;
                }else{
                    currentValue.name = value.name;
                    currentValue.label = value.label;
                    currentValue.price = value.price;
                    currentValue.photo = value.photo;
                    currentValue.value = value.value;
                }

                let category = {
                    name: currentValue.name, 
                    label: currentValue.name, 
                    price: currentValue.price, 
                    photo: currentValue.photo, 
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
                name: 'allbikes:category',
            };                

            let data = {
                content,
                info
            };

            this.$store.dispatch('updateDictionary', data).then(response => {  
                this.cleanFields();
                this.$store.dispatch('getDictionaryList');  
                this.$toast.show('Category has updated');  
                this.$refs['modal-category-edit'].hide();                          
            }, error => {                
                if (error.response) {
                    this.$toast.show(error.response.data.message);   
                }else{
                    this.$toast.show('Something wrong'); 
                }               
            });
        },
        removeCategory(){        
            let content = new Map();
            let self = this;

            let categories = this.$store.getters.categoryTypeList;
            let editValue = this.selectedCategoryType;
                
            if(this.$store.state.carList.findIndex(item => item.tags === editValue.value.toString()) == -1){    
                categories.forEach(function(value, index) {
                    if(editValue.value != value.value){                        
                        let category = {
                            name: value.name, 
                            label: value.name, 
                            price: value.price, 
                            photo: value.photo, 
                            value: value.value,
                        };
                        content.set(value.value, category);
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
                    name: 'allbikes:category',
                };                

                let data = {
                    content,
                    info
                };

                this.$store.dispatch('updateDictionary', data).then(response => {  
                    this.cleanFields();
                    this.$store.dispatch('getDictionaryList');  
                    this.$toast.show('Category has removed');  
                    this.$refs['modal-category-edit'].hide();                          
                }, error => {                
                    if (error.response) {
                        this.$toast.show(error.response.data.message);   
                    }else{
                        this.$toast.show('Something wrong'); 
                    }               
                });
            }else{                
                this.$toast.error('This category can\'t be removed');
            }
        },
    },
    computed: {
        validatedAdd() {
            return this.formingAddName && this.formingAddFrom && this.validationAddName && this.validationAddFrom 
        },
        validationAddName(){
            return !this.formingAddName || this.addName.length > 0 && this.addName.length < 200
        },
        validationAddFrom(){
            var reg = new RegExp('^[0-9.]*$');
            return !this.formingAddFrom || reg.test(this.addFrom) && this.addFrom.length < 10
        },
        validatedEdit() {
            return this.formingEditName && this.formingEditFrom && this.validationEditName && this.validationEditFrom 
        },
        validationEditName(){
            return !this.formingEditName || this.editName.length > 0 && this.editName.length < 200
        },
        validationEditFrom(){
            var reg = new RegExp('^[0-9.]*$');
            return !this.formingEditFrom || reg.test(this.editFrom) && this.editFrom.length < 10
        },
        setAddName: {
            get: function () {
                return this.addName
            },
            set: function (newValue) {
                this.addName = newValue;
            }
        },      
        setAddFrom: {
            get: function () {
                return this.addFrom
            },
            set: function (newValue) {
                this.addFrom = newValue;
            }
        },           
        setEditName: {
            get: function () {
                return this.editName
            },
            set: function (newValue) {
                this.editName = newValue;
            }
        },      
        setEditFrom: {
            get: function () {
                return this.editFrom
            },
            set: function (newValue) {
                this.editFrom = newValue;
            }
        },     
        setCategoryType: {
            get: function () {
                return this.selectedCategoryType
            },
            set: function (newValue) {
                this.selectedCategoryType = newValue;
                this.editName = newValue.name;
                this.editFrom = newValue.price;                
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
