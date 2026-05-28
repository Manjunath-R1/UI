<template>
  <div class="FileUploadDisplay">
    <!-- <div class=" col-3 form-group form-file"> -->
    <div class="FileUploadDisplay__preview">
      <img />
    </div>
    <input
      required
      class="FileUploadDisplay__input"
      type="file"
      name="documents-FilesBusinessPlan"
      id="documents-FilesBusinessPlan"
      v-bind="fileSrc"
      @input="fileSrc"
      @change="showPreview()"
    />
    <label
      for="documents-FilesBusinessPlan"
      class="form__label FileUploadDisplay__label required"
      >Purpose of the Gran
      <!-- {{ LabelBusinessName }} -->
    </label>
  </div>
  <!-- </div> -->
</template>
<script>
export default {
  props: {},
  data() {
    return {
      fileSrc: [],
    };
  },
  methods: {
    async showPreview(e) {
      let files = (await e.target.files) || e.dataTransfer.files;
      if (!files.length) return;
      let src = URL.createObjectURL(e.target.files[0]);
      let preview = document.querySelector(".FileUploadDisplay > img");
      preview.src = src;
      this.fileSrc.push(src);
      preview.parentElement.style.display = "block";
    },
  },
};
</script>
<style lang="scss" scoped>
.FileUploadDisplay {
  position: relative;
  height: 100%;
  width: 100%;
  &__input {
    display: none;
  }
  &__label {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    font: normal normal normal 16px/18px;
    color: $primary-color-red;
    &::before {
      content: "+";
      height: 2.8rem;
      font-size: 2.8rem;
      text-align: center;
      margin: 0.5rem;
    }
  }
  &__preview {
    position: absolute;
    width: 100%;
    height: 25rem;
    display: none;
    img {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
