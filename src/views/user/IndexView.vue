<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getUsers } from '../../api/user';
import type { User } from '../../model/user.model';

const users = ref<User[]>([]);

const fetchUsers = async () => {
  try {
    const response = await getUsers();
    users.value = response.data.data;
    console.log('Users fetched:', users.value);
  } catch (error) {
    console.error('Failed to fetch users:', error);
  }
};

onMounted(async () => {
    fetchUsers();
});
</script>

<template>
    <div class="user-container">
        <h1>User Page</h1>
        <p>Welcome to the user page!</p>
        <el-table :data="users" style="width: 100%">
            <el-table-column prop="id" label="ID" width="50" />
            <el-table-column prop="username" label="Username" width="180" />
            <el-table-column prop="Role Name" label="Role Name" width="250" >
                <!-- <template #default="{row}">
                    <span>{{ row.role?.map(r => r.name).join(', '  ) || 'N/A' }}</span>
                </template> -->
                <template #default="{ row }">
          {{ row.roles?.map(role => role.name).join(', ') || '-' }}
        </template>
            </el-table-column>
        </el-table>
    </div> 
</template>