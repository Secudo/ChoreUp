<template>
  <q-layout
    view="lHh Lpr lFf"
    style="background-image: linear-gradient(#00bfff, #fffaf0)"
  >
    <HeaderView reveal />

    <div class="q-pa-md" style="padding-top: 20%">
      <MainBody />
    </div>

    <q-footer-view class="bg-blue-1" style="border-radius: 30px 30px 0px 0px">
      <FooterView />
    </q-footer-view>
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script>
import { defineComponent } from "vue";
import HeaderView from "src/components/HeaderView/HeaderView.vue";
import FooterView from "src/components/FooterView/FooterView.vue";
import MainBody from "src/components/MainBody/MainBody.vue";

export default defineComponent({
  name: "MainLayout",
  setup() {
    return {};
  },
  components: { HeaderView, FooterView, MainBody },
});
</script>
