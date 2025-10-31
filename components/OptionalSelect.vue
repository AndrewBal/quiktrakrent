<template>
    <div class="category-column optional-select mb-20">
        <div class="column-header">
            <span class="font-14 white medium">Optional Extras</span>                    
        </div>
        <div class="column-content font-14 black animated fadeIn delay-0.3s">
            <b-card no-body class="bottom-line">
            <b-card-header header-tag="header" role="tab">
                <b-btn  href="#" class="font-14 medium black inline" v-b-toggle.accordion1 variant="info">
                    <div class="justify">
                        <img src="images/transmission.svg" width="14" alt="">
                    </div>
                    <div class="p-1 px-15 justify">
                        <span class="font-14 black medium">Transmission</span>
                    </div>
                </b-btn>
            </b-card-header>
            <b-collapse id="accordion1" visible accordion="my-accordion-1" role="tabpanel">
                <b-card-body>
                    <b-form-group>
                        <b-form-checkbox-group stacked v-model="options.selectedTransmission" name="flavour1" 
                            class="font-12 regular black" 
                            :options="options.optionsTransmission">
                        </b-form-checkbox-group>
                    </b-form-group>
                </b-card-body>
            </b-collapse>
            </b-card>
            <b-card no-body class="bottom-line">
            <b-card-header header-tag="header"  role="tab">
                <b-btn block href="#" class="font-14 medium black inline" v-b-toggle.accordion2 variant="info">
                    <div class="justify">
                        <img src="images/body-type.svg" width="14" alt="">
                    </div>
                    <div class="p-1 px-15 justify">
                        <span class="font-14 black medium">Body Type</span>
                    </div>
                </b-btn>
            </b-card-header>
            <b-collapse id="accordion2" visible accordion="my-accordion-2" role="tabpanel">
                <b-card-body>
                    <b-form-group>
                        <b-form-checkbox-group stacked v-model="options.selectedBodyType" name="flavour2" 
                            class="font-12 regular black" 
                            :options="options.optionsBodyType">
                        </b-form-checkbox-group>
                    </b-form-group>
                </b-card-body>
            </b-collapse>
            </b-card>
            <b-card no-body class="bottom-line">
            <b-card-header header-tag="header" role="tab">
                <b-btn block href="#" class="font-14 medium black inline" v-b-toggle.accordion3 variant="info">
                    <div class="justify">
                        <img src="images/fuel-consumption.svg" width="14" alt="">
                    </div>
                    <div class="p-1 px-15 justify">
                        <span class="font-14 black medium">Fuel Type</span>
                    </div>
                </b-btn>
            </b-card-header>
            <b-collapse id="accordion3" visible accordion="my-accordion-3" role="tabpanel">
                <b-card-body>
                    <b-form-group>
                        <b-form-checkbox-group stacked v-model="options.selectedFuelType" name="flavour2"                         
                            class="font-12 regular black" 
                            :options="options.optionsFuelType">
                        </b-form-checkbox-group>
                    </b-form-group>
                </b-card-body>
            </b-collapse>
            </b-card>
            <b-card no-body class="">
            <b-card-header header-tag="header"  role="tab">
                <b-btn block href="#" class="font-14 medium black inline" v-b-toggle.accordion4 variant="info">
                    <div class="justify">
                        <img src="images/places.svg" width="14" alt="">
                    </div>
                    <div class="p-1 px-15 justify">
                        <span class="font-14 black medium">Passengers Quantity</span>
                    </div>
                </b-btn>
            </b-card-header>
            <b-collapse id="accordion4" visible accordion="my-accordion-4" role="tabpanel">
                <b-card-body>
                    <b-form-group>
                        <b-form-checkbox-group stacked v-model="options.selectedPassengersQuantity" name="flavour2"                         
                            class="font-12 regular black" 
                            :options="options.optionsPassengersQuantity">
                        </b-form-checkbox-group>
                    </b-form-group>
                </b-card-body>
            </b-collapse>
            </b-card>
        </div>
    </div>
</template>

<script>
export default {    
  props: ['options']
}
</script>

<style>
</style>
