<template class="affiliatetable" >
  <div class="table-view">
      <div class="table-view__header d-flex row m-0 p-0">
      <div class="table-view__header--left">
        <div class="table-heading">
          <h3>Affiliates</h3>
        </div>
        <div class="sort">
    
        </div>
      </div>
      <div class="table-view__header--right p-0 col d-flex justify-content-end">
        <div class="search">
          <div class="d-flex  flex-wrap" >
          <label for="search" class="ml-1 d-flex align-items-center search-by-filter">Search&nbsp;By:
          <span class="search-by-filter__select">
            <select
            class="search-group search-by-filter__select mx-sm-2 mx-0 px-1 my-1"
            placeholder=" "
            name="search-group"
            id="search-group"
            @change="clearFilter()"
            v-model="selectOptionToFilter"
          >
            <option selected value="all">
              <p>All</p>
            </option>
            <option value="affiliateName">
              <p>Affiliate Name</p>
            </option>
            <option value="firstName">
              <p>First Name</p>
            </option>
            <option value="lastName">
              <p>Last Name</p>
            </option>
            <option value="emailAddress">
              <p>Email address</p>
            </option>
            <option value="phoneNumber">
              <p>Phone Number</p>
            </option>
            <option value="affiliateAddress">
              <p>Affiliate Address</p>
            </option>
            
          </select>
          </span>
          </label>
          </div>
          
          <span class=" mx-1 d-flex search-by-input " >
          <input
          class="search-by-input__input"
            type="text"
            name="searchByKey"
            id="searchByKey"
            v-model="filter"
            placeholder="Search here"
          />
          <button class="reset-button" @click="ResetSort()">
              <img
                src="@/assets/imgs/spinner.svg"
                alt="Reset button"
                title="Reset"
              />
            </button>
          </span>         
          <div>
            
          </div>
        </div>
      </div>
    </div>
    <div class="table-view__table">

      <table class="table">
        <thead>
          <tr>
              <th @click="sortCol('affiliateName')" class="tabel-header">
              <span class="tabel-header__data" :class="values.currentSort=='affiliateName'?'show-icon':''">
                <p class="tabel-header__title">Affiliate Name</p>
                <span class="tabel-header__icons functional-icons mx-2">
                  <p class="functional-icons__sorting sort-icon">
                    <strong
                      v-if="values.currentSortDir == 'asc'"
                      class=" sort-iif__up"
                      >&#8593;</strong
                    >
                    <strong
                      v-if="values.currentSortDir == 'desc'"
                      class=" sort-icon__down"
                      >&#8595;</strong
                    >
                  </p>
                </span>
              </span>
            </th>
            <th @click="sortCol('firstName')" class="tabel-header">
              <span class="tabel-header__data" :class="values.currentSort=='firstName'?'show-icon':''">
                <p class="tabel-header__title">First Name</p>
                <span class="tabel-header__icons functional-icons mx-2">
                  <p class="functional-icons__sorting sort-icon">
                    <strong
                      v-if="values.currentSortDir == 'asc'"
                      class=" sort-iif__up"
                      >&#8593;</strong
                    >
                    <strong
                      v-if="values.currentSortDir == 'desc'"
                      class=" sort-icon__down"
                      >&#8595;</strong
                    >
                  </p>
                </span>
              </span>
            </th>
            <th @click="sortCol('lastName')" class="tabel-header">
              <span class="tabel-header__data" :class="values.currentSort=='lastName'?'show-icon':''">
                <p class="tabel-header__title">Last Name</p>
                <span class="tabel-header__icons functional-icons mx-2">
                  <p class="functional-icons__sorting sort-icon">
                    <strong
                      v-if="values.currentSortDir == 'asc'"
                      class=" sort-iif__up"
                      >&#8593;</strong
                    >
                    <strong
                      v-if="values.currentSortDir == 'desc'"
                      class=" sort-icon__down"
                      >&#8595;</strong
                    >
                  </p>
                </span>
              </span>
            </th>
            <th @click="sortCol('emailAddress')" class="tabel-header">
              <span class="tabel-header__data" :class="values.currentSort=='emailAddress'?'show-icon':''">
                <p class="tabel-header__title">Email address</p>
                <span class="tabel-header__icons functional-icons mx-2">
                  <p class="functional-icons__sorting sort-icon">
                    <strong
                      v-if="values.currentSortDir == 'asc'"
                      class=" sort-iif__up"
                      >&#8593;</strong
                    >
                    <strong
                      v-if="values.currentSortDir == 'desc'"
                      class=" sort-icon__down"
                      >&#8595;</strong
                    >
                  </p>
                </span>
              </span>
            </th>
            <th @click="sortCol('phoneNumber')" class="tabel-header">
              <span class="tabel-header__data" :class="values.currentSort=='phoneNumber'?'show-icon':''">
                <p class="tabel-header__title">Phone Number</p>
                <span class="tabel-header__icons functional-icons mx-2">
                  <p class="functional-icons__sorting sort-icon">
                    <strong
                      v-if="values.currentSortDir == 'asc'"
                      class=" sort-iif__up"
                      >&#8593;</strong
                    >
                    <strong
                      v-if="values.currentSortDir == 'desc'"
                      class=" sort-icon__down"
                      >&#8595;</strong
                    >
                  </p>
                </span>
              </span>
            </th>
            <th @click="sortCol('affiliateAddress')" class="tabel-header">
              <span class="tabel-header__data" :class="values.currentSort=='affiliateAddress'?'show-icon':''">
                <p class="tabel-header__title">Affiliate Address</p>
                <span class="tabel-header__icons functional-icons mx-2">
                  <p class="functional-icons__sorting sort-icon">
                    <strong
                      v-if="values.currentSortDir == 'asc'"
                      class=" sort-iif__up"
                      >&#8593;</strong
                    >
                    <strong
                      v-if="values.currentSortDir == 'desc'"
                      class=" sort-icon__down"
                      >&#8595;</strong
                    >
                  </p>
                </span>
              </span>
            </th>
          </tr>
        </thead>
        <tbody class="tbody">
          <tr v-for="item in displayedPosts" :key="item" @click="selectId(item.affiliateID)">
              
              <td>
              <p v-html="highlightMatches(item['affiliateName'])"></p> 
            </td>
            <td>
              <p v-html="highlightMatches(item['firstName'])"></p> 
            </td>
            <td>
              <p v-html="highlightMatches(item['lastName'])"></p>
            </td>
            <td>
              <p class="email-detial" v-html="highlightMatches(item['emailAddress'])"></p> 
            </td>
            <td>
              <p v-html="highlightMatches(item['phoneNumber'])"></p>
            </td>
            <td>
              <p v-html="highlightMatches(item['affiliateAddress'])"></p>
            </td>
            
          </tr>
        </tbody>
      </table>
    </div>
    <div class="table-view__footer">
      <div class="pagination">
        <div class="pagination__container">
          <div class="pagination__container__total-pages">
            <p>
              {{ filteredRows.length }}
              {{ filteredRows.length > 1 ? labels.Results : labels.Result }}
            </p>
          </div>
          <div class="pagination__container__row-per-page">
            <span>
              <label>
                {{ labels.Rowsperpage }}
              </label>
              <input
                type="Number"
                :max="perPage"
                min="1"
                readonly
                :value="perPage"
              />
            </span>
          </div>
          <div class="pagination__container__brief">
            <span>
              <p>{{ values.currentPage }}</p>
              <p>{{ labels.of }}</p>
              <p>{{ values.totalPages }}</p>
              <p>{{ labels.pages }}</p>
            </span>
          </div>
          <div class="pagination__container__inc-dec">
            <button @click="backPage()">
              &#60;
            </button>
            <p>{{ values.currentPage }}</p>
            <button @click="nextPage()">
              &#62;
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>

