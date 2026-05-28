<template> 
<div class="agreement pr-2">
  <div class="row d-flex align-items-center questions-header px-0 pb-4">
    <div class="heading col-4">
                <h3>User Agreement - {{ isIndividualChecked ? 'Individual' : 'Business Entity' }}</h3>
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
          Individual Agreement
        </label>
        </div>
            </div>
  </div>
    <QuillEditor ref="agreement" theme="snow" :toolbar="toolbarOptions" />
</div>  
</template>

<script>
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css';
 
export default { 
   data(){
        return {
            data : 'Hello',
            isIndividualChecked: false,
             content: "<p> </p>",
             toolbarOptions : [
                        ['bold', 'italic', 'underline', 'strike','link'],        // toggled buttons
                        [{ 'size': ['small', false, 'large', 'huge'] }],  // custom dropdown
                        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
                        [{ 'color': [] }, { 'background': [] }],          // dropdown with defaults from theme                                       
                        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                        [{ 'script': 'sub'}, { 'script': 'super' }],      // superscript/subscript
                        [{ 'indent': '-1'}, { 'indent': '+1' }],          // outdent/indent
                        [{ 'direction': 'rtl' }],                       // text direction
                        [{ 'align': [] }],
                        ['clean']                                         // remove formatting button
                      ]
        };
    },
    computed: {
      editor() {
        return this.$refs.agreement
      },
    },
    components: {
   QuillEditor
  },
  created(){
  },
  mounted() {
    this.GetProgramWiseAgreement()
    // show the predefined data
    //  this.editor.setHTML(this.content)
  },

  methods: {
    onIndividualCheckboxChange(){
        this.GetProgramWiseAgreement();
    },
    async GetProgramWiseAgreement(){
      this.content = " ";
      let id = this.$store.state.fundSource.fundingSource.fundingSourceID;
      await this.$store
          .dispatch("GetProgramWiseAgreement", {id:id, isIndividualChecked: this.isIndividualChecked})
          .then((res)=>{
             this.content = " ";
            this.content = res.agreementBody
            this.editor.setHTML(this.content)
          })
          .catch(()=>{
            this.content = " "
            this.editor.setHTML(this.content)
          })
    },
    async saveAgreement() {   
      this.$store.dispatch("updateLoaderFlag", true);
       let data = {
        content: this.editor.getHTML(),
        isIndividualChecked: this.isIndividualChecked
      };
      //save the data
    this.content =this.editor.getHTML();
     await this.$store
     .dispatch("SaveOrUpdateAgreementData", data)
          .then((res)=>{
            this.toasterMessage('',res.data.message,'success')
            this.$store.dispatch("updateLoaderFlag", false);
          })
          .catch((err)=>{
            console.log(err)
            this.toasterMessage('','Failed to save','danger')
            this.$store.dispatch("updateLoaderFlag", false);
          })
     
      
    },
  }  
};
</script>

<style lang="scss" scoped>
 .form-check-label{
        font-size: 1.6rem;
    color: $primary-color-black;
    @media screen and (max-width: 1600px){
        font-size: 1.4rem;
    }
  }
.agreement{
  .ql-container{
    min-height:25rem;
  }
}

</style>
