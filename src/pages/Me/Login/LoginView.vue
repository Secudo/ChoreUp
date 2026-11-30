<template>
  <q-layout
    style="
      background-image: linear-gradient(#00bfff, #fffaf0);
      padding-top: 10%;
    "
  >
    <div class="q-pa-lg q-pt-xl">
      <q-img src="~/assets/img/choreUp-header.png" width="100%" />
    </div>
    <div style="width: 90%; margin: auto; margin-top: 10%">
      <q-input
        outlined
        v-model="text"
        label="Username"
        type="text"
        :dense="dense"
      />
    </div>
    <div style="width: 90%; margin: auto; margin-top: 5%">
      <q-input
        outlined
        v-model="password"
        label="Password"
        :type="isPwd ? 'password' : 'text'"
        :dense="dense"
      >
        <template v-slot:append>
          <q-icon
            :name="isPwd ? 'visibility_off' : 'visibility'"
            class="cursor-pointer"
            @click="isPwd = !isPwd"
          />
        </template>
      </q-input>
    </div>

    <div class="q-pa-sm items-center text-center">
      <q-checkbox v-model="right"
        ><p class="q-pt-md" style="font-size: 12px">
          I read and accept the
          <span @click="Terms" style="font-size: 12.5px; color: #00bfff"
            >Term and Conditions</span
          >
        </p>
      </q-checkbox>
    </div>

    <div class="text-center" style="margin: auto; margin-top: 5%">
      <q-btn label="Login" class="bg-green-5 q-mx-sm" @click="login" />
      <q-btn label="Register" class="bg-red-5 q-mx-sm" @click="register" />
    </div>
    <div class="text-center q-mt-lg">
      <p class="text-h5" style="color: #939597">Sign in as:</p>
    </div>
    <div
      class="text-center column"
      style="margin: auto; margin-top: 5%; padding-bottom: 10%"
    >
      <q-btn label="CLIENT" class="bg-primary q-mx-md" />
      <q-btn label="SERVICER" class="bg-primary q-mx-md q-my-md" />
    </div>
  </q-layout>
</template>

<script>
import { ref } from "vue";
import { useRouter } from "vue-router";

export default {
  setup() {
    const router = useRouter();
    const register = () => {
      router.push({
        path: "register",
      });
    };
    const login = () => {
      router.push({
        path: "/",
      });
    };
    return {
      login,
      register,
      text: ref(""),
      password: ref(""),
      isPwd: ref(true),
    };
  },
};
</script>

<style></style>
