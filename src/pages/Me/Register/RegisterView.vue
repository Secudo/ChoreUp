<template>
  <q-layout
    style="background-image: linear-gradient(#00bfff, #fffaf0); padding-top: 0%"
  >
    <div class="q-pa-lg">
      <q-img src="~/assets/img/choreUp-header.png" width="100%" />
    </div>
    <div style="width: 90%; margin: auto; margin-top: 2%">
      <q-input
        outlined
        v-model="fullname"
        label="FullName:"
        type="text"
        :dense="dense"
      />
    </div>
    <div style="width: 90%; margin: auto; margin-top: 2%">
      <q-input
        outlined
        v-model="age"
        label="Age:"
        type="number"
        :dense="dense"
      />
    </div>
    <div style="width: 90%; margin: auto; margin-top: 2%">
      <q-input
        outlined
        v-model="contact"
        label="Contact No:"
        type="text"
        :dense="dense"
      />
    </div>
    <div style="width: 90%; margin: auto; margin-top: 2%">
      <q-input
        outlined
        v-model="address"
        label="Address:"
        type="text"
        :dense="dense"
      />
    </div>
    <div style="width: 90%; margin: auto; margin-top: 2%">
      <q-input
        outlined
        v-model="username"
        label="Username"
        type="text"
        :dense="dense"
      />
    </div>
    <div style="width: 90%; margin: auto; margin-top: 2%">
      <q-input
        outlined
        v-model="password"
        label="Password:"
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
    <div style="width: 90%; margin: auto; margin-top: 2%">
      <q-input
        outlined
        v-model="confirmPassword"
        label="Confirm Password"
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
    <div
      class="text-center column items-center"
      style="margin: auto; margin-top: 5%; padding-bottom: 10%"
    >
      <q-btn label="Register" class="bg-red-5 col" />
      <p class="q-my-sm">or</p>
      <q-btn label="Login" class="bg-green-6 col" @click="login" />
    </div>
  </q-layout>
</template>

<script>
import { ref } from "vue";
import { useRouter } from "vue-router";

export default {
  setup() {
    const router = useRouter();
    const password = ref("");
    const confirmPassword = ref("");
    const passwords = password.value === confirmPassword.value;

    const login = () => {
      router.push({
        path: "/login",
      });
    };

    return {
      fullname: ref(""),
      age: ref(""),
      contact: ref(""),
      address: ref(""),
      username: ref(""),
      isPwd: ref(true),
      passwords: ref(""),
      login,
    };
  },
};
</script>

<style></style>
