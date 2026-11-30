<template>
  <q-layout
    style="background-image: linear-gradient(#00bfff, #fffaf0); padding-top: 0%"
  >
    <q-btn
      icon="arrow_back"
      flat
      class="q-ml-xs q-mt-lg"
      style="z-index: 999; cursor: pointer"
      @click="back"
    />
    <HeaderView class="q-ml-md q-mt-xs" style="z-index: 9" />

    <div id="app" class="q-pa-xl text-center">
      <div
        style="
          background-color: #00bfff;
          font-size: 5vh;
          width: 100%;
          padding: 20px;
          border-radius: 10px;
        "
      >
        {{ formattedElapsedTime }}
      </div>
      <q-btn @click="start" class="q-mx-sm q-mt-md" color="green">Start</q-btn>
    </div>
    <div class="column q-px-lg">
      <div style="font-size: 2.5vh" class="col">
        <p>Payment per Hour: <span class="q-ml-xl">3$</span></p>
      </div>
      <div style="font-size: 2.5vh">
        <p>Interest:<span class="q-ml-xl">10%</span></p>
      </div>
      <div style="font-size: 2vh.5">Total:</div>
    </div>

    <div class="text-center">
      <q-btn @click="stop" class="q-my-lg" color="red" style="width: 25%"
        >Stop</q-btn
      >
      <div style="font-size: 3vh">Rate:</div>
      <q-rating
        v-model="ratingModel"
        size="3.5em"
        color="yellow-5"
        icon="star_border"
        icon-selected="star"
      />
      <div class="q-mt-xl">
        <q-btn @click="submit" color="green" label="Submit" />
      </div>
    </div>
  </q-layout>
</template>

<script>
import { useRouter } from "vue-router";
import HeaderView from "src/components/HeaderView/HeaderView.vue";
import { ref } from "vue";

export default {
  name: "App",
  setup() {
    const router = useRouter();
    const back = () => {
      router.go(-1);
    };
    const submit = () => {
      router.push({
        path: "/",
      });
    };
    return {
      back,
      submit,
      ratingModel: ref(3),
    };
  },
  data() {
    return {
      elapsedTime: 0,
      timer: undefined,
    };
  },
  computed: {
    formattedElapsedTime() {
      const date = new Date(null);
      date.setSeconds(this.elapsedTime / 1000);
      const utc = date.toUTCString();
      return utc.substr(utc.indexOf(":") - 2, 8);
    },
  },
  methods: {
    start() {
      this.timer = setInterval(() => {
        this.elapsedTime += 1000;
      }, 1000);
    },
    stop() {
      clearInterval(this.timer);
    },
    reset() {
      this.elapsedTime = 0;
      router.push({
        path: "/",
      });
    },
  },
  components: { HeaderView },
};
</script>

<style></style>
