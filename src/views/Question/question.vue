<template>
  <div class="question">
    <BasicComponent :heading="getPageHeader()">
      <template v-slot:breadCrumb>
        <BreadCrumb :crumbs="crumbs" @selected="selected" />
      </template>
      <template v-slot:mainSection>
        <div class="form-section">
          <div class="row form-section__multi-form">
            <div class="col-12 form-section__multi-form__forms p-0">
              <div class="horizontal">
                <div>
                  <div class="row">
                    <div class="col  form-group">
                      <input
                        required
                        placeholder=" "
                        type="text"
                        id="question-questionText"
                        name="question-questionText"
                        v-model="inputs.questionText"
                        @focus="checkQuestionText()"
                        @blur="checkQuestionText()"
                        :disabled=isDisable
                        :readonly=isDisable
                      />
                      <Error v-if="questionsError.isError==true">
                            <p>
                            <small>
                                {{questionsError.message}}
                            </small>
                            </p>
                        </Error>

                      <label for="question-questionText" class="form__label required">
                        Question Text</label>
                    </div>
                  </div>
                </div>
                <hr>
                <div class="forms-btns row justify-content-end d-flex">
                  <span v-if="userRoleID !=8">
                    <BtnPrimary :buttonName="`Save`" @click="saveQuestion()" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <LoadingMask v-if="isLoading === true" />
      </template>
    </BasicComponent>
  </div>
</template>
<script>
import BasicComponent from "@/components/BasicComponent.vue";
import BreadCrumb from "@/components/BreadCrumb";
import BtnPrimary from "@/components/BtnPrimary.vue";
import Label from "@/textStore.js";
import Error from "@/components/Error.vue";
export default {
  components: {
    BasicComponent,
    BreadCrumb,
    BtnPrimary,
    Error,
  },
  data() {
    return {
      labels: {},
      heading:'',
      questionsError:{
          message:"Enter Question Text",
          isError:false
      },
      crumbs: ["Questions", "Question"],
      phoneNumberSetUp: {
        phoneValue: "",
        formattedPhoneValue: "",
        preventNextIteration: false,
      },
    };
  },
props: {
    questionID: {
      type: Number,
      default: 0,
    }
  },
mounted() {
      if (this.questionID > 0) {
        this.$store.dispatch("updateLoaderFlag",true)
        this.$store.dispatch("getQuestion", this.questionID)
          .then((res) => {
            this.$store.dispatch("updateLoaderFlag",false)
            Promise.resolve(res);           
          })
          .catch((err) => {
            this.$store.dispatch("updateLoaderFlag",false)
              this.toasterMessage("", err, "danger");
            Promise.reject(err);
          });
      }
      else{
         this.$store.state.question.questionData= {
             questionText: "",
            active: "",
            questionID: 0,
         } 
      }
  },
  computed: {
    inputs: {
      get() {
        Object.assign(this.labels, Label.questionLabel);
        return this.$store.state.question.questionData;
      },
    },
    isLoading: {
      get() {
        return this.$store.state.showLoader;
      },
    },
      userRoleID() {
      return this.$store.getters.getUserRoleID; 
    },
    isDisable: {
      get() {
        if(this.userRoleID ==8){
          return true
        }
        else{
          return false
        }
      },
    
    },
  },
  methods:{
      getPageHeader()
    {
        let questionText = this.$store.state.question.questionData.questionText;
       if(questionText === undefined || questionText === "")   
        this.heading = "New Question";
        else
        this.heading = questionText;
        return this.heading;
    },
      selected(crumb) {
      if (crumb == "Questions") {
        this.$router.push("/questionsLists");
      }
    },
     
    checkQuestionText(){
        if(this.inputs.questionText.trim()==" "){
            this.questionsError.isError=true
        }
        else{
            this.questionsError.isError=false
        }
    },
    saveQuestion(){
        if(this.inputs.questionText.trim()==""){
            this.questionsError.isError=true
        }
        else{
           let param= this.inputs
      this.$store.dispatch("updateLoaderFlag",true)
        this.$store.dispatch("saveOrUpdateQuestion", param, { root: true })
        .then((res)=>{
            this.$store.dispatch("updateLoaderFlag",false)
              this.toasterMessage("", res.message, "success");
              this.$router.push("/question/form/"+res.questionID);
        })
        .catch((err)=>{
            this.$store.dispatch("updateLoaderFlag",false)
              this.toasterMessage("", err.message, "danger");

        }) 
        }
        
        
    }
  },
};
</script>
<style lang="scss" scoped>
@import "@/assets/styles/_mixins.scss";
.question {
  .form-group {
    padding: 0;
    position: relative;
    @include input-style;
  }
  .row,col-3,col-6{
      margin: auto 0rem;
      padding: 0rem;
  }
  .form-section__multi-form{
         
          @media screen and(max-width:580px) {
            min-height: 78vh;
          }
        }
}
</style>
