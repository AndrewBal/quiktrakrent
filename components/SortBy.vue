<template>
    <div class="">
        <div class="list-column medium mb-20 ">
            <b-container class="p-10 bv-example-row w-100 mt-3 mb-20">
                <b-row class="align-left justify-content-md-center w-100 ">
                    <b-col class="p-10">
                        <div class="select-field w-100">
                            <label for="pickup-location" class="font-12 grey regular">Sorted By</label>
                            <v-select 
                            class="medium w-100"
                            v-model="$store.state.selectedSortBy"
                            :options="$store.getters.sortByList"
                            ><!--
                            v-model="$store.getters.selectedSortBy"
                            -->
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
    methods: {
    } 
}
</script>

<style>
</style>
