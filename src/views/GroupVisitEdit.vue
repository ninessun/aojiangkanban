<template>
  <div class="page-container">
    <h2>{{ isEdit ? '编辑走访记录' : '新增走访记录' }}</h2>
    
    <form @submit.prevent="saveData" class="form">
      <div class="form-item">
        <label>走访日期 (visit_date):</label>
        <input 
          type="date"
          v-model="form.visit_date" 
          class="input-field"
        />
      </div>

      <div class="form-item">
        <label>企业名称 (company_name):</label>
        <input 
          v-model="form.company_name" 
          placeholder="请输入企业名称" 
          class="input-field"
        />
      </div>

      <div class="form-item">
        <label>企业领域/备注 (company_remark):</label>
        <textarea 
          v-model="form.company_remark" 
          placeholder="请输入企业领域或备注信息" 
          class="input-field"
          rows="3"
        ></textarea>
      </div>

      <div class="form-item">
        <label>对接专家姓名 (username):</label>
        <input 
          v-model="form.username" 
          placeholder="请输入专家姓名" 
          class="input-field"
        />
      </div>

      <div class="form-actions">
        <button type="submit" class="btn-primary" :disabled="saving">
          {{ saving ? '保存中...' : '保存' }}
        </button>
        <button type="button" class="btn-default" @click="$router.back()">
          取消
        </button>
      </div>
      
      <div v-if="error" class="error-msg">{{ error }}</div>
    </form>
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
        company_remark: '',
        username: ''
      },
      saving: false,
      error: null
    }
  },
  computed: {
    isEdit() {
      return !!this.$route.params.id
    }
  },
  async created() {
    if (this.isEdit) {
      this.fetchItem()
    } else {
      // 默认设置今天为走访日期
      this.form.visit_date = new Date().toISOString().split('T')[0]
    }
  },
  methods: {
    async fetchItem() {
      const id = this.$route.params.id
      try {
        const { data, error } = await supabase
          .from('kanban_group_visit_log')
          .select('*')
          .eq('id', id)
          .single()

        if (error) throw error
        
        // 处理日期格式，确保 input type="date" 能正确显示 YYYY-MM-DD
        if (data.visit_date) {
          data.visit_date = data.visit_date.split('T')[0]
        }
        
        this.form = { ...data }
      } catch (err) {
        this.error = '获取数据失败: ' + err.message
      }
    },
    async saveData() {
      this.saving = true
      this.error = null
      
      try {
        let result
        if (this.isEdit) {
          // 更新
          result = await supabase
            .from('kanban_group_visit_log')
            .update({
              visit_date: this.form.visit_date,
              company_name: this.form.company_name,
              company_remark: this.form.company_remark,
              username: this.form.username
            })
            .eq('id', this.$route.params.id)
        } else {
          // 新增
          result = await supabase
            .from('kanban_group_visit_log')
            .insert([
              {
                visit_date: this.form.visit_date,
                company_name: this.form.company_name,
                company_remark: this.form.company_remark,
                username: this.form.username
              }
            ])
        }

        if (result.error) throw result.error
        
        this.$router.push('/visit-log')
      } catch (err) {
        this.error = '保存失败: ' + err.message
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
  max-width: 600px;
}

.form-item {
  margin-bottom: 16px;
}

.form-item label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}

.input-field {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  box-sizing: border-box;
}

.form-actions {
  margin-top: 24px;
}

.btn-primary {
  background-color: #1890ff;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 10px;
}

.btn-default {
  background-color: #fff;
  border: 1px solid #d9d9d9;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.error-msg {
  color: #ff4d4f;
  margin-top: 10px;
}
</style>