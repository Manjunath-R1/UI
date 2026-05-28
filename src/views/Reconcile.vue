<template>
  <BasicComponent>
    <template v-slot:breadCrumb>
      <BreadCrumb :crumbs="crumbs" @selected="selected" />
    </template>
    <template v-slot:mainSection>

  <div class="d-flex justify-content-center align-items-center p-5 mt-5">
    <div class="p-4 " style="max-width: 700px; width: 100%;">
      <!-- Upload row with label left and input right -->
      <div class="row align-items-center mb-4">
        <div class="col-6">
          <h3 class="mb-0" style="white-space: nowrap;">Upload the file here:</h3>
        </div>
        <div class="col-auto">
          <input
            class="form__label form-file__label required"
            type="file"
            id="documents-extraDocs"
            style=" width:173px; background-color: transparent; font-size: 1.25rem; border: 1.5px solid #888; border-radius: 0.5rem; color: #333; padding: 0.5rem 1rem; white-space: nowrap;
       padding: 0;"
            accept=".xlsx"
            @change="showPreview($event)"
          />
        </div>
      </div>

      <!-- File Name and Status row - left aligned using columns -->
      <div class="row mb-4" style="max-width: 420px;">
        <div class="col-10 d-flex align-items-center">
          <h4 class="me-2 mb-0" style="margin-right: 4px;">File Name:</h4>
          <span id="uploadedFileName">
            <strong style="font-size: 1.25rem !important;">{{ uploadedFileName }}</strong>
          </span>
        </div>
        <div class="col-2 d-flex align-items-center">
          <h4 class="me-2 mb-0" style="margin-right: 4px;">Status:</h4>
          <span id="status" :style="{ color: uploadedStatus === 'Completed' ? 'green' : 'inherit' }">
            <strong style="font-size: 1.25rem !important;">{{ uploadedStatus }}</strong>
          </span>
        </div>
      </div>

      <div v-if="ErrorMessage !== ''" :style="{ color: ErrorMessage !== '' ? 'red' : 'inherit' }" class="mb-4" style="max-width: 560px;">
        <strong style="font-size: 1.25rem !important;">{{ ErrorMessage }}</strong>
      </div>

    
    </div>
  </div>
<div class="d-flex justify-content-center align-items-center">
    <div class="p-4 " style="max-width: 700px; width: 100%;">
      <!-- Download row with label left and button right -->
      <div class="row align-items-center">
        <div class="col-6">
          <h4>Please click here to download the template:</h4>
        </div>
        <div class="col-auto">
          <button @click="downloadReconcileFile"
            class="btn btn-lg d-inline-flex align-items-center"
            style="background-color: transparent; font-size: 1.25rem; border: 1.5px solid #888; border-radius: 0.5rem; color: #333; padding: 0.5rem 1rem; white-space: nowrap;">
            <img src="@/assets/imgs/download.svg"
              alt="Download Icon"
              title="Download Template"
              style="width: 30px; height: 20px; margin-right: 8px;" />
            <strong>Download Template</strong>
          </button>
        </div>
      </div>
    </div>
  </div>
  </template>
  </BasicComponent>
  <LoadingMask v-if="isLoading === true" />
</template>

<script>

import BasicComponent from "@/components/BasicComponent.vue";
import BreadCrumb from "@/components/BreadCrumb";
export default {
 data() {
   return {
     file: null,
     uploadedFileName: '',
     uploadedStatus:'',
     ErrorMessage:''
   };
 },
 components: {
  BasicComponent,
  BreadCrumb,
},
 methods: {
downloadReconcileFile(){
      this.$store.dispatch("updateLoaderFlag", true);    
      this.$store
        .dispatch("downloadGrantApplicationTemplate")
        .then((res) => {
          this.$store.dispatch("updateLoaderFlag", false);
          Promise.resolve(res);
        })
        .catch((err) => {
          Promise.reject(err);
        });
     // this.$emit('exportLoanApplications')
    },

   showPreview(e) {
    var files = e.target.files || e.dataTransfer.files;

    if (!files.length) return;
    this.newFiles = e.target.files;
    var data = {
      file: this.newFiles[0],
    };

    if (this.newFiles.length) {
      //Max file size < 25mb
      if (data.file.size > 26214400) {
        this.toasterMessage("", "Max file size should be < 25MB", "danger");
        return;
      }

      var filename = data.file.name.toLowerCase();
      var fileExt = filename.split(".").pop();
      if (fileExt != "xlsx") {
        this.toasterMessage("", "Unsupported file format", "danger");
        return;
      }

      const fileSelected = e.target; //this.$refs.fileInput
      fileSelected.type = "text";
      fileSelected.type = "file";
      this.uploadedFileName = filename;
      this.uploadedStatus = "Uploaded";
      //upload files
      this.$store.dispatch("updateLoaderFlag", true);
      this.$store
        .dispatch("UploadReconcileFile", data)
        .then((res) => {
          if (res.status === 200) {
            console.log(res);
            if(res.data.isSuccess)
            {
              this.uploadedStatus = "Completed";
              this.ErrorMessage = '';
            }
            else{
              this.ErrorMessage = res.data.message;
              this.uploadedStatus = '';
              //this.toasterMessage("", res.data.message, "danger");
            }
            //this.toasterMessage("", "File uploaded Successfully", "success");
            
          }
          this.$store.dispatch("updateLoaderFlag", false);
        })
        .catch((err) => {
          this.$store.dispatch("updateLoaderFlag", false);
          Promise.reject(err);
        });
    }
  }
 },computed: {
  isLoading: {
    get() {
      return this.$store.state.showLoader;
    },
  },
},
};
</script>
