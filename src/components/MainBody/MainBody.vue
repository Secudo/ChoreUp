<template>
  <div style="height: calc(40vh - 50px)">
    <div class="q-my-md text-h6">Services:</div>
    <GMapMap
      :center="center"
      :zoom="10"
      map-type-id="terrain"
      style="border-radius: 20px"
    >
      <GMapCluster :zoomOnClick="true">
        <GMapMarker
          :key="index"
          v-for="(m, index) in initMap"
          :position="m.position"
          :clickable="true"
          :draggable="true"
          @click="center = m.position"
        />
      </GMapCluster>
    </GMapMap>
    <div class="q-mt-md text-h6">
      List of Available Services:
      <q-btn to="/accept-form" class="q-ml-md" color="green" label="Request" />
    </div>
    <div class="q-pb-xl" style="padding-bottom: 30%">
      <q-splitter
        v-model="splitterModel"
        unit="px"
        style="height: 300px"
        class="q-mt-md"
        disable
      >
        <template v-slot:before>
          <div class="q-ml-sm">
            <div class="text-h7 q-mb-md">Types:</div>
            <q-btn round style="width: 45px; height: 45px" class="q-mb-sm">
              <q-avatar size="50px">
                <img
                  src="https://banner2.cleanpng.com/20180408/vjq/kisspng-dishwasher-computer-icons-tableware-dishwasher-5acac37005ea38.1658341115232377440242.jpg"
                />
              </q-avatar>
            </q-btn>
            <q-btn round style="width: 45px; height: 45px" class="q-my-sm">
              <q-avatar size="50px">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Deus_WikiProject_Engineering_Logo.png"
                />
              </q-avatar>
            </q-btn>
            <q-btn round style="width: 45px; height: 45px" class="q-my-sm">
              <q-avatar size="50px">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Deus_WikiProject_Engineering_Logo.png"
                />
              </q-avatar>
            </q-btn>
            <q-btn round style="width: 45px; height: 45px" class="q-my-sm">
              <q-avatar size="50px">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Deus_WikiProject_Engineering_Logo.png"
                />
              </q-avatar>
            </q-btn>
          </div>
        </template>

        <template v-slot:after>
          <div class="text-h7 q-ml-md">Services:</div>
          <div
            class="q-pa-sm"
            v-for="work in services"
            :key="work"
            v-bind="work"
          >
            <q-card class="row q-my-xs">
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
        </template>
      </q-splitter>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
const splitterModel = ref(70);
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

const center = { lat: 51.093048, lng: 6.84212 };
const markers = [
  {
    position: {
      lat: -34.397,
      lng: 150.644,
    },
  },
  {
    position: {
      lat: -34.397,
      lng: 150.644,
    },
  },
  {
    position: {
      lat: -34.397,
      lng: 150.644,
    },
  },
  {
    position: {
      lat: -34.397,
      lng: 150.644,
    },
  },
];
// Note: This example requires that you consent to location sharing when
// prompted by your browser. If you see the error "The Geolocation service
// failed.", it means you probably did not give permission for the browser to
// locate you.
let map, infoWindow;
</script>

<style></style>
