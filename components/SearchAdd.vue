<template>
    <div>
        <div class="transparent-column medium mb-20">
            <b-container class="p-0 bv-example-row w-100 mt-2">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="pt-1 search-column-left bottom-line">
                        <img src="images/search-icon.png" alt="">
                    </b-col>
                    <b-col class="p-0 pt-1 bottom-line">
                        <div class="select-field border-0 w-100">
                            <b-form-input 
                                class="font-14 black medium bg-transparent"
                                type="text"
                                placeholder="Search">
                            </b-form-input>
                        </div>
                    </b-col><!--
                    <b-col class="p-0 search-column-right align-right">
                        <b-button 
                            @click="reserveCar(car)"
                            class="btn-submit btn-red uppercase" 
                            type="submit">
                            Add New
                        </b-button>   
                    </b-col>   -->               
                </b-row>
            </b-container>                      
        </div>  
    </div>
</template>

<script>
export default {
    methods: {
    } 
}
</script>

<style>
.search-column-left{
    max-width: 32px;
    padding-left: 7px;
    padding-right: 5px;
}

.search-column-right{
    max-width: 280px;
}
</style>
