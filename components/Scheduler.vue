<template>
    <div class="calendar-page category-column mb-20 " :class="isFullSize?'full-size':''">
        <ModalOrder 
            @update="reloadCalendar"
            :order="selectedOrder"
            :car="selectedCar"/>
        <div class="column-header" :class="isFullSize?'full-size-header':''">
            <span class="font-14 white medium">Calendar</span>  
            <i class="icon wb-reload btn-reload ml-3" @click="reloadCalendar()" aria-hidden="true"></i>
            <i class="icon wb-fullscreen btn-reload" v-if="!isFullSize" @click="maxCalendar()" aria-hidden="true"></i>
            <i class="icon wb-fullscreen-exit btn-reload" v-if="isFullSize" @click="minCalendar()" aria-hidden="true"></i>
        </div>   
        <div class="schedular-container font-14 black p-20" :class="isFullSize?'full-size-container':''">
            <Spinner
                :bg="false"
                :count="1"
                v-if="!orders.length||!dates.length||loading"/> 
            <div  :isReady="checkReady" v-if="orders.length&&dates.length&&!loading" class="table-left">
                <table>
                    <thead>
                        <th>
                            <span class="font-14 regular" style="display:block;font-size:18px;font-weight:400;">Month</span>
                            <span class="regular" style="display:block;font-size:22px;font-weight:400;">Day</span>
                        </th>
                    </thead>
                    <tbody>
                        <tr v-for="(order, index) in orders" :key="index">
                            <td class="title-td">
                                <div class="nowrap" style="width:160px" :title="order.car">
                                    {{order.car}}
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <table :isReady="checkReady" v-if="orders.length&&dates.length&&!loading" class="calendar-table animated fadeIn delay-0.3s">
                <thead>
                    <tr>
                        <th v-for="(date, index2) in dates" :key="index2">
                            <span class="font-14 regular" style="display:block;font-size:18px;color:#cccccc;font-weight:400;">{{date.month}}</span>
                            <span class="regular" style="display:block;font-size:22px;font-weight:400;">{{date.name}}</span>
                        </th>
                    </tr>
                </thead>
                <tbody>                           <!--<tr v-for="(car, index) in newArr" :key="index">-->
                    <tr v-for="(order, index) in orders" :key="index">
                        <!--<td class="title-td">
                            <div class="nowrap">
                                {{order.car}}
                            </div>
                        </td>-->
                        <td v-for="(date1, index1) in orders[index].days" 
                            :title="order.days[index1].status"
                            :key="index1"
                            :style="order.days[index1].is?'background-color:'+order.days[index1].color:''"
                            :colspan="order.days[index1].colspan"
                            :class="index1>dates.length-order.trim-1?'display-none':''"
                            >   
                            <div
                                v-if="order.days[index1].is"
                                v-b-modal.modal-order
                                @click="selectOrder(order.days[index1].code, order.carId)"
                                class="flex medium white px-1"
                                :class="order.days[index1].is?'cursor-pointer':''"
                                >
                                    <div class="nowrap" style="height:20px" :style="'width:'+(67*order.days[index1].colspan-20)+'px'">
                                        {{order.days[index1].status}}
                                    </div>
                                    <div >
                                        <i class="icon" 
                                    :class="order.days[index1].icon>1?order.days[index1].icon==2?'wb-check-mini':'':'wb-close-mini'" aria-hidden="true"></i>
                            
                                    </div>
                                
                                <!----></div>                                                     
                        </td>
                        <!--:style="setTdWidth(order.days[index1].colspan)"
                            +order.days[index].colspan*70 + 'px'
                            <td v-for="(date, index) in dates" 
                            :key="index"
                            :style="car.interval[0]<=date.max&&car.interval[1]>=date.min?'background-color:'+car.statusColor:''"
                            :colspan="index==3?counting(car.interval[0], car.interval[1]):1"
                            :class="index>4?'display-none':''"
                            >                                                         
                        </td>-->
                    </tr>                    
                </tbody>
            </table>         
        </div> 
    </div>
</template>

<script>
import Spinner from '~/components/Spinner.vue'
import ModalOrder from '~/components/ModalOrder.vue'