export default {
  components: {
    
  },
  props: {
    items: {
      required: true,
      type: Array,
    },
    perPage: {
      type:Number,
      default:10
      },
      TableHeight:{
        type:Number,
      },
    columns: {
      required: true,
      type: Array,
    }
  },
  data() {
    return {
      filter: "",
      list: this.items,
      unsort:false,
      selectOptionToFilter: "all",
      isClearSort: false,
      labels: {
        ShowingResults: "Showing Results",
        ShowFilters: "Show Filters",
        Results: "Results",
        Result: "Result",
        Rowsperpage: "Rows per page:",
        pages: "Pages",
        of: "of",
      },
      values: {
        pages:[],
        totalPages: 1,
        currentPage: 1,
        currentSort: "",
        currentSortDir: "asc",
        isSearchByAll: true,
      },
    };
  },
  beforeUpdate() {
    this.list = this.items;
  },
  methods: {
    clearFilter(){
      this.filter='';
    },
    affiliateAddress(){
        let affiliateAddress =[...new Set(this.list.map(item => item.affiliateAddress))]
        return affiliateAddress.sort()
      },
    ResetSort() {
      this.filter='';
      this.values.currentSort=''
      this.selectOptionToFilter='all';
      this.unsort=true;
    },
    highlightMatches(text) {
      let matchExists 
      
      if (!matchExists || this.filter==null) return text;
else{
          matchExists = text.toLowerCase().includes(this.filter);
      }
      const re = new RegExp(this.filter, "ig");
      return text.replace(
        re,
        (matchedText) => `<strong>${matchedText}</strong>`
      );
    },
    selectId(affiliateID){
      this.$emit('selectId', affiliateID)
    },
    sortCol(s) {
      this.unsort = false;
      if (s === this.values.currentSort) {
        this.values.currentSortDir =
          this.values.currentSortDir === "asc" ? "desc" : "asc";
      }
      this.values.currentSort = s;
    },
    setPages() {
      let numberOfPages = Math.ceil(this.filteredRows.length / this.perPage);
      for (let index = 1; index <= numberOfPages; index++) {
        this.values.pages.push(index);
      }
    },
    paginate (posts) {
      if(!posts)
        return [];
			let page = this.values.currentPage;
			let perPage = this.perPage;
			let from = (page * perPage) - perPage;
			let to = (page * perPage);
      this.values.totalPages =Math.ceil(posts.length / this.perPage);
      if(this.values.totalPages===0){
        this.values.totalPages=1
      }
			return  posts.slice(from, to);
		},
    totalRecords(){
      if(!this.filteredRows)
        return "";
      return this.filteredRows.length;
    },
    backPage() {
      if (this.values.currentPage > 1) {
        this.values.currentPage--;
      }
    },
    nextPage() {
      if (this.values.currentPage < this.values.totalPages) {
        this.values.currentPage++;
      }
    },
  },
  computed: {
      
    setTableHeight(){
      return 'height: ' + this.TableHeight +'vh';
    },
    sortTable() {
      let lists = this.list;
      let data;
      if(this.unsort===true){
        return lists
      }
      data = lists.slice().sort((a, b) => {
        let modifier = 1;
        if (this.values.currentSortDir === "desc") modifier = -1;
        if (a[this.values.currentSort] < b[this.values.currentSort])
          return -1 * modifier;
        if (a[this.values.currentSort] > b[this.values.currentSort])
          return 1 * modifier;
        return 0;
      });
      return data;
    },
    filteredRows() {
      return this.sortTable.filter((row) => {
          let affiliateName 
        if(row.affiliateName ==null){
            affiliateName =''
        }
        else{
            affiliateName = row.affiliateName.toString().toLowerCase();
        }
        let emailAddress 
        if(row.emailAddress==null){
            emailAddress=''
        }
        else{
            emailAddress= row.emailAddress.toString().toLowerCase();
        }
        let firstName 
        if(row.firstName==null){
            firstName=''
        }
        else{
            firstName= row.firstName.toString().toLowerCase();
        }
        let lastName 
        if(row.lastName==null){
            lastName=''
        }
        else{
            lastName=  row.lastName.toString().toLowerCase();
        }
        let phoneNumber
        if(row.phoneNumber==null){
            phoneNumber=''
        }
        else{
            phoneNumber=  row.phoneNumber.toString().toLowerCase();
        }
        let affiliateAddress 
        if(row.affiliateAddress==null){
            affiliateAddress=''
        }
        else{
            affiliateAddress=  row.affiliateAddress.toString().toLowerCase();
        }
        const searchTerm = this.filter.toLowerCase();
        let filtedItems;
        if (this.selectOptionToFilter == "all") {
          filtedItems =
          affiliateName.includes(searchTerm) ||
            firstName.includes(searchTerm) ||
            lastName.includes(searchTerm) ||
            emailAddress.includes(searchTerm) ||
            phoneNumber.includes(searchTerm) ||
            affiliateAddress.includes(searchTerm);
        }
        if (this.selectOptionToFilter == "affiliateName") {
          filtedItems = affiliateName.includes(searchTerm); 
        }
        if (this.selectOptionToFilter == "firstName") {
          filtedItems = firstName.includes(searchTerm); 
        }
        if (this.selectOptionToFilter == "lastName") {
          filtedItems = lastName.includes(searchTerm);
        }
        if (this.selectOptionToFilter == "emailAddress") {
          filtedItems = emailAddress.includes(searchTerm);
        }
        if (this.selectOptionToFilter == "phoneNumber") {
          filtedItems = phoneNumber.includes(searchTerm); 
        }
        if (this.selectOptionToFilter == "affiliateAddress") {
          filtedItems = affiliateAddress.includes(searchTerm);
        }
        return filtedItems;
      });
    },
    displayedPosts() {
			return this.paginate(this.filteredRows);
		}
  },
  watch: {
		posts () {
			this.setPages();
		}
	},
};
</script>
<style lang="scss" scoped>
@import "@/assets/styles/_mixins.scss";
  @include table-style;
</style>
