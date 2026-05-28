<template>
  <button class="tertiary-btn">
    <!-- Login -->
    {{ buttonName }}
  </button>
</template>
<script>
export default {
  props: {
    buttonName: {
      type: String,
      required: true,
    },
  },
};
</script>
<style lang="scss" scoped>
.tertiary-btn {
  margin: 0.5rem 0rem;
    white-space: nowrap ;
  overflow-wrap: normal;
  word-break: keep-all;
  padding:0 1rem;
  height: 4.5rem;//5rem;
  width: 100%;
  background: transparent;//$primary-color-red;
  border: 1px solid transparent;//$primary-color-red;
  border-radius: 3px;
  color: $primary-color-red;
  font-size: 1.4rem;
  font-weight: bold;
  text-transform: uppercase;
  transition: 0.3s ease-out;
  &:hover {
    color: $primary-color-red-light;
  }
  &:active {
    color: $primary-color-red-dark;
    background-color:#FFE6EA;// $primary-color-red-darkest;
  }
}
</style>
