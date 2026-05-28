<template>
  <div class="businessProfileTab">
    <div class="BusinessProfile--inputs">
      <IndividualProfile
      ref="BusinessProfile" />
    </div>
    <div v-if="(userRoleID == 1|| userRoleID == 3 || userRoleID == 5|| userRoleID == 7)"
    class="row d-flex justify-content-sm-end justify-content-center m-0 p-0">
                <span class="">
                  <BtnPrimary
                    :buttonName="`Save`"
                    @click="saveBusinessProfileData()"
                  />
                </span>

                {{  }}
                  <span class="mx-3" v-if="inputs.id !=0 && deleteFlag == true && (userRoleID == 1|| userRoleID == 3 || userRoleID == 5|| userRoleID == 7)">
          <BtnPrimary :buttonName="`Delete`" @click="confirmation = true" />
        </span>   
              </div>
              <div class="central-popup" v-if="confirmation == true">
          <div class="central-popup__main p-5">
            <div>
              <span class="central-popup__main__heading">
                <h3 class="mb-5 mt-2">{{ confirmationHeader }}</h3>
              </span>
            </div>
            <div></div>
            <div>
              <div class=" d-flex justify-content-end">
                <div class="mr-5">
                  <span class="pop-btn">
                    <BtnSecondary
                      :buttonName="`Cancel`"
                      @click="confirmation = false"
                    />
                  </span>
                </div>
                <div class="p-0">
                  <span class="pop-btn">
                    <BtnPrimary :buttonName="`Ok`" @click="deleteIndividualProfile()" />
                  </span>
                </div> 
              </div>
            </div>
          </div>
        </div>
  </div>
</template>

<script>
import IndividualProfile from "@/components/IndividualProfile.vue";
// import BasicComponent from "@/components/BasicComponent.vue";
// import BreadCrumb from "@/components/BreadCrumb";
import BtnPrimary from "@/components/BtnPrimary.vue";
import axios from 'axios';

export default {
  data() {
    return {
      labels: {
        BusinessEntity: "Business Entity",
      },
      businessId: "",
      programInvitationId: "",
      AllBusinessEntity: [],
      texts: {
        heading: "Profile",
      },
      crumbs: ["Profile"],
       confirmation: false, 
      confirmationHeader: "Are you sure, you want to delete ?"
    };
  },
  components: {
    BtnPrimary,
    IndividualProfile,
    // BasicComponent,
    // BreadCrumb,
  },
  props: {
    entity_ID: {
      type: Number,
      default: 0,
    }
  },
  created() {
    this.businessId = this.entity_ID;
  },

  mounted() {
    this.businessId = this.entity_ID;
  },
  methods: {

    GetBusinessProfileData() {
       // Clear the store value before Updating Data
      this.$store.state.borrower.businessProfileData.ownersData = [{}];
      this.$store.state.borrower.businessProfileData.businessInputs = {};
      this.$store.dispatch("clearBusinessProfileStore");

      this.$store.dispatch("updateLoaderFlag", true);
      let businessID = this.businessId;
      this.$store
        .dispatch("GetIndividualProfileMasterData", businessID)
        .then((res) => {
          if (res.data.isSuccess == true) {
            console.log(res.data.message)
          } else {
            this.toasterMessage("", res.data.message, "danger");
          }
          this.$store.dispatch("updateLoaderFlag", false);
        })
        .catch((err) => {
          this.$store.dispatch("updateLoaderFlag", false);
          console.log(err);
        });
    },
    
    saveBusinessProfileData(){
      this.$emit('saveBusinessProfileData');
    },
     deleteIndividualProfile() { 
      const businessId= this.inputs.id;
      if (businessId>0) {
        this.$store.dispatch("updateLoaderFlag",true)
        let token = localStorage.getItem("token");
        let config = {
          headers: {
            Authorization: `Bearer ${token}`
          },
          params: {
            businessId: parseInt(businessId),
          },
        }; 
        axios.post("Admin/DeleteIndividualProfile", businessId, config).then((res) => {
            if (res.data.responseStatus === 1) {
               this.toasterMessage('','Profile deleted successfully.','success');
               this.$store.dispatch("updateLoaderFlag",false)
               this.$router.push("/individual");
            }
            else
            {
               res.data.validationErrors.forEach(element => {
                  this.toasterMessage('',element,'danger')
                });
               this.confirmation= false;
               this.$store.dispatch("updateLoaderFlag",false)
            }
          })
          .catch(() => {
            this.toasterMessage('','Failed to delete business entity','danger');
            this.confirmation= false;
            this.$store.dispatch("updateLoaderFlag",false)
          });
    }

     
    },
    async saveBusinessProfile(){
      let BusinessProfileValidation = await this.$refs.BusinessProfile.validationsStore();
      if(BusinessProfileValidation==true){
        return true
      }
      else{
        return false
      }
    },
  },
  computed: {
    inputs: {
      
      get() {
        return this.$store.state.business.businessEntityData;   
      }
      
    },
    userRoleID() {
      return this.$store.getters.getUserRoleID; 
    },
    isLoading: {
      get() {
        return this.$store.state.showLoader;
      },
    },
     deleteFlag:{

      get() {
        return this.$store.state.business.canBeDeleted;
         
      },
    },
  },
};
</script>
<style lang="scss" scoped>
@import "@/assets/styles/_mixins.scss";
.businessProfileTab {
  .BusinessProfile--inputs{
      height: 55vh;
  }
  .form-group {
    position: relative;
    @include input-style;
    .form__label {
      &::after {
        display: none;
      }
    }
  }
}
</style>
