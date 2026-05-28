<template>
  <div class="affiliate">
    <HeaderNav />
    <div class="affiliate--content">
      <div class="affiliate--content__Header d-flex">
        <div class="affiliate--content__Header--breadCrumb align-self-start">
          <BreadCrumb class="breadcrumb" :crumbs="crumbs" />
        </div>
        <span class="btn--primary" v-if="userRoleID !=8">
          <BtnPrimary :buttonName="`New Affiliate`" @click="createAffiliate" />
        </span>
    </div>
        <div class="TrackingList__table-section">
            <Affiliatetable
              class="listingTable"
              :items="items"
              :columns="columns"
              :TableHeight="TableHeight"
              :TableBodyHeight="TableBodyHeight"
              :perPage="itemsPerTable"
              @selectId="selectRow"
            />
        </div>
      
    </div>
    <LoadingMask v-if="isLoading === true" />
    <Footer />
  </div>
</template>
<script>
import Affiliatetable from "@/components/Affiliate/affiliatetable";
import HeaderNav from "@/components/HeaderNav";
import Footer from "@/components/Footer";
import BreadCrumb from "@/components/BreadCrumb";
import BtnPrimary from "@/components/BtnPrimary.vue";
export default {
  data() {
    return {
      crumbs: ["Affiliates"],
      itemsPerTable: 10,
      TableBodyHeight: 40,
      TableHeight: 52,
      items: [],
    };
  },
  components: {
    HeaderNav,
    Footer,
    BreadCrumb,
    Affiliatetable,
    BtnPrimary,
  },

  computed: {
    isLoading: {
      get() {
        return this.$store.state.showLoader;
      },
    },
     userRoleID() {
      return this.$store.getters.getUserRoleID; 
    },
  },
  created() {
    this.$store.dispatch("updateLoaderFlag", true);
    this.getAffiliateList()

  },
  methods: {
    selected(crumb) {
      if (crumb == "Business Entities") {
        this.$router.push("/affiliates");
      }
    },
    selectRow(affiliateID) {
      if (affiliateID > 0) {
        this.$router.push("/affiliate/form/" + affiliateID);
      }
    },
    async getAffiliateList() {
      this.$store.dispatch("updateLoaderFlag", true);
    //   this.popup = true;
      await this.$store
        .dispatch("getAffiliateList", { root: true })
        .then((res) => {
          if (res.data.data && res.data.data.length > 0) {
            this.$store.dispatch("updateLoaderFlag", false);
            this.items = res.data.data;
          }
        })
        .catch(() => {
          this.$store.dispatch("updateLoaderFlag", false);
          this.LoginError = true;
        });
    },
    async createAffiliate() {
      this.$router.push("/affiliate/form/0");
    },
  },
};
</script>
<style lang="scss" scoped>
.affiliate {
  &--content {
    padding: 0rem 2%;
    &__Header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .btn--primary {
        min-width: 19rem;
        button {
          font-size: 1.6rem;
          padding: 0 1rem;
        }
      }
    }
    &__name {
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
    &__table-section {
    padding: 0rem 2%;
  }
  }
}
</style>
