<template>
  <q-layout style="background-image: linear-gradient(#00bfff, #fffaf0)">
    <Header />
    <div class="q-px-lg row" style="padding-top: 25%">
      <p class="q-mt-md col-2">Search:</p>
      <q-input class="col" type="search" />
    </div>
    <div class="q-ml-md q-mt-lg">
      <p>SERVICES:</p>
    </div>
    <div class="q-pa-sm" v-for="work in services" :key="work" v-bind="work">
      <q-card class="row q-my-xs" @click="serviceForm">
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
            v-for="types in work.typeOfWork"
            :key="types"
            v-bind="types"
            class="col q-ml-md"
          >
            {{ types.skill }}
          </div>
        </div>
      </q-card>
    </div>

    <Footer />
  </q-layout>
</template>

<script setup>
import { ref } from "vue";
import HeaderView from "src/components/HeaderView/HeaderView.vue";
import FooterView from "src/components/FooterView/FooterView.vue";
import { useRouter } from "vue-router";
const router = useRouter();
const services = ref([
  {
    fullName: "Felizar Amorsolo",
    address: "Makati City",
    contact: "+639568496498",
    typeOfWork: [
      {
        skill: "Carpented,",
      },
      {
        skill: "Mason,",
      },
      {
        skill: "Helper",
      },
    ],
    image:
      "https://cdn5.vectorstock.com/i/1000x1000/76/44/cartoon-man-builder-vector-21527644.jpg",
  },
  {
    fullName: "Felizar Amorsolo",
    address: "Makati City",
    contact: "+639568496498",
    typeOfWork: [
      {
        skill: "Carpented,",
      },
      {
        skill: "Mason,",
      },
      {
        skill: "Helper",
      },
    ],
    image:
      "https://cdn5.vectorstock.com/i/1000x1000/76/44/cartoon-man-builder-vector-21527644.jpg",
  },
  {
    fullName: "Felizar Amorsolo",
    address: "Makati City",
    contact: "+639568496498",
    typeOfWork: [
      {
        skill: "Carpented,",
      },
      {
        skill: "Mason,",
      },
      {
        skill: "Helper",
      },
    ],
    image:
      "https://cdn5.vectorstock.com/i/1000x1000/76/44/cartoon-man-builder-vector-21527644.jpg",
  },
]);

const serviceForm = () => {
  router.push({
    path: "/service-form",
  });
};
</script>

<style></style>