export default {
    head: {
        link: [
        { rel: 'stylesheet', href: 'fonts/web-icons.css' }
        ]
	}, 
    props: ['start', 'end', 'cars'],
    components: {
        Spinner,
        ModalOrder
    },
    data() {
      return {
        ready: this.$store.state.isReady,
        selectedOrder: '',
        selectedCar: '',
        monthes: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        monthesNum: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'],
        statusColors: ['rgb(77, 192, 142)', 'rgb(249,104,104)', 'rgb(244, 161, 61)'],
        date1: '-',
        date2: '-',
        dates: [],
        orders: [],
        loading: true,
        isFullSize: false
      }
    },    
    watch: {
        cars: function(val) {
            if(this.date1 !== '-' && this.date2 !== '-'){
                //console.log(this.$store.state.orderList);
                this.updateScheduler();
            }
        },
        start: function(val) {            
            if(this.date1 !== new Date(val[1]).getTime() || this.date2 !== new Date(val[0]).getTime()){                
                this.date1 = new Date(val[1]).getTime();
                this.date2 = new Date(val[0]).getTime();

                this.updateScheduler();
            }
        },
    },   
    methods: {
        selectOrder(order, car){
            this.selectedOrder = order;
            this.selectedCar = car;
        },
        reloadCalendar(){ //console.log(this.ready); 
            this.$store.dispatch('getOrderList');
        },
        maxCalendar(){ //console.log(this.ready);    
            this.isFullSize = true;         
            this.$emit('max');
        },
        minCalendar(){ //console.log(this.ready);    
            this.isFullSize = false;         
            this.$emit('min');
        },
        updateScheduler(){
            this.loading = true;
            var difference = this.date1 - this.date2;
            var daysDifference = Math.floor(difference/1000/60/60/24);           
            var interval = daysDifference + 1;

            this.dates = [];

            for(var i = 0; i < interval; i++){
                var yearNum = new Date(this.date2 + (difference/(interval-1))*i).getFullYear(); 
                var monthNum = new Date(this.date2 + (difference/(interval-1))*i).getMonth(); 
                var dayName = new Date(this.date2 + (difference/(interval-1))*i).getDate();                     
                 
                this.dates.push({ name: dayName, month: this.monthes[monthNum], min: new Date((monthNum+1)+'/'+dayName+'/'+yearNum+' 00:00:00').getTime(), max:  new Date((monthNum+1)+'/'+dayName+'/'+yearNum+'  23:59:00').getTime()});
            }
            /*
            */

            setTimeout(() => {
                this.$nextTick(() => {
                    this.updateCalendar();
                });
            }, 5000);

            /*setInterval(() => {
                this.$nextTick(() => {
                    this.updateCalendar();
                });
            }, 60000);*/
        },
        updateCalendar() {          
            let self = this; 
            this.orders.length = 0;
            this.$props.cars.forEach(function(value, index) {  

                let days = [];                    
                let trim = 0;                  
                let orders = [];

                if(self.$store.state.orderList.findIndex(item => item.value === value.value)!=-1){  
                    let orderIndex = self.$store.state.orderList.findIndex(item => item.value === value.value);
                    if(!isEmptyObject(self.$store.state.orderList[orderIndex])){
                        orders = self.$store.state.orderList[orderIndex].orders;
                    }else{
                        console.log('empty');
                    }                 
                }
                

                //if(self.$store.getters.selectedCarFilter.findIndex(item => item.value === value.value)!=-1) {
                    for(let j = self.dates.length-1; j >= 0; j--) {                                                
                       
                        let objDay = {};
                        for(let i = orders.length-1; i >= 0; i--) {

                       
                            let minCarDate = new Date(orders[i].pickupDateTime).getTime();
                            let maxCarDate = new Date(orders[i].dropoffDateTime).getTime();
                            let code = orders[i].code;
                                
                            if(minCarDate <= self.dates[j].max && maxCarDate >= self.dates[j].min) {                                
                                
                                let plus = 0;
                                let statusColor = '';
                                if( new Date().getTime() >= minCarDate ){
                                    if( new Date().getTime() <= maxCarDate ){   
                                        statusColor = self.statusColors[2]; 
                                    }else{
                                        statusColor = self.statusColors[0];
                                    }
                                }else{
                                    statusColor = self.statusColors[1];
                                }

                                if(days[j+1] && days[j+1].is ){
                                    trim++;
                                    plus = days[j+1].colspan;
                                    /*days[j+1].is = 0;
                                    days[j+1].colspan = 1;
                                    days[j+1].state = 4;
                                    days[j+1].status = '';
                                    days[j+1].color = '';*/
                                    days.splice(j+1, 1);
                                    
                                }//console.log('yes'+j);

                                let statusName = '';
                                let dateInterval = (new Date(orders[i].pickupDateTime).getDate()) + '.' + self.monthesNum[new Date(orders[i].pickupDateTime).getMonth()]+' - '+(new Date(orders[i].dropoffDateTime).getDate()) + '.' + self.monthesNum[new Date(orders[i].dropoffDateTime).getMonth()];
                                let statusIcon = 1;
                                //console.log(orders[i].State);
                                switch(orders[i].status){
                                    case 0:
                                        statusIcon = 1;
                                        statusName = 'Reserved ('+dateInterval+')';
                                    break;
                                    case 1:
                                        statusIcon = 2;
                                        statusName = 'Reserved ('+dateInterval+')';
                                    break;
                                    case 2:
                                        statusIcon = 2
                                        statusName = 'Rented ('+dateInterval+')';
                                    break;
                                    case 3:
                                        statusIcon = 3;
                                        statusName = 'Closed ('+dateInterval+')';
                                    break;
                                }

                                objDay = {
                                    is: 1,
                                    code: code,
                                    colspan: 1 + plus,
                                    state: orders[i].status,
                                    status: statusName,
                                    icon: statusIcon,
                                    //status: orders[i].State==1?'Rented'+' ('+(new Date(orders[i].PickupDatetime).getDate()) + '.' + self.monthesNum[new Date(orders[i].PickupDatetime).getMonth()]+' - '+(new Date(orders[i].DropoffDatetime).getDate()) + '.' + self.monthesNum[new Date(orders[i].DropoffDatetime).getMonth()]+')':'Reserved'+' ('+orders[i].PickupDatetime+'-'+orders[i].DropoffDatetime+')',
                                    color: statusColor,
                                }                                
                            }else if(objDay.is){
                                //console.log('m'+j);                                
                            }else{
                                //console.log('no'+j);
                                    objDay = {
                                        is: 0,
                                        code: '',
                                        colspan: 1,
                                        state: 1,
                                        status: '',
                                        icon: 0,
                                        color: '',
                                    }  
                            }        
                        }
                        //days.unshift(objDay);
                        days[j] = objDay;
                        /*if(days[j+1] && days[j+1].state==4){
                            days.splice(j+1, 1);
                            //console.log(days[j+1]);
                        }*/
                    }

                    
                    let objCar = {
                        carId: value.value,
                        car: value.title,
                        trim: trim,
                        days: days
                    }
                    self.orders.push(objCar);
                    
                    self.loading = false;
                //}
            });    
            
            //console.log(this.orders);                    
        },
        setTdWidth(data){
            return'width:' + ( data*70 ) + 'px'
        },
        counting(arg1, arg2){
            var date1 = new Date(arg2).getTime();
            var date2 = new Date(arg1).getTime();
            var difference = date1 - date2;

            var daysDifference = Math.floor(difference/1000/60/60/24);
            return daysDifference + 1;
        },
    },
    computed: {
        checkReady(){
            
            if(this.$store.state.isReady){
                this.updateCalendar();
            }
            return this.$store.state.isReady          
        }
    },
    mounted() {
    },
    created(){
    }
}
</script>

