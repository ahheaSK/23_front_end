<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { login } from '../api/auth';
import { getCaptcha } from '../api/captcha';
import type { CaptchaModel } from '../model/captcha.model';
import type { LoginRequest } from '../model/LoginRequest';
import localStorageService from '../util/storageService';
const form = ref({
    username: 'admin@example.com',
    password: 'Admin@123',
    captchaId: '',
    captchaData: ''
});
const captcha = ref<CaptchaModel | null>(null);
    
const fetchCaptcha = () => {
    getCaptcha().then(response => {
        console.log('Captcha fetched:', response.data);
        captcha.value = response.data.data;
        form.value.captchaId = captcha.value?.captchaId || '';
    }).catch(error => {
        console.error('Failed to fetch captcha:', error);
    });
};

const handleLogin = async () => {
    // Implement login logic here
    const loginData: LoginRequest = {
        username: form.value.username,
        password: form.value.password,
        captchaId: form.value.captchaId,
        captchaData: form.value.captchaData
    };  
    const result = await login(loginData);
    
    localStorageService.set('token', result.data.data.token);
    console.log('Login result:', result);
    console.log('Login attempted with:', form.value);
};

onMounted(() => {
  fetchCaptcha();
});

</script>
<template>
    <div class="login-container">
        <h1>Login</h1>
        <form @submit.prevent="handleLogin">
            <div>
                <label for="username">Username:</label>
                <input 
                    type="text" 
                    id="username" 
                    v-model="form.username" 
                    required 
                />
            </div>
            <div>
                <label for="password">Password:</label>
                <input 
                    type="password" 
                    id="password" 
                    v-model="form.password" 
                    required 
                />
            </div>
            <div>
                <label for="captcha">Captcha:</label>
                <input 
                    type="text" 
                    id="captcha" 
                    v-model="form.captchaData" 
                    required 
                />
            </div>
           
            <img
                :src="`data:image/png;base64,${captcha?.imageBase64}`"
                alt="Captcha"
                />
            <button type="submit">Login</button>
        </form>
    </div>
</template>


<style scoped>
.login-container {
  width: 350px;
  margin: 100px auto;
}

form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

input {
  width: 100%;
  padding: 10px;
  margin-top: 5px;
  box-sizing: border-box;
}

button {
  padding: 10px;
  cursor: pointer;
}

.error {
  color: red;
}

</style>