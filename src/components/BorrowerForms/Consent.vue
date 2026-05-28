<template>
<div  class="consent">
      <div class="consent__para">
    <h4>
      {{h4}}
    </h4>
    <p>
      {{p1}}
    <!-- </p> -->
    <br>
    <br>
    <!-- <p> -->
      {{p2}}
    </p>
  </div>

  <div class="btn-group consent__button" data-toggle="buttons">
    <label class="btn active">
      <input type="checkbox" name="" id="" autocomplete="off" />
     {{checkboxText}}
    </label>
  </div>
</div>
</template>
<script>
export default {
  data(){
    return{
      h4:'We value Your Privacy',
      p1:`You understand that by clicking on the I AGREE checkbox immediately
      following this notice, you are providing "written instruction" to NUL
      under the Fair Credit Reporting Act authorizing NUL to obtain information
      from your personal / business credit profile or other information from the
      National Credit Bureaus.`,
      p2:`You authorize NUL to obtain such information solely to prequalify you for
      credit options.`,
      checkboxText:` I agree to the above terms and conditions.`
    }
  }
};
</script>
<style lang="scss" scoped>
.consent{
    max-width: 95%;
    padding:6rem 0;//9rem
    color: $primary-color-black;

    &__para{
        h4{
            font-size: 2.4rem;
        }
        p{
            font-size: 1.6rem;
            margin: 3rem 0;
        }
    }
    &__button{
        margin: 2rem 0;
        label{
        box-shadow: none;
        font-size: 1.6rem;
        padding: 0;
        input{
           margin-right:1rem;
        }
        }
    }
}
</style>
