<template>
    <div class="category-column">
        <ModalCategoryEdit/>
        <div class="column-header">            
            <b-container class="w-100 p-0 bv-example-row">
                <b-row class="w-100 align-left">
                    <b-col class="p-0 ">                            
                        <span class="font-14 white medium">Category Type</span> 
                    </b-col>
                    <b-col class="p-0 settings-icon">        
                        <img src="images/edit-white.svg" v-b-modal.modal-category-edit width="14px" alt="" class="rotate-45"
                            :class="$store.getters.getUserData.DealerData.accessToken?'':'display-none'">
                    </b-col>
                </b-row>
            </b-container>                    
        </div>
        <div class="column-content category-type-content">  <!--:class="($store.getters.categoryTypeList.length-1>=+categoryType.value?'bottom-line':'')" -->
            <div v-for="categoryType in $store.getters.categoryTypeList" 
                :key="categoryType.value" 
                class="category-type-item list-complete-item animated fadeIn delay-0.3s bottom-line"                
                @click="selectCategoryType(categoryType)">
                <b-container class="p-0 bv-example-row">
                    <b-row class="w-100 align-left">
                        <b-col class="p-0 category-type-img">                            
                            <img :src="categoryType.photo.length>0?categoryType.photo:'/images/icon_photo.png'" alt="img" />
                            <img src="images/selected.svg" alt="img" width="40px" class="category-type-select" 
                                :style="{display:$store.getters.selectedCategoryType.find(item => item.value === categoryType.value) ? 'block' : 'none'}"/>
                        </b-col>
                        <b-col class="container-left">
                            <span class="category-type-name font-14 black medium"
                                :style="{color:$store.getters.selectedCategoryType.find(item => item.value === categoryType.value) ? 'rgb(249,104,104)' : 'rgb(48, 48, 48)'}">{{categoryType.name}}</span> 
                        </b-col>
                        <b-col class="p-0 container-right align-right">
                            <span class="category-type-price font-12 grey regular"
                            :style="{color:$store.getters.selectedCategoryType.find(item => item.value === categoryType.value)? 'rgb(249,104,104)' : 'rgb(180, 180, 180)'}">From USD {{categoryType.price}}</span>
                        </b-col>
                    </b-row>
                </b-container>
            </div>     
        </div>
    </div>
</template>

<script>
import ModalCategoryEdit from '~/components/ModalCategoryEdit.vue'

export default {
    components: {
        ModalCategoryEdit
    },
    methods: {     
        selectCategoryType(data){     
            this.$store.commit('selectCategoryType', data);
        }
    }
}
</script>

<style scoped>
</style>