<template>
  <el-dialog v-model="props.dialogVisible" title="Tips" width="500" :before-close="handleClose" @close="handleClose">
    <span>This is a message</span>
    <el-form :model="platformForm">
      <el-form-item label="Name" label-width="100px">
        <el-input v-model="platformForm.name" autocomplete="off" />
      </el-form-item>
      <el-form-item label="Icon" label-width="100px">
        <el-input v-model="platformForm.icon" autocomplete="off" />
      </el-form-item>
      <el-form-item label="Color" label-width="100px">
        <el-color-picker v-model="platformForm.color" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleClose()">Cancel</el-button>
        <el-button type="primary" @click="handleConfirm">
          Confirm
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, defineProps, defineEmits } from "vue"

const props = defineProps({
  dialogVisible: Boolean
});

const emit = defineEmits(['close', 'create']);

const platformForm = ref({
  name: '',
  icon: '',
  color: ''
})
const handleClose = () => {
  emit('close')
}

const handleConfirm = () => {
  props.dialogVisible = false
  emit('create', platformForm.value);
}
</script>
