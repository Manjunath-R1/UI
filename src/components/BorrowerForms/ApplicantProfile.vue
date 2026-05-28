<template>
  <div class="Applicant-profile">
    <div class="row justify-content-between">
      <div class=" col-3 col-3-internal  form-group">
        <select  
        class="select-group"
        name="applicantProfile-Role"
          :id="`applicantProfile-Role`"
          v-bind="inputs.Roles.Role"
         @change="selectOption($event)"
        >
         
        <option v-for="TypeOfUSer in TypeOfUSers" :key="TypeOfUSer" :value="TypeOfUSer">
          {{TypeOfUSer}}
        </option>
        </select>
        <!-- <input
          required
          type="text"
          placeholder=" "
          name="applicantProfile-Role"
          :id="`applicantProfile-Role`"
          v-bind="inputs.Roles.Role"
        /> -->
        <label
          :for="`applicantProfile-Role`"
          class="required form__label"
        >
          {{ LabelRole }}
        </label>
      </div>
      <div class=" col-3 col-3-internal"></div>
      <div class=" col-3 col-3-internal"></div>
    </div>

    <div class="row justify-content-between">
      <div class=" col-3 col-3-internal  form-group">
        <input
          required
          type="text"
          placeholder=" "
          name="applicantProfile-Title"
          :id="`applicantProfile-Title`"
          v-bind="inputs.Roles.Title"
        />
        <label
          :for="`applicantProfile-Title`"
          class="required form__label"
        >
          {{ LabelTitle }}
        </label>
      </div>
      <div class=" col-3 col-3-internal  form-group">
        <input
          required
          type="text"
          placeholder=" "
          name="applicantProfile-FirstName"
          :id="`applicantProfile-FirstName`"
          v-bind="inputs.Roles.FirstName"
        />
        <label
          :for="`applicantProfile-FirstName`"
          class="required form__label"
        >
          {{ LabelFirstName }}
        </label>
      </div>
      <div class=" col-3 col-3-internal  form-group">
        <input
          required
          type="text"
          placeholder=" "
          name="applicantProfile-MiddleName"
          :id="`applicantProfile-MiddleName`"
          v-bind="inputs.Roles.MiddleName"
        />
        <label
          :for="`applicantProfile-MiddleName`"
          class=" form__label"
        >
          {{ LabelMiddleName }}
        </label>
      </div>
    </div>
    <div class="row justify-content-between">
      <div class=" col-3 col-3-internal  form-group">
        <input
          required
          type="text"
          placeholder=" "
          name="applicantProfile-LastName"
          :id="`applicantProfile-LastName`"
          v-bind="inputs.Roles.LastName"
        />
        <label
          :for="`applicantProfile-LastName`"
          class="required form__label"
        >
          {{ LabelLastName }}
        </label>
      </div>
      <div class=" col-3 col-3-internal  form-group">
        <input
          required
          type="text"
          placeholder=" "
          name="applicantProfile-EmailAddress"
          :id="`applicantProfile-EmailAddress`"
          v-bind="inputs.Roles.EmailAddress"
        />
        <label
          :for="`applicantProfile-EmailAddress`"
          class="required form__label"
        >
          {{ LabelEmailAddress }}
        </label>
      </div>
      <div class=" col-3 col-3-internal  form-group">
        <input
          required
          type="text"
          placeholder=" "
          name="applicantProfile-PhoneNumber"
          :id="`applicantProfile-PhoneNumber`"
          v-bind="inputs.Roles.PhoneNumber"
        />
        <label
          :for="`applicantProfile-PhoneNumber`"
          class="required form__label"
        >
          {{ LabelPhoneNumber }}
        </label>
      </div>
    </div>

    <div class="row justify-content-between">
      <div class=" col form-group">
        <input
          required
          type="text"
          placeholder=" "
          name="applicantProfile-CurrentAddress"
          id="applicantProfile-CurrentAddress"
          v-bind="inputs.Roles.CurrentAddress"
        />
        <label
          for="applicantProfile-CurrentAddress"
          class="form__label required"
        >
          {{ LabelCurrentAddress }}
        </label>
      </div>
    </div>

    <div class="row justify-content-between">
      <div class=" col-3 col-3-internal  form-group">
        <input
          required
          type="text"
          placeholder=" "
          name="applicantProfile-ZipCode"
          :id="`applicantProfile-ZipCode`"
          v-bind="inputs.Roles.ZipCode"
        />
        <label
          :for="`applicantProfile-ZipCode`"
          class="required form__label"
        >
          {{ LabelZipCode }}
        </label>
      </div>
      <div class=" col-3 col-3-internal  form-group">
        <input
          required
          type="text"
          placeholder=" "
          name="applicantProfile-City"
          :id="`applicantProfile-City`"
          v-bind="inputs.Roles.City"
        />
        <label
          :for="`applicantProfile-City`"
          class="required form__label"
        >
          {{ LabelCity }}
        </label>
      </div>
      <div class=" col-3 col-3-internal  form-group">
        <input
          required
          type="text"
          placeholder=" "
          name="applicantProfile-State"
          :id="`applicantProfile-State`"
          v-bind="inputs.Roles.State"
        />
        <label
          :for="`applicantProfile-State`"
          class="required form__label"
        >
          {{ LabelState }}
        </label>
      </div>
    </div>
    <div class="row justify-content-between">
      <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-SSNNo"
            id="applicantProfile-SSNNo"
            v-bind="inputs.Roles.SSNNo"
          />
          <label
            for="applicantProfile-SSNNo"
            class="required form__label"
          >
            {{ LabelSSNNo }}
          </label>
        </div>
        <div class=" col-3 col-3-internal  form-group"></div>
        <div class=" col-3 col-3-internal  form-group"></div>
    </div>
    <div
      class="applicant-info"
      v-for="(Role, counter) in inputs.Roles"
      v-bind:key="counter"
    >
      <hr :v-show="counter" />
      <span class="delete-roles-btn">
        <button @click="deleteRoles(counter)">
          <img src="@/assets/imgs/Delete.svg" alt="" />
        </button>
      </span>

      <div class="row justify-content-between">
        <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-Role"
            :id="`applicantProfile-Role${counter}`"
            v-bind="Role.Role"
          />
          <label
            :for="`applicantProfile-Role${counter}`"
            class="required form__label"
          >
            {{ LabelRole }}
          </label>
        </div>
        <div class=" col-3 col-3-internal"></div>
        <div class=" col-3 col-3-internal"></div>
      </div>

      <div class="row justify-content-between">
        <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-Title"
            :id="`applicantProfile-Title${counter}`"
            v-bind="Role.Title"
          />
          <label
            :for="`applicantProfile-Title${counter}`"
            class="required form__label"
          >
            {{ LabelTitle }}
          </label>
        </div>
        <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-FirstName"
            :id="`applicantProfile-FirstName${counter}`"
            v-bind="Role.FirstName"
          />
          <label
            :for="`applicantProfile-FirstName${counter}`"
            class="required form__label"
          >
            {{ LabelFirstName }}
          </label>
        </div>
        <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-MiddleName"
            :id="`applicantProfile-MiddleName${counter}`"
            v-bind="Role.MiddleName"
          />
          <label
            :for="`applicantProfile-MiddleName${counter}`"
            class=" form__label"
          >
            {{ LabelMiddleName }}
          </label>
        </div>
      </div>
      <div class="row justify-content-between">
        <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-LastName"
            :id="`applicantProfile-LastName${counter}`"
            v-bind="Role.LastName"
          />
          <label
            :for="`applicantProfile-LastName${counter}`"
            class="required form__label"
          >
            {{ LabelLastName }}
          </label>
        </div>
        <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-EmailAddress"
            :id="`applicantProfile-EmailAddress${counter}`"
            v-bind="Role.EmailAddress"
          />
          <label
            :for="`applicantProfile-EmailAddress${counter}`"
            class="required form__label"
          >
            {{ LabelEmailAddress }}
          </label>
        </div>
        <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-PhoneNumber"
            :id="`applicantProfile-PhoneNumber${counter}`"
            v-bind="Role.PhoneNumber"
          />
          <label
            :for="`applicantProfile-PhoneNumber${counter}`"
            class="required form__label"
          >
            {{ LabelPhoneNumber }}
          </label>
        </div>
      </div>

      <div class="row justify-content-between">
        <div class=" col form-group">
          <input
            required
            type="text"
            placeholder=" "
            :name="applicantProfile-CurrentAddress"
            :id="`applicantProfile-CurrentAddress${counter}`"
            v-bind="inputs.CurrentAddress"
          />
          <label
            :for="`applicantProfile-CurrentAddress${counter}`"
            class="form__label required"
          >
            {{ LabelCurrentAddress }}
          </label>
        </div>
      </div>

      <div class="row justify-content-between">
        <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-ZipCode"
            :id="`applicantProfile-ZipCode${counter}`"
            v-bind="Role.ZipCode"
          />
          <label
            :for="`applicantProfile-ZipCode${counter}`"
            class="required form__label"
          >
            {{ LabelZipCode }}
          </label>
        </div>
        <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-City"
            :id="`applicantProfile-City${counter}`"
            v-bind="Role.City"
          />
          <label
            :for="`applicantProfile-City${counter}`"
            class="required form__label"
          >
            {{ LabelCity }}
          </label>
        </div>
        <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-State"
            :id="`applicantProfile-State${counter}`"
            v-bind="Role.State"
          />
          <label
            :for="`applicantProfile-State${counter}`"
            class="required form__label"
          >
            {{ LabelState }}
          </label>
        </div>
      </div>
      <div class="row justify-content-between">
      <div class=" col-3 col-3-internal  form-group">
          <input
            required
            type="text"
            placeholder=" "
            name="applicantProfile-SSNNo"
            :id="`applicantProfile-SSNNo${counter}`"
            v-bind="Role.SSNNo"
          />
          <label
            :for="`applicantProfile-SSNNo${counter}`"
            class="required form__label"
          >
            {{ LabelSSNNo }}
          </label>
        </div>
        <div class=" col-3 col-3-internal  form-group"></div>
        <div class=" col-3 col-3-internal  form-group"></div>
    </div>
    </div>
    <hr />
    <div class="row">
      <span class="add-roles-btn">
        <BtnTertiary buttonName="Request additional User" @click="addRoles" />
      </span>
    </div>
  </div>
