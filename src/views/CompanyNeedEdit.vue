<template>
  <div class="page-container">
    <h2>{{ isEdit ? '编辑需求' : '新增需求' }}</h2>
    
    <form @submit.prevent="saveData" class="form">
      <div class="form-item">
        <label>需求类型 (need_type):</label>
        <input 
          v-model="form.need_type" 
          placeholder="请输入需求类型" 
          class="input-field"
        />
      </div>

      <div class="form-item">
        <label>企业编号 (company_num):</label>
        <input 
          v-model="form.company_num" 
          placeholder="请输入企业编号" 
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
  name: 'CompanyNeedEdit',
  data() {
    return {
      form: {
        need_type: '',
        company_num: ''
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
    }
  },
  methods: {
    async fetchItem() {
      const id = this.$route.params.id
      try {
        const { data, error } = await supabase
          .from('kanban_company_need')
          .select('*')
          .eq('id', id)
          .single()

        if (error) throw error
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
            .from('kanban_company_need')
            .update({
              need_type: this.form.need_type,
              company_num: this.form.company_num
            })
            .eq('id', this.$route.params.id)
        } else {
          // 新增
          result = await supabase
            .from('kanban_company_need')
            .insert([
              {
                need_type: this.form.need_type,
                company_num: this.form.company_num
              }
            ])
        }

        if (result.error) throw result.error
        
        this.$router.push('/')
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