<template>
    <div class="category-column mb-20">
        <div class="column-header">
            <span class="font-14 white medium">Customer Details (All fields required)</span>                    
        </div>   
        <div class="font-14 black pt-3 pb-1">
            <b-container class="p-10 bv-example-row w-100">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10">
                        <div class="select-field w-100">
                            <label for="pickup-location" class="font-12 grey regular">First Name</label>                        
                            <div class="input-field">
                                <b-form-input 
                                    class="font-14 black medium"
                                    type="text"
                                    placeholder="Enter your first name">
                                </b-form-input>
                            </div>                        
                        </div>
                    </b-col>
                    <b-col class="p-10">                 
                        <div class="select-field w-100">
                            <label for="pickup-location" class="font-12 grey regular">Last Name</label>                        
                            <div class="input-field">
                                <b-form-input 
                                    class="font-14 black medium"
                                    type="text"
                                    placeholder="Enter your last name">
                                </b-form-input>
                            </div>                        
                        </div>             
                    </b-col>
                </b-row>
            </b-container>
            <b-container class="p-10 bv-example-row w-100 mt-3">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10">
                        <div class="select-field w-100">
                            <label for="pickup-location" class="font-12 grey regular">Email</label>                        
                            <div class="input-field">
                                <b-form-input 
                                    class="font-14 black medium"
                                    type="text"
                                    placeholder="Enter your email">
                                </b-form-input>
                            </div>                        
                        </div>
                    </b-col>
                    <b-col class="p-10">                 
                        <div class="select-field w-100">
                            <label for="pickup-location" class="font-12 grey regular">Phone</label>                        
                            <div class="input-field">
                                <b-form-input 
                                    class="font-14 black medium"
                                    type="text"
                                    placeholder="Enter your phone number">
                                </b-form-input>
                            </div>                        
                        </div>             
                    </b-col>
                </b-row>
            </b-container>
            <b-container class="p-10 bv-example-row w-100 my-20">
                <b-row class="align-left justify-content-md-center w-100">
                    <b-col class="p-10">
                        
                    </b-col>
                    <b-col class="p-10 align-right">
                        <b-button 
                        @click="bookNow"
                        class="btn-submit btn-red uppercase medium font-14" 
                        type="submit">
                        Get a quote
                        </b-button>            
                    </b-col>
                </b-row>
            </b-container>
        </div> 
    </div>
</template>

<script>
export default {
    methods: {
        bookNow(){            
            this.$emit('book');
        }
    } 
}
</script>