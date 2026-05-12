<template>
  <div class="page-container">
    <div class="header-bar">
      <h2>{{ isEdit ? '编辑签约项目' : '新增签约项目' }}</h2>
      <button class="btn-back" @click="$router.back()">返回</button>
    </div>

    <div v-if="loadingInit" class="loading">加载中...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    
    <div v-else class="form-wrapper">
      <form @submit.prevent="handleSubmit" class="project-form">
        <div class="form-item">
          <label>项目名称 <span class="required">*</span></label>
          <input 
            v-model="form.project_name" 
            type="text" 
            placeholder="请输入项目名称" 
            required 
          />
        </div>

        <div class="form-item">
          <label>合作企业 <span class="required">*</span></label>
          <input 
            v-model="form.company_name" 
            type="text" 
            placeholder="请输入合作企业名称" 
            required 
          />
        </div>

        <div class="form-item">
          <label>项目负责人 <span class="required">*</span></label>
          <input 
            v-model="form.username" 
            type="text" 
            placeholder="请输入负责人姓名" 
            required 
          />
        </div>

        <div class="form-item">
          <label>签约日期 <span class="required">*</span></label>
          <input 
            v-model="form.signed_date" 
            type="date" 
            required 
          />
        </div>

        <div class="form-actions">
          <button type="button" class="btn-cancel" @click="$router.back()">取消</button>
          <button type="submit" class="btn-submit" :disabled="submitting">
            {{ submitting ? '保存中...' : '保存' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { supabase } from '@/supabaseClient'

export default {
  name: 'SignedProjectEdit',
  data() {
    return {
      form: {
        project_name: '',
        company_name: '',
        username: '',
        signed_date: ''
      },
      loadingInit: false,
      submitting: false,
      error: null,
      isEdit: false,
      projectId: null
    }
  },
  created() {
    // 获取路由参数中的 ID
    const id = this.$route.params.id
    if (id) {
      this.isEdit = true
      this.projectId = id
      this.fetchProjectData(id)
    } else {
      // 新增模式，默认签约日期为今天
      this.form.signed_date = new Date().toISOString().split('T')[0]
    }
  },
  methods: {
    async fetchProjectData(id) {
      this.loadingInit = true
      this.error = null
      try {
        const { data, error } = await supabase
          .from('kanban_signed_project')
          .select('*')
          .eq('id', id)
          .single()

        if (error) throw error

        if (data) {
          this.form = {
            project_name: data.project_name || '',
            company_name: data.company_name || '',
            username: data.username || '',
            // 处理日期格式，确保 input[type=date] 能正确显示 YYYY-MM-DD
            signed_date: data.signed_date ? new Date(data.signed_date).toISOString().split('T')[0] : ''
          }
        }
      } catch (err) {
        console.error(err)
        this.error = '加载数据失败: ' + err.message
      } finally {
        this.loadingInit = false
      }
    },
    async handleSubmit() {
      this.submitting = true
      this.error = null

      try {
        // 准备提交的数据
        const payload = {
          project_name: this.form.project_name,
          company_name: this.form.company_name,
          username: this.form.username,
          signed_date: this.form.signed_date
        }

        let resultError

        if (this.isEdit) {
          // 更新操作
          const { error } = await supabase
            .from('kanban_signed_project')
            .update(payload)
            .eq('id', this.projectId)
          resultError = error
        } else {
          // 新增操作
          const { error } = await supabase
            .from('kanban_signed_project')
            .insert([payload])
          resultError = error
        }

        if (resultError) throw resultError

        this.$router.push('/signed-project')
      } catch (err) {
        console.error(err)
        this.error = '保存失败: ' + err.message
        alert('保存失败: ' + err.message)
      } finally {
        this.submitting = false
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
  margin: 0 auto; /* 居中显示 */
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

.project-form {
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