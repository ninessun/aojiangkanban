<template>
  <div class="page-container">
    <div class="header-bar">
      <h2>{{ isEdit ? '编辑走访记录' : '新增走访记录' }}</h2>
      <button class="btn-back" @click="$router.back()">返回</button>
    </div>

    <div v-if="loadingInit" class="loading">加载中...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    
    <div v-else class="form-wrapper">
      <form @submit.prevent="saveData" class="visit-form">
        <div class="form-item">
          <label>走访日期 <span class="required">*</span></label>
          <input 
            v-model="form.visit_date" 
            type="date" 
            required 
          />
        </div>

        <div class="form-item">
          <label>企业名称 <span class="required">*</span></label>
          <input 
            v-model="form.company_name" 
            type="text" 
            placeholder="请输入企业名称" 
            required 
          />
        </div>

        <div class="form-item">
          <label>对接专家姓名 <span class="required">*</span></label>
          <input 
            v-model="form.username" 
            type="text" 
            placeholder="请输入专家姓名" 
            required 
          />
        </div>

        <div class="form-item">
          <label>企业领域/备注</label>
          <textarea 
            v-model="form.company_remark" 
            placeholder="请输入企业领域或备注信息" 
            rows="3"
          ></textarea>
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
  name: 'GroupVisitEdit',
  data() {
    return {
      form: {
        visit_date: '',
        company_name: '',
        username: '',
        company_remark: ''
      },
      loadingInit: false,
      saving: false,
      error: null,
      isEdit: false,
      visitId: null
    }
  },
  created() {
    const id = this.$route.params.id
    if (id) {
      this.isEdit = true
      this.visitId = id
      this.fetchItem()
    } else {
      // 新增模式，默认走访日期为今天
      this.form.visit_date = new Date().toISOString().split('T')[0]
    }
  },
  methods: {
    async fetchItem() {
      this.loadingInit = true
      this.error = null
      try {
        const { data, error } = await supabase
          .from('kanban_group_visit_log')
          .select('*')
          .eq('id', this.visitId)
          .single()

        if (error) throw error

        if (data) {
          this.form = {
            visit_date: data.visit_date ? data.visit_date.split('T')[0] : '',
            company_name: data.company_name || '',
            username: data.username || '',
            company_remark: data.company_remark || ''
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
          visit_date: this.form.visit_date,
          company_name: this.form.company_name,
          username: this.form.username,
          company_remark: this.form.company_remark
        }

        let resultError

        if (this.isEdit) {
          // 更新操作
          const { error } = await supabase
            .from('kanban_group_visit_log')
            .update(payload)
            .eq('id', this.visitId)
          resultError = error
        } else {
          // 新增操作
          const { error } = await supabase
            .from('kanban_group_visit_log')
            .insert([payload])
          resultError = error
        }

        if (resultError) throw resultError
        
        this.$router.push('/visit-log')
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

.visit-form {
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

.form-item input,
.form-item textarea {
  padding: 8px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.3s;
  font-family: inherit;
}

.form-item input:focus,
.form-item textarea:focus {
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