</template>
<script>
import BtnTertiary from "@/components/BtnTertiary.vue";

export default {
  components: {
    BtnTertiary,
  },
  data() {
    return {
      LabelRole: "Role ",
      LabelTitle: "Title",
      LabelFirstName: "First Name ",
      LabelMiddleName: "Middle Name",
      LabelLastName: "Last Name",
      LabelEmailAddress: "Email Address ",
      LabelPhoneNumber: "Phone Number ",
      LabelCurrentAddress: "Current Address ",
      LabelZipCode: "Zip Code ",
      LabelCity: "City",
      LabelState: "State ",
      LabelSSNNo: "SSN ",
      TypeOfUSers:["Owner" ,"CFO","Staff Member","Co-owner"],
      inputs: {
        Roles: [
          {
            Role: "",
            Title: "",
            FirstName: "",
            MiddleName: "",
            LastName: "",
            EmailAddress: "",
            PhoneNumber: "",
            CurrentAddress: " ",
            ZipCode: "",
            City: "",
            State: "",
            SSNNo:""
          },
        ],
      },
    };
  },
  methods: {
    addRoles() {
      this.inputs.Roles.push({
        Role: "",
        Title: "",
        FirstName: "",
        MiddleName: "",
        LastName: "",
        EmailAddress: "",
        PhoneNumber: "",
        CurrentAddress: " ",
        ZipCode: "",
        City: "",
        State: "",
      });
    },
    deleteRoles(counter) {
      this.inputs.Roles.splice(counter, 1);
    },
  },
};
</script>
<style lang="scss" scoped>
@import "@/assets/styles/_mixins.scss";
.Applicant-profile {
  padding-top: 2rem;
  height: 100%;
  overflow-y: auto;
  .row {
    padding-right: 10rem;
    margin: 0;
    .col-3-internal {
      width: 36rem;
      max-width: 30%;
      flex-basis: 50%;
      input {
        width: 100%;
      }
    }
  }
  .applicant-info {
    position: relative;
    .delete-roles-btn {
      position: absolute;
      right: 5%;
      button {
        height: 2.5rem;
        width: 2.5rem;
        border-radius: 50%;
        padding: 0.01rem;
        border: none;
        img{
          height: 100%;
        }
      }
    }
  }

  .add-roles-btn {
    button {
      font-size: 1.6rem;
      margin: 0rem;
      padding-left: 2.5rem;
      position: relative;
      &::before {
        content: "+";
        position: absolute;
        left: 0rem;
      }
      @media screen and (max-width: 1600px) {
        font-size: 1.4rem;
      }
    }
  }

  .form-group {
    padding: 0;
    position: relative;
    @include input-style;
  }
}
</style>
