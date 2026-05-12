<template>
  <div class="page-container">
    <div class="header-bar">
      <h2>{{ isEdit ? '编辑企业需求' : '新增企业需求' }}</h2>
      <button class="btn-back" @click="$router.back()">返回</button>
    </div>

    <div v-if="loadingInit" class="loading">加载中...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    
    <div v-else class="form-wrapper">
      <form @submit.prevent="saveData" class="need-form">
        <div class="form-item">
          <label>需求类型<span class="required">*</span></label>
          <input 
            v-model="form.need_type" 
            type="text" 
            placeholder="请输入需求类型" 
            required
          />
        </div>

        <div class="form-item">
          <label>企业编号<span class="required">*</span></label>
          <input 
            v-model="form.company_num" 
            type="text" 
            placeholder="请输入企业编号" 
            required
          />
        </div>

        <div class="form-actions">
          <button type="button" class="btn-cancel" @click="$router.back()">取消</button>
          <button type="submit" class="btn-submit" :disabled="saving">
            {{ saving ? '保存中...' : '保存' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { supabase } from '@/supabaseClient'

export default {
  name: 'CompanyNeedEdit',
  data() {
    return {
      form: {
        need_type: '',
        company_num: ''
      },
      loadingInit: false,
      saving: false,
      error: null,
      isEdit: false,
      itemId: null
    }
  },
  created() {
    const id = this.$route.params.id
    if (id) {
      this.isEdit = true
      this.itemId = id
      this.fetchItem()
    }
  },
  methods: {
    async fetchItem() {
      this.loadingInit = true
      this.error = null
      try {
        const { data, error } = await supabase
          .from('kanban_company_need')
          .select('*')
          .eq('id', this.itemId)
          .single()

        if (error) throw error

        if (data) {
          this.form = {
            need_type: data.need_type || '',
            company_num: data.company_num || ''
          }
        }
      } catch (err) {
        console.error(err)
        this.error = '加载数据失败: ' + err.message
      } finally {
        this.loadingInit = false
      }
    },
    async saveData() {
      this.saving = true
      this.error = null
      
      try {
        const payload = {
          need_type: this.form.need_type,
          company_num: this.form.company_num
        }

        let resultError

        if (this.isEdit) {
          // 更新
          const { error } = await supabase
            .from('kanban_company_need')
            .update(payload)
            .eq('id', this.itemId)
          resultError = error
        } else {
          // 新增
          const { error } = await supabase
            .from('kanban_company_need')
            .insert([payload])
          resultError = error
        }

        if (resultError) throw resultError
        
        // 提示成功并返回
        this.$router.push('/') 
      } catch (err) {
        console.error(err)
        this.error = '保存失败: ' + err.message
        alert('保存失败: ' + err.message)
      } finally {
        this.saving = false
      }
    }
  }
}
</script>

<style scoped>
.page-container {
  background: #fff;
  padding: 24px;
  border-radius: 4px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  max-width: 800px;
  margin: 0 auto;
}

.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  border-bottom: 1px solid #e8e8e8;
  padding-bottom: 16px;
}

.header-bar h2 {
  margin: 0;
  font-size: 20px;
  color: #333;
}

.btn-back {
  background: none;
  border: none;
  color: #1890ff;
  cursor: pointer;
  font-size: 14px;
}

.form-wrapper {
  padding: 10px 0;
}

.need-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-item label {
  font-weight: 500;
  color: #333;
  font-size: 14px;
}

.required {
  color: #ff4d4f;
  margin-left: 4px;
}

.form-item input {
  padding: 8px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.3s;
}

.form-item input:focus {
  border-color: #1890ff;
  outline: none;
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
}

.form-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn-cancel {
  padding: 8px 16px;
  border: 1px solid #d9d9d9;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
  color: #666;
}

.btn-cancel:hover {
  color: #1890ff;
  border-color: #1890ff;
}

.btn-submit {
  padding: 8px 16px;
  background: #1890ff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-submit:hover {
  background: #40a9ff;
}

.btn-submit:disabled {
  background: #d9d9d9;
  cursor: not-allowed;
}

.loading, .error {
  text-align: center;
  padding: 40px;
  color: #999;
}

.error {
  color: #ff4d4f;
}
</style>