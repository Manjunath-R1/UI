<template>
    <div class="TrackingList">
      <HeaderNav />
  
      <div class="TrackingList--content">
        <div class="TrackingList--content__Header d-flex">
          <div class="TrackingList--content__Header--breadCrumb align-self-start">
            <BreadCrumb
              class="breadcrumb"
              :crumbs="crumbs"
              @selected="selected"
            />
          </div>
         
        </div>
        
      </div>
      <div class="TrackingList__table-section ">
          <IndividualListTable
            class="listingTable"
            :items="items"
            :columns="columns"
            :TableHeight="TableHeight"
            :perPage="itemsPerTable"
            @selectRow="getBusinessEntitiyDetails"
          />
        </div>
      <LoadingMask v-if="isLoading===true" />
      <Footer />
    </div>
  </template>
  <script>
  import BreadCrumb from "@/components/BreadCrumb";
  import HeaderNav from "@/components/HeaderNav";
  import Footer from "@/components/Footer";
  import IndividualListTable from "@/components/IndividualForms/IndividualListTable";
  export default {
    created() {
      this.getIndividualEntityList();
    },
  
    data() {
      return {
        crumbs: ["Individual"],
        welcomeName: "Welcome, ",
        LastModifiedDate: "Last Visited on" + " April 10, 2021",
        itemsPerTable: 10,
        TableHeight: 30,
        columns: ["Business Name", "EIN", "Affiliate Name"],
        items: [],
      };
    },
    components: {
      HeaderNav,
      Footer,
      BreadCrumb,
      IndividualListTable,
    },
    computed: {
      userName() {
        return this.$store.getters.getUser;
      },
      isLoading:{
        get(){
          return this.$store.state.showLoader;
        }
      },
        userRoleID() {
        return this.$store.getters.getUserRoleID; 
      },
    },
    methods: {
      async getIndividualEntityList() {
        let payload = {
          isIndividual: true,
        };
        this.$store.dispatch("updateLoaderFlag",true)
        await this.$store
          .dispatch("getIndividualEntityList",payload, { root: true })
          .then((res) => {
            this.items = res.data.data;
            this.$store.dispatch("updateLoaderFlag",false)
          })
          .catch((err) => {
            this.$store.dispatch("updateLoaderFlag",false)
            Promise.reject(err);
          });
      },
      getBusinessEntitiyDetails(entityID) {
        if (entityID > 0) {
          this.$store.state.business.programInvitationActiveTab='business'
          this.$router.push("/IndividualProgramInvitations/form/"+entityID+"/"+0);
        }
      },
      // create a new program 
      async createProgramInvitation() {
        this.$store.state.business.businessEntityData={};
        this.$store.state.business.programs.programInvitation=[{}];
        this.$store.state.business.users.roles=[{}];
        this.$store.state.business.canBeDeleted=false;
        this.$store.state.business.programInvitationActiveTab=''
        this.$router.push("/IndividualProgramInvitations/form/"+0+"/"+0);
      },
    },
  };
  </script>
  <style lang="scss" scoped>
  .TrackingList {
    &--content {
      padding: 0rem 2%;
      &__Header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        .btn--primary {
          // width: 19rem;
          button {
            width: auto;
            font-size: 1.6rem;
            margin: 1.5rem 0rem;
          }
        }
      }
      &__name {
        padding:1rem 0rem;
        h3 {
          font-size: 2.6rem;
          font-weight: bold;
          text-transform: capitalize;
          color: $primary-color-red;
        }
        p {
          font: normal normal normal 1.2rem;
          color: $tertiary-color-black;
        }
      }
    }
    .TrackingList__table-section{
      padding: 0rem 2%;
    }
  }
  </style>
  