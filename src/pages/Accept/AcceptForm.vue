<template>
  <q-layout
    style="background-image: linear-gradient(#00bfff, #fffaf0); padding-top: 0%"
  >
    <q-btn
      icon="arrow_back"
      flat
      class="q-ml-xs q-mt-lg"
      style="z-index: 999; cursor: pointer"
      to="/"
    />
    <Header class="q-ml-md q-mt-xs" style="z-index: 9" />
    <div class="q-px-lg row" style="padding-top: 10%">
      <p class="q-mt-md col-2">Search:</p>
      <q-input class="col" type="search" />
    </div>
    <div class="q-ml-md q-mt-lg">
      <p>Request:</p>
    </div>
    <div class="q-pa-md" v-for="work in services" :key="work" v-bind="work">
      <q-card class="row" @click="serviceForm">
        <q-card-section class="col-2">
          <q-img
            :src="work.image"
            width="60px"
            height="60px"
            style="border-radius: 0px"
            class="q-pa-lg"
        /></q-card-section>
        <div class="col-6 q-ml-xl q-my-sm" style="font-size: 10px">
          <div class="col q-ml-md">{{ work.fullName }}</div>
          <div class="col q-ml-md">{{ work.address }}</div>
          <div class="col q-ml-md">{{ work.contact }}</div>
          <div
            class="row col q-ml-md q-mt-md"
            style="margin-left: auto; margin-right: auto"
          >
            <q-btn
              class="col q-mx-lg"
              size="10px"
              label="Accept"
              color="green"
            />
            <q-btn class="col" size="10px" label="Decline" color="red" />
          </div>
        </div>
      </q-card>
    </div>
  </q-layout>
</template>

<script setup>
import HeaderView from "src/components/HeaderView/HeaderView.vue";
import { ref } from "vue";

const services = ref([
  {
    fullName: "Felizar Amorsolo",
    address: "Makati City",
    contact: "+639568496498",
    image: "https://cdn-icons-png.flaticon.com/512/16/16467.png",
  },
  {
    fullName: "Felizar Amorsolo",
    address: "Makati City",
    contact: "+639568496498",
    image: "https://cdn-icons-png.flaticon.com/512/16/16467.png",
  },
  {
    fullName: "Felizar Amorsolo",
    address: "Makati City",
    contact: "+639568496498",
    image: "https://cdn-icons-png.flaticon.com/512/16/16467.png",
  },
]);
</script>

<style></style>
