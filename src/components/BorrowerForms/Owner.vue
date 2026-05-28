<template>
  <div class="Owners">
    <div class="owners-info" v-for="(Owner, counter) in Owners" v-bind:key="counter">
      <hr class="mb-5" />
      <span class="delete-owner-btn" v-if="shouldReadOnly===false" >
        <button
          v-show="counter >= 1"
          @click="deleteOwners(counter)"
          v-if="shouldReadOnly===false"
        >
          <img src="@/assets/imgs/Delete.svg" alt="" />
        </button>
      </span>
      <div class="row justify-content-between">
        <div class="col-12 col-sm-3 form-group">
          <input
            type="text"
            :disabled="shouldReadOnly"
            placeholder=" "
            name="businessProfile-businessOwnerName"
            :id="`businessProfile-businessOwnerName${counter}`"
            v-model="Owner.businessOwnerName"
          />
          <!-- <Error v-if="v$.Owner.ownerName.$error">
          <p v-for="(error, index) of v$.$errors" :key="index">
            <small
              v-if="error.$propertyPath === 'Owner.ownerName'"
            >
              {{ error.$message }}
            </small>
          </p>
        </Error> -->

          <label
            :for="`businessProfile-businessOwnerName${counter}`"
            class="form__label required"
          >
            {{ Label.ownerLabel.LabelOwnerName }}
          </label>
        </div>
        <div class="col-12 col-sm-3 form-group">
          <input
            type="text"
            :disabled="shouldReadOnly"
            min="1"
            max="100"
            placeholder=" "
            name="businessProfile-Ownership"
            :id="`businessProfile-Ownership${counter}`"
            @keyup="ownerShipPercentage($event, 3, counter)"
            @blur="ownerShipPercentage($event, 3, counter)"
            v-model="Owner.ownedPercentage"
          />
          <!-- <Error v-if="v$.Owner.ownership.$error">
          <p v-for="(error, index) of v$.$errors" :key="index">
            <small
              v-if="error.$propertyPath === 'Owner.ownership'"
            >
              {{ error.$message }}
            </small>
          </p>
        </Error> -->
          <label
            :for="`businessProfile-Ownership${counter}`"
            class="form__label required"
          >
            {{ Label.ownerLabel.LabelOwnership }}
          </label>
        </div>
        <div class="col-12 col-sm-3 form-group">
          <input
            type="email"
            :disabled="shouldReadOnly"
            placeholder=" "
            name="businessProfile-LabelOwnerEmail"
            :id="`businessProfile-LabelOwnerEmail${counter}`"
            v-model="Owner.emailAddress"
          />
          <!-- <Error v-if="v$.Owner.ownerEmail.$error">
          <p v-for="(error, index) of v$.$errors" :key="index">
            <small
              v-if="error.$propertyPath === 'Owner.ownerEmail'"
            >
              {{ error.$message }}
            </small>
          </p>
        </Error> -->
          <label
            :for="`businessProfile-LabelOwnerEmail${counter}`"
            class="form__label required"
          >
            {{ Label.ownerLabel.LabelOwnerEmail }}
          </label>
        </div>
        <div class="col-12 col-sm-3 form-group">
          <select
            class="select-group"
            placeholder=" "
            :disabled="shouldReadOnly"
            name="businessProfile-Race"
            :id="`businessProfile-Race${counter}`"
            v-model="Owner.raceID"
          >
            <!-- @change="selectOption($event)" -->
            <option
              v-for="race in prePopulatedData?.raceList"
              :key="race.raceID"
              :value="race.raceID"
            >
              {{ race.raceName }}
            </option>
          </select>
          <!-- <Error v-if="v$.Owner.race.$error">
          <p v-for="(error, index) of v$.$errors" :key="index">
            <small
              v-if="error.$propertyPath === 'Owner.race'"
            >
              {{ error.$message }}
            </small>
          </p>
        </Error> -->
          <!-- RaceOption -->
          <label :for="`businessProfile-Race${counter}`" class="form__label required">
            {{ Label.ownerLabel.LabelRace }}
          </label>
        </div>
      </div>
      <div class="row justify-content-between">
        
        <div class="col-12 col-sm-3 form-group">
          <select
            class="select-group"
            placeholder=" "
            name="businessProfile-Ethnicity"
            :disabled="shouldReadOnly"
            :id="`businessProfile-Ethnicity${counter}`"
            v-model="Owner.ethnicityID"
          >
            <!-- @change="selectOption($event)" -->
            <option
              v-for="ethnicity in prePopulatedData?.ethnicityList"
              :key="ethnicity.ethnicityID"
              :value="ethnicity.ethnicityID"
            >
              {{ ethnicity.ethnicityName }}
            </option>
          </select>
          <!-- <Error v-if="v$.Owner.ethnicity.$error">
          <p v-for="(error, index) of v$.$errors" :key="index">
            <small
              v-if="error.$propertyPath === 'Owner.ethnicity'"
            >
              {{ error.$message }}
            </small>
          </p>
        </Error> -->
          <label
            :for="`businessProfile-Ethnicity${counter}`"
            class="form__label required"
          >
            {{ Label.ownerLabel.LabelEthnicity }}
          </label>
        </div>
        <div class="col-12 col-sm-3 form-group">
          <input
            type="text"
            :disabled="shouldReadOnly"
            placeholder="XXX-XXX-XXXX"
            max="12"
            name="businessProfile-LabelOwnerPhoneNo"
            :id="`businessProfile-LabelOwnerPhoneNo${counter}`"
            v-model="Owner.phoneNumber"
            @keyup="formatePhoneNumberToUSA($event, Owner.phoneNumber, counter)"
            @blur="formatePhoneNumberToUSA($event, Owner.phoneNumber, counter)"
          />
          <!-- <Error v-if="v$.Owner.ownerPhoneNo.$error">
          <p v-for="(error, index) of v$.$errors" :key="index">
            <small
              v-if="error.$propertyPath === 'Owner.ownerPhoneNo'"
            >
              {{ error.$message }}
            </small>
          </p>
        </Error> -->
          <label
            :for="`businessProfile-LabelOwnerPhoneNo${counter}`"
            class="form__label required"
          >
            {{ Label.ownerLabel.LabelOwnerPhoneNo }}
          </label>
        </div>
        <div class="col-12 col-sm-3 form-group">
          <select
            class="select-group"
            :disabled="shouldReadOnly"
            placeholder=" "
            name="businessProfile-Veteran"
            :id="`businessProfile-Veteran${counter}`"
            v-model="Owner.veteranID"
          >
            <!-- @change="selectOption($event)" -->
            <option
              v-for="veteran in prePopulatedData?.veteranList"
              :key="veteran.veteranID"
              :value="veteran.veteranID"
            >
              {{ veteran.veteranType }}
            </option>
          </select>
          <!-- <Error v-if="v$.Owner.veteran.$error">
          <p v-for="(error, index) of v$.$errors" :key="index">
            <small
              v-if="error.$propertyPath === 'Owner.veteran'"
            >
              {{ error.$message }}
            </small>
          </p>
        </Error> -->
          <label :for="`businessProfile-Veteran${counter}`" class="form__label required">
            {{ Label.ownerLabel.LabelVeteran }}
          </label>
        </div>

        <div class="col-12 col-sm-3 form-group">
          <select
            class="select-group"
            :disabled="shouldReadOnly"
            placeholder=" "
            name="businessProfile-Gender"
            :id="`businessProfile-Gender${counter}`"
            v-model="Owner.genderID"
          >
            <!-- @change="selectOption($event)" -->

            <option
              v-for="gender in prePopulatedData?.genderList"
              :key="gender.genderID"
              :value="gender.genderID"
            >
              {{ gender.genderName }}
            </option>
          </select>

          <!-- <Error v-if="v$.Owner.gender.$error">
          <p v-for="(error, index) of v$.$errors" :key="index">
            <small
              v-if="error.$propertyPath === 'Owner.gender'"
            >
              {{ error.$message }}
            </small>
          </p>
        </Error> -->
          <label :for="`businessProfile-Gender${counter}`" class="form__label required">
            {{ Label.ownerLabel.LabelGender }}
          </label>
        </div>
      </div>
      <div class="row justify-content-between">
        
      </div>
    </div>
  </div>