<style>

.schedular-container {
    background-color: #fff;
    overflow-x: auto;
    padding-left: 0px;
}

@media (min-width: 1200px){
    .schedular-container{
        max-width: 750px;
    }
}


.calendar-page .table-left{
    padding-left: 20px;
    width:180px;
    position:absolute;
    background-color: white;
    z-index: 100;
    border-right: 1px solid rgb(230, 230, 230);
}

.calendar-page .table-left th{
    color: transparent;
    padding: 0px 20px 15px 20px !important;    
    border-bottom:  1px solid rgb(230, 230, 230);
}

.calendar-page .calendar-table{
    margin-left: 180px;
    width: calc(100%-180px);
}    

.calendar-page thead tr th{
    padding: 0px 20px 15px 20px !important;    
    border-right: 1px solid rgb(230, 230, 230);
    border-bottom: 1px solid rgb(230, 230, 230);
}

.calendar-page table {
    width: -webkit-fill-available;
}

.calendar-page table .title-td {
    max-width: 200px;
    width: 200px;
}

.calendar-page table td{
    padding: 7px !important;
    color: rgb(48,48,48);
    font-weight: 500;
    border-left: 1px solid rgb(230, 230, 230);
}

.calendar-page table td:first-child{
    padding-left: 0px !important;
    border-left: 0px !important;
}

.calendar-page table tr{
    height: 36px !important;
}

.calendar-page table td:last-child, .calendar-page  table th:last-child{
    border-right: none;
}

.calendar-page table tr{
    border-bottom: 1px solid rgb(230, 230, 230);
}

.calendar-page table tr:last-child{
    border-bottom: none;
}

.calendar-page table tr:hover td{
    color: rgb(249,104,104);
}
</style>
