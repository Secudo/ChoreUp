<template>
  <q-footer-view class="bg-grey-1" style="border-radius: 30px 30px 0px 0px">
    <div class="row q-mt-md" style="height: 50px; background: transparent">
      <div class="col q-ml-xl">
        <q-btn class="bg-teal-5" @click="home" icon="home" />
      </div>
      <div class="col">
        <q-btn icon="design_services" @click="servicesList" class="bg-teal-5" />
      </div>
      <div class="col">
        <q-btn icon="account_circle" @click="me" class="bg-teal-5" />
      </div>
    </div>
  </q-footer-view>
</template>

<script>
import { ref } from "vue";
import { useRouter } from "vue-router";

export default {
  setup() {
    const router = useRouter();
    const home = () => {
      router.push({
        path: "/",
      });
    };
    const servicesList = () => {
      router.push({
        path: "/service-list",
      });
    };
    const me = () => {
      router.push({
        path: "/login",
      });
    };
    return {
      home,
      servicesList,
      me,
    };
  },
};
</script>

<style></style>
