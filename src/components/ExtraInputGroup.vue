<template>
    <div class="ExtraInputGroup">

        <span class="delete-btn">
        <button v-show="counter >= 1" @click="deleteData(counter)">
          <img src="@/assets/imgs/Delete.svg" alt="del" />
        </button>
      </span>
      <span class="expandShrink">
          <button>
              <img src="@/assets/imgs/up.svg" alt="expandShrink" />
              <!-- <img src="@/assets/imgs/down.svg" alt="expandShrink" /> -->
          </button>
      </span>
      <slots>
          <!-- inputing data -->
      </slots>
    </div>
</template>
<script>
export default {
}
</script>
<style lang="scss" scoped>
.ExtraInputGroup {
    padding: 1rem 0rem;
    padding: 1rem 0rem;
    position: relative;
    .delete-btn,.expandShrink {
      position: absolute;
      right: 3%;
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
    .expandShrink{
        position: absolute;
        right: 6%;
    }
  }
</style>