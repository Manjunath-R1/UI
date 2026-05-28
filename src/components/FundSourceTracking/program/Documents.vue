<template>
  <div class="documents pr-1">
    <div class="row m-0 d-flex align-items-center documents-header px-0 pb-3">
      <div class="text col-12 d-flex justify-content-end px-0">
        <p class="add-router  px-1 mx-1">
          <router-link to="/documentsLists">
            Add Document to list </router-link
          >(Add new, Edit)
        </p>
      </div>
    </div>
    
    <div class="row m-0 d-flex align-items-center documents-header px-0 pb-3">
      <div class="heading col-4">
        <h3>Select document type - {{ isIndividualChecked ? 'Individual' : 'Business Entity' }}</h3>
        
      </div>
      <div class="text col-4 d-flex justify-content-start heading px-0">
       <div class="d-flex justify-content-center align-items-center form-check" >
          <input
          class="mx-2"
            type="checkbox"
            :name="Individual"
            :id="IndividualTrue"
            v-model="isIndividualChecked"
            :value="'true'"
             @change="onIndividualCheckboxChange"
          />
          <label class=" form-check-label mx-1"
         :for="IndividualTrue" >
          Individual Documents
        </label>
        </div>
      </div>
      <div class="text col-4 d-flex justify-content-end px-0">
        <p
          class="text-data mr-4"
          v-if="documentDatas.filter((x) => x.isActive == true).length > 0"
        >
          is Mandatory ?
        </p>
      </div>
    </div>
    <div
      class=" documents-data px-1 "
      v-for="documentData in documentDatas"
      :key="documentData.documentID"
    >
      <DataWithRadioAndYesOrNO
        :titleData="documentData.documentName"
        :isActive="documentData.isActive"
        :isMandatory="documentData.isMandatory"
        :uniqueId="documentData.documentID"
        @updateData="getUpdateData($event)"
      />
    </div>
  </div>
</template>
<script>
import DataWithRadioAndYesOrNO from "@/components/DataWithRadioAndYesOrNO";

export default {
  data() {
    return {
      documentDatas: [],
      programDoc: [],
      isIndividualChecked: false,
    };
  },
  components: {
    DataWithRadioAndYesOrNO
  },
  created() {
    let id = this.$store.state.fundSource.fundingSource.fundingSourceID;
    this.$store.dispatch("GetProgramWiseAgreement", {
          id: id,
          isIndividualChecked: this.isIndividualChecked
        });
    this.documentDatas=[]
    this.$store
      .dispatch("GetProgramDocuments", {
          id: id,
          isIndividualChecked: this.isIndividualChecked
        })
      .then((res) => {
        this.documentDatas = res;
      })
      .catch((err) => {
        Promise.reject(err);
      });
  },
  computed: {
    documentData: {
      get() {
        return this.documentDatas;
      },
    },
  },
  methods: {
    onIndividualCheckboxChange() {
      const id = this.$store.state.fundSource.fundingSource.fundingSourceID;
        
        this.$store.dispatch("GetProgramWiseAgreement", {
          id: id,
          isIndividualChecked: this.isIndividualChecked
        });
        this.documentDatas = [];
        
        this.$store
          .dispatch("GetProgramDocuments",{
          id: id,
          isIndividualChecked: this.isIndividualChecked
        })
          .then((res) => {
            this.documentDatas = res;
            //this.isIndividualChecked = true;
          })
          .catch((err) => {
            console.error("Error fetching documents:", err);
          });
    },
    getUpdateData(data) {
      let index = this.documentDatas.findIndex((e) => e.documentID === data.id);
      if (index > -1) {
        this.documentDatas[index].isActive = data.CheckButtonData;
        this.documentDatas[index].isMandatory = data.RadioButtonData;
      }
    },
    saveDocument() {
      this.$store.state.fundSource.program.programQuestions = this.documentDatas;
      this.$store.state.fundSource.fundingSource.fundingSourceID;
      let selectedDoc = this.documentDatas.filter((x) => x.isActive === true);
      this.programDoc = [];
      selectedDoc.forEach((element) => {
        this.programDoc.push({
          programDocumentID: element.programDocumentID,
          documentID: element.documentID,
          isMandatory: element.isMandatory,
          displayOrder: 0,
          isDeleted: false,
        });
      });

      data;
      let id = this.$store.state.fundSource.fundingSource.fundingSourceID;
      let data = {
        fundingSourceID: id,
        programDocuments: this.programDoc,
        isIndividual: this.isIndividualChecked
      };
      this.$store.dispatch("updateLoaderFlag", true);
      this.$store
        .dispatch("SaveOrUpdateProgramDocument", data)
        .then((res) => {
          this.$store.dispatch("GetProgramDocuments", {
          id: id,
          isIndividualChecked: this.isIndividualChecked
        }).then((res) => {
            this.documentDatas = res;
          });
          this.toasterMessage("", res.data.message, "success");
          this.$store.dispatch("updateLoaderFlag", false);
        })
        .catch((err) => {
          console.log(err);
          this.toasterMessage("", "Failed to save", "danger");
          this.$store.dispatch("updateLoaderFlag", false);
        });
    },
  },
};
</script>
<style lang="scss" scoped>
.documents {
  color: $primary-color-black;
  .text-data {
    // overflow-x: hidden;
    font-size: 1.6rem;
    padding: 0rem;
    margin: 0rem;
    @media screen and (max-width: 1600px) {
      font-size: 1.4rem;
    }
      

  }
  .form-check-label{
        font-size: 1.6rem;
    color: $primary-color-black;
    @media screen and (max-width: 1600px){
        font-size: 1.4rem;
    }
  }
  .add-router {
    cursor: pointer;
    font-size: 1.6rem;
  }
}
</style>
