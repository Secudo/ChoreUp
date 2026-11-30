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
    <Header class="q-ml-md q-mt-xs" style="z-index: 9" />

    <div class="q-pa-xl q-mt-xl row">
      <q-img
        class="q-mr-md"
        src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png"
        style="width: 100px; height: 100px; border-radius: 10px"
      />
      <div class="column col">
        <div class="q-mt-xl">Name: Jose Rizal</div>
        <div class="q-mt-xs">Info: Lorem ipsum dolor</div>
      </div>
      <div class="">sit amet consectetur, adipisicing elit. Dignissimos</div>
    </div>
    <div class="q-ml-xl text-h6">Request:</div>
    <q-input
      class="q-mx-lg"
      filled
      v-model="text"
      :dense="dense"
      type="textarea"
    />
    <div class="text-center q-mt-xl">
      <q-btn label="NEXT" color="blue" @click="next" />
    </div>
  </q-layout>
</template>

<script setup>
import HeaderView from "src/components/HeaderView/HeaderView.vue";
import { useRouter } from "vue-router";
const router = useRouter();

const back = () => {
  router.push({
    path: "/service-list",
  });
};
const next = () => {
  router.push({
    path: "/service-start",
  });
};
</script>

<style></style>