</template>
<script>
// import Error from "@/components/Error.vue"
// import ExtraInputGroup from "@/components/ExtraInputGroup";
import ownerLabel from "@/textStore";
//import useVuelidate from "@vuelidate/core";
//import { required, numeric, email } from "@vuelidate/validators";
export default {
  setup() {
    return {
      //v$: useVuelidate(),
      ownerLabel,
    };
  },
  props: {
    // prePopulatedData: {
    //   required: true,
    //   type: Object,
    // },
    shouldFieldReadOnly: {
      type: Boolean,
    },
  },
  // validations(Owner) {
  //   return {
  //     Owner: {
  //       ownerName: { required },
  //       ownership: { required, numeric },
  //       gender: { required },
  //       race: { required },
  //       ethnicity: { required },
  //       veteran: { required },
  //       ownerEmail: { required, email },
  //       ownerPhoneNo: { required, numeric },
  //     },
  //   };
  // },
  components: {
    // ExtraInputGroup,
    // Error
  },
  data() {
    return {
      phoneNumberSetUp: {
        phoneValue: "",
        formattedPhoneValue: "",
        preventNextIteration: false,
      },
      hideDelete: true,
      Label: {},
      // "shouldReadOnly": this.shouldFieldReadOnly
    };
  },
  computed: {
    Owners: {
      get() {
        Object.assign(this.Label, ownerLabel);
        return this.$store.state.borrower.ownersData;
      },
    },

    prePopulatedData: {
      get() {
        return this.$store.state.borrower.prePopulatedData;
      },
    },
    shouldReadOnly: {
      get() {
        return this.shouldFieldReadOnly;
      },
    },
  },
  created() {
    if (
      this.$store.getters.getUserRoleID == 2 ||
      this.$store.getters.getUserRoleID == 7
    ) {
      if (this.$store.state.borrower.applicantData.applicationStatus != undefined) {
        this.statusName = this.$store.state.borrower.applicantData.applicationStatus;
        if (
          this.statusName == "Initialized" ||
          this.statusName == "Created" ||
          this.statusName == "Drafted" ||
          this.statusName == "Requested More Information"
        )
          this.hideDelete = false;
        else this.hideDelete = true;
      }
    }
  },
  methods: {
    ownerShipPercentage(event, maxNumber, counter) {
      let tempFormattingNumber, value;
      tempFormattingNumber = this.Owners[counter].ownedPercentage
        .replace(/[^\d,]/g, "")
        .slice(0, maxNumber);

      value = tempFormattingNumber.replace(/[^\d]/g, "");
      if (Number(value) > 100) {
        value = "100";
        this.Owners[counter].ownedPercentage = value;
        return this.Owners[counter].ownedPercentage;
      }
      this.Owners[counter].ownedPercentage = value;
    },
    async formatePhoneNumberToUSA(event, value, counter) {
      if (["Arrow", "Backspace", "Shift"].includes(event.key)) {
        this.phoneNumberSetUp.preventNextIteration = true;
        return;
      }
      if (this.preventNextIteration) {
        this.phoneNumberSetUp.preventNextIteration = false;
        return;
      }
      // let value =122222
      let phoneNumber = value.replace(/[^\d,]/g, "").slice(0, 10);
      // Format display value based on calculated currencyValue
      value = phoneNumber.replace(/(\d{1,3})(\d{1,3})(\d{1,4})/g, "$1-$2-$3");
      this.Owners[counter].phoneNumber = value;
    },
    // async checkValid(){
    //   const isFormCorrect = await this.v$.$validate();
    //   console.log(isFormCorrect);
    //   console.log(!isFormCorrect);
    //   console.log(this.v$.$validate());

    //   if (!isFormCorrect) return true;
    //   else return false;
    // },
    async storeOwner() {
      await this.$store
        .dispatch("UpdateownersData", this.Owners, { root: true })
        .then(() => {
          // return true
        })
        .catch((err) => {
          Promise.reject(err);
        });
    },
    async addOwners() {
      this.Owners.push({
        ownerName: "",
        ownership: "",
        gender: "",
        race: "",
        ethnicity: "",
        veteran: "",
        ownerEmail: "",
        ownerPhoneNo: "",
      });
    },
    deleteOwners(counter) {
      this.Owners.splice(counter, 1);
    },
  },
};
</script>
<style lang="scss" scoped>
@import "@/assets/styles/_mixins.scss";
.Owners {
  padding-top: 1rem;
  .owners-info {
    position: relative;
    .delete-owner-btn {
      position: absolute;
      right: 2%;
      top: 2%;
      button {
        height: 2.5rem;
        width: 2.5rem;
        border-radius: 50%;
        padding: 0.01rem;
        border: none;
        img {
          height: 100%;
        }
      }
    }
  }

  .row {
    margin: 0;
  }
  .form-group {
    padding: 0;
    position: relative;
    @include input-style;

    select:not([value=""]):valid ~ label {
      &:after {
        content: "" !important ;
        color: transparent !important ;
      }
    }
  }
}
</style>